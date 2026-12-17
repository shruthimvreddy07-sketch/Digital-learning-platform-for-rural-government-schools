import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Globe, GraduationCap, WifiOff } from 'lucide-react';
import { AppLanguage, ClassLevel } from '../types/syllabus';
import { UI_TEXT } from '../data/uiTranslations';

interface OnboardingViewProps {
  onComplete: (classLevel: ClassLevel, language: AppLanguage, studentName: string) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'welcome' | 'select_class' | 'select_language'>('welcome');
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(8);
  const [selectedLanguage, setSelectedLanguage] = useState<AppLanguage>('en');
  const [studentName, setStudentName] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const classes: { level: ClassLevel; title: string; subtitle: string; knTitle: string }[] = [
    {
      level: 8,
      title: 'Class 8',
      knTitle: '8ನೇ ತರಗತಿ',
      subtitle: 'Karnataka State Board · 6 Subjects · Notes, Textbook, Quiz & Question Bank',
    },
    {
      level: 9,
      title: 'Class 9',
      knTitle: '9ನೇ ತರಗತಿ',
      subtitle: 'Karnataka State Board · 6 Subjects · Notes, Textbook, Quiz & Question Bank',
    },
    {
      level: 10,
      title: 'Class 10 (SSLC)',
      knTitle: '10ನೇ ತರಗತಿ (SSLC)',
      subtitle: 'All Core Features + Previous Year SSLC Question Papers & Mock Exams',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#17231C] flex flex-col justify-center px-4 py-8 sm:px-6 lg:px-10">
      <div className="max-w-5xl w-full mx-auto">
        {step === 'welcome' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#DCE7DF] rounded-3xl overflow-hidden shadow-sm">
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#14532D] flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src="/icon.svg"
                      alt="GramLearn logo"
                      className="w-9 h-9 object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <span className="font-display text-2xl font-bold text-[#14532D] tracking-tight block">
                      GramLearn
                    </span>
                    <span className="text-xs text-[#475A4E] font-kannada">
                      ಗ್ರಾಮ್‌ಲರ್ನ್ · Karnataka State Board
                    </span>
                  </div>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17231C] leading-tight mb-4">
                  Learn. Practise. Improve.
                </h1>
                <p className="text-base sm:text-lg text-[#475A4E] leading-relaxed mb-6">
                  Your complete offline study companion for Karnataka State Board Classes 8, 9, and 10 in both English and ಕನ್ನಡ mediums.
                </p>

                <div className="space-y-3 text-sm text-[#17231C] mb-8">
                  <div className="flex items-start gap-3">
                    <WifiOff className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                    <span>Works completely offline without internet, login, or advertisements.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <BookOpen className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                    <span>Chapter-wise study notes, textbooks, quizzes, question banks, and weekly progress.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                    <span>Equal full support for Classes 8, 9 & 10 — plus SSLC Past Papers for Class 10.</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setStep('select_class')}
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white font-semibold text-base inline-flex items-center justify-center gap-3 transition-colors cursor-pointer"
                >
                  <span>{UI_TEXT.startLearning.en}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F0F6F1] relative min-h-[240px] lg:min-h-[460px]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/gramlearn_onboarding_hero_1797352933459.jpg"
                  alt="Karnataka State Board school textbooks and study desk illustration"
                  className="w-full h-full object-cover lg:h-full"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <BookOpen className="w-16 h-16 text-[#14532D] mb-4" />
                  <p className="font-display text-xl font-bold text-[#14532D]">
                    Classes 8 · 9 · 10
                  </p>
                  <p className="text-sm text-[#475A4E] mt-1">
                    English & ಕನ್ನಡ Medium · Offline Ready
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {step === 'select_class' && (
          <div className="max-w-2xl mx-auto bg-white border border-[#DCE7DF] rounded-3xl p-6 sm:p-10 shadow-sm">
            <button
              onClick={() => setStep('welcome')}
              className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#475A4E] hover:text-[#14532D] mb-6 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <p className="text-xs font-medium text-[#15803D] mb-2">
              Quick Setup · 1 of 2
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C] mb-2">
              {UI_TEXT.step1Title.en}
            </h2>
            <p className="text-sm text-[#475A4E] mb-6 font-kannada">
              {UI_TEXT.step1Title.kn} · You can change your class anytime in Settings.
            </p>

            <div className="space-y-3 mb-8">
              {classes.map((item) => {
                const active = selectedClass === item.level;
                return (
                  <button
                    key={item.level}
                    onClick={() => setSelectedClass(item.level)}
                    className={`w-full min-h-[76px] text-left p-5 rounded-2xl border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                      active
                        ? 'bg-[#F0F6F1] border-[#14532D] ring-1 ring-[#14532D]'
                        : 'bg-white border-[#DCE7DF] hover:bg-[#FAF8F2]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-display text-lg font-bold text-[#17231C]">
                          {item.title}
                        </span>
                        <span className="text-sm text-[#475A4E] font-kannada">
                          · {item.knTitle}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#475A4E] mt-1">
                        {item.subtitle}
                      </p>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                        active
                          ? 'bg-[#14532D] border-[#14532D] text-white'
                          : 'border-[#DCE7DF] bg-white'
                      }`}
                    >
                      {active && <Check className="w-4 h-4" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setStep('select_language')}
              className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Next: Select Language</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {step === 'select_language' && (
          <div className="max-w-2xl mx-auto bg-white border border-[#DCE7DF] rounded-3xl p-6 sm:p-10 shadow-sm">
            <button
              onClick={() => setStep('select_class')}
              className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#475A4E] hover:text-[#14532D] mb-6 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Class Selection</span>
            </button>

            <p className="text-xs font-medium text-[#15803D] mb-2">
              Quick Setup · 2 of 2
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17231C] mb-2">
              {UI_TEXT.step2Title.en}
            </h2>
            <p className="text-sm text-[#475A4E] mb-6 font-kannada">
              {UI_TEXT.step2Title.kn}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <button
                onClick={() => setSelectedLanguage('en')}
                className={`min-h-[104px] p-5 rounded-2xl border text-left transition-colors flex flex-col justify-between cursor-pointer ${
                  selectedLanguage === 'en'
                    ? 'bg-[#F0F6F1] border-[#14532D] ring-1 ring-[#14532D]'
                    : 'bg-white border-[#DCE7DF] hover:bg-[#FAF8F2]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <Globe className="w-5 h-5 text-[#14532D]" />
                  {selectedLanguage === 'en' && (
                    <span className="w-6 h-6 rounded-full bg-[#14532D] text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <div>
                  <span className="font-display text-lg font-bold text-[#17231C] block">
                    English
                  </span>
                  <span className="text-xs text-[#475A4E]">
                    English Medium Notes & Quizzes
                  </span>
                </div>
              </button>

              <button
                onClick={() => setSelectedLanguage('kn')}
                className={`min-h-[104px] p-5 rounded-2xl border text-left transition-colors flex flex-col justify-between cursor-pointer ${
                  selectedLanguage === 'kn'
                    ? 'bg-[#F0F6F1] border-[#14532D] ring-1 ring-[#14532D]'
                    : 'bg-white border-[#DCE7DF] hover:bg-[#FAF8F2]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <Globe className="w-5 h-5 text-[#14532D]" />
                  {selectedLanguage === 'kn' && (
                    <span className="w-6 h-6 rounded-full bg-[#14532D] text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <div>
                  <span className="font-display text-lg font-bold text-[#17231C] block font-kannada">
                    ಕನ್ನಡ
                  </span>
                  <span className="text-xs text-[#475A4E] font-kannada">
                    ಕನ್ನಡ ಮಾಧ್ಯಮ ಟಿಪ್ಪಣಿ ಮತ್ತು ರಸಪ್ರಶ್ನೆ
                  </span>
                </div>
              </button>
            </div>

            <div className="mb-8">
              <label
                htmlFor="student-name-input"
                className="block text-sm font-medium text-[#17231C] mb-2"
              >
                {selectedLanguage === 'kn'
                  ? 'ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು (ಐಚ್ಛಿಕ — ಬಹು ಪ್ರೊಫೈಲ್‌ಗಳಿಗೆ)'
                  : 'Student Name (Optional — for sibling profiles on this phone)'}
              </label>
              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder={selectedLanguage === 'kn' ? 'ಉದಾ: ಕಾವ್ಯ / ರಾಹುಲ್' : 'e.g., Kavya or Rahul'}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-[#DCE7DF] bg-[#FAF8F2] text-[#17231C] focus:outline-none focus:border-[#14532D]"
              />
            </div>

            <button
              onClick={() =>
                onComplete(
                  selectedClass,
                  selectedLanguage,
                  studentName.trim() || (selectedLanguage === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿ 1' : 'Student 1')
                )
              }
              className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>
                {selectedLanguage === 'kn' ? UI_TEXT.continueBtn.kn : UI_TEXT.continueBtn.en}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
