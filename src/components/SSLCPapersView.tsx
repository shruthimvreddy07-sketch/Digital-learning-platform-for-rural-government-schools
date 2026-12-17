import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Play,
  RotateCcw,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { SSLCMockAttempt, SSLCPaper, StudentProfile, SubjectKey } from '../types/syllabus';
import { KSEAB_OFFICIAL_URL, SSLC_PAPERS } from '../data/sslcPapers';
import { SUBJECT_LABELS, UI_TEXT } from '../data/uiTranslations';

interface SSLCPapersViewProps {
  profile: StudentProfile;
  onToggleBookmarkPaper: (paperId: string) => void;
  onToggleSavePaperOffline: (paperId: string) => void;
  onSaveMockAttempt: (attempt: Omit<SSLCMockAttempt, 'id' | 'timestamp'>) => void;
}

const SSLC_SUBJECTS: SubjectKey[] = [
  'mathematics',
  'science',
  'social_science',
  'kannada_first',
  'english_second',
  'hindi_third',
];

export const SSLCPapersView: React.FC<SSLCPapersViewProps> = ({
  profile,
  onToggleBookmarkPaper,
  onToggleSavePaperOffline,
  onSaveMockAttempt,
}) => {
  const lang = profile.language;
  const [selectedSubject, setSelectedSubject] = useState<SubjectKey | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [activePaper, setActivePaper] = useState<SSLCPaper | null>(null);
  const [mode, setMode] = useState<'viewer' | 'practice'>('viewer');

  // Viewer state
  const [pageIdx, setPageIdx] = useState(0);
  const [zoomPct, setZoomPct] = useState(100);
  const [showAnswerKeys, setShowAnswerKeys] = useState(false);

  // Practice Exam Mode state
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});
  const [practiceNotes, setPracticeNotes] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);

  const years = Array.from(new Set(SSLC_PAPERS.map((p) => p.year))).sort((a, b) => b - a);

  const filteredPapers = SSLC_PAPERS.filter((p) => {
    if (selectedSubject !== 'all' && p.subjectKey !== selectedSubject) return false;
    if (selectedYear !== 'all' && p.year !== selectedYear) return false;
    return true;
  });

  // Countdown timer during practice mode
  useEffect(() => {
    if (mode !== 'practice' || !activePaper || examSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, activePaper, examSubmitted]);

  const formatTimer = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const openPaper = (paper: SSLCPaper, openMode: 'viewer' | 'practice') => {
    setActivePaper(paper);
    setMode(openMode);
    setPageIdx(0);
    setShowAnswerKeys(false);
    setPracticeIdx(0);
    setPracticeAnswers({});
    setPracticeNotes({});
    setSecondsLeft(paper.durationMinutes * 60);
    setExamSubmitted(false);
  };

  const examTypeLabel = (type: SSLCPaper['examType']) => {
    if (type === 'annual') return lang === 'kn' ? 'ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ' : 'Annual Exam';
    if (type === 'supplementary') return lang === 'kn' ? 'ಪೂರಕ ಪರೀಕ್ಷೆ' : 'Supplementary Exam';
    return lang === 'kn' ? 'ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ' : 'KSEAB Model Paper';
  };

  if (activePaper) {
    const allItems = activePaper.pages.flatMap((p) => p.items);
    const currentPracticeItem = allItems[practiceIdx];
    const currentPage = activePaper.pages[pageIdx] ?? activePaper.pages[0];
    const isBookmarked = profile.bookmarkedPaperIds.includes(activePaper.id);
    const isSavedOffline = profile.savedOfflinePaperIds.includes(activePaper.id);

    const handleSubmitPractice = () => {
      const objectiveItems = allItems.filter((i) => i.isObjective);
      const objScore = objectiveItems.filter(
        (i) => practiceAnswers[i.id] === i.correctOptionIndex
      ).length;
      const attempted =
        Object.keys(practiceAnswers).length +
        Object.values(practiceNotes).filter((v) => v.trim().length > 0).length;
      const spent = activePaper.durationMinutes * 60 - secondsLeft;
      setExamSubmitted(true);
      onSaveMockAttempt({
        paperId: activePaper.id,
        subjectKey: activePaper.subjectKey,
        objectiveScore: objScore,
        objectiveTotal: objectiveItems.length,
        attemptedCount: attempted,
        totalQuestions: allItems.length,
        timeSpentSeconds: Math.max(10, spent),
      });
    };

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-12 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setActivePaper(null)}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#475A4E] hover:text-[#14532D] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'kn' ? 'SSLC ಪತ್ರಿಕೆಗಳ ಪಟ್ಟಿಗೆ' : 'Back to SSLC Papers'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openPaper(activePaper, mode === 'viewer' ? 'practice' : 'viewer')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>
                {mode === 'viewer'
                  ? lang === 'kn' ? 'ಅಣಕು ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ' : 'Start Mock Practice Mode'
                  : lang === 'kn' ? 'ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ವೀಕ್ಷಣೆ' : 'Switch to Paper Viewer'}
              </span>
            </button>
          </div>
        </div>

        {/* Paper Title & Actions */}
        <div className="bg-white border border-[#DCE7DF] rounded-3xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#15803D] font-medium">
            <span>
              {examTypeLabel(activePaper.examType)} · {activePaper.year} ·{' '}
              {SUBJECT_LABELS[activePaper.subjectKey][lang]}
            </span>
            <span className="font-mono-num">
              {activePaper.maxMarks} Marks · {activePaper.durationMinutes} min
            </span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[#17231C]">
            {activePaper.title[lang]}
          </h1>
          <p className="text-xs text-[#475A4E]">{activePaper.verifiedNote[lang]}</p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              onClick={() => onToggleSavePaperOffline(activePaper.id)}
              className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                isSavedOffline
                  ? 'bg-[#14532D] border-[#14532D] text-white'
                  : 'bg-[#FAF8F2] border-[#DCE7DF] text-[#14532D]'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isSavedOffline ? 'Saved Offline' : `Save Offline (${activePaper.storageSizeKb}KB)`}</span>
            </button>

            <button
              onClick={() => onToggleBookmarkPaper(activePaper.id)}
              className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                isBookmarked
                  ? 'bg-[#F0F6F1] border-[#14532D] text-[#14532D]'
                  : 'bg-white border-[#DCE7DF] text-[#475A4E]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark Paper'}</span>
            </button>

            <a
              href={activePaper.officialSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-3.5 rounded-xl border border-[#DCE7DF] bg-white text-xs font-semibold text-[#14532D] inline-flex items-center gap-1.5"
            >
              <span>KSEAB Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* VIEWER MODE */}
        {mode === 'viewer' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#DCE7DF] rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoomPct((z) => Math.max(85, z - 15))}
                  className="min-h-[40px] min-w-[40px] rounded-xl border border-[#DCE7DF] flex items-center justify-center cursor-pointer"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="font-mono-num text-xs font-semibold text-[#14532D]">{zoomPct}%</span>
                <button
                  onClick={() => setZoomPct((z) => Math.min(145, z + 15))}
                  className="min-h-[40px] min-w-[40px] rounded-xl border border-[#DCE7DF] flex items-center justify-center cursor-pointer"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => setShowAnswerKeys((s) => !s)}
                className="min-h-[40px] px-4 rounded-xl bg-[#F0F6F1] text-xs font-semibold text-[#14532D] inline-flex items-center gap-2 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>
                  {showAnswerKeys
                    ? lang === 'kn' ? 'ಉತ್ತರ ಕೀಲಿ ಅಡಗಿಸಿ' : 'Hide Answer Keys & Marking Scheme'
                    : lang === 'kn' ? 'ಉತ್ತರ ಕೀಲಿ ಮತ್ತು ಮೌಲ್ಯಮಾಪನ' : 'Show Answer Keys & Marking Scheme'}
                </span>
              </button>
            </div>

            <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#DCE7DF] pb-3">
                <h2 className="font-display text-lg font-bold text-[#14532D]">
                  {currentPage.sectionLabel[lang]}
                </h2>
                <span className="font-mono-num text-xs text-[#475A4E]">
                  Page {currentPage.pageNumber} / {activePaper.pages.length}
                </span>
              </div>

              <div style={{ fontSize: `${zoomPct}%` }} className="space-y-5">
                {currentPage.items.map((item) => (
                  <div key={item.id} className="pb-5 border-b border-[#DCE7DF] last:border-b-0 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#475A4E]">
                      <span>{item.section}</span>
                      <span className="font-mono-num font-semibold text-[#14532D]">
                        [{item.marks} {item.marks === 1 ? 'Mark' : 'Marks'}]
                      </span>
                    </div>
                    <p className="text-[1em] font-medium text-[#17231C] leading-relaxed">
                      <strong>Q{item.questionNumber}.</strong> {item.question[lang]}
                    </p>
                    {item.options && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#475A4E]">
                        {item.options.map((opt, idx) => (
                          <div key={idx} className="px-3 py-2 rounded-xl bg-[#FAF8F2] border border-[#DCE7DF]">
                            ({String.fromCharCode(65 + idx)}) {opt[lang]}
                          </div>
                        ))}
                      </div>
                    )}

                    {showAnswerKeys && (
                      <div className="bg-[#F0F6F1] border border-[#DCE7DF] rounded-2xl p-4 space-y-1.5 text-sm">
                        <div className="text-xs font-bold text-[#14532D]">
                          {lang === 'kn' ? 'ಮಾದರಿ ಉತ್ತರ:' : 'Model Answer:'}
                        </div>
                        <p className="text-[#17231C] whitespace-pre-line">{item.modelAnswer[lang]}</p>
                        <p className="text-xs text-[#475A4E] pt-1">
                          <strong>{lang === 'kn' ? 'ಅಂಕ ಹಂಚಿಕೆ: ' : 'Marking Guidance: '}</strong>
                          {item.markingGuidance[lang]}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3">
                <button
                  onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                  disabled={pageIdx === 0}
                  className="min-h-[44px] px-4 rounded-xl border border-[#DCE7DF] text-xs font-semibold disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev Page</span>
                </button>
                <button
                  onClick={() => setPageIdx((i) => Math.min(activePaper.pages.length - 1, i + 1))}
                  disabled={pageIdx === activePaper.pages.length - 1}
                  className="min-h-[44px] px-4 rounded-xl bg-[#14532D] text-white text-xs font-semibold disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Next Page</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TIMED MOCK PRACTICE MODE */}
        {mode === 'practice' && (
          <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DCE7DF]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#14532D] font-mono-num">
                <Clock className="w-4 h-4" />
                <span>{formatTimer(secondsLeft)}</span>
              </div>

              {/* Question Navigation Dots */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {allItems.map((it, idx) => {
                  const answered =
                    practiceAnswers[it.id] !== undefined ||
                    Boolean(practiceNotes[it.id]?.trim());
                  return (
                    <button
                      key={it.id}
                      onClick={() => setPracticeIdx(idx)}
                      className={`w-9 h-9 rounded-lg text-xs font-mono-num font-bold cursor-pointer border ${
                        practiceIdx === idx
                          ? 'bg-[#14532D] border-[#14532D] text-white'
                          : answered
                            ? 'bg-[#DCFCE7] border-[#15803D] text-[#14532D]'
                            : 'bg-[#FAF8F2] border-[#DCE7DF] text-[#475A4E]'
                      }`}
                    >
                      {it.questionNumber}
                    </button>
                  );
                })}
              </div>
            </div>

            {!examSubmitted && currentPracticeItem ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#475A4E]">
                  <span>{currentPracticeItem.section}</span>
                  <span className="font-mono-num font-semibold text-[#14532D]">
                    {currentPracticeItem.marks} {currentPracticeItem.marks === 1 ? 'Mark' : 'Marks'}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#17231C]">
                  Q{currentPracticeItem.questionNumber}. {currentPracticeItem.question[lang]}
                </h3>

                {currentPracticeItem.isObjective && currentPracticeItem.options ? (
                  <div className="space-y-2">
                    {currentPracticeItem.options.map((opt, oIdx) => {
                      const chosen = practiceAnswers[currentPracticeItem.id] === oIdx;
                      return (
                        <button
                          key={oIdx}
                          onClick={() =>
                            setPracticeAnswers((prev) => ({
                              ...prev,
                              [currentPracticeItem.id]: oIdx,
                            }))
                          }
                          className={`w-full min-h-[48px] p-3.5 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                            chosen
                              ? 'bg-[#F0F6F1] border-[#14532D] font-semibold text-[#14532D]'
                              : 'bg-white border-[#DCE7DF] hover:bg-[#FAF8F2]'
                          }`}
                        >
                          ({String.fromCharCode(65 + oIdx)}) {opt[lang]}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-[#475A4E] mb-1.5">
                      {lang === 'kn'
                        ? 'ನಿಮ್ಮ ಉತ್ತರ ಅಥವಾ ಮುಖ್ಯ ಹಂತಗಳನ್ನು ಬರೆಯಿರಿ:'
                        : 'Write your answer steps / key points for self-review:'}
                    </label>
                    <textarea
                      rows={5}
                      value={practiceNotes[currentPracticeItem.id] ?? ''}
                      onChange={(e) =>
                        setPracticeNotes((prev) => ({
                          ...prev,
                          [currentPracticeItem.id]: e.target.value,
                        }))
                      }
                      placeholder={
                        lang === 'kn' ? 'ಉತ್ತರ ಇಲ್ಲಿ ಬರೆಯಿರಿ...' : 'Type your working steps here...'
                      }
                      className="w-full p-3.5 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] text-sm text-[#17231C] focus:outline-none focus:border-[#14532D]"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between pt-3">
                  <button
                    onClick={() => setPracticeIdx((i) => Math.max(0, i - 1))}
                    disabled={practiceIdx === 0}
                    className="min-h-[44px] px-4 rounded-xl border border-[#DCE7DF] text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>

                  {practiceIdx < allItems.length - 1 ? (
                    <button
                      onClick={() => setPracticeIdx((i) => i + 1)}
                      className="min-h-[44px] px-5 rounded-xl bg-[#14532D] text-white text-xs font-semibold cursor-pointer"
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitPractice}
                      className="min-h-[44px] px-6 rounded-xl bg-[#14532D] text-white text-xs font-semibold cursor-pointer"
                    >
                      Submit Mock Examination
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {(() => {
                  const objItems = allItems.filter((i) => i.isObjective);
                  const objScore = objItems.filter(
                    (i) => practiceAnswers[i.id] === i.correctOptionIndex
                  ).length;
                  return (
                    <>
                      <div className="bg-[#F0F6F1] border border-[#DCE7DF] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="text-xs font-semibold text-[#15803D]">
                            Mock Examination Report
                          </div>
                          <div className="font-mono-num text-2xl font-bold text-[#14532D] mt-1">
                            Objective Score: {objScore} / {objItems.length}
                          </div>
                        </div>
                        <button
                          onClick={() => openPaper(activePaper, 'practice')}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Retake Paper</span>
                        </button>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-display text-lg font-bold text-[#17231C]">
                          Answer Review & Model Solutions
                        </h3>
                        {allItems.map((it) => {
                          const userAns = practiceAnswers[it.id];
                          const isCorrect = it.isObjective && userAns === it.correctOptionIndex;
                          return (
                            <div
                              key={it.id}
                              className="p-4 rounded-2xl border border-[#DCE7DF] bg-[#FAF8F2] space-y-2"
                            >
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-semibold text-[#17231C]">
                                  Q{it.questionNumber} ({it.marks}m)
                                </span>
                                {it.isObjective && (
                                  <span
                                    className={`inline-flex items-center gap-1 font-semibold ${
                                      isCorrect ? 'text-[#15803D]' : 'text-red-700'
                                    }`}
                                  >
                                    {isCorrect ? (
                                      <>
                                        <Check className="w-3.5 h-3.5" /> Correct
                                      </>
                                    ) : (
                                      <>
                                        <XCircle className="w-3.5 h-3.5" /> Review
                                      </>
                                    )}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm font-medium text-[#17231C]">
                                {it.question[lang]}
                              </p>
                              <div className="text-xs text-[#14532D] bg-white p-3 rounded-xl border border-[#DCE7DF]">
                                <strong>Model Answer: </strong>
                                {it.modelAnswer[lang]}
                                <div className="text-[#475A4E] mt-1">
                                  <strong>Marking: </strong>
                                  {it.markingGuidance[lang]}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12 space-y-6">
      <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#15803D] mb-1">
            {lang === 'kn' ? '10ನೇ ತರಗತಿ SSLC ವಿಶೇಷ ವಿಭಾಗ' : 'Class 10 Exclusive · KSEAB SSLC'}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C]">
            {UI_TEXT.sslcBannerTitle[lang]}
          </h1>
          <p className="text-sm text-[#475A4E] mt-1">{UI_TEXT.sslcBannerDesc[lang]}</p>
        </div>

        <a
          href={KSEAB_OFFICIAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] hover:bg-[#F0F6F1] text-xs font-semibold text-[#14532D] inline-flex items-center gap-2 shrink-0"
        >
          <span>kseab.karnataka.gov.in</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Filters: Subject & Year */}
      <div className="bg-white border border-[#DCE7DF] rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedSubject('all')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              selectedSubject === 'all'
                ? 'bg-[#14532D] text-white'
                : 'bg-[#FAF8F2] text-[#475A4E] border border-[#DCE7DF]'
            }`}
          >
            {lang === 'kn' ? 'ಎಲ್ಲಾ ವಿಷಯಗಳು' : 'All Subjects'}
          </button>
          {SSLC_SUBJECTS.map((sk) => (
            <button
              key={sk}
              onClick={() => setSelectedSubject(sk)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                selectedSubject === sk
                  ? 'bg-[#14532D] text-white'
                  : 'bg-[#FAF8F2] text-[#475A4E] border border-[#DCE7DF]'
              }`}
            >
              {SUBJECT_LABELS[sk][lang]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#475A4E]">{lang === 'kn' ? 'ವರ್ಷ:' : 'Year:'}</span>
          <button
            onClick={() => setSelectedYear('all')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              selectedYear === 'all' ? 'bg-[#F0F6F1] text-[#14532D]' : 'text-[#475A4E]'
            }`}
          >
            All
          </button>
          {years.map((y) => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-3 py-1 rounded-lg text-xs font-mono-num font-semibold cursor-pointer ${
                selectedYear === y ? 'bg-[#F0F6F1] text-[#14532D]' : 'text-[#475A4E]'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* Papers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPapers.map((paper) => {
          const isSaved = profile.savedOfflinePaperIds.includes(paper.id);
          const isBookmarked = profile.bookmarkedPaperIds.includes(paper.id);
          return (
            <div
              key={paper.id}
              className="bg-white border border-[#DCE7DF] rounded-3xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#15803D] font-medium">
                  <span>
                    {examTypeLabel(paper.examType)} · {paper.year}
                  </span>
                  <span className="font-mono-num text-[#475A4E]">
                    {paper.maxMarks} Marks {isSaved ? '· Saved Offline' : ''}
                    {isBookmarked ? ' · Bookmarked' : ''}
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#17231C]">
                  {paper.title[lang]}
                </h2>
                <p className="text-xs text-[#475A4E]">{paper.verifiedNote[lang]}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#DCE7DF]">
                <button
                  onClick={() => openPaper(paper, 'viewer')}
                  className="flex-1 min-h-[44px] px-4 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] hover:bg-[#F0F6F1] text-xs font-semibold text-[#14532D] cursor-pointer"
                >
                  {lang === 'kn' ? 'ಪತ್ರಿಕೆ ಮತ್ತು ಉತ್ತರ ಕೀಲಿ' : 'Read Paper & Keys'}
                </button>
                <button
                  onClick={() => openPaper(paper, 'practice')}
                  className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{lang === 'kn' ? 'ಅಣಕು ಪರೀಕ್ಷೆ' : 'Timed Mock Exam'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
