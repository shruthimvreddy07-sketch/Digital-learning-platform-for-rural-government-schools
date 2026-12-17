import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Download, ExternalLink } from 'lucide-react';
import { ChapterData, StudentProfile, SubjectInfo } from '../types/syllabus';

interface SubjectChaptersViewProps {
  subject: SubjectInfo;
  profile: StudentProfile;
  onBack: () => void;
  onOpenChapter: (chapter: ChapterData) => void;
  onToggleDownloadChapter: (chapterId: string) => void;
}

export const SubjectChaptersView: React.FC<SubjectChaptersViewProps> = ({
  subject,
  profile,
  onBack,
  onOpenChapter,
  onToggleDownloadChapter,
}) => {
  const lang = profile.language;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      <button
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#475A4E] hover:text-[#14532D] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{lang === 'kn' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ' : 'Back to Dashboard'}</span>
      </button>

      <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#15803D] mb-1">
            {lang === 'kn' ? `${subject.classLevel}ನೇ ತರಗತಿ` : `Class ${subject.classLevel}`} · {subject.editionYear}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C]">
            {subject.title[lang]}
          </h1>
          <p className="text-sm text-[#475A4E] mt-1">{subject.textbookName[lang]}</p>
        </div>

        <a
          href={subject.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] hover:bg-[#F0F6F1] text-xs font-semibold text-[#14532D] inline-flex items-center gap-2 shrink-0"
        >
          <span>{lang === 'kn' ? 'KTBS ಅಧಿಕೃತ ಜಾಲತಾಣ' : 'Official KTBS Portal'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Ordered Textbook Chapters */}
      <div className="bg-white border border-[#DCE7DF] rounded-3xl divide-y divide-[#DCE7DF] overflow-hidden">
        {subject.chapters.map((chapter) => {
          const isCompleted = profile.completedChapterIds.includes(chapter.id);
          const isDownloaded =
            !profile.lowStorageMode || profile.downloadedChapterIds.includes(chapter.id);
          const attempts = profile.quizAttempts.filter((a) => a.chapterId === chapter.id);
          const bestPct = attempts.length
            ? Math.max(...attempts.map((a) => a.percentage))
            : null;

          return (
            <div
              key={chapter.id}
              className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#FAF8F2] transition-colors"
            >
              <button
                onClick={() => onOpenChapter(chapter)}
                className="flex-1 text-left flex items-start gap-4 min-w-0 cursor-pointer"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono-num text-sm font-bold shrink-0 ${
                    isCompleted
                      ? 'bg-[#14532D] text-white'
                      : 'bg-[#F0F6F1] text-[#14532D]'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : chapter.number}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#475A4E] flex-wrap">
                    {chapter.part && <span>{chapter.part}</span>}
                    {chapter.part && <span aria-hidden="true">·</span>}
                    <span className="font-mono-num">{chapter.estimatedMinutes} min</span>
                    {bestPct !== null && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#15803D] font-mono-num font-semibold">
                          Best Quiz: {bestPct}%
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-base sm:text-lg font-bold text-[#17231C] mt-0.5">
                    {chapter.title[lang]}
                  </h2>
                  <p className="text-xs text-[#475A4E] mt-0.5 line-clamp-1">
                    {lang === 'kn'
                      ? 'ಟಿಪ್ಪಣಿ · ಪಠ್ಯಪುಸ್ತಕ · ರಸಪ್ರಶ್ನೆ · ಪ್ರಶ್ನೋತ್ತರ ಬ್ಯಾಂಕ್'
                      : 'Study Notes · Textbook · Chapter Quiz · Question Bank'}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                {profile.lowStorageMode && (
                  <button
                    onClick={() => onToggleDownloadChapter(chapter.id)}
                    title={isDownloaded ? 'Saved offline' : 'Save chapter offline'}
                    className={`min-h-[44px] min-w-[44px] px-3 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      isDownloaded
                        ? 'bg-[#F0F6F1] border-[#14532D] text-[#14532D]'
                        : 'bg-white border-[#DCE7DF] text-[#475A4E]'
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline font-mono-num">
                      {isDownloaded ? 'Saved' : `${chapter.storageSizeKb}KB`}
                    </span>
                  </button>
                )}

                <button
                  onClick={() => onOpenChapter(chapter)}
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-[#F0F6F1] hover:bg-[#14532D] hover:text-white text-[#14532D] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={`Open ${chapter.title[lang]}`}
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
