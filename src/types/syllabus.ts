export type ClassLevel = 8 | 9 | 10;
export type AppLanguage = 'en' | 'kn';
export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export type SubjectKey =
  | 'mathematics'
  | 'science'
  | 'social_science'
  | 'kannada_first'
  | 'english_second'
  | 'hindi_third';

export interface BilingualText {
  en: string;
  kn: string;
}

export interface StudyNoteDefinition {
  term: BilingualText;
  meaning: BilingualText;
}

export interface StudyNoteFormula {
  title: BilingualText;
  expression: string;
  usage: BilingualText;
}

export interface StudyNoteSection {
  heading: BilingualText;
  body: BilingualText;
}

export interface StudyDiagram {
  title: BilingualText;
  caption: BilingualText;
  imageUrl?: string;
  svgType?: 'cell' | 'geometry' | 'circuit' | 'map' | 'grammar' | 'timeline';
  labels: BilingualText[];
}

export interface ChapterStudyNotes {
  introduction: BilingualText;
  topicExplanations: StudyNoteSection[];
  definitions: StudyNoteDefinition[];
  keyConcepts: BilingualText[];
  importantPoints: BilingualText[];
  everydayExamples: BilingualText[];
  formulas: StudyNoteFormula[];
  diagrams: StudyDiagram[];
  difficultWords: StudyNoteDefinition[];
  importantFacts: BilingualText[];
  summary: BilingualText;
  examPrepPoints: BilingualText[];
}

export interface TextbookPage {
  pageNumber: number;
  sectionTitle: BilingualText;
  paragraphs: BilingualText[];
  keyBox?: {
    title: BilingualText;
    content: BilingualText;
  };
}

export interface ChapterTextbook {
  bookTitle: BilingualText;
  editionYear: string;
  partLabel: BilingualText;
  officialPortalUrl: string;
  copyrightNotice: BilingualText;
  pages: TextbookPage[];
}

export interface QuizQuestion {
  id: string;
  difficulty: QuizDifficulty;
  question: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: number;
  explanation: BilingualText;
}

export type QuestionBankType =
  | 'mcq'
  | 'fill_blanks'
  | 'true_false'
  | 'match_following'
  | 'one_mark'
  | 'two_mark'
  | 'three_mark'
  | 'five_mark'
  | 'short_answer'
  | 'long_answer'
  | 'diagram_based'
  | 'application_based';

export interface QuestionBankItem {
  id: string;
  type: QuestionBankType;
  sourceTag: 'original_practice' | 'board_pattern';
  marks: number;
  question: BilingualText;
  answer: BilingualText;
  explanation: BilingualText;
  matchPairs?: { left: BilingualText; right: BilingualText }[];
}

export interface ChapterData {
  id: string;
  number: number;
  subjectKey: SubjectKey;
  classLevel: ClassLevel;
  part?: string;
  title: BilingualText;
  estimatedMinutes: number;
  storageSizeKb: number;
  notes: ChapterStudyNotes;
  textbook: ChapterTextbook;
  quiz: QuizQuestion[];
  questionBank: QuestionBankItem[];
}

export interface SubjectInfo {
  key: SubjectKey;
  classLevel: ClassLevel;
  title: BilingualText;
  textbookName: BilingualText;
  editionYear: string;
  officialUrl: string;
  chapters: ChapterData[];
}

export interface SSLCQuestionItem {
  id: string;
  section: string;
  questionNumber: number;
  marks: number;
  isObjective: boolean;
  question: BilingualText;
  options?: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctOptionIndex?: number;
  modelAnswer: BilingualText;
  markingGuidance: BilingualText;
}

export interface SSLCPaper {
  id: string;
  subjectKey: SubjectKey;
  year: number;
  examType: 'annual' | 'supplementary' | 'model';
  title: BilingualText;
  durationMinutes: number;
  maxMarks: number;
  officialSourceUrl: string;
  verifiedNote: BilingualText;
  storageSizeKb: number;
  pages: {
    pageNumber: number;
    sectionLabel: BilingualText;
    items: SSLCQuestionItem[];
  }[];
}

export interface QuizAttempt {
  id: string;
  chapterId: string;
  subjectKey: SubjectKey;
  classLevel: ClassLevel;
  difficulty: QuizDifficulty | 'mixed';
  score: number;
  total: number;
  percentage: number;
  timeSpentSeconds: number;
  timestamp: number;
}

export interface MistakeEntry {
  id: string;
  questionId: string;
  chapterId: string;
  subjectKey: SubjectKey;
  classLevel: ClassLevel;
  question: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: number;
  selectedIndex: number;
  explanation: BilingualText;
  savedAt: number;
  mastered: boolean;
}

export interface StudySessionLog {
  id: string;
  chapterId: string;
  subjectKey: SubjectKey;
  classLevel: ClassLevel;
  minutes: number;
  dateISO: string; // YYYY-MM-DD
  timestamp: number;
}

export interface SSLCMockAttempt {
  id: string;
  paperId: string;
  subjectKey: SubjectKey;
  objectiveScore: number;
  objectiveTotal: number;
  attemptedCount: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  timestamp: number;
}

export interface LocalPdfAttachment {
  key: string; // chapterId or paperId
  fileName: string;
  sizeKb: number;
  addedAt: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  classLevel: ClassLevel;
  language: AppLanguage;
  avatarColor: string;
  createdAt: number;
  completedChapterIds: string[];
  completedChapterDates?: Record<string, string>; // chapterId -> YYYY-MM-DD
  recentChapterIds: string[];
  bookmarkedPages: Record<string, number[]>;
  lastReadPage: Record<string, number>;
  quizAttempts: QuizAttempt[];
  mistakes: MistakeEntry[];
  studyLogs: StudySessionLog[];
  studyDates: string[];
  bookmarkedPaperIds: string[];
  savedOfflinePaperIds: string[];
  sslcMockAttempts: SSLCMockAttempt[];
  lowStorageMode: boolean;
  downloadedChapterIds: string[];
  localPdfMeta?: Record<string, LocalPdfAttachment>;
}

export interface AppDatabaseState {
  onboardingComplete: boolean;
  activeProfileId: string;
  profiles: StudentProfile[];
  importedCustomChapters: ChapterData[];
}
