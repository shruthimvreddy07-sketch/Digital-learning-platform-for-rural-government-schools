import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  Check,
  Clock,
  RotateCcw,
  Sparkles,
  Timer,
  XCircle,
} from 'lucide-react';
import { ChapterData, MistakeEntry, StudentProfile } from '../types/syllabus';
import { SUBJECT_LABELS, UI_TEXT } from '../data/uiTranslations';

/* ---------------- SMART REVISION ---------------- */
interface SmartRevisionViewProps {
  profile: StudentProfile;
  allChapters: ChapterData[];
  onOpenChapter: (chapter: ChapterData, cat?: 'notes' | 'quiz') => void;
}

export const SmartRevisionView: React.FC<SmartRevisionViewProps> = ({
  profile,
  allChapters,
  onOpenChapter,
}) => {
  const lang = profile.language;

  const scoredChapters = allChapters
    .map((ch) => {
      const attempts = profile.quizAttempts.filter((a) => a.chapterId === ch.id);
      const latestPct = attempts.length ? attempts[attempts.length - 1].percentage : null;
      const mistakeCount = profile.mistakes.filter(
        (m) => m.chapterId === ch.id && !m.mastered
      ).length;
      const isCompleted = profile.completedChapterIds.includes(ch.id);

      let priorityScore = 0;
      if (mistakeCount > 0) priorityScore += mistakeCount * 30;
      if (latestPct !== null && latestPct < 75) priorityScore += 100 - latestPct;
      if (!isCompleted) priorityScore += 15;

      return { chapter: ch, latestPct, mistakeCount, isCompleted, priorityScore };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#15803D] mb-1">
          <Sparkles className="w-4 h-4" />
          <span>{UI_TEXT.classLabel(profile.classLevel, lang)}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C]">
          {UI_TEXT.smartRevision[lang]}
        </h1>
        <p className="text-sm text-[#475A4E] mt-1">
          {lang === 'kn'
            ? 'ರಸಪ್ರಶ್ನೆ ಅಂಕಗಳು ಮತ್ತು ತಪ್ಪುಗಳ ಆಧಾರದ ಮೇಲೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಶಿಫಾರಸು ಮಾಡಲಾದ ಅಧ್ಯಾಯಗಳು.'
            : 'Chapters automatically prioritised from your quiz scores, unmastered mistakes, and pending lessons.'}
        </p>
      </div>

      <div className="space-y-3">
        {scoredChapters.slice(0, 8).map(({ chapter, latestPct, mistakeCount }) => (
          <div
            key={chapter.id}
            className="bg-white border border-[#DCE7DF] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="text-xs text-[#15803D] font-medium">
                {SUBJECT_LABELS[chapter.subjectKey][lang]} · Ch. {chapter.number}
                {latestPct !== null ? ` · Last Quiz: ${latestPct}%` : ''}
                {mistakeCount > 0 ? ` · ${mistakeCount} Mistakes` : ''}
              </div>
              <h2 className="font-display text-lg font-bold text-[#17231C] mt-0.5">
                {chapter.title[lang]}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onOpenChapter(chapter, 'notes')}
                className="min-h-[44px] px-4 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] hover:bg-[#F0F6F1] text-xs font-semibold text-[#14532D] cursor-pointer"
              >
                {lang === 'kn' ? 'ಟಿಪ್ಪಣಿ ಓದಿ' : 'Revise Notes'}
              </button>
              <button
                onClick={() => onOpenChapter(chapter, 'quiz')}
                className="min-h-[44px] px-4 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{lang === 'kn' ? 'ರಸಪ್ರಶ್ನೆ' : 'Practise Quiz'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- MY MISTAKE BOOK ---------------- */
interface MistakeBookViewProps {
  profile: StudentProfile;
  onRetryMistake: (mistakeId: string, selectedIndex: number) => void;
  onMarkMastered: (mistakeId: string) => void;
}

export const MistakeBookView: React.FC<MistakeBookViewProps> = ({
  profile,
  onRetryMistake,
  onMarkMastered,
}) => {
  const lang = profile.language;
  const [retryChoices, setRetryChoices] = useState<Record<string, number>>({});
  const classMistakes = profile.mistakes.filter((m) => m.classLevel === profile.classLevel);
  const activeMistakes = classMistakes.filter((m) => !m.mastered);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#15803D] mb-1">
          <BookMarked className="w-4 h-4" />
          <span>{UI_TEXT.classLabel(profile.classLevel, lang)}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C]">
          {UI_TEXT.mistakes[lang]}
        </h1>
        <p className="text-sm text-[#475A4E] mt-1">
          {lang === 'kn'
            ? 'ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ ತಪ್ಪಾದ ಪ್ರತಿಯೊಂದು ಪ್ರಶ್ನೆಯೂ ಇಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ. ಸರಿಯಾಗಿ ಉತ್ತರಿಸಿ ಕರಗತ ಮಾಡಿಕೊಳ್ಳಿ.'
            : 'Every incorrectly answered quiz question is saved here automatically so you can retry and master it.'}
        </p>
      </div>

      {activeMistakes.length === 0 ? (
        <div className="bg-white border border-[#DCE7DF] rounded-3xl p-8 text-center space-y-2">
          <Check className="w-10 h-10 text-[#15803D] mx-auto" />
          <h2 className="font-display text-lg font-bold text-[#17231C]">
            {lang === 'kn' ? 'ತಪ್ಪುಗಳ ಪುಸ್ತಕ ಖಾಲಿ ಇದೆ!' : 'No Pending Mistakes!'}
          </h2>
          <p className="text-sm text-[#475A4E]">
            {lang === 'kn'
              ? 'ಯಾವುದೇ ಅಧ್ಯಾಯದ ರಸಪ್ರಶ್ನೆ ಬರೆಯಿರಿ — ತಪ್ಪಾದ ಪ್ರಶ್ನೆಗಳು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.'
              : 'Attempt chapter quizzes anytime; any incorrect answers will appear here for targeted practice.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeMistakes.map((m: MistakeEntry) => {
            const retried = retryChoices[m.id];
            const gotItRight = retried === m.correctIndex;
            return (
              <div
                key={m.id}
                className="bg-white border border-[#DCE7DF] rounded-3xl p-5 space-y-4"
              >
                <div className="flex items-center justify-between text-xs text-[#475A4E]">
                  <span className="font-medium text-[#15803D]">
                    {SUBJECT_LABELS[m.subjectKey][lang]}
                  </span>
                  <button
                    onClick={() => onMarkMastered(m.id)}
                    className="text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
                  >
                    {lang === 'kn' ? 'ಕರಗತವಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ' : 'Mark as Mastered'}
                  </button>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-[#17231C]">
                  {m.question[lang]}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {m.options.map((opt, idx) => {
                    const isPicked = retried === idx;
                    const isCorrect = idx === m.correctIndex;
                    let cls = 'bg-[#FAF8F2] border-[#DCE7DF] text-[#17231C]';
                    if (retried !== undefined) {
                      if (isCorrect) cls = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D] font-semibold';
                      else if (isPicked) cls = 'bg-red-50 border-red-400 text-red-900';
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setRetryChoices((prev) => ({ ...prev, [m.id]: idx }));
                          onRetryMistake(m.id, idx);
                        }}
                        className={`min-h-[46px] p-3 rounded-xl border text-left text-sm flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                      >
                        <span>{opt[lang]}</span>
                        {retried !== undefined && isCorrect && <Check className="w-4 h-4 shrink-0" />}
                        {retried !== undefined && isPicked && !isCorrect && (
                          <XCircle className="w-4 h-4 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {retried !== undefined && (
                  <div className="bg-[#F0F6F1] rounded-2xl p-3.5 text-xs text-[#17231C]">
                    <strong>{gotItRight ? 'Great! ' : 'Explanation: '}</strong>
                    {m.explanation[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ---------------- EXAM PRACTICE MODE (Classes 8, 9, 10) ---------------- */
interface ExamPracticeViewProps {
  profile: StudentProfile;
  allChapters: ChapterData[];
  onClose: () => void;
}

export const ExamPracticeView: React.FC<ExamPracticeViewProps> = ({
  profile,
  allChapters,
  onClose,
}) => {
  const lang = profile.language;
  const examQuestions = allChapters.slice(0, 8).map((ch) => ({
    chapter: ch,
    question: ch.quiz[0],
  }));

  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!started || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, submitted]);

  const score = examQuestions.filter(
    (item) => answers[item.question.id] === item.question.correctIndex
  ).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#15803D] mb-1">
            <Timer className="w-4 h-4" />
            <span>{UI_TEXT.classLabel(profile.classLevel, lang)} · Karnataka Assessment Pattern</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-[#17231C]">
            {UI_TEXT.examPractice[lang]}
          </h1>
        </div>

        <button
          onClick={onClose}
          className="min-h-[44px] px-4 rounded-xl border border-[#DCE7DF] text-xs font-semibold text-[#475A4E] cursor-pointer"
        >
          {lang === 'kn' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Back to Dashboard'}
        </button>
      </div>

      {!started ? (
        <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 sm:p-8 space-y-5">
          <p className="text-sm text-[#475A4E] leading-relaxed">
            {lang === 'kn'
              ? `${profile.classLevel}ನೇ ತರಗತಿಯ ಎಲ್ಲಾ ವಿಷಯಗಳಿಂದ ಆಯ್ದ ${examQuestions.length} ಪ್ರಶ್ನೆಗಳ 15 ನಿಮಿಷಗಳ ಸಮಯಬದ್ಧ ಪರೀಕ್ಷೆ.`
              : `Timed 15-minute multi-subject practice test featuring ${examQuestions.length} questions across your Class ${profile.classLevel} Karnataka State Board syllabus.`}
          </p>
          <button
            onClick={() => setStarted(true)}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#14532D] text-white text-sm font-semibold cursor-pointer"
          >
            {lang === 'kn' ? 'ಸಮಯಬದ್ಧ ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ' : 'Start Timed Exam'}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-[#14532D] text-white rounded-2xl p-4 flex items-center justify-between">
            <span className="text-sm font-semibold">
              {submitted
                ? `Score: ${score} / ${examQuestions.length}`
                : `${Object.keys(answers).length} / ${examQuestions.length} Answered`}
            </span>
            <span className="font-mono-num text-sm font-bold inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
            </span>
          </div>

          {examQuestions.map(({ chapter, question }, idx) => (
            <div key={question.id} className="bg-white border border-[#DCE7DF] rounded-2xl p-5 space-y-3">
              <div className="text-xs text-[#15803D] font-medium">
                Q{idx + 1} · {SUBJECT_LABELS[chapter.subjectKey][lang]} — {chapter.title[lang]}
              </div>
              <p className="font-semibold text-[#17231C]">{question.question[lang]}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {question.options.map((opt, oIdx) => {
                  const chosen = answers[question.id] === oIdx;
                  const isCorrect = oIdx === question.correctIndex;
                  let cls = 'bg-[#FAF8F2] border-[#DCE7DF]';
                  if (submitted) {
                    if (isCorrect) cls = 'bg-[#DCFCE7] border-[#15803D] text-[#14532D] font-semibold';
                    else if (chosen) cls = 'bg-red-50 border-red-400 text-red-900';
                  } else if (chosen) {
                    cls = 'bg-[#F0F6F1] border-[#14532D] text-[#14532D] font-semibold';
                  }
                  return (
                    <button
                      key={oIdx}
                      disabled={submitted}
                      onClick={() => setAnswers((p) => ({ ...p, [question.id]: oIdx }))}
                      className={`min-h-[44px] p-3 rounded-xl border text-left text-sm cursor-pointer ${cls}`}
                    >
                      {opt[lang]}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="text-xs text-[#475A4E] bg-[#F0F6F1] p-3 rounded-xl">
                  {question.explanation[lang]}
                </p>
              )}
            </div>
          ))}

          {!submitted ? (
            <button
              onClick={() => setSubmitted(true)}
              className="w-full min-h-[48px] rounded-xl bg-[#14532D] text-white font-semibold text-sm cursor-pointer"
            >
              {lang === 'kn' ? 'ಪರೀಕ್ಷೆ ಸಲ್ಲಿಸಿ' : 'Submit Timed Exam'}
            </button>
          ) : (
            <button
              onClick={() => {
                setAnswers({});
                setSecondsLeft(15 * 60);
                setSubmitted(false);
              }}
              className="w-full min-h-[48px] rounded-xl border border-[#14532D] text-[#14532D] font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{lang === 'kn' ? 'ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ' : 'Retake Exam'}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
