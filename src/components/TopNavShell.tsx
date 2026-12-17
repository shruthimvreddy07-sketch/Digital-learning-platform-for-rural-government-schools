import React, { useState } from 'react';
import {
  BarChart3,
  BookMarked,
  Download,
  FileText,
  Home,
  Settings,
  Sparkles,
  Users,
} from 'lucide-react';
import { AppLanguage, StudentProfile } from '../types/syllabus';
import { UI_TEXT } from '../data/uiTranslations';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export type ActiveTab =
  | 'home'
  | 'progress'
  | 'revision'
  | 'mistakes'
  | 'sslc_papers'
  | 'settings';

interface TopNavShellProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  profile: StudentProfile;
  onOpenProfileSwitcher: () => void;
}

export const TopNavShell: React.FC<TopNavShellProps> = ({
  activeTab,
  onSelectTab,
  profile,
  onOpenProfileSwitcher,
}) => {
  const lang: AppLanguage = profile.language;
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: UI_TEXT.home[lang], icon: <Home className="w-5 h-5" /> },
    { id: 'progress', label: UI_TEXT.progress[lang], icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'revision', label: UI_TEXT.revision[lang], icon: <Sparkles className="w-5 h-5" /> },
    { id: 'mistakes', label: UI_TEXT.mistakes[lang], icon: <BookMarked className="w-5 h-5" /> },
    ...(profile.classLevel === 10
      ? [{ id: 'sslc_papers' as ActiveTab, label: UI_TEXT.sslcPapers[lang], icon: <FileText className="w-5 h-5" /> }]
      : []),
    { id: 'settings', label: UI_TEXT.settings[lang], icon: <Settings className="w-5 h-5" /> },
  ];

  // Mobile bottom bar uses up to 4-5 primary items so it never crowds
  const mobileNavItems = navItems.slice(0, 5);

  return (
    <>
      {/* Desktop & Mobile Top Bar (strict 3-zone contract, <=56px height) */}
      <header className="sticky top-0 z-30 bg-[#FAF8F2]/95 backdrop-blur-md border-b border-[#DCE7DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <button
            onClick={() => onSelectTab('home')}
            className="font-display text-xl font-bold tracking-tight text-[#14532D] whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2.5"
          >
            <img
              src="/icon.svg"
              alt="GramLearn"
              className="w-7 h-7 rounded-lg shrink-0"
              referrerPolicy="no-referrer"
            />
            <span>GramLearn</span>
          </button>

          {/* Zone 2: Concise single-line desktop nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475A4E] overflow-x-auto">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#14532D] border-[#14532D] font-semibold'
                      : 'border-transparent hover:text-[#17231C]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Install or Profile Switch) */}
          <div className="flex items-center gap-2 shrink-0">
            {!isInstalled && isInstallable && (
              <button
                onClick={install}
                className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#14532D] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{lang === 'kn' ? 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್' : 'Install App'}</span>
              </button>
            )}
            {!isInstalled && !isInstallable && isIOS && (
              <button
                onClick={() => setShowIOSGuide(true)}
                className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#DCE7DF] bg-white text-xs font-medium text-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Install
              </button>
            )}
            {(isInstalled || (!isInstallable && !isIOS)) && (
              <button
                onClick={onOpenProfileSwitcher}
                className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#14532D] text-white text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer max-w-[170px]"
              >
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{profile.name}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Non-intrusive offline indicator banner when device loses network */}
      {!isOnline && (
        <div className="bg-[#14532D] text-white text-xs py-1.5 px-4 text-center font-medium">
          {lang === 'kn'
            ? 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ — ಎಲ್ಲಾ ಪಾಠಗಳು ಮತ್ತು ಪ್ರಗತಿ ಸಾಧನದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿದೆ.'
            : 'Offline Mode Active — Studying smoothly from local device storage.'}
        </div>
      )}

      {/* Mobile Bottom Thumb Navigation (<=60px height, <15% viewport cap) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE7DF]"
      >
        <div
          className="grid items-center h-15 px-1"
          style={{ gridTemplateColumns: `repeat(${mobileNavItems.length}, minmax(0, 1fr))` }}
        >
          {mobileNavItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active ? 'text-[#14532D] font-semibold' : 'text-[#475A4E]'
                }`}
              >
                {item.icon}
                <span className="text-[10px] leading-tight truncate max-w-[68px]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 border border-[#DCE7DF] shadow-lg">
            <h3 className="font-display text-lg font-bold text-[#17231C]">
              Install GramLearn Offline
            </h3>
            <p className="mt-2 text-sm text-[#475A4E] leading-relaxed">
              1. Tap the <strong>Share</strong> button in Safari toolbar.<br />
              2. Scroll down and tap <strong>Add to Home Screen</strong> for full offline study.
            </p>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 w-full min-h-[44px] rounded-xl bg-[#14532D] text-white text-sm font-semibold cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};
