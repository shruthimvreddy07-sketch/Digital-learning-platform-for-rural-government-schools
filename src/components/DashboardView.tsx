import React from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Calculator,
  Clock,
  FileText,
  Flame,
  FlaskConical,
  Globe2,
  Languages,
  Sparkles,
  Timer,
} from 'lucide-react';
import {
  ChapterData,
  StudentProfile,
  SubjectInfo,
  SubjectKey,
} from '../types/syllabus';
import { SUBJECT_LABELS, UI_TEXT } from '../data/uiTranslations';
import { calculateStudyStreak, getOffsetDateISO } from '../services/offlineDb';

interface DashboardViewProps {
  profile: StudentProfile;
  subjects: SubjectInfo[];
  allChapters: ChapterData[];
  onSelectSubject: (subjectKey: SubjectKey) => void;
  onOpenChapter: (chapter: ChapterData, initialCategory?: 'notes' | 'textbook' | 'quiz' | 'bank') => void;
  onNavigateTab: (tab: 'progress' | 'revision' | 'mistakes' | 'sslc_papers' | 'settings') => void;
  onOpenExamPractice: () => void;
}

const SUBJECT_ICON_MAP: Record<SubjectKey, React.ReactNode> = {
  mathematics: <Calculator className="w-6 h-6 text-[#14532D]" />,
  science: <FlaskConical className="w-6 h-6 text-[#14532D]" />,
  social_science: <Globe2 className="w-6 h-6 text-[#14532D]" />,
  kannada_first: <BookOpen className="w-6 h-6 text-[#14532D]" />,
  english_second: <Languages className="w-6 h-6 text-[#14532D]" />,
  hindi_third: <Languages className="w-6 h-6 text-[#14532D]" />,
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  subjects,
  allChapters,
  onSelectSubject,
  onOpenChapter,
  onNavigateTab,
  onOpenExamPractice,
}) => {
  const lang = profile.language;
  const streak = calculateStudyStreak(profile.studyDates);

  // Weekly calculation (last 7 days)
  const last7Dates = new Set(Array.from({ length: 7 }, (_, i) => getOffsetDateISO(i)));
  const weeklyMinutes = profile.studyLogs
    .filter((l) => last7Dates.has(l.dateISO))
    .reduce((sum, l) => sum + l.minutes, 0);

  const completedInClass = allChapters.filter((ch) =>
    profile.completedChapterIds.includes(ch.id)
  ).length;
  const totalInClass = allChapters.length || 1;
  const completionPct = Math.round((completedInClass / totalInClass) * 100);

  const recentChapters = profile.recentChapterIds
    .map((id) => allChapters.find((c) => c.id === id))
    .filter((c): c is ChapterData => Boolean(c));

  const continueChapter = recentChapters[0] ?? allChapters[0];
  const unmasteredMistakes = profile.mistakes.filter((m) => !m.mastered).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12 space-y-8">
      {/* Top Student Overview Strip */}
      <section className="bg-white border border-[#DCE7DF] rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#15803D]">
            <span>{UI_TEXT.classLabel(profile.classLevel, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'kn' ? 'ಕನ್ನಡ ಮಾಧ್ಯಮ' : 'English Medium'}</span>
            <span aria-hidden="true">·</span>
            <span>{UI_TEXT.offlineReady[lang]}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C]">
            {lang === 'kn'
              ? `ನಮಸ್ಕಾರ, ${profile.name}`
              : `Welcome back, ${profile.name}`}
          </h1>
          <p className="text-sm text-[#475A4E] max-w-2xl">
            {lang === 'kn'
              ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪಠ್ಯಕ್ರಮದ ಸಂಪೂರ್ಣ ಅಧ್ಯಾಯವಾರು ಟಿಪ್ಪಣಿಗಳು, ಪಠ್ಯಪುಸ್ತಕಗಳು, ರಸಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಪ್ರಶ್ನೋತ್ತರ ಬ್ಯಾಂಕ್.'
              : 'Karnataka State Board chapter-wise study notes, textbooks, quizzes, and question banks ready offline.'}
          </p>
        </div>

        {/* 3 Clean Key Metrics */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
          <div className="bg-[#F0F6F1] rounded-2xl p-4 min-w-[100px]">
            <div className="flex items-center gap-1.5 text-xs text-[#475A4E] mb-1">
              <Flame className="w-4 h-4 text-[#14532D]" />
              <span>{UI_TEXT.studyStreak[lang]}</span>
            </div>
            <div className="font-mono-num text-xl sm:text-2xl font-bold text-[#14532D]">
              {streak} {UI_TEXT.days[lang]}
            </div>
          </div>

          <div className="bg-[#F0F6F1] rounded-2xl p-4 min-w-[100px]">
            <div className="flex items-center gap-1.5 text-xs text-[#475A4E] mb-1">
              <Clock className="w-4 h-4 text-[#14532D]" />
              <span>{lang === 'kn' ? 'ಈ ವಾರ' : 'This Week'}</span>
            </div>
            <div className="font-mono-num text-xl sm:text-2xl font-bold text-[#14532D]">
              {weeklyMinutes}m
            </div>
          </div>

          <div className="bg-[#F0F6F1] rounded-2xl p-4 min-w-[100px]">
            <div className="flex items-center gap-1.5 text-xs text-[#475A4E] mb-1">
              <Award className="w-4 h-4 text-[#14532D]" />
              <span>{lang === 'kn' ? 'ಪ್ರಗತಿ' : 'Progress'}</span>
            </div>
            <div className="font-mono-num text-xl sm:text-2xl font-bold text-[#14532D]">
              {completionPct}%
            </div>
          </div>
        </div>
      </section>

      {/* CLASS 10 EXCLUSIVE: Previous Year Question Papers – SSLC Shortcut directly on dashboard */}
      {profile.classLevel === 10 && (
        <section className="bg-[#14532D] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-[#DCFCE7]">
              {lang === 'kn'
                ? '10ನೇ ತರಗತಿ ವಿಶೇಷ ವಿಭಾಗ · KSEAB SSLC ಪರೀಕ್ಷಾ ಸಿದ್ಧತೆ'
                : 'Class 10 Exclusive · KSEAB SSLC Board Preparation'}
            </div>
            <h2 className="font-display text-2xl font-bold">
              {UI_TEXT.sslcBannerTitle[lang]}
            </h2>
            <p className="text-sm text-[#DCFCE7]/90 leading-relaxed">
              {UI_TEXT.sslcBannerDesc[lang]}
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('sslc_papers')}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-white text-[#14532D] hover:bg-[#FAF8F2] font-semibold text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>
              {lang === 'kn' ? 'SSLC ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ತೆರೆಯಿರಿ' : 'Open SSLC Papers & Mock Exam'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* Continue Learning + Quick Tools */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Continue Learning */}
        {continueChapter && (
          <div className="lg:col-span-7 bg-white border border-[#DCE7DF] rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-[#15803D] mb-2">
                {UI_TEXT.continueLearning[lang]} · {SUBJECT_LABELS[continueChapter.subjectKey][lang]}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#17231C] mb-2">
                {continueChapter.number}. {continueChapter.title[lang]}
              </h2>
              <p className="text-sm text-[#475A4E] line-clamp-2 mb-6">
                {continueChapter.notes.introduction[lang]}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCE7DF]">
              <span className="text-xs text-[#475A4E] font-mono-num">
                {continueChapter.estimatedMinutes} min · {continueChapter.quiz.length} Quiz MCQs · {continueChapter.questionBank.length} Bank Qs
              </span>
              <button
                onClick={() => onOpenChapter(continueChapter)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{lang === 'kn' ? 'ಅಧ್ಯಾಯ ತೆರೆಯಿರಿ' : 'Open Chapter'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {continueChapter && (
              <div className="mt-3 pt-3 border-t border-[#DCE7DF]/60 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    { cat: 'notes', label: UI_TEXT.studyNotesTab[lang] },
                    { cat: 'textbook', label: UI_TEXT.textbookTab[lang] },
                    { cat: 'quiz', label: UI_TEXT.quizTab[lang] },
                    { cat: 'bank', label: UI_TEXT.questionBankTab[lang] },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.cat}
                    onClick={() => onOpenChapter(continueChapter, item.cat)}
                    className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-[#F0F6F1] hover:bg-[#DCFCE7] text-xs font-semibold text-[#14532D] truncate transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Quick Tools Grid (Weekly Progress, Smart Revision, Mistake Book, Exam Practice) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          <button
            onClick={() => onNavigateTab('progress')}
            className="min-h-[116px] bg-white border border-[#DCE7DF] hover:border-[#14532D] rounded-2xl p-4 text-left flex flex-col justify-between transition-colors cursor-pointer"
          >
            <BarChart3 className="w-5 h-5 text-[#14532D]" />
            <div>
              <span className="font-display text-sm font-bold text-[#17231C] block">
                {UI_TEXT.weeklyProgress[lang]}
              </span>
              <span className="text-xs text-[#475A4E] font-mono-num">
                {completedInClass}/{totalInClass} {lang === 'kn' ? 'ಪೂರ್ಣ' : 'done'}
              </span>
            </div>
          </button>

          <button
            onClick={() => onNavigateTab('revision')}
            className="min-h-[116px] bg-white border border-[#DCE7DF] hover:border-[#14532D] rounded-2xl p-4 text-left flex flex-col justify-between transition-colors cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-[#14532D]" />
            <div>
              <span className="font-display text-sm font-bold text-[#17231C] block">
                {UI_TEXT.smartRevision[lang]}
              </span>
              <span className="text-xs text-[#475A4E]">
                {lang === 'kn' ? 'ದುರ್ಬಲ ಅಧ್ಯಾಯ ಅಭ್ಯಾಸ' : 'Targeted chapters'}
              </span>
            </div>
          </button>

          <button
            onClick={() => onNavigateTab('mistakes')}
            className="min-h-[116px] bg-white border border-[#DCE7DF] hover:border-[#14532D] rounded-2xl p-4 text-left flex flex-col justify-between transition-colors cursor-pointer"
          >
            <BookMarked className="w-5 h-5 text-[#14532D]" />
            <div>
              <span className="font-display text-sm font-bold text-[#17231C] block">
                {UI_TEXT.mistakes[lang]}
              </span>
              <span className="text-xs text-[#475A4E] font-mono-num">
                {unmasteredMistakes} {lang === 'kn' ? 'ಪುನರಾವರ್ತನೆಗೆ' : 'to retry'}
              </span>
            </div>
          </button>

          <button
            onClick={onOpenExamPractice}
            className="min-h-[116px] bg-white border border-[#DCE7DF] hover:border-[#14532D] rounded-2xl p-4 text-left flex flex-col justify-between transition-colors cursor-pointer"
          >
            <Timer className="w-5 h-5 text-[#14532D]" />
            <div>
              <span className="font-display text-sm font-bold text-[#17231C] block">
                {UI_TEXT.examPractice[lang]}
              </span>
              <span className="text-xs text-[#475A4E]">
                {lang === 'kn' ? 'ಸಮಯಬದ್ಧ ಮಾದರಿ ಪರೀಕ್ಷೆ' : 'Timed mock test'}
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Subject Cards Grid (Equal Priority Across Classes 8, 9, 10) */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#17231C]">
            {lang === 'kn'
              ? `${profile.classLevel}ನೇ ತರಗತಿ ವಿಷಯಗಳು`
              : `Class ${profile.classLevel} Subjects`}
          </h2>
          <span className="text-xs text-[#475A4E]">
            {lang === 'kn' ? 'KTBS ಅಧಿಕೃತ ಪಠ್ಯಕ್ರಮ' : 'Official KTBS Syllabus'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => {
            const total = subject.chapters.length;
            const done = subject.chapters.filter((ch) =>
              profile.completedChapterIds.includes(ch.id)
            ).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <button
                key={subject.key}
                onClick={() => onSelectSubject(subject.key)}
                className="bg-white border border-[#DCE7DF] hover:border-[#14532D] rounded-2xl p-5 text-left flex flex-col justify-between gap-4 transition-colors cursor-pointer min-h-[152px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#F0F6F1] flex items-center justify-center shrink-0">
                    {SUBJECT_ICON_MAP[subject.key]}
                  </div>
                  <span className="text-xs text-[#475A4E] font-mono-num">
                    {total} {lang === 'kn' ? 'ಅಧ್ಯಾಯಗಳು' : 'Chapters'}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-[#17231C]">
                    {subject.title[lang]}
                  </h3>
                  <p className="text-xs text-[#475A4E] mt-0.5 truncate">
                    {subject.textbookName[lang]}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#475A4E] font-mono-num">
                    <span>{done}/{total} {lang === 'kn' ? 'ಪೂರ್ಣ' : 'completed'}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#F0F6F1] overflow-hidden">
                    <div
                      className="h-full bg-[#14532D] rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recently Studied Chapters */}
      {recentChapters.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#17231C]">
            {UI_TEXT.recentChapters[lang]}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {recentChapters.slice(0, 3).map((ch) => (
              <button
                key={ch.id}
                onClick={() => onOpenChapter(ch)}
                className="bg-white border border-[#DCE7DF] hover:border-[#14532D] rounded-2xl p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer min-h-[68px]"
              >
                <div className="min-w-0">
                  <span className="text-xs text-[#15803D] block">
                    {SUBJECT_LABELS[ch.subjectKey][lang]} · Ch. {ch.number}
                  </span>
                  <span className="font-semibold text-sm text-[#17231C] truncate block">
                    {ch.title[lang]}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#475A4E] shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
