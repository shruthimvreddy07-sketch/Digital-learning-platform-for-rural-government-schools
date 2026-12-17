import React, { useState } from 'react';
import {
  Check,
  Download,
  HardDrive,
  Plus,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  AppLanguage,
  ChapterData,
  ClassLevel,
  StudentProfile,
} from '../types/syllabus';
import { UI_TEXT } from '../data/uiTranslations';

interface SettingsProfilesViewProps {
  profile: StudentProfile;
  profiles: StudentProfile[];
  allChaptersForClass: ChapterData[];
  importedCount: number;
  onUpdateProfilePrefs: (updates: Partial<Pick<StudentProfile, 'name' | 'classLevel' | 'language' | 'lowStorageMode'>>) => void;
  onSwitchProfile: (profileId: string) => void;
  onCreateProfile: (name: string, classLevel: ClassLevel, language: AppLanguage) => void;
  onToggleDownloadChapter: (chapterId: string) => void;
  onDownloadAllClassChapters: () => void;
  onImportSyllabusPack: (chapters: ChapterData[]) => void;
  onExportCurrentClassPack: () => void;
}

export const SettingsProfilesView: React.FC<SettingsProfilesViewProps> = ({
  profile,
  profiles,
  allChaptersForClass,
  importedCount,
  onUpdateProfilePrefs,
  onSwitchProfile,
  onCreateProfile,
  onToggleDownloadChapter,
  onDownloadAllClassChapters,
  onImportSyllabusPack,
  onExportCurrentClassPack,
}) => {
  const lang = profile.language;
  const [newSiblingName, setNewSiblingName] = useState('');
  const [newSiblingClass, setNewSiblingClass] = useState<ClassLevel>(8);
  const [newSiblingLang, setNewSiblingLang] = useState<AppLanguage>('en');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list: ChapterData[] = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.chapters)
          ? parsed.chapters
          : [];
      if (!list.length || !list[0].id || !list[0].title) {
        setImportStatus('Invalid syllabus pack format. Expected an array of chapters.');
        return;
      }
      onImportSyllabusPack(list);
      setImportStatus(`Imported ${list.length} chapter(s) offline successfully.`);
    } catch {
      setImportStatus('Could not parse JSON file. Please verify the syllabus file.');
    }
    e.target.value = '';
  };

  const totalDownloadedKb = allChaptersForClass
    .filter((ch) => !profile.lowStorageMode || profile.downloadedChapterIds.includes(ch.id))
    .reduce((sum, ch) => sum + ch.storageSizeKb, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-12 space-y-6">
      <div className="bg-white border border-[#DCE7DF] rounded-3xl p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C]">
          {UI_TEXT.settings[lang]}
        </h1>
        <p className="text-sm text-[#475A4E] mt-1">
          {lang === 'kn'
            ? 'ತರಗತಿ, ಭಾಷೆ, ಬಹು ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್‌ಗಳು ಮತ್ತು ಕಡಿಮೆ ಶೇಖರಣಾ ಮೋಡ್ ನಿರ್ವಹಿಸಿ.'
            : 'Edit your Class (8/9/10), Language (English/ಕನ್ನಡ), sibling profiles, and offline storage settings.'}
        </p>
      </div>

      {/* 1. Edit Active Class & Language */}
      <section className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-5">
        <h2 className="font-display text-xl font-bold text-[#14532D]">
          {lang === 'kn' ? 'ತರಗತಿ ಮತ್ತು ಭಾಷೆ ಬದಲಿಸಿ' : 'Class & Language Preferences'}
        </h2>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#475A4E]">
            {lang === 'kn' ? 'ತರಗತಿ ಆಯ್ಕೆ (8, 9 ಅಥವಾ 10)' : 'Selected Class'}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {([8, 9, 10] as ClassLevel[]).map((cls) => {
              const active = profile.classLevel === cls;
              return (
                <button
                  key={cls}
                  onClick={() => onUpdateProfilePrefs({ classLevel: cls })}
                  className={`min-h-[48px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#14532D] border-[#14532D] text-white'
                      : 'bg-[#FAF8F2] border-[#DCE7DF] text-[#17231C] hover:bg-[#F0F6F1]'
                  }`}
                >
                  {UI_TEXT.classLabel(cls, lang)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#475A4E]">
            {lang === 'kn' ? 'ಕಲಿಕಾ ಭಾಷೆ' : 'Learning Language'}
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onUpdateProfilePrefs({ language: 'en' })}
              className={`min-h-[48px] rounded-xl border text-sm font-semibold cursor-pointer ${
                profile.language === 'en'
                  ? 'bg-[#14532D] border-[#14532D] text-white'
                  : 'bg-[#FAF8F2] border-[#DCE7DF] text-[#17231C]'
              }`}
            >
              English
            </button>
            <button
              onClick={() => onUpdateProfilePrefs({ language: 'kn' })}
              className={`min-h-[48px] rounded-xl border text-sm font-semibold font-kannada cursor-pointer ${
                profile.language === 'kn'
                  ? 'bg-[#14532D] border-[#14532D] text-white'
                  : 'bg-[#FAF8F2] border-[#DCE7DF] text-[#17231C]'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>
      </section>

      {/* 2. Multiple Student Profiles (Siblings on one device) */}
      <section className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#14532D]" />
          <h2 className="font-display text-xl font-bold text-[#14532D]">
            {lang === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿ ಪ್ರೊಫೈಲ್‌ಗಳು (ಸಹೋದರ/ಸಹೋದರಿಯರಿಗೆ)' : 'Student Profiles (Shared Phone)'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {profiles.map((p) => {
            const isActive = p.id === profile.id;
            return (
              <button
                key={p.id}
                onClick={() => onSwitchProfile(p.id)}
                className={`min-h-[64px] p-4 rounded-2xl border text-left flex items-center justify-between gap-3 cursor-pointer ${
                  isActive
                    ? 'bg-[#F0F6F1] border-[#14532D] ring-1 ring-[#14532D]'
                    : 'bg-[#FAF8F2] border-[#DCE7DF] hover:bg-white'
                }`}
              >
                <div>
                  <div className="font-semibold text-sm text-[#17231C]">{p.name}</div>
                  <div className="text-xs text-[#475A4E]">
                    Class {p.classLevel} · {p.language === 'kn' ? 'ಕನ್ನಡ' : 'English'} ·{' '}
                    {p.completedChapterIds.length} completed
                  </div>
                </div>
                {isActive && (
                  <span className="w-6 h-6 rounded-full bg-[#14532D] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Add Sibling Profile */}
        <div className="pt-4 border-t border-[#DCE7DF] space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#17231C]">
            <UserPlus className="w-4 h-4 text-[#14532D]" />
            <span>{lang === 'kn' ? 'ಹೊಸ ವಿದ್ಯಾರ್ಥಿ ಸೇರಿಸಿ' : 'Add Another Student Profile'}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <input
              type="text"
              value={newSiblingName}
              onChange={(e) => setNewSiblingName(e.target.value)}
              placeholder={lang === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು' : 'Student name'}
              className="sm:col-span-5 min-h-[44px] px-3.5 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] text-sm"
            />
            <select
              value={newSiblingClass}
              onChange={(e) => setNewSiblingClass(Number(e.target.value) as ClassLevel)}
              className="sm:col-span-3 min-h-[44px] px-3 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] text-sm"
            >
              <option value={8}>Class 8</option>
              <option value={9}>Class 9</option>
              <option value={10}>Class 10</option>
            </select>
            <select
              value={newSiblingLang}
              onChange={(e) => setNewSiblingLang(e.target.value as AppLanguage)}
              className="sm:col-span-2 min-h-[44px] px-3 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] text-sm"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
            <button
              onClick={() => {
                if (!newSiblingName.trim()) return;
                onCreateProfile(newSiblingName.trim(), newSiblingClass, newSiblingLang);
                setNewSiblingName('');
              }}
              className="sm:col-span-2 min-h-[44px] rounded-xl bg-[#14532D] text-white text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Low Storage Mode & Selective Chapter Downloads */}
      <section className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-[#14532D]" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#14532D]">
                {lang === 'kn' ? 'ಕಡಿಮೆ ಶೇಖರಣಾ ಮೋಡ್ (Low Storage Mode)' : 'Low Storage Mode'}
              </h2>
              <p className="text-xs text-[#475A4E]">
                {lang === 'kn'
                  ? 'ಕಡಿಮೆ ಮೆಮೊರಿ ಫೋನ್‌ಗಳಿಗಾಗಿ ಚಿತ್ರಗಳನ್ನು ಕುಗ್ಗಿಸಿ, ಬೇಕಾದ ಅಧ್ಯಾಯಗಳನ್ನು ಮಾತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.'
                  : 'Replaces heavy bitmap diagrams with ultra-light vectors and lets you select chapters kept offline.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => onUpdateProfilePrefs({ lowStorageMode: !profile.lowStorageMode })}
            className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold border cursor-pointer ${
              profile.lowStorageMode
                ? 'bg-[#14532D] border-[#14532D] text-white'
                : 'bg-[#FAF8F2] border-[#DCE7DF] text-[#17231C]'
            }`}
          >
            {profile.lowStorageMode ? 'Low Storage: ON' : 'Low Storage: OFF'}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475A4E] bg-[#FAF8F2] p-3.5 rounded-2xl border border-[#DCE7DF]">
          <span className="font-mono-num">
            Class {profile.classLevel} Offline Footprint: {(totalDownloadedKb / 1024).toFixed(2)} MB
          </span>
          {profile.lowStorageMode && (
            <button
              onClick={onDownloadAllClassChapters}
              className="text-[#14532D] font-semibold hover:underline cursor-pointer"
            >
              Select All Class {profile.classLevel} Chapters
            </button>
          )}
        </div>

        {profile.lowStorageMode && (
          <div className="max-h-56 overflow-y-auto divide-y divide-[#DCE7DF] border border-[#DCE7DF] rounded-2xl">
            {allChaptersForClass.map((ch) => {
              const saved = profile.downloadedChapterIds.includes(ch.id);
              return (
                <div key={ch.id} className="p-3 flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-[#17231C] truncate">
                    Ch {ch.number}. {ch.title[lang]}
                  </span>
                  <button
                    onClick={() => onToggleDownloadChapter(ch.id)}
                    className={`px-3 py-1.5 rounded-lg font-mono-num font-semibold cursor-pointer shrink-0 ${
                      saved
                        ? 'bg-[#DCFCE7] text-[#14532D]'
                        : 'bg-[#FAF8F2] border border-[#DCE7DF] text-[#475A4E]'
                    }`}
                  >
                    {saved ? 'Downloaded' : `Save (${ch.storageSizeKb}KB)`}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Structured Syllabus Update Import / Export System */}
      <section className="bg-white border border-[#DCE7DF] rounded-3xl p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#14532D]">
          {lang === 'kn'
            ? 'ಪಠ್ಯಕ್ರಮ ವಿಷಯ ಪ್ಯಾಕ್ ಆಮದು / ರಫ್ತು'
            : 'Academic-Year Syllabus Import & Export'}
        </h2>
        <p className="text-xs text-[#475A4E] leading-relaxed">
          {lang === 'kn'
            ? 'ಹೊಸ ಶೈಕ್ಷಣಿಕ ವರ್ಷದ ಪಠ್ಯಕ್ರಮ JSON ಪ್ಯಾಕ್‌ಗಳನ್ನು ಆ್ಯಪ್ ಕೋಡ್ ಬದಲಾಯಿಸದೆ ಸ್ಥಳೀಯವಾಗಿ ಆಮದು ಮಾಡಿಕೊಳ್ಳಿ.'
            : 'Educational content is decoupled from app code. Import new Karnataka academic-year chapter JSON packs offline or export the current class schema template.'}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <label className="min-h-[44px] px-4 py-2 rounded-xl bg-[#14532D] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Import Syllabus JSON Pack</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileImport}
              className="hidden"
            />
          </label>

          <button
            onClick={onExportCurrentClassPack}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] hover:bg-[#F0F6F1] text-xs font-semibold text-[#14532D] inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Class {profile.classLevel} JSON Template</span>
          </button>

          {importedCount > 0 && (
            <span className="text-xs font-mono-num text-[#15803D]">
              {importedCount} custom chapter(s) active locally
            </span>
          )}
        </div>

        {importStatus && (
          <p className="text-xs text-[#14532D] bg-[#F0F6F1] p-3 rounded-xl border border-[#DCE7DF]">
            {importStatus}
          </p>
        )}
      </section>
    </div>
  );
};
