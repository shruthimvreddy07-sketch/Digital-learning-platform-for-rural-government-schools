import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  Eye,
  FileText,
  HelpCircle,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ChapterData,
  LocalPdfAttachment,
  QuestionBankType,
  QuizDifficulty,
  QuizQuestion,
  StudentProfile,
} from '../types/syllabus';
import {
  QUESTION_BANK_TYPE_LABELS,
  SUBJECT_LABELS,
  UI_TEXT,
} from '../data/uiTranslations';
import {
  deleteOfflinePdfBlob,
  loadOfflinePdfBlob,
  saveOfflinePdfBlob,
} from '../services/offlineDb';

interface ChapterWorkspaceViewProps {
  chapter: ChapterData;
  profile: StudentProfile;
  initialCategory?: 'notes' | 'textbook' | 'quiz' | 'bank';
  onBack: () => void;
  onToggleComplete: (chapterId: string) => void;
  onSaveQuizAttempt: (params: {
    chapter: ChapterData;
    difficulty: QuizDifficulty | 'mixed';
    score: number;
    total: number;
    timeSpentSeconds: number;
    wrongQuestions: { question: QuizQuestion; selectedIndex: number }[];
  }) => void;
  onBookmarkPage: (chapterId: string, pageNumber: number) => void;
  onUpdateLastPage: (chapterId: string, pageNumber: number) => void;
  onLogStudyMinutes: (chapter: ChapterData, minutes: number) => void;
  onAttachLocalPdf?: (chapterId: string, meta: LocalPdfAttachment) => void;
  onRemoveLocalPdf?: (chapterId: string) => void;
}

const ALL_BANK_TYPES: QuestionBankType[] = [
  'mcq',
  'fill_blanks',
  'true_false',
  'match_following',
  'one_mark',
  'two_mark',
  'three_mark',
  'five_mark',
  'short_answer',
  'long_answer',
  'diagram_based',
  'application_based',
];

export const ChapterWorkspaceView: React.FC<ChapterWorkspaceViewProps> = ({
  chapter,
  profile,
  initialCategory = 'notes',
  onBack,
  onToggleComplete,
  onSaveQuizAttempt,
  onBookmarkPage,
  onUpdateLastPage,
  onLogStudyMinutes,
  onAttachLocalPdf,
  onRemoveLocalPdf,
}) => {
  const lang = profile.language;
  const [category, setCategory] = useState<'notes' | 'textbook' | 'quiz' | 'bank'>(initialCategory);

  // Textbook reader state
  const savedLastPage = profile.lastReadPage[chapter.id] || 1;
  const [pageIdx, setPageIdx] = useState(
    Math.min(Math.max(savedLastPage - 1, 0), chapter.textbook.pages.length - 1)
  );
  const [zoomPct, setZoomPct] = useState(100);
  const [pdfViewMode, setPdfViewMode] = useState<'structured' | 'attached_pdf'>('structured');
  const [localPdfUrl, setLocalPdfUrl] = useState<string | null>(null);
  const [pdfStatusMsg, setPdfStatusMsg] = useState<string | null>(null);

  // Quiz state
  const [quizDifficulty, setQuizDifficulty] = useState<QuizDifficulty | 'mixed'>('mixed');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizStartTs, setQuizStartTs] = useState(Date.now());
  const [wrongList, setWrongList] = useState<{ question: QuizQuestion; selectedIndex: number }[]>([]);

  // Question Bank state
  const [bankFilter, setBankFilter] = useState<QuestionBankType | 'all'>('all');
  const [revealedBankIds, setRevealedBankIds] = useState<Record<string, boolean>>({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  useEffect(() => {
    setCategory(initialCategory);
  }, [chapter.id, initialCategory]);

  // Track study session minutes when opening chapter
  useEffect(() => {
    const start = Date.now();
    return () => {
      const elapsedMin = Math.max(1, Math.round((Date.now() - start) / 60000));
      onLogStudyMinutes(chapter, elapsedMin);
    };
  }, [chapter.id]);

  // Remember last read textbook page
  useEffect(() => {
    const currentPageNum = chapter.textbook.pages[pageIdx]?.pageNumber ?? 1;
    onUpdateLastPage(chapter.id, currentPageNum);
  }, [pageIdx, chapter.id]);

  // Load any locally saved official KTBS PDF blob for this chapter from IndexedDB
  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;
    setPdfViewMode('structured');
    setPdfStatusMsg(null);
    loadOfflinePdfBlob(chapter.id).then((blob) => {
      if (!active) return;
      if (blob) {
        createdUrl = URL.createObjectURL(blob);
        setLocalPdfUrl(createdUrl);
      } else {
        setLocalPdfUrl(null);
      }
    });
    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [chapter.id]);

  const handleAttachPdfFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setPdfStatusMsg(
        lang === 'kn' ? 'ದಯವಿಟ್ಟು PDF ಫೈಲ್ ಮಾತ್ರ ಆಯ್ಕೆಮಾಡಿ.' : 'Please select a valid PDF file.'
      );
      return;
    }
    try {
      await saveOfflinePdfBlob(chapter.id, file);
      if (localPdfUrl) {
        URL.revokeObjectURL(localPdfUrl);
      }
      const nextUrl = URL.createObjectURL(file);
      setLocalPdfUrl(nextUrl);
      setPdfViewMode('attached_pdf');
      setPdfStatusMsg(
        lang === 'kn'
          ? 'ಅಧಿಕೃತ ಪಠ್ಯಪುಸ್ತಕ PDF ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.'
          : 'Official textbook PDF saved locally for offline viewing.'
      );
      onAttachLocalPdf?.(chapter.id, {
        key: chapter.id,
        fileName: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
        addedAt: Date.now(),
      });
    } catch {
      setPdfStatusMsg(
        lang === 'kn' ? 'PDF ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.' : 'Could not store PDF locally.'
      );
    }
    e.target.value = '';
  };

  const handleRemoveAttachedPdf = async () => {
    await deleteOfflinePdfBlob(chapter.id);
    if (localPdfUrl) {
      URL.revokeObjectURL(localPdfUrl);
    }
    setLocalPdfUrl(null);
    setPdfViewMode('structured');
    setPdfStatusMsg(null);
    onRemoveLocalPdf?.(chapter.id);
  };

  const isCompleted = profile.completedChapterIds.includes(chapter.id);
  const bookmarkedPages = profile.bookmarkedPages[chapter.id] ?? [];
  const activePage = chapter.textbook.pages[pageIdx] ?? chapter.textbook.pages[0];
  const attachedPdfMeta = profile.localPdfMeta?.[chapter.id];

  const activeQuizQuestions =
    quizDifficulty === 'mixed'
      ? chapter.quiz
      : chapter.quiz.filter((q) => q.difficulty === quizDifficulty);
  const effectiveQuiz = activeQuizQuestions.length > 0 ? activeQuizQuestions : chapter.quiz;
  const currentQ = effectiveQuiz[quizIndex];

  const handleSelectQuizOption = (optIdx: number) => {
    if (!currentQ || selectedAnswers[currentQ.id] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
    if (optIdx !== currentQ.correctIndex) {
      setWrongList((prev) => [...prev, { question: currentQ, selectedIndex: optIdx }]);
    }
  };

  const handleFinishQuiz = () => {
    const score = effectiveQuiz.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;
    const elapsedSec = Math.max(5, Math.round((Date.now() - quizStartTs) / 1000));
    setQuizFinished(true);
    onSaveQuizAttempt({
      chapter,
      difficulty: quizDifficulty,
      score,
      total: effectiveQuiz.length,
      timeSpentSeconds: elapsedSec,
      wrongQuestions: wrongList,
    });
  };

  const handleResetQuiz = (diff: QuizDifficulty | 'mixed' = quizDifficulty) => {
    setQuizDifficulty(diff);
    setQuizIndex(0);
    setSelectedAnswers({});
    setWrongList([]);
    setQuizFinished(false);
    setQuizStartTs(Date.now());
  };

  const filteredBank =
    bankFilter === 'all'
      ? chapter.questionBank
      : chapter.questionBank.filter((q) => q.type === bankFilter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      {/* Header & Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#475A4E] hover:text-[#14532D] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{SUBJECT_LABELS[chapter.subjectKey][lang]}</span>
        </button>

        <button
          onClick={() => onToggleComplete(chapter.id)}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition-colors cursor-pointer ${
            isCompleted
              ? 'bg-[#14532D] border-[#14532D] text-white'
              : 'bg-white border-[#DCE7DF] text-[#14532D] hover:bg-[#F0F6F1]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? UI_TEXT.completed[lang] : UI_TEXT.markCompleted[lang]}</span>
        </button>
      </div>

      {/* Chapter Title Card */}
      <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6">
        <div className="text-xs font-medium text-[#15803D] mb-1">
          {lang === 'kn' ? `${chapter.classLevel}ನೇ ತರಗತಿ` : `Class ${chapter.classLevel}`} ·{' '}
          {SUBJECT_LABELS[chapter.subjectKey][lang]} ·{' '}
          {lang === 'kn' ? `ಅಧ್ಯಾಯ ${chapter.number}` : `Chapter ${chapter.number}`}
          {chapter.part ? ` · ${chapter.part}` : ''}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C]">
          {chapter.title[lang]}
        </h1>

        {/* 4 Category Switcher Tabs */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-[#F0F6F1] rounded-2xl">
          {[
            { id: 'notes', label: UI_TEXT.studyNotesTab[lang], icon: <BookOpen className="w-4 h-4" /> },
            { id: 'textbook', label: UI_TEXT.textbookTab[lang], icon: <FileText className="w-4 h-4" /> },
            { id: 'quiz', label: UI_TEXT.quizTab[lang], icon: <HelpCircle className="w-4 h-4" /> },
            { id: 'bank', label: UI_TEXT.questionBankTab[lang], icon: <ClipboardList className="w-4 h-4" /> },
          ].map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id as typeof category)}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#14532D] shadow-sm'
                    : 'text-[#475A4E] hover:text-[#17231C]'
                }`}
              >
                {tab.icon}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CATEGORY A: COMPLETE STUDY NOTES (All 12 Required Subsections) */}
      {category === 'notes' && (
        <div className="space-y-6">
          {/* 1. Introduction */}
          <section className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#14532D]">
              {lang === 'kn' ? '1. ಅಧ್ಯಾಯ ಪರಿಚಯ' : '1. Chapter Introduction'}
            </h2>
            <p className="text-base text-[#17231C] leading-relaxed">{chapter.notes.introduction[lang]}</p>
          </section>

          {/* 2. Detailed Topic-wise Explanations */}
          <section className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#14532D]">
              {lang === 'kn' ? '2. ವಿಷಯವಾರು ವಿವರಣೆ' : '2. Detailed Topic-wise Explanations'}
            </h2>
            {chapter.notes.topicExplanations.map((sec, idx) => (
              <div key={idx} className="space-y-2 pb-4 border-b border-[#DCE7DF] last:border-b-0 last:pb-0">
                <h3 className="font-display text-lg font-bold text-[#17231C]">{sec.heading[lang]}</h3>
                <p className="text-sm sm:text-base text-[#475A4E] leading-relaxed">{sec.body[lang]}</p>
              </div>
            ))}
          </section>

          {/* 3. Important Definitions & 4. Key Concepts */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? '3. ಪ್ರಮುಖ ವ್ಯಾಖ್ಯಾನಗಳು' : '3. Important Definitions'}
              </h2>
              <div className="space-y-3">
                {chapter.notes.definitions.map((def, i) => (
                  <div key={i} className="bg-[#FAF8F2] rounded-2xl p-4 border border-[#DCE7DF]">
                    <div className="font-semibold text-sm text-[#14532D]">{def.term[lang]}</div>
                    <p className="text-sm text-[#17231C] mt-1 leading-relaxed">{def.meaning[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? '4. ಮುಖ್ಯ ಪರಿಕಲ್ಪನೆಗಳು & 5. ಪ್ರಮುಖ ಅಂಶಗಳು' : '4. Key Concepts & 5. Important Points'}
              </h2>
              <div className="space-y-3">
                <div>
                  <h3 className="text-xs font-semibold text-[#15803D] mb-2">
                    {lang === 'kn' ? 'ಮುಖ್ಯ ಪರಿಕಲ್ಪನೆಗಳು' : 'Key Concepts'}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#17231C] list-disc pl-5">
                    {chapter.notes.keyConcepts.map((kc, i) => (
                      <li key={i}>{kc[lang]}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-3 border-t border-[#DCE7DF]">
                  <h3 className="text-xs font-semibold text-[#15803D] mb-2">
                    {lang === 'kn' ? 'ನೆನಪಿಡಬೇಕಾದ ಪ್ರಮುಖ ಅಂಶಗಳು' : 'Important Points'}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#475A4E] list-disc pl-5">
                    {chapter.notes.importantPoints.map((pt, i) => (
                      <li key={i}>{pt[lang]}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Everyday Examples & 7. Formulas/Equations */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? '6. ದೈನಂದಿನ ಜೀವನದ ಉದಾಹರಣೆಗಳು' : '6. Everyday Life Examples'}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#17231C] list-disc pl-5">
                {chapter.notes.everydayExamples.map((ex, i) => (
                  <li key={i} className="leading-relaxed">{ex[lang]}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? '7. ಸೂತ್ರಗಳು ಮತ್ತು ಸಮೀಕರಣಗಳು' : '7. Formulas & Equations'}
              </h2>
              {chapter.notes.formulas.map((f, i) => (
                <div key={i} className="bg-[#F0F6F1] rounded-2xl p-4 border border-[#DCE7DF] space-y-1.5">
                  <div className="text-xs font-semibold text-[#15803D]">{f.title[lang]}</div>
                  <div className="font-mono-num text-sm sm:text-base font-bold text-[#14532D] break-words">
                    {f.expression}
                  </div>
                  <p className="text-xs text-[#475A4E]">{f.usage[lang]}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Diagrams & Labelled Illustrations (Suppressed images if low-storage mode active) */}
          <section className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#14532D]">
              {lang === 'kn' ? '8. ಚಿತ್ರಗಳು ಮತ್ತು ಗುರುತಿಸಿದ ವಿವರಣೆ' : '8. Diagrams & Labelled Illustrations'}
            </h2>
            {chapter.notes.diagrams.map((diag, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-[#FAF8F2] rounded-2xl p-4 border border-[#DCE7DF]">
                <div className="md:col-span-5 bg-white rounded-xl border border-[#DCE7DF] overflow-hidden min-h-[180px] flex items-center justify-center p-3">
                  {diag.imageUrl && !profile.lowStorageMode ? (
                    <img
                      src={diag.imageUrl}
                      alt={diag.title[lang]}
                      className="w-full h-48 object-contain"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <svg viewBox="0 0 260 150" className="w-full h-40 text-[#14532D]" aria-label={diag.title[lang]}>
                      <rect x="12" y="12" width="236" height="126" rx="12" fill="#F0F6F1" stroke="#14532D" strokeWidth="1.5" />
                      <circle cx="80" cy="75" r="34" fill="#FFFFFF" stroke="#14532D" strokeWidth="2" />
                      <path d="M114 75 H170 L206 45 M170 75 L206 105" stroke="#14532D" strokeWidth="2" fill="none" />
                      <circle cx="206" cy="45" r="8" fill="#14532D" />
                      <circle cx="206" cy="105" r="8" fill="#15803D" />
                      <text x="80" y="79" textAnchor="middle" fontSize="11" fill="#14532D" fontWeight="600">
                        {lang === 'kn' ? 'ಮೂಲ' : 'Core'}
                      </text>
                    </svg>
                  )}
                </div>
                <div className="md:col-span-7 space-y-2">
                  <h3 className="font-display text-lg font-bold text-[#17231C]">{diag.title[lang]}</h3>
                  <p className="text-sm text-[#475A4E] leading-relaxed">{diag.caption[lang]}</p>
                  <div className="pt-2 text-xs text-[#14532D] font-medium">
                    {lang === 'kn' ? 'ಪ್ರಮುಖ ಭಾಗಗಳು: ' : 'Key Labels: '}
                    {diag.labels.map((l) => l[lang]).join(' · ')}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* 9. Difficult Word Meanings & 10. Important Facts */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? '9. ಕಠಿಣ ಪದಗಳ ಅರ್ಥ' : '9. Difficult Word Meanings'}
              </h2>
              <div className="divide-y divide-[#DCE7DF]">
                {chapter.notes.difficultWords.map((w, i) => (
                  <div key={i} className="py-2.5">
                    <span className="font-semibold text-sm text-[#17231C]">{w.term[lang]}: </span>
                    <span className="text-sm text-[#475A4E]">{w.meaning[lang]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? '10. ಮುಖ್ಯ ಸಂಗತಿಗಳು' : '10. Important Facts'}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#17231C] list-disc pl-5">
                {chapter.notes.importantFacts.map((fact, i) => (
                  <li key={i} className="leading-relaxed">{fact[lang]}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 11. Summary & 12. Examination Preparation Points */}
          <section className="bg-[#F0F6F1] border border-[#DCE7DF] rounded-3xl p-6 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? '11. ಅಧ್ಯಾಯದ ಸಾರಾಂಶ' : '11. Chapter Summary'}
              </h2>
              <p className="text-sm sm:text-base text-[#17231C] leading-relaxed">
                {chapter.notes.summary[lang]}
              </p>
            </div>
            <div className="pt-4 border-t border-[#DCE7DF] space-y-2">
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? '12. ಪರೀಕ್ಷಾ ಸಿದ್ಧತೆಯ ಅಂಶಗಳು' : '12. Examination Preparation Points'}
              </h2>
              <ul className="space-y-2 text-sm text-[#17231C] list-disc pl-5">
                {chapter.notes.examPrepPoints.map((ep, i) => (
                  <li key={i}>{ep[lang]}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* CATEGORY B: OFFLINE TEXTBOOK READER */}
      {category === 'textbook' && (
        <div className="space-y-4">
          {/* Reader Toolbar */}
          <div className="bg-white border border-[#DCE7DF] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-[#15803D]">
                {chapter.textbook.editionYear} · {chapter.textbook.partLabel[lang]}
              </div>
              <div className="text-sm font-bold text-[#17231C]">
                {chapter.textbook.bookTitle[lang]}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setZoomPct((z) => Math.max(85, z - 15))}
                className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] hover:bg-[#F0F6F1] text-[#17231C] inline-flex items-center justify-center cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="font-mono-num text-xs font-semibold text-[#14532D] px-1">
                {zoomPct}%
              </span>
              <button
                onClick={() => setZoomPct((z) => Math.min(145, z + 15))}
                className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] hover:bg-[#F0F6F1] text-[#17231C] inline-flex items-center justify-center cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                onClick={() => onBookmarkPage(chapter.id, activePage.pageNumber)}
                className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  bookmarkedPages.includes(activePage.pageNumber)
                    ? 'bg-[#14532D] border-[#14532D] text-white'
                    : 'bg-white border-[#DCE7DF] text-[#14532D]'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>
                  {bookmarkedPages.includes(activePage.pageNumber)
                    ? lang === 'kn' ? 'ಬುಕ್‌ಮಾರ್ಕ್ ಆಗಿದೆ' : 'Bookmarked'
                    : lang === 'kn' ? 'ಬುಕ್‌ಮಾರ್ಕ್' : 'Bookmark'}
                </span>
              </button>

              <button
                onClick={() => window.print()}
                className="min-h-[44px] px-3.5 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] hover:bg-[#F0F6F1] text-xs font-semibold text-[#14532D] inline-flex items-center gap-1.5 cursor-pointer"
                title={lang === 'kn' ? 'ಮುದ್ರಿಸಿ / PDF ಆಗಿ ಉಳಿಸಿ' : 'Print / Save PDF'}
              >
                <Printer className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {lang === 'kn' ? 'ಮುದ್ರಿಸಿ' : 'Print'}
                </span>
              </button>
            </div>
          </div>

          {/* Local Official KTBS PDF Attachment & Mode Bar */}
          <div className="bg-[#FAF8F2] border border-[#DCE7DF] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-semibold text-[#14532D]">
                {lang === 'kn'
                  ? 'ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಅಧಿಕೃತ KTBS PDF ಲಗತ್ತಿಸಿ (ಆಫ್‌ಲೈನ್ ಓದು)'
                  : 'Attach Official KTBS Textbook PDF for Offline Reading'}
              </div>
              <div className="text-xs text-[#475A4E] truncate">
                {attachedPdfMeta
                  ? `${attachedPdfMeta.fileName} (${attachedPdfMeta.sizeKb} KB)`
                  : lang === 'kn'
                  ? 'textbooks.karnataka.gov.in ನಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿದ PDF ಇಲ್ಲಿ ಆಯ್ಕೆಮಾಡಿ'
                  : 'Select a PDF downloaded from textbooks.karnataka.gov.in to store inside this device'}
              </div>
              {pdfStatusMsg && (
                <div className="text-xs font-medium text-[#15803D]">{pdfStatusMsg}</div>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {localPdfUrl && (
                <div className="flex items-center gap-1 p-1 bg-white border border-[#DCE7DF] rounded-xl">
                  <button
                    onClick={() => setPdfViewMode('structured')}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                      pdfViewMode === 'structured'
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#475A4E]'
                    }`}
                  >
                    {lang === 'kn' ? 'ಪಠ್ಯ ನೋಟ' : 'Chapter Reader'}
                  </button>
                  <button
                    onClick={() => setPdfViewMode('attached_pdf')}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                      pdfViewMode === 'attached_pdf'
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#475A4E]'
                    }`}
                  >
                    {lang === 'kn' ? 'ಲಗತ್ತಿಸಿದ PDF' : 'Attached PDF'}
                  </button>
                </div>
              )}

              <label className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#DCE7DF] hover:bg-[#F0F6F1] text-xs font-semibold text-[#14532D] inline-flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>
                  {localPdfUrl
                    ? lang === 'kn' ? 'PDF ಬದಲಾಯಿಸಿ' : 'Replace PDF'
                    : lang === 'kn' ? 'PDF ಲಗತ್ತಿಸಿ' : 'Attach PDF'}
                </span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleAttachPdfFile}
                  className="hidden"
                />
              </label>

              {localPdfUrl && (
                <button
                  onClick={handleRemoveAttachedPdf}
                  className="min-h-[44px] px-3 rounded-xl border border-[#DCE7DF] bg-white hover:bg-[#FEF2F2] text-xs font-semibold text-[#B91C1C] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{lang === 'kn' ? 'ತೆಗೆದುಹಾಕಿ' : 'Remove'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Bookmarked Pages Quick Jump */}
          {bookmarkedPages.length > 0 && pdfViewMode === 'structured' && (
            <div className="flex items-center gap-2 text-xs text-[#475A4E] flex-wrap">
              <span>{lang === 'kn' ? 'ಬುಕ್‌ಮಾರ್ಕ್ ಪುಟಗಳು:' : 'Bookmarked Pages:'}</span>
              {bookmarkedPages.map((pNum) => (
                <button
                  key={pNum}
                  onClick={() => {
                    const idx = chapter.textbook.pages.findIndex((p) => p.pageNumber === pNum);
                    if (idx >= 0) setPageIdx(idx);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#F0F6F1] text-[#14532D] font-mono-num font-semibold cursor-pointer"
                >
                  Pg {pNum}
                </button>
              ))}
            </div>
          )}

          {pdfViewMode === 'attached_pdf' && localPdfUrl ? (
            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-3 sm:p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 px-2">
                <span className="text-xs font-semibold text-[#14532D] truncate">
                  {attachedPdfMeta?.fileName ?? chapter.textbook.bookTitle[lang]}
                </span>
                <a
                  href={localPdfUrl}
                  download={attachedPdfMeta?.fileName ?? `${chapter.id}.pdf`}
                  className="text-xs font-semibold text-[#15803D] hover:underline shrink-0"
                >
                  {lang === 'kn' ? 'PDF ಡೌನ್‌ಲೋಡ್ / ತೆರೆಯಿರಿ' : 'Open / Download PDF'}
                </a>
              </div>
              <iframe
                title={chapter.textbook.bookTitle[lang]}
                src={localPdfUrl}
                className="w-full h-[580px] rounded-2xl border border-[#DCE7DF] bg-[#FAF8F2]"
              />
            </div>
          ) : (
            /* Structured Offline Textbook Page Canvas */
            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 sm:p-10 shadow-sm min-h-[380px] flex flex-col justify-between">
              <div style={{ fontSize: `${zoomPct}%` }} className="space-y-5 transition-all">
                <div className="flex items-center justify-between border-b border-[#DCE7DF] pb-3">
                  <span className="text-xs font-semibold text-[#15803D]">
                    {chapter.textbook.partLabel[lang]}
                  </span>
                  <span className="font-mono-num text-xs text-[#475A4E]">
                    Page {activePage.pageNumber} / {chapter.textbook.pages.length}
                  </span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#17231C]">
                  {activePage.sectionTitle[lang]}
                </h2>

                <div className="space-y-4">
                  {activePage.paragraphs.map((para, i) => (
                    <p key={i} className="text-[1em] text-[#17231C] leading-relaxed">
                      {para[lang]}
                    </p>
                  ))}
                </div>

                {activePage.keyBox && (
                  <div className="bg-[#F0F6F1] border border-[#DCE7DF] rounded-2xl p-4 space-y-1">
                    <div className="font-semibold text-sm text-[#14532D]">
                      {activePage.keyBox.title[lang]}
                    </div>
                    <p className="text-sm text-[#17231C]">{activePage.keyBox.content[lang]}</p>
                  </div>
                )}
              </div>

              {/* Page Navigation & Direct Page Jump */}
              <div className="mt-8 pt-4 border-t border-[#DCE7DF] flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                  disabled={pageIdx === 0}
                  className="min-h-[44px] px-4 rounded-xl border border-[#DCE7DF] text-sm font-medium text-[#17231C] disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{lang === 'kn' ? 'ಹಿಂದಿನ ಪುಟ' : 'Prev Page'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <label htmlFor="page-jump-select" className="text-xs text-[#475A4E]">
                    {lang === 'kn' ? 'ಪುಟ:' : 'Page:'}
                  </label>
                  <select
                    id="page-jump-select"
                    value={pageIdx}
                    onChange={(e) => setPageIdx(Number(e.target.value))}
                    className="min-h-[40px] px-3 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] font-mono-num text-xs font-semibold text-[#14532D] cursor-pointer"
                  >
                    {chapter.textbook.pages.map((p, idx) => (
                      <option key={p.pageNumber} value={idx}>
                        {p.pageNumber} / {chapter.textbook.pages.length}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() =>
                    setPageIdx((i) => Math.min(chapter.textbook.pages.length - 1, i + 1))
                  }
                  disabled={pageIdx === chapter.textbook.pages.length - 1}
                  className="min-h-[44px] px-4 rounded-xl bg-[#14532D] text-white text-sm font-medium disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{lang === 'kn' ? 'ಮುಂದಿನ ಪುಟ' : 'Next Page'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Copyright & Official KTBS Link */}
          <div className="bg-[#FAF8F2] border border-[#DCE7DF] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#475A4E]">{chapter.textbook.copyrightNotice[lang]}</p>
            <a
              href={chapter.textbook.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#14532D] inline-flex items-center gap-1 shrink-0 hover:underline"
            >
              <span>textbooks.karnataka.gov.in</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* CATEGORY C: CHAPTER QUIZ */}
      {category === 'quiz' && (
        <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-6">
          {/* Difficulty Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DCE7DF]">
            <div>
              <h2 className="font-display text-xl font-bold text-[#17231C]">
                {UI_TEXT.quizTab[lang]}
              </h2>
              <p className="text-xs text-[#475A4E]">
                {lang === 'kn'
                  ? 'ತಕ್ಷಣದ ಉತ್ತರ ಪರಿಶೀಲನೆ · ತಪ್ಪುಗಳು ತಪ್ಪುಗಳ ಪುಸ್ತಕದಲ್ಲಿ ಉಳಿಯುತ್ತವೆ'
                  : 'Immediate answer feedback · Wrong answers saved automatically to Mistake Book'}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F0F6F1] rounded-xl">
              {(['mixed', 'easy', 'medium', 'hard'] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => handleResetQuiz(diff)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                    quizDifficulty === diff
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#475A4E] hover:text-[#17231C]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {!quizFinished && currentQ ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs text-[#475A4E] font-mono-num">
                <span>
                  Question {quizIndex + 1} of {effectiveQuiz.length}
                </span>
                <span className="capitalize">{currentQ.difficulty}</span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-[#17231C] leading-snug">
                {currentQ.question[lang]}
              </h3>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const chosen = selectedAnswers[currentQ.id];
                  const answered = chosen !== undefined;
                  const isCorrect = idx === currentQ.correctIndex;
                  const isSelected = idx === chosen;

                  let btnClass =
                    'bg-white border-[#DCE7DF] hover:bg-[#FAF8F2] text-[#17231C]';
                  if (answered) {
                    if (isCorrect) {
                      btnClass = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D] font-semibold';
                    } else if (isSelected && !isCorrect) {
                      btnClass = 'bg-red-50 border-red-400 text-red-900';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectQuizOption(idx)}
                      disabled={answered}
                      className={`w-full min-h-[52px] p-4 rounded-2xl border text-left text-sm sm:text-base flex items-center justify-between gap-3 transition-colors cursor-pointer ${btnClass}`}
                    >
                      <span>{opt[lang]}</span>
                      {answered && isCorrect && (
                        <Check className="w-5 h-5 text-[#15803D] shrink-0" />
                      )}
                      {answered && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedAnswers[currentQ.id] !== undefined && (
                <div className="bg-[#F0F6F1] border border-[#DCE7DF] rounded-2xl p-4 space-y-1.5">
                  <div className="text-xs font-bold text-[#14532D]">
                    {selectedAnswers[currentQ.id] === currentQ.correctIndex
                      ? lang === 'kn' ? 'ಸರಿ ಉತ್ತರ!' : 'Correct Answer!'
                      : lang === 'kn' ? 'ತಪ್ಪು ಉತ್ತರ — ವಿವರಣೆ:' : 'Incorrect — Explanation:'}
                  </div>
                  <p className="text-sm text-[#17231C]">{currentQ.explanation[lang]}</p>
                </div>
              )}

              <div className="flex justify-end pt-2">
                {quizIndex < effectiveQuiz.length - 1 ? (
                  <button
                    onClick={() => setQuizIndex((i) => i + 1)}
                    disabled={selectedAnswers[currentQ.id] === undefined}
                    className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-semibold disabled:opacity-40 inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>{lang === 'kn' ? 'ಮುಂದಿನ ಪ್ರಶ್ನೆ' : 'Next Question'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleFinishQuiz}
                    disabled={selectedAnswers[currentQ.id] === undefined}
                    className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    {lang === 'kn' ? 'ಫಲಿತಾಂಶ ನೋಡಿ' : 'Submit & View Score'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="py-6 text-center space-y-5">
              {(() => {
                const score = effectiveQuiz.filter(
                  (q) => selectedAnswers[q.id] === q.correctIndex
                ).length;
                const pct = Math.round((score / effectiveQuiz.length) * 100);
                return (
                  <>
                    <div className="font-mono-num text-4xl font-bold text-[#14532D]">
                      {score} / {effectiveQuiz.length} ({pct}%)
                    </div>
                    <p className="text-sm text-[#475A4E] max-w-md mx-auto">
                      {pct >= 80
                        ? lang === 'kn'
                          ? 'ಅತ್ಯುತ್ತಮ ಸಾಧನೆ! ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ನೀವು ಉತ್ತಮ ಹಿಡಿತ ಸಾಧಿಸಿದ್ದೀರಿ.'
                          : 'Excellent work! Your attempt has been saved locally to your Weekly Progress.'
                        : lang === 'kn'
                          ? 'ತಪ್ಪಾದ ಪ್ರಶ್ನೆಗಳನ್ನು ನಿಮ್ಮ ತಪ್ಪುಗಳ ಪುಸ್ತಕದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.'
                          : 'Your score is saved locally. Incorrect questions were added to My Mistake Book for revision.'}
                    </p>
                    <button
                      onClick={() => handleResetQuiz()}
                      className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{lang === 'kn' ? 'ಮತ್ತೆ ರಸಪ್ರಶ್ನೆ ಬರೆಯಿರಿ' : 'Retake Quiz'}</span>
                    </button>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {/* CATEGORY D: QUESTION BANK (All 12 Types + Source Tags + Separate Answers) */}
      {category === 'bank' && (
        <div className="space-y-4">
          <div className="bg-white border border-[#DCE7DF] rounded-3xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-[#17231C]">
                  {UI_TEXT.questionBankTab[lang]}
                </h2>
                <p className="text-xs text-[#475A4E]">
                  {lang === 'kn'
                    ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪರೀಕ್ಷಾ ಮಾದರಿಯ ಪ್ರಶ್ನೆಗಳು — ಉತ್ತರಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನೋಡಬಹುದು'
                    : 'Organised by Karnataka State Board pattern · Original Practice vs Board Pattern clearly tagged'}
                </p>
              </div>
              <button
                onClick={() => setShowAllAnswers((s) => !s)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE7DF] bg-[#F0F6F1] text-xs font-semibold text-[#14532D] inline-flex items-center gap-2 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>
                  {showAllAnswers
                    ? lang === 'kn' ? 'ಎಲ್ಲಾ ಉತ್ತರ ಅಡಗಿಸಿ' : 'Hide All Answers'
                    : lang === 'kn' ? 'ಎಲ್ಲಾ ಉತ್ತರ ತೋರಿಸಿ' : 'Show All Answers'}
                </span>
              </button>
            </div>

            {/* Filter Strip */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                onClick={() => setBankFilter('all')}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  bankFilter === 'all'
                    ? 'bg-[#14532D] text-white'
                    : 'bg-[#FAF8F2] text-[#475A4E] border border-[#DCE7DF]'
                }`}
              >
                {lang === 'kn' ? 'ಎಲ್ಲಾ ವಿಧಗಳು' : 'All Types'} ({chapter.questionBank.length})
              </button>
              {ALL_BANK_TYPES.map((typeKey) => {
                const count = chapter.questionBank.filter((q) => q.type === typeKey).length;
                if (count === 0) return null;
                return (
                  <button
                    key={typeKey}
                    onClick={() => setBankFilter(typeKey)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      bankFilter === typeKey
                        ? 'bg-[#14532D] text-white'
                        : 'bg-[#FAF8F2] text-[#475A4E] border border-[#DCE7DF]'
                    }`}
                  >
                    {QUESTION_BANK_TYPE_LABELS[typeKey][lang]} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            {filteredBank.map((item, idx) => {
              const isOpen = showAllAnswers || Boolean(revealedBankIds[item.id]);
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#DCE7DF] rounded-2xl p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475A4E]">
                    <span>
                      Q{idx + 1} · {QUESTION_BANK_TYPE_LABELS[item.type][lang]} ·{' '}
                      <strong className="font-mono-num text-[#14532D]">
                        {item.marks} {item.marks === 1 ? 'Mark' : 'Marks'}
                      </strong>
                    </span>
                    <span className="font-medium text-[#15803D]">
                      {item.sourceTag === 'board_pattern'
                        ? lang === 'kn' ? 'ಬೋರ್ಡ್ ಪರೀಕ್ಷಾ ಮಾದರಿ' : 'Official Board Pattern'
                        : lang === 'kn' ? 'ಮೂಲ ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆ' : 'Original Practice'}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-[#17231C] leading-relaxed">
                    {item.question[lang]}
                  </p>

                  {item.matchPairs && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-[#FAF8F2] p-3 rounded-xl border border-[#DCE7DF] text-xs">
                      {item.matchPairs.map((pair, pIdx) => (
                        <React.Fragment key={pIdx}>
                          <div className="font-semibold text-[#17231C]">
                            {pIdx + 1}. {pair.left[lang]}
                          </div>
                          <div className="text-[#475A4E]">— {pair.right[lang]}</div>
                        </React.Fragment>
                      ))}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      onClick={() =>
                        setRevealedBankIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#F0F6F1] hover:bg-[#DCFCE7] text-xs font-semibold text-[#14532D] cursor-pointer"
                    >
                      {isOpen
                        ? lang === 'kn' ? 'ಉತ್ತರ ಮರೆಮಾಡಿ' : 'Hide Answer & Explanation'
                        : lang === 'kn' ? 'ಉತ್ತರ ಮತ್ತು ವಿವರಣೆ ನೋಡಿ' : 'View Answer & Explanation'}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="bg-[#FAF8F2] border border-[#DCE7DF] rounded-xl p-4 space-y-1.5">
                      <div className="text-xs font-bold text-[#14532D]">
                        {lang === 'kn' ? 'ಮಾದರಿ ಉತ್ತರ:' : 'Answer:'}
                      </div>
                      <p className="text-sm text-[#17231C] leading-relaxed">{item.answer[lang]}</p>
                      <p className="text-xs text-[#475A4E] pt-1">
                        {lang === 'kn' ? 'ವಿವರಣೆ: ' : 'Explanation: '}
                        {item.explanation[lang]}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
