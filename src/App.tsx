import { useEffect, useState } from 'react';
import {
  AppDatabaseState,
  AppLanguage,
  ChapterData,
  ClassLevel,
  QuizDifficulty,
  QuizQuestion,
  SSLCMockAttempt,
  StudentProfile,
  SubjectKey,
} from './types/syllabus';
import {
  createDefaultProfile,
  createInitialDatabaseState,
  getTodayISO,
  loadAppState,
  saveAppState,
} from './services/offlineDb';
import {
  findSubject,
  getAllChaptersForClass,
  getSubjectsForClass,
} from './data/syllabusRegistry';
import { OnboardingView } from './components/OnboardingView';
import { ActiveTab, TopNavShell } from './components/TopNavShell';
import { DashboardView } from './components/DashboardView';
import { SubjectChaptersView } from './components/SubjectChaptersView';
import { ChapterWorkspaceView } from './components/ChapterWorkspaceView';
import { SSLCPapersView } from './components/SSLCPapersView';
import { WeeklyProgressView } from './components/WeeklyProgressView';
import {
  ExamPracticeView,
  MistakeBookView,
  SmartRevisionView,
} from './components/RevisionMistakesExamView';
import { SettingsProfilesView } from './components/SettingsProfilesView';

export default function App() {
  const [dbState, setDbState] = useState<AppDatabaseState | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedSubjectKey, setSelectedSubjectKey] = useState<SubjectKey | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<{
    chapter: ChapterData;
    initialCategory: 'notes' | 'textbook' | 'quiz' | 'bank';
  } | null>(null);
  const [showExamPractice, setShowExamPractice] = useState(false);

  // Load persisted offline database on mount
  useEffect(() => {
    let mounted = true;
    loadAppState().then((loaded) => {
      if (mounted) {
        setDbState(loaded);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Persist every state change automatically to IndexedDB + localStorage
  useEffect(() => {
    if (dbState) {
      saveAppState(dbState);
    }
  }, [dbState]);

  if (!dbState) {
    return (
      <div className="min-h-screen bg-[#FAF8F2] flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <div className="font-display text-2xl font-bold text-[#14532D]">GramLearn</div>
          <div className="text-xs text-[#475A4E]">Loading offline study library...</div>
        </div>
      </div>
    );
  }

  const activeProfile =
    dbState.profiles.find((p) => p.id === dbState.activeProfileId) ?? dbState.profiles[0];

  const updateActiveProfile = (updater: (prev: StudentProfile) => StudentProfile) => {
    setDbState((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        profiles: prev.profiles.map((p) =>
          p.id === activeProfile.id ? updater(p) : p
        ),
      };
    });
  };

  if (!dbState.onboardingComplete) {
    return (
      <OnboardingView
        onComplete={(classLevel, language, studentName) => {
          const initial = createInitialDatabaseState();
          const firstProfile = createDefaultProfile(studentName, classLevel, language);
          setDbState({
            ...initial,
            onboardingComplete: true,
            activeProfileId: firstProfile.id,
            profiles: [firstProfile],
          });
        }}
      />
    );
  }

  const subjects = getSubjectsForClass(
    activeProfile.classLevel,
    dbState.importedCustomChapters
  );
  const allChapters = getAllChaptersForClass(
    activeProfile.classLevel,
    dbState.importedCustomChapters
  );

  const handleOpenChapter = (
    chapter: ChapterData,
    initialCategory: 'notes' | 'textbook' | 'quiz' | 'bank' = 'notes'
  ) => {
    const today = getTodayISO();
    updateActiveProfile((p) => ({
      ...p,
      recentChapterIds: [
        chapter.id,
        ...p.recentChapterIds.filter((id) => id !== chapter.id),
      ].slice(0, 8),
      studyDates: p.studyDates.includes(today)
        ? p.studyDates
        : [...p.studyDates, today],
    }));
    setShowExamPractice(false);
    setSelectedChapter({ chapter, initialCategory });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setSelectedChapter(null);
    setSelectedSubjectKey(null);
    setShowExamPractice(false);
  };

  const handleSaveQuizAttempt = ({
    chapter,
    difficulty,
    score,
    total,
    timeSpentSeconds,
    wrongQuestions,
  }: {
    chapter: ChapterData;
    difficulty: QuizDifficulty | 'mixed';
    score: number;
    total: number;
    timeSpentSeconds: number;
    wrongQuestions: { question: QuizQuestion; selectedIndex: number }[];
  }) => {
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const today = getTodayISO();

    updateActiveProfile((p) => {
      const nextMistakes = [...p.mistakes];
      for (const w of wrongQuestions) {
        const existingIdx = nextMistakes.findIndex(
          (m) => m.questionId === w.question.id
        );
        const entry = {
          id: `mistake_${w.question.id}`,
          questionId: w.question.id,
          chapterId: chapter.id,
          subjectKey: chapter.subjectKey,
          classLevel: chapter.classLevel,
          question: w.question.question,
          options: w.question.options,
          correctIndex: w.question.correctIndex,
          selectedIndex: w.selectedIndex,
          explanation: w.question.explanation,
          savedAt: Date.now(),
          mastered: false,
        };
        if (existingIdx >= 0) {
          nextMistakes[existingIdx] = entry;
        } else {
          nextMistakes.unshift(entry);
        }
      }

      return {
        ...p,
        quizAttempts: [
          ...p.quizAttempts,
          {
            id: `qa_${Date.now()}`,
            chapterId: chapter.id,
            subjectKey: chapter.subjectKey,
            classLevel: chapter.classLevel,
            difficulty,
            score,
            total,
            percentage,
            timeSpentSeconds,
            timestamp: Date.now(),
          },
        ],
        mistakes: nextMistakes,
        studyDates: p.studyDates.includes(today)
          ? p.studyDates
          : [...p.studyDates, today],
      };
    });
  };

  const handleExportCurrentClassPack = () => {
    const payload = JSON.stringify(
      {
        app: 'GramLearn',
        classLevel: activeProfile.classLevel,
        exportedAt: new Date().toISOString(),
        chapters: allChapters,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gramlearn_class_${activeProfile.classLevel}_syllabus.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeSubject = selectedSubjectKey
    ? findSubject(
        activeProfile.classLevel,
        selectedSubjectKey,
        dbState.importedCustomChapters
      )
    : undefined;

  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#17231C]">
      <TopNavShell
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        profile={activeProfile}
        onOpenProfileSwitcher={() => handleSelectTab('settings')}
      />

      <main>
        {showExamPractice ? (
          <ExamPracticeView
            profile={activeProfile}
            allChapters={allChapters}
            onClose={() => setShowExamPractice(false)}
          />
        ) : selectedChapter ? (
          <ChapterWorkspaceView
            chapter={selectedChapter.chapter}
            initialCategory={selectedChapter.initialCategory}
            profile={activeProfile}
            onBack={() => setSelectedChapter(null)}
            onToggleComplete={(chapterId) => {
              const today = getTodayISO();
              updateActiveProfile((p) => {
                const already = p.completedChapterIds.includes(chapterId);
                const nextDates = { ...(p.completedChapterDates ?? {}) };
                if (already) {
                  delete nextDates[chapterId];
                } else {
                  nextDates[chapterId] = today;
                }
                return {
                  ...p,
                  completedChapterIds: already
                    ? p.completedChapterIds.filter((id) => id !== chapterId)
                    : [...p.completedChapterIds, chapterId],
                  completedChapterDates: nextDates,
                };
              });
            }}
            onSaveQuizAttempt={handleSaveQuizAttempt}
            onBookmarkPage={(chapterId, pageNumber) => {
              updateActiveProfile((p) => {
                const current = p.bookmarkedPages[chapterId] ?? [];
                const next = current.includes(pageNumber)
                  ? current.filter((n) => n !== pageNumber)
                  : [...current, pageNumber].sort((a, b) => a - b);
                return {
                  ...p,
                  bookmarkedPages: { ...p.bookmarkedPages, [chapterId]: next },
                };
              });
            }}
            onUpdateLastPage={(chapterId, pageNumber) => {
              updateActiveProfile((p) => {
                if (p.lastReadPage[chapterId] === pageNumber) return p;
                return {
                  ...p,
                  lastReadPage: { ...p.lastReadPage, [chapterId]: pageNumber },
                };
              });
            }}
            onLogStudyMinutes={(chapter, minutes) => {
              const today = getTodayISO();
              updateActiveProfile((p) => ({
                ...p,
                studyLogs: [
                  ...p.studyLogs,
                  {
                    id: `log_${Date.now()}`,
                    chapterId: chapter.id,
                    subjectKey: chapter.subjectKey,
                    classLevel: chapter.classLevel,
                    minutes,
                    dateISO: today,
                    timestamp: Date.now(),
                  },
                ],
                studyDates: p.studyDates.includes(today)
                  ? p.studyDates
                  : [...p.studyDates, today],
              }));
            }}
            onAttachLocalPdf={(chapterId, meta) => {
              updateActiveProfile((p) => ({
                ...p,
                localPdfMeta: {
                  ...(p.localPdfMeta ?? {}),
                  [chapterId]: meta,
                },
              }));
            }}
            onRemoveLocalPdf={(chapterId) => {
              updateActiveProfile((p) => {
                const nextMeta = { ...(p.localPdfMeta ?? {}) };
                delete nextMeta[chapterId];
                return {
                  ...p,
                  localPdfMeta: nextMeta,
                };
              });
            }}
          />
        ) : activeSubject && activeTab === 'home' ? (
          <SubjectChaptersView
            subject={activeSubject}
            profile={activeProfile}
            onBack={() => setSelectedSubjectKey(null)}
            onOpenChapter={(ch) => handleOpenChapter(ch, 'notes')}
            onToggleDownloadChapter={(chapterId) => {
              updateActiveProfile((p) => ({
                ...p,
                downloadedChapterIds: p.downloadedChapterIds.includes(chapterId)
                  ? p.downloadedChapterIds.filter((id) => id !== chapterId)
                  : [...p.downloadedChapterIds, chapterId],
              }));
            }}
          />
        ) : activeTab === 'sslc_papers' && activeProfile.classLevel === 10 ? (
          <SSLCPapersView
            profile={activeProfile}
            onToggleBookmarkPaper={(paperId) => {
              updateActiveProfile((p) => ({
                ...p,
                bookmarkedPaperIds: p.bookmarkedPaperIds.includes(paperId)
                  ? p.bookmarkedPaperIds.filter((id) => id !== paperId)
                  : [...p.bookmarkedPaperIds, paperId],
              }));
            }}
            onToggleSavePaperOffline={(paperId) => {
              updateActiveProfile((p) => ({
                ...p,
                savedOfflinePaperIds: p.savedOfflinePaperIds.includes(paperId)
                  ? p.savedOfflinePaperIds.filter((id) => id !== paperId)
                  : [...p.savedOfflinePaperIds, paperId],
              }));
            }}
            onSaveMockAttempt={(attempt: Omit<SSLCMockAttempt, 'id' | 'timestamp'>) => {
              const today = getTodayISO();
              updateActiveProfile((p) => ({
                ...p,
                sslcMockAttempts: [
                  ...p.sslcMockAttempts,
                  { ...attempt, id: `mock_${Date.now()}`, timestamp: Date.now() },
                ],
                studyDates: p.studyDates.includes(today)
                  ? p.studyDates
                  : [...p.studyDates, today],
              }));
            }}
          />
        ) : activeTab === 'progress' ? (
          <WeeklyProgressView
            profile={activeProfile}
            subjects={subjects}
            allChapters={allChapters}
            onOpenChapter={(ch) => handleOpenChapter(ch, 'notes')}
          />
        ) : activeTab === 'revision' ? (
          <SmartRevisionView
            profile={activeProfile}
            allChapters={allChapters}
            onOpenChapter={(ch, cat) => handleOpenChapter(ch, cat ?? 'notes')}
          />
        ) : activeTab === 'mistakes' ? (
          <MistakeBookView
            profile={activeProfile}
            onRetryMistake={(mistakeId, selectedIndex) => {
              updateActiveProfile((p) => ({
                ...p,
                mistakes: p.mistakes.map((m) =>
                  m.id === mistakeId && selectedIndex === m.correctIndex
                    ? { ...m, mastered: true }
                    : m
                ),
              }));
            }}
            onMarkMastered={(mistakeId) => {
              updateActiveProfile((p) => ({
                ...p,
                mistakes: p.mistakes.map((m) =>
                  m.id === mistakeId ? { ...m, mastered: true } : m
                ),
              }));
            }}
          />
        ) : activeTab === 'settings' ? (
          <SettingsProfilesView
            profile={activeProfile}
            profiles={dbState.profiles}
            allChaptersForClass={allChapters}
            importedCount={dbState.importedCustomChapters.length}
            onUpdateProfilePrefs={(updates) => {
              updateActiveProfile((p) => ({ ...p, ...updates }));
            }}
            onSwitchProfile={(profileId) => {
              setDbState((prev) =>
                prev ? { ...prev, activeProfileId: profileId } : prev
              );
              setSelectedChapter(null);
              setSelectedSubjectKey(null);
              setActiveTab('home');
            }}
            onCreateProfile={(name, classLevel: ClassLevel, language: AppLanguage) => {
              const newProf = createDefaultProfile(name, classLevel, language);
              setDbState((prev) =>
                prev
                  ? {
                      ...prev,
                      activeProfileId: newProf.id,
                      profiles: [...prev.profiles, newProf],
                    }
                  : prev
              );
            }}
            onToggleDownloadChapter={(chapterId) => {
              updateActiveProfile((p) => ({
                ...p,
                downloadedChapterIds: p.downloadedChapterIds.includes(chapterId)
                  ? p.downloadedChapterIds.filter((id) => id !== chapterId)
                  : [...p.downloadedChapterIds, chapterId],
              }));
            }}
            onDownloadAllClassChapters={() => {
              updateActiveProfile((p) => ({
                ...p,
                downloadedChapterIds: Array.from(
                  new Set([...p.downloadedChapterIds, ...allChapters.map((c) => c.id)])
                ),
              }));
            }}
            onImportSyllabusPack={(chapters) => {
              setDbState((prev) =>
                prev
                  ? {
                      ...prev,
                      importedCustomChapters: [
                        ...prev.importedCustomChapters.filter(
                          (old) => !chapters.some((n) => n.id === old.id)
                        ),
                        ...chapters,
                      ],
                    }
                  : prev
              );
            }}
            onExportCurrentClassPack={handleExportCurrentClassPack}
          />
        ) : (
          <DashboardView
            profile={activeProfile}
            subjects={subjects}
            allChapters={allChapters}
            onSelectSubject={(key) => setSelectedSubjectKey(key)}
            onOpenChapter={(ch, cat) => handleOpenChapter(ch, cat ?? 'notes')}
            onNavigateTab={(t) => handleSelectTab(t)}
            onOpenExamPractice={() => setShowExamPractice(true)}
          />
        )}
      </main>
    </div>
  );
}
