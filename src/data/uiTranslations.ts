import { AppLanguage, QuestionBankType, SubjectKey } from '../types/syllabus';

export const UI_TEXT = {
  appName: { en: 'GramLearn', kn: 'ಗ್ರಾಮ್‌ಲರ್ನ್' },
  tagline: { en: 'Learn. Practise. Improve.', kn: 'ಕಲಿಯಿರಿ. ಅಭ್ಯಾಸ ಮಾಡಿ. ಉತ್ತಮರಾಗಿ.' },
  startLearning: { en: 'Start Learning', kn: 'ಕಲಿಕೆ ಪ್ರಾರಂಭಿಸಿ' },
  step1Title: { en: 'Step 1 — Select Your Class', kn: 'ಹಂತ 1 — ನಿಮ್ಮ ತರಗತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
  step2Title: { en: 'Step 2 — Select Your Language', kn: 'ಹಂತ 2 — ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
  classLabel: (cls: number, lang: AppLanguage) =>
    lang === 'kn' ? `ತರಗತಿ ${cls}` : `Class ${cls}`,
  continueBtn: { en: 'Continue to Dashboard', kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ' },
  home: { en: 'Home', kn: 'ಮುಖಪುಟ' },
  subjects: { en: 'Subjects', kn: 'ವಿಷಯಗಳು' },
  progress: { en: 'Progress', kn: 'ಪ್ರಗತಿ' },
  revision: { en: 'Revision', kn: 'ಪುನರಾವರ್ತನೆ' },
  mistakes: { en: 'Mistake Book', kn: 'ತಪ್ಪುಗಳ ಪುಸ್ತಕ' },
  settings: { en: 'Settings', kn: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು' },
  sslcPapers: { en: 'SSLC Papers', kn: 'SSLC ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು' },
  sslcBannerTitle: {
    en: 'Previous Year Question Papers – SSLC',
    kn: 'ಹಿಂದಿನ ವರ್ಷಗಳ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು – SSLC',
  },
  sslcBannerDesc: {
    en: 'KSEAB Annual, Supplementary & Model Question Papers with official answer keys and timed mock exam practice.',
    kn: 'KSEAB ವಾರ್ಷಿಕ, ಪೂರಕ ಹಾಗೂ ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು, ಉತ್ತರ ಕೀಲಿಗಳು ಮತ್ತು ಸಮಯಬದ್ಧ ಅಣಕು ಪರೀಕ್ಷೆ ಅಭ್ಯಾಸ.',
  },
  continueLearning: { en: 'Continue Learning', kn: 'ಕಲಿಕೆ ಮುಂದುವರಿಸಿ' },
  recentChapters: { en: 'Recently Studied Chapters', kn: 'ಇತ್ತೀಚೆಗೆ ಓದಿದ ಅಧ್ಯಾಯಗಳು' },
  weeklyProgress: { en: 'Weekly Learning Progress', kn: 'ವಾರದ ಕಲಿಕಾ ಪ್ರಗತಿ' },
  smartRevision: { en: 'Smart Revision', kn: 'ಸ್ಮಾರ್ಟ್ ಪುನರಾವರ್ತನೆ' },
  studyStreak: { en: 'Study Streak', kn: 'ಅಧ್ಯಯನ ಸರಣಿ' },
  days: { en: 'days', kn: 'ದಿನಗಳು' },
  offlineReady: { en: 'Offline Ready · Stored Locally', kn: 'ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ · ಸಾಧನದಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ' },
  studyNotesTab: { en: 'Study Notes', kn: 'ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು' },
  textbookTab: { en: 'Textbook', kn: 'ಪಠ್ಯಪುಸ್ತಕ' },
  quizTab: { en: 'Chapter Quiz', kn: 'ಅಧ್ಯಾಯ ರಸಪ್ರಶ್ನೆ' },
  questionBankTab: { en: 'Question Bank', kn: 'ಪ್ರಶ್ನೋತ್ತರ ಬ್ಯಾಂಕ್' },
  markCompleted: { en: 'Mark Chapter Completed', kn: 'ಅಧ್ಯಾಯ ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ' },
  completed: { en: 'Completed', kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ' },
  examPractice: { en: 'Exam Practice', kn: 'ಪರೀಕ್ಷಾ ಅಭ್ಯಾಸ' },
};

export const SUBJECT_LABELS: Record<SubjectKey, { en: string; kn: string }> = {
  mathematics: { en: 'Mathematics', kn: 'ಗಣಿತ' },
  science: { en: 'Science', kn: 'ವಿಜ್ಞಾನ' },
  social_science: { en: 'Social Science', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ' },
  kannada_first: { en: 'First Language Kannada', kn: 'ಪ್ರಥಮ ಭಾಷೆ ಕನ್ನಡ' },
  english_second: { en: 'Second Language English', kn: 'ದ್ವಿತೀಯ ಭಾಷೆ ಇಂಗ್ಲಿಷ್' },
  hindi_third: { en: 'Third Language Hindi', kn: 'ತೃತೀಯ ಭಾಷೆ ಹಿಂದಿ' },
};

export const QUESTION_BANK_TYPE_LABELS: Record<QuestionBankType, { en: string; kn: string }> = {
  mcq: { en: 'Multiple Choice Questions', kn: 'ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು' },
  fill_blanks: { en: 'Fill in the Blanks', kn: 'ಬಿಟ್ಟ ಸ್ಥಳ ತುಂಬಿರಿ' },
  true_false: { en: 'True or False', kn: 'ಸರಿ ಅಥವಾ ತಪ್ಪು' },
  match_following: { en: 'Match the Following', kn: 'ಹೊಂದಿಸಿ ಬರೆಯಿರಿ' },
  one_mark: { en: 'One-Mark Questions', kn: 'ಒಂದು ಅಂಕದ ಪ್ರಶ್ನೆಗಳು' },
  two_mark: { en: 'Two-Mark Questions', kn: 'ಎರಡು ಅಂಕದ ಪ್ರಶ್ನೆಗಳು' },
  three_mark: { en: 'Three-Mark Questions', kn: 'ಮೂರು ಅಂಕದ ಪ್ರಶ್ನೆಗಳು' },
  five_mark: { en: 'Five-Mark Questions', kn: 'ಐದು ಅಂಕದ ಪ್ರಶ್ನೆಗಳು' },
  short_answer: { en: 'Short-Answer Questions', kn: 'ಕಿರು ಉತ್ತರ ಪ್ರಶ್ನೆಗಳು' },
  long_answer: { en: 'Long-Answer Questions', kn: 'ದೀರ್ಘ ಉತ್ತರ ಪ್ರಶ್ನೆಗಳು' },
  diagram_based: { en: 'Diagram-Based Questions', kn: 'ಚಿತ್ರ ಆಧಾರಿತ ಪ್ರಶ್ನೆಗಳು' },
  application_based: { en: 'Application-Based Questions', kn: 'ಅನ್ವಯಿಕ ಪ್ರಶ್ನೆಗಳು' },
};
