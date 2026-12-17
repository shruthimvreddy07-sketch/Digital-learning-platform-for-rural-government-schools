import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  TrendingUp,
} from 'lucide-react';
import { ChapterData, StudentProfile, SubjectInfo } from '../types/syllabus';
import { SUBJECT_LABELS, UI_TEXT } from '../data/uiTranslations';
import { calculateStudyStreak, getOffsetDateISO } from '../services/offlineDb';

interface WeeklyProgressViewProps {
  profile: StudentProfile;
  subjects: SubjectInfo[];
  allChapters: ChapterData[];
  onOpenChapter: (chapter: ChapterData) => void;
}

export const WeeklyProgressView: React.FC<WeeklyProgressViewProps> = ({
  profile,
  subjects,
  allChapters,
  onOpenChapter,
}) => {
  const lang = profile.language;
  const streak = calculateStudyStreak(profile.studyDates);

  const thisWeekDates = new Set(Array.from({ length: 7 }, (_, i) => getOffsetDateISO(i)));
  const prevWeekDates = new Set(Array.from({ length: 7 }, (_, i) => getOffsetDateISO(i + 7)));

  const thisWeekLogs = profile.studyLogs.filter((l) => thisWeekDates.has(l.dateISO));
  const prevWeekLogs = profile.studyLogs.filter((l) => prevWeekDates.has(l.dateISO));

  const totalStudyMinutes = thisWeekLogs.reduce((s, l) => s + l.minutes, 0);
  const prevStudyMinutes = prevWeekLogs.reduce((s, l) => s + l.minutes, 0);

  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const thisWeekQuizzes = profile.quizAttempts.filter((a) => now - a.timestamp <= weekMs);
  const prevWeekQuizzes = profile.quizAttempts.filter(
    (a) => now - a.timestamp > weekMs && now - a.timestamp <= 2 * weekMs
  );

  const avgQuizScore = thisWeekQuizzes.length
    ? Math.round(thisWeekQuizzes.reduce((s, a) => s + a.percentage, 0) / thisWeekQuizzes.length)
    : 0;
  const prevAvgScore = prevWeekQuizzes.length
    ? Math.round(prevWeekQuizzes.reduce((s, a) => s + a.percentage, 0) / prevWeekQuizzes.length)
    : 0;

  const totalCorrect = thisWeekQuizzes.reduce((s, a) => s + a.score, 0);
  const totalQuestions = thisWeekQuizzes.reduce((s, a) => s + a.total, 0);
  const totalIncorrect = Math.max(0, totalQuestions - totalCorrect);

  const completedChapters = allChapters.filter((ch) =>
    profile.completedChapterIds.includes(ch.id)
  );
  const completedThisWeekChapters = completedChapters.filter((ch) => {
    const dt = profile.completedChapterDates?.[ch.id];
    return !dt || thisWeekDates.has(dt);
  });
  const overallCompletionPct = allChapters.length
    ? Math.round((completedChapters.length / allChapters.length) * 100)
    : 0;

  const improvementDelta =
    prevWeekQuizzes.length > 0
      ? avgQuizScore - prevAvgScore
      : totalStudyMinutes > prevStudyMinutes && prevStudyMinutes > 0
        ? Math.round(((totalStudyMinutes - prevStudyMinutes) / prevStudyMinutes) * 100)
        : avgQuizScore;

  // Subject-wise performance
  const subjectStats = subjects.map((subj) => {
    const subjAttempts = profile.quizAttempts.filter(
      (a) => a.classLevel === profile.classLevel && a.subjectKey === subj.key
    );
    const subjAvg = subjAttempts.length
      ? Math.round(subjAttempts.reduce((s, a) => s + a.percentage, 0) / subjAttempts.length)
      : 0;
    const doneCount = subj.chapters.filter((ch) =>
      profile.completedChapterIds.includes(ch.id)
    ).length;
    const subjCompletion = subj.chapters.length
      ? Math.round((doneCount / subj.chapters.length) * 100)
      : 0;
    return {
      subject: subj,
      score: subjAvg,
      completion: subjCompletion,
      barValue: subjAttempts.length > 0 ? subjAvg : subjCompletion,
    };
  });

  // Weak chapters (quiz score < 70% OR has unmastered mistakes)
  const weakChapters = allChapters.filter((ch) => {
    const attempts = profile.quizAttempts.filter((a) => a.chapterId === ch.id);
    const lowScore = attempts.some((a) => a.percentage < 70);
    const hasMistakes = profile.mistakes.some((m) => m.chapterId === ch.id && !m.mastered);
    return lowScore || hasMistakes;
  });

  const recommendedChapters =
    weakChapters.length > 0
      ? weakChapters.slice(0, 3)
      : allChapters.filter((c) => !profile.completedChapterIds.includes(c.id)).slice(0, 3);

  // Donut SVG geometry
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (overallCompletionPct / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12 space-y-6">
      <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6">
        <div className="text-xs font-medium text-[#15803D] mb-1">
          {UI_TEXT.classLabel(profile.classLevel, lang)} ·{' '}
          {lang === 'kn' ? 'ಸ್ಥಳೀಯ ಆಫ್‌ಲೈನ್ ವಿಶ್ಲೇಷಣೆ' : 'Calculated Locally Offline'}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C]">
          {UI_TEXT.weeklyProgress[lang]}
        </h1>
      </div>

      {/* E. Weekly Summary Top Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white border border-[#DCE7DF] rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs text-[#475A4E] mb-1">
            <Clock className="w-4 h-4 text-[#14532D]" />
            <span>{lang === 'kn' ? 'ಒಟ್ಟು ಅಧ್ಯಯನ ಸಮಯ' : 'Total Study Time'}</span>
          </div>
          <div className="font-mono-num text-2xl font-bold text-[#14532D]">{totalStudyMinutes} min</div>
        </div>

        <div className="bg-white border border-[#DCE7DF] rounded-2xl p-4">
          <div className="text-xs text-[#475A4E] mb-1">
            {lang === 'kn' ? 'ಪೂರ್ಣಗೊಂಡ ರಸಪ್ರಶ್ನೆ' : 'Quizzes Completed'}
          </div>
          <div className="font-mono-num text-2xl font-bold text-[#14532D]">
            {thisWeekQuizzes.length}
          </div>
          <div className="text-xs text-[#475A4E] font-mono-num mt-0.5">
            {totalCorrect} ✓ · {totalIncorrect} ✗
          </div>
        </div>

        <div className="bg-white border border-[#DCE7DF] rounded-2xl p-4">
          <div className="text-xs text-[#475A4E] mb-1">
            {lang === 'kn' ? 'ಸರಾಸರಿ ರಸಪ್ರಶ್ನೆ ಅಂಕ' : 'Avg Quiz Score'}
          </div>
          <div className="font-mono-num text-2xl font-bold text-[#14532D]">{avgQuizScore}%</div>
        </div>

        <div className="bg-white border border-[#DCE7DF] rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs text-[#475A4E] mb-1">
            <TrendingUp className="w-4 h-4 text-[#14532D]" />
            <span>{lang === 'kn' ? 'ವಾರದ ಸುಧಾರಣೆ' : 'Weekly Improvement'}</span>
          </div>
          <div className="font-mono-num text-2xl font-bold text-[#15803D]">
            {improvementDelta >= 0 ? `+${improvementDelta}%` : `${improvementDelta}%`}
          </div>
        </div>

        <div className="bg-white border border-[#DCE7DF] rounded-2xl p-4 col-span-2 lg:col-span-1">
          <div className="flex items-center gap-1.5 text-xs text-[#475A4E] mb-1">
            <Flame className="w-4 h-4 text-[#14532D]" />
            <span>{UI_TEXT.studyStreak[lang]}</span>
          </div>
          <div className="font-mono-num text-2xl font-bold text-[#14532D]">
            {streak} {UI_TEXT.days[lang]}
          </div>
        </div>
      </div>

      {/* A. Weekly Pie/Donut Chart + B. Subject-wise Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-[#DCE7DF] rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#17231C]">
              {lang === 'kn' ? 'A. ವಾರದ ಅಧ್ಯಯನ ಪೂರ್ಣತೆ (Pie Chart)' : 'A. Weekly Study Completion'}
            </h2>
            <p className="text-xs text-[#475A4E] mt-0.5">
              {completedChapters.length} of {allChapters.length}{' '}
              {lang === 'kn' ? 'ಅಧ್ಯಾಯಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ' : 'chapters completed in Class ' + profile.classLevel}
            </p>
          </div>

          <div className="my-6 flex items-center justify-center">
            <svg viewBox="0 0 140 140" className="w-44 h-44" role="img" aria-label="Weekly completion pie chart">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#F0F6F1"
                strokeWidth="16"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#14532D"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 70 70)"
              />
              <text
                x="70"
                y="68"
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize="22"
                fill="#14532D"
              >
                {overallCompletionPct}%
              </text>
              <text
                x="70"
                y="86"
                textAnchor="middle"
                fontSize="10"
                fill="#475A4E"
              >
                {lang === 'kn' ? 'ಪೂರ್ಣ' : 'Complete'}
              </text>
            </svg>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs text-[#475A4E]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#14532D] inline-block" />
              {lang === 'kn' ? 'ಪೂರ್ಣಗೊಂಡಿದೆ' : 'Completed'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#F0F6F1] border border-[#DCE7DF] inline-block" />
              {lang === 'kn' ? 'ಬಾಕಿ ಇದೆ' : 'Remaining'}
            </span>
          </div>
        </div>

        {/* B. Subject-wise Bar Chart */}
        <div className="lg:col-span-7 bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#17231C]">
              {lang === 'kn' ? 'B. ವಿಷಯವಾರು ಪ್ರದರ್ಶನ (Bar Chart)' : 'B. Subject-wise Performance'}
            </h2>
            <p className="text-xs text-[#475A4E] mt-0.5">
              {lang === 'kn'
                ? 'ರಸಪ್ರಶ್ನೆ ಅಂಕ ಮತ್ತು ಅಧ್ಯಾಯ ಪೂರ್ಣತೆ ಆಧಾರಿತ'
                : 'Based on quiz scores and chapter completion per subject'}
            </p>
          </div>

          <div className="space-y-3.5">
            {subjectStats.map((st) => (
              <div key={st.subject.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#17231C]">
                    {SUBJECT_LABELS[st.subject.key][lang]}
                  </span>
                  <span className="font-mono-num text-[#475A4E]">
                    Quiz {st.score}% · Ch {st.completion}%
                  </span>
                </div>
                <div className="h-4 w-full rounded-lg bg-[#F0F6F1] overflow-hidden">
                  <div
                    className="h-full bg-[#14532D] rounded-lg transition-all"
                    style={{ width: `${Math.max(4, st.barValue)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* C. Completed Chapters & D. Weak Chapters + Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#14532D]" />
            <h2 className="font-display text-lg font-bold text-[#17231C]">
              {lang === 'kn' ? 'C. ಈ ವಾರ ಪೂರ್ಣಗೊಂಡ ಅಧ್ಯಾಯಗಳು' : 'C. Chapters Completed This Week'}
            </h2>
          </div>

          {completedThisWeekChapters.length === 0 ? (
            <p className="text-sm text-[#475A4E]">
              {lang === 'kn'
                ? 'ಈ ವಾರ ಇನ್ನೂ ಯಾವುದೇ ಅಧ್ಯಾಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿಲ್ಲ. ಅಧ್ಯಾಯ ಓದಿದ ನಂತರ "ಪೂರ್ಣಗೊಂಡಿದೆ" ಗುರುತಿಸಿ.'
                : 'No chapters marked completed this week yet. Open any chapter and mark it completed as you finish studying.'}
            </p>
          ) : (
            <div className="divide-y divide-[#DCE7DF]">
              {completedThisWeekChapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => onOpenChapter(ch)}
                  className="w-full py-3 text-left flex items-center justify-between gap-2 hover:text-[#14532D] cursor-pointer"
                >
                  <div>
                    <div className="text-xs text-[#15803D]">
                      {SUBJECT_LABELS[ch.subjectKey][lang]} · Ch. {ch.number}
                    </div>
                    <div className="text-sm font-semibold text-[#17231C]">{ch.title[lang]}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
            <h2 className="font-display text-lg font-bold text-[#17231C]">
              {lang === 'kn'
                ? 'D. ದುರ್ಬಲ ಅಧ್ಯಾಯಗಳು ಮತ್ತು ಶಿಫಾರಸುಗಳು'
                : 'D. Weak Chapters & Revision Recommendations'}
            </h2>
          </div>

          <div className="divide-y divide-[#DCE7DF]">
            {recommendedChapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => onOpenChapter(ch)}
                className="w-full py-3 text-left flex items-center justify-between gap-2 hover:text-[#14532D] cursor-pointer"
              >
                <div>
                  <div className="text-xs text-amber-800">
                    {SUBJECT_LABELS[ch.subjectKey][lang]} ·{' '}
                    {weakChapters.some((w) => w.id === ch.id)
                      ? lang === 'kn' ? 'ಹೆಚ್ಚಿನ ಅಭ್ಯಾಸ ಅಗತ್ಯ' : 'Needs Practice'
                      : lang === 'kn' ? 'ಮುಂದಿನ ಶಿಫಾರಸು' : 'Recommended Next'}
                  </div>
                  <div className="text-sm font-semibold text-[#17231C]">{ch.title[lang]}</div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
