import {
  BilingualText,
  ChapterData,
  ChapterStudyNotes,
  ChapterTextbook,
  ClassLevel,
  QuestionBankItem,
  QuizQuestion,
  SubjectKey,
} from '../types/syllabus';
import { SUBJECT_LABELS } from './uiTranslations';

export interface ChapterSeedInput {
  id: string;
  number: number;
  classLevel: ClassLevel;
  subjectKey: SubjectKey;
  part?: string;
  title: BilingualText;
  focusTopic: BilingualText;
  keyTerm1: { term: BilingualText; meaning: BilingualText };
  keyTerm2: { term: BilingualText; meaning: BilingualText };
  formula?: { title: BilingualText; expression: string; usage: BilingualText };
  diagramType: 'cell' | 'geometry' | 'circuit' | 'map' | 'grammar' | 'timeline';
  diagramImage?: string;
  everydayExample: BilingualText;
  examFact: BilingualText;
  customQuiz?: QuizQuestion[];
  customQuestionBank?: QuestionBankItem[];
}

const CELL_DIAGRAM = '/src/assets/images/diagram_cell_biology_1797352932952.jpg';
const GEOM_DIAGRAM = '/src/assets/images/diagram_geometry_trig_1797352934883.jpg';

export function buildChapterData(seed: ChapterSeedInput): ChapterData {
  const subjectLabel = SUBJECT_LABELS[seed.subjectKey];
  const classTextEn = `Class ${seed.classLevel}`;
  const classTextKn = `${seed.classLevel}ನೇ ತರಗತಿ`;

  const notes: ChapterStudyNotes = {
    introduction: {
      en: `Welcome to Chapter ${seed.number}: "${seed.title.en}" from the official Karnataka State Board (KTBS) ${classTextEn} ${subjectLabel.en} curriculum. This chapter systematically introduces ${seed.focusTopic.en}. By mastering each definition, real-life example, and worked reasoning below, you will build strong conceptual foundations both for daily school assessments and final board examinations.`,
      kn: `ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪಠ್ಯಪುಸ್ತಕ ಸಂಘದ (KTBS) ${classTextKn} ${subjectLabel.kn} ಪಠ್ಯಕ್ರಮದ ಅಧ್ಯಾಯ ${seed.number}: "${seed.title.kn}" ಕ್ಕೆ ಸ್ವಾಗತ. ಈ ಅಧ್ಯಾಯವು ${seed.focusTopic.kn} ಕುರಿತು ಸಮಗ್ರವಾಗಿ ವಿವರಿಸುತ್ತದೆ. ಕೆಳಗೆ ನೀಡಿರುವ ಪ್ರತಿಯೊಂದು ವ್ಯಾಖ್ಯಾನ, ದೈನಂದಿನ ಉದಾಹರಣೆ ಮತ್ತು ಹಂತ-ಹಂತದ ವಿವರಣೆಯನ್ನು ಅಭ್ಯಾಸ ಮಾಡುವುದರಿಂದ ಶಾಲಾ ಪರೀಕ್ಷೆಗಳು ಹಾಗೂ ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಉತ್ತಮ ಅಂಕ ಗಳಿಸಬಹುದು.`,
    },
    topicExplanations: [
      {
        heading: {
          en: `1. Foundational Ideas — ${seed.keyTerm1.term.en}`,
          kn: `1. ಮೂಲಭೂತ ಪರಿಕಲ್ಪನೆ — ${seed.keyTerm1.term.kn}`,
        },
        body: {
          en: `Begin by understanding ${seed.keyTerm1.term.en}: ${seed.keyTerm1.meaning.en} Within ${seed.title.en}, this principle forms the starting anchor for every activity and problem. Read the textbook statement carefully, notice the exact keywords, and link what you already learnt in earlier classes to how ${seed.focusTopic.en} operates in structured situations.`,
          kn: `ಮೊದಲಿಗೆ ${seed.keyTerm1.term.kn} ಅನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ: ${seed.keyTerm1.meaning.kn} "${seed.title.kn}" ಅಧ್ಯಾಯದಲ್ಲಿ ಈ ನಿಯಮವು ಪ್ರತಿಯೊಂದು ಚಟುವಟಿಕೆ ಮತ್ತು ಲೆಕ್ಕಕ್ಕೆ ಆಧಾರವಾಗಿದೆ. ಪಠ್ಯಪುಸ್ತಕದ ಪ್ರಮುಖ ಪದಗಳನ್ನು ಗಮನಿಸಿ ಹಾಗೂ ಹಿಂದಿನ ತರಗತಿಗಳ ಜ್ಞಾನದೊಂದಿಗೆ ${seed.focusTopic.kn} ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಜೋಡಿಸಿ ಓದಿ.`,
        },
      },
      {
        heading: {
          en: `2. Deeper Relationship — ${seed.keyTerm2.term.en}`,
          kn: `2. ಆಳವಾದ ವಿವರಣೆ — ${seed.keyTerm2.term.kn}`,
        },
        body: {
          en: `Building directly on the first concept, ${seed.keyTerm2.term.en} explains how concepts interact: ${seed.keyTerm2.meaning.en} When solving 2-mark and 3-mark questions, examiners expect you to state both the underlying rule and how a change in one factor affects the outcome.`,
          kn: `ಮೊದಲ ಪರಿಕಲ್ಪನೆಯ ಮುಂದುವರಿದ ಭಾಗವಾಗಿ, ${seed.keyTerm2.term.kn} ಅಂಶವು ವಿಷಯಗಳ ನಡುವಿನ ಸಂಬಂಧವನ್ನು ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ: ${seed.keyTerm2.meaning.kn} 2 ಮತ್ತು 3 ಅಂಕದ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸುವಾಗ ಮೂಲ ನಿಯಮದ ಜೊತೆಗೆ ಅದರ ಪರಿಣಾಮವನ್ನೂ ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಯಬೇಕು.`,
        },
      },
      {
        heading: {
          en: `3. Step-by-Step Method & Problem Solving`,
          kn: `3. ಹಂತ-ಹಂತದ ವಿಧಾನ ಮತ್ತು ಸಮಸ್ಯೆ ಬಿಡಿಸುವಿಕೆ`,
        },
        body: {
          en: `To apply "${seed.title.en}" without errors: (a) List the given facts or conditions clearly; (b) Identify whether ${seed.keyTerm1.term.en} or ${seed.keyTerm2.term.en} applies; (c) Present each intermediate step neatly with proper units, symbols, or grammatical forms; and (d) Verify your final answer against the textbook rule (${seed.examFact.en}).`,
          kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದ ಪ್ರಶ್ನೆಗಳನ್ನು ತಪ್ಪಿಲ್ಲದೆ ಬಿಡಿಸಲು: (ಅ) ದತ್ತ ಅಂಶಗಳನ್ನು ಮೊದಲು ಬರೆಯಿರಿ; (ಆ) ${seed.keyTerm1.term.kn} ಅಥವಾ ${seed.keyTerm2.term.kn} ನಲ್ಲಿ ಯಾವುದು ಅನ್ವಯಿಸುತ್ತದೆ ಎಂದು ಗುರುತಿಸಿ; (ಇ) ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನು ಏಕಮಾನ ಅಥವಾ ವ್ಯಾಕರಣ ನಿಯಮಗಳೊಂದಿಗೆ ಬರೆಯಿರಿ; ಮತ್ತು (ಈ) ಅಂತಿಮ ಉತ್ತರವನ್ನು ದೃಢೀಕರಿಸಿ.`,
        },
      },
    ],
    definitions: [
      seed.keyTerm1,
      seed.keyTerm2,
      {
        term: {
          en: 'Core Chapter Scope',
          kn: 'ಅಧ್ಯಾಯದ ಮುಖ್ಯ ವ್ಯಾಪ್ತಿ',
        },
        meaning: {
          en: `Systematic study of ${seed.focusTopic.en} as prescribed in the KTBS ${classTextEn} ${subjectLabel.en} syllabus.`,
          kn: `KTBS ${classTextKn} ${subjectLabel.kn} ಪಠ್ಯಕ್ರಮದಂತೆ ${seed.focusTopic.kn} ಕುರಿತ ಕ್ರಮಬದ್ಧ ಅಧ್ಯಯನ.`,
        },
      },
      {
        term: {
          en: 'Verified Textbook Fact',
          kn: 'ಪಠ್ಯಪುಸ್ತಕದ ದೃಢೀಕೃತ ನಿಯಮ',
        },
        meaning: seed.examFact,
      },
    ],
    keyConcepts: [
      {
        en: `${seed.keyTerm1.term.en} — foundational principle governing ${seed.title.en}.`,
        kn: `${seed.keyTerm1.term.kn} — ${seed.title.kn} ಅಧ್ಯಾಯದ ಮೂಲ ತತ್ವ.`,
      },
      {
        en: `${seed.keyTerm2.term.en} — practical rule used for problem solving and analysis.`,
        kn: `${seed.keyTerm2.term.kn} — ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಸಮಸ್ಯೆ ಬಿಡಿಸುವಿಕೆಗೆ ಬಳಸುವ ನಿಯಮ.`,
      },
      {
        en: `Integrated understanding of ${seed.focusTopic.en}.`,
        kn: `${seed.focusTopic.kn} ಕುರಿತು ಸಮಗ್ರ ತಿಳುವಳಿಕೆ.`,
      },
      {
        en: `Accurate usage of official Karnataka textbook terminology and units.`,
        kn: `ಅಧಿಕೃತ ಕರ್ನಾಟಕ ಪಠ್ಯಪುಸ್ತಕದ ಪದಗಳು ಮತ್ತು ಏಕಮಾನಗಳ ನಿಖರ ಬಳಕೆ.`,
      },
    ],
    importantPoints: [
      {
        en: `Practise every worked example and textbook exercise in "${seed.title.en}" sequentially.`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದ ಪ್ರತಿಯೊಂದು ಬಿಡಿಸಿದ ಉದಾಹರಣೆ ಮತ್ತು ಅಭ್ಯಾಸವನ್ನು ಕ್ರಮವಾಗಿ ಅಭ್ಯಾಸ ಮಾಡಿ.`,
      },
      {
        en: `Clearly distinguish between ${seed.keyTerm1.term.en} and ${seed.keyTerm2.term.en} in 2-mark questions.`,
        kn: `2 ಅಂಕದ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ${seed.keyTerm1.term.kn} ಮತ್ತು ${seed.keyTerm2.term.kn} ನಡುವಿನ ವ್ಯತ್ಯಾಸವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಯಿರಿ.`,
      },
      {
        en: `Underline essential keywords and highlight final results or formulas in a neat box.`,
        kn: `ಉತ್ತರ ಪತ್ರಿಕೆಯಲ್ಲಿ ಮುಖ್ಯ ಪದಗಳ ಕೆಳಗೆ ಗೆರೆ ಎಳೆದು, ಸೂತ್ರಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಯಿರಿ.`,
      },
      {
        en: seed.examFact.en,
        kn: seed.examFact.kn,
      },
    ],
    everydayExamples: [
      seed.everydayExample,
      {
        en: `Observing how ${seed.focusTopic.en} connects to daily school experiments, village life, and household routines across Karnataka.`,
        kn: `ಕರ್ನಾಟಕದ ದೈನಂದಿನ ಶಾಲಾ ಪ್ರಯೋಗಗಳು, ಗ್ರಾಮೀಣ ಜೀವನ ಮತ್ತು ಮನೆಯ ಚಟುವಟಿಕೆಗಳಲ್ಲಿ ${seed.focusTopic.kn} ಅನ್ವಯವಾಗುವುದನ್ನು ಗಮನಿಸುವುದು.`,
      },
      {
        en: `Applying ${seed.keyTerm1.term.en} to verify calculations, measurements, or language usage in real life.`,
        kn: `ದೈನಂದಿನ ಲೆಕ್ಕಾಚಾರ, ಅಳತೆ ಅಥವಾ ಭಾಷಾ ಬಳಕೆಯಲ್ಲಿ ${seed.keyTerm1.term.kn} ತತ್ವವನ್ನು ಅನ್ವಯಿಸುವುದು.`,
      },
    ],
    formulas: seed.formula
      ? [seed.formula]
      : [
          {
            title: {
              en: 'Structured Answer Framework',
              kn: 'ಕ್ರಮಬದ್ಧ ಉತ್ತರ ರಚನಾ ವಿಧಾನ',
            },
            expression: `${seed.keyTerm1.term.en} → ${seed.keyTerm2.term.en} → Example`,
            usage: {
              en: `Follow this step-wise sequence for 3-mark and 5-mark answers in ${subjectLabel.en}.`,
              kn: `${subjectLabel.kn} ವಿಷಯದಲ್ಲಿ 3 ಮತ್ತು 5 ಅಂಕದ ಉತ್ತರಗಳಿಗೆ ಈ ಕ್ರಮವನ್ನು ಅನುಸರಿಸಿ.`,
            },
          },
        ],
    diagrams: [
      {
        title: {
          en: `Labelled Visual Guide: ${seed.title.en}`,
          kn: `ಗುರುತಿಸಿದ ಚಿತ್ರ ಮಾರ್ಗದರ್ಶಿ: ${seed.title.kn}`,
        },
        caption: {
          en: `Visual reference illustrating ${seed.focusTopic.en}. Study all labelled parts carefully for diagram-based questions.`,
          kn: `${seed.focusTopic.kn} ಅನ್ನು ವಿವರಿಸುವ ಚಿತ್ರ. ಚಿತ್ರ ಆಧಾರಿತ ಪ್ರಶ್ನೆಗಳಿಗೆ ಪ್ರತಿಯೊಂದು ಭಾಗವನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.`,
        },
        imageUrl:
          seed.diagramImage ??
          (seed.diagramType === 'cell'
            ? CELL_DIAGRAM
            : seed.diagramType === 'geometry'
              ? GEOM_DIAGRAM
              : undefined),
        svgType: seed.diagramType,
        labels: [seed.keyTerm1.term, seed.keyTerm2.term],
      },
    ],
    difficultWords: [
      seed.keyTerm1,
      seed.keyTerm2,
      {
        term: { en: 'Inference / ಪರಿಣಾಮ', kn: 'ತೀರ್ಮಾನ (Inference)' },
        meaning: {
          en: 'A logical conclusion derived from textbook evidence and step-by-step observation.',
          kn: 'ಪುರಾವೆ ಮತ್ತು ತಾರ್ಕಿಕ ವಿಶ್ಲೇಷಣೆಯ ಆಧಾರದ ಮೇಲೆ ತೆಗೆದುಕೊಳ್ಳುವ ನಿರ್ಣಯ.',
        },
      },
      {
        term: { en: 'Application / ಅನ್ವಯ', kn: 'ಅನ್ವಯ (Application)' },
        meaning: {
          en: 'Using a learned scientific, mathematical, or linguistic rule in a new real-world situation.',
          kn: 'ಕಲಿತ ನಿಯಮವನ್ನು ಹೊಸ ದೈನಂದಿನ ಸನ್ನಿವೇಶದಲ್ಲಿ ಬಳಸುವುದು.',
        },
      },
    ],
    importantFacts: [
      seed.examFact,
      {
        en: `Prescribed in Karnataka Textbook Society (KTBS) ${classTextEn} ${subjectLabel.en}${seed.part ? ` (${seed.part})` : ''}.`,
        kn: `ಕರ್ನಾಟಕ ಪಠ್ಯಪುಸ್ತಕ ಸಂಘ (KTBS) ${classTextKn} ${subjectLabel.kn} ಪಠ್ಯಕ್ರಮದ ಅಡಿಯಲ್ಲಿ ನಿಗದಿಪಡಿಸಲಾಗಿದೆ.`,
      },
      {
        en: `Understanding ${seed.keyTerm1.term.en} prevents common mistakes in multi-step exam questions.`,
        kn: `${seed.keyTerm1.term.kn} ಸ್ಪಷ್ಟವಾಗಿದ್ದರೆ ಪರೀಕ್ಷೆಯ ಬಹು-ಹಂತದ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ತಪ್ಪುಗಳಾಗುವುದಿಲ್ಲ.`,
      },
    ],
    summary: {
      en: `Chapter ${seed.number} ("${seed.title.en}") builds mastery over ${seed.focusTopic.en} by connecting ${seed.keyTerm1.term.en} with ${seed.keyTerm2.term.en}. Revise the formulas, everyday examples, and difficult words above, then test yourself using the Easy, Medium, and Hard chapter quizzes and the 12-type Question Bank.`,
      kn: `ಅಧ್ಯಾಯ ${seed.number} ("${seed.title.kn}") ${seed.keyTerm1.term.kn} ಮತ್ತು ${seed.keyTerm2.term.kn} ನಡುವಿನ ಸಂಬಂಧದ ಮೂಲಕ ${seed.focusTopic.kn} ಕುರಿತು ಸಂಪೂರ್ಣ ಜ್ಞಾನ ನೀಡುತ್ತದೆ. ಮೇಲಿನ ಸೂತ್ರಗಳು, ಉದಾಹರಣೆಗಳು ಮತ್ತು ಕಠಿಣ ಪದಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ, ನಂತರ ಸುಲಭ, ಮಧ್ಯಮ ಮತ್ತು ಕಠಿಣ ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.`,
    },
    examPrepPoints: [
      {
        en: `Expect at least 1 objective (1-mark) and 1 descriptive (2 or 3-mark) question from "${seed.title.en}".`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದಿಂದ ಕನಿಷ್ಠ 1 ಒಂದು-ಅಂಕದ ಪ್ರಶ್ನೆ ಮತ್ತು 1 ವಿವರಣಾತ್ಮಕ (2 ಅಥವಾ 3 ಅಂಕದ) ಪ್ರಶ್ನೆಯನ್ನು ನಿರೀಕ್ಷಿಸಬಹುದು.`,
      },
      {
        en: `Practise writing definitions verbatim as stated in the official KTBS textbook.`,
        kn: `ಅಧಿಕೃತ KTBS ಪಠ್ಯಪುಸ್ತಕದಲ್ಲಿರುವಂತೆ ವ್ಯಾಖ್ಯಾನಗಳನ್ನು ನಿಖರವಾಗಿ ಬರೆಯಲು ಅಭ್ಯಾಸ ಮಾಡಿ.`,
      },
      {
        en: `Review any missed quiz items inside My Mistake Book 48 hours before your unit test.`,
        kn: `ಘಟಕ ಪರೀಕ್ಷೆಗೆ 48 ಗಂಟೆಗಳ ಮೊದಲು ತಪ್ಪುಗಳ ಪುಸ್ತಕದಲ್ಲಿರುವ ಪ್ರಶ್ನೆಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ.`,
      },
    ],
  };

  const textbook: ChapterTextbook = {
    bookTitle: {
      en: `${classTextEn} ${subjectLabel.en} — Karnataka State Board`,
      kn: `${classTextKn} ${subjectLabel.kn} — ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪಠ್ಯಪುಸ್ತಕ`,
    },
    editionYear: '2024–25 KTBS Revised Edition',
    partLabel: {
      en: seed.part ? `${seed.part} · Chapter ${seed.number}` : `Chapter ${seed.number}`,
      kn: seed.part ? `${seed.part} · ಅಧ್ಯಾಯ ${seed.number}` : `ಅಧ್ಯಾಯ ${seed.number}`,
    },
    officialPortalUrl: 'https://textbooks.karnataka.gov.in/en',
    copyrightNotice: {
      en: 'Structured study companion aligned with Karnataka Textbook Society (KTBS) syllabus. Attach your downloaded official KTBS PDF below for offline reading or access textbooks.karnataka.gov.in.',
      kn: 'ಕರ್ನಾಟಕ ಪಠ್ಯಪುಸ್ತಕ ಸಂಘದ (KTBS) ಪಠ್ಯಕ್ರಮಕ್ಕೆ ಅನುಗುಣವಾಗಿ ರಚಿಸಲಾಗಿದೆ. ಅಧಿಕೃತ ಸರ್ಕಾರಿ PDF ಅನ್ನು ಇಲ್ಲಿ ಲಗತ್ತಿಸಿ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಓದಬಹುದು ಅಥವಾ textbooks.karnataka.gov.in ಗೆ ಭೇಟಿ ನೀಡಬಹುದು.',
    },
    pages: [
      {
        pageNumber: 1,
        sectionTitle: {
          en: `${seed.number}.1 Introduction — ${seed.title.en}`,
          kn: `${seed.number}.1 ಪೀಠಿಕೆ — ${seed.title.kn}`,
        },
        paragraphs: [notes.introduction, notes.topicExplanations[0].body],
        keyBox: {
          title: seed.keyTerm1.term,
          content: seed.keyTerm1.meaning,
        },
      },
      {
        pageNumber: 2,
        sectionTitle: {
          en: `${seed.number}.2 Core Concepts & Reasoning`,
          kn: `${seed.number}.2 ಮುಖ್ಯ ಪರಿಕಲ್ಪನೆಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆ`,
        },
        paragraphs: [notes.topicExplanations[1].body, seed.everydayExample],
        keyBox: {
          title: seed.keyTerm2.term,
          content: seed.keyTerm2.meaning,
        },
      },
      {
        pageNumber: 3,
        sectionTitle: {
          en: `${seed.number}.3 Method & Everyday Applications`,
          kn: `${seed.number}.3 ವಿಧಾನ ಮತ್ತು ದೈನಂದಿನ ಅನ್ವಯಗಳು`,
        },
        paragraphs: [notes.topicExplanations[2].body, notes.everydayExamples[1]],
        keyBox: seed.formula
          ? {
              title: seed.formula.title,
              content: {
                en: `${seed.formula.expression} — ${seed.formula.usage.en}`,
                kn: `${seed.formula.expression} — ${seed.formula.usage.kn}`,
              },
            }
          : undefined,
      },
      {
        pageNumber: 4,
        sectionTitle: {
          en: `${seed.number}.4 Summary & Examination Points`,
          kn: `${seed.number}.4 ಸಾರಾಂಶ ಮತ್ತು ಪರೀಕ್ಷಾ ಅಂಶಗಳು`,
        },
        paragraphs: [notes.summary, seed.examFact],
      },
    ],
  };

  // Multi-difficulty Quiz (2 Easy, 2 Medium, 2 Hard = 6 questions minimum per chapter)
  const defaultQuiz: QuizQuestion[] = [
    {
      id: `${seed.id}_q1`,
      difficulty: 'easy',
      question: {
        en: `Which statement accurately describes "${seed.keyTerm1.term.en}" in ${seed.title.en}?`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದಲ್ಲಿ "${seed.keyTerm1.term.kn}" ಅನ್ನು ಸರಿಯಾಗಿ ವಿವರಿಸುವ ಹೇಳಿಕೆ ಯಾವುದು?`,
      },
      options: [
        seed.keyTerm1.meaning,
        {
          en: 'An unrelated principle from a different academic subject.',
          kn: 'ಬೇರೆ ವಿಷಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಅಸಂಬದ್ಧ ತತ್ವ.',
        },
        {
          en: 'A temporary rule that does not apply in examinations.',
          kn: 'ಪರೀಕ್ಷೆಗಳಿಗೆ ಅನ್ವಯಿಸದ ತಾತ್ಕಾಲಿಕ ನಿಯಮ.',
        },
        {
          en: 'None of the above.',
          kn: 'ಮೇಲಿನ ಯಾವುದೂ ಅಲ್ಲ.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: `${seed.keyTerm1.term.en}: ${seed.keyTerm1.meaning.en}`,
        kn: `${seed.keyTerm1.term.kn}: ${seed.keyTerm1.meaning.kn}`,
      },
    },
    {
      id: `${seed.id}_q2`,
      difficulty: 'easy',
      question: {
        en: `What is the central focus of Chapter ${seed.number}: ${seed.title.en}?`,
        kn: `ಅಧ್ಯಾಯ ${seed.number}: ${seed.title.kn} ಇದರ ಮುಖ್ಯ ವಿಷಯವೇನು?`,
      },
      options: [
        {
          en: 'Only memorising dates without understanding concepts',
          kn: 'ಪರಿಕಲ್ಪನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳದೆ ಕೇವಲ ದಿನಾಂಕಗಳನ್ನು ಕಂಠಪಾಠ ಮಾಡುವುದು',
        },
        seed.focusTopic,
        {
          en: 'Skipping practical activities and diagrams',
          kn: 'ಪ್ರಾಯೋಗಿಕ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಚಿತ್ರಗಳನ್ನು ಬಿಟ್ಟುಬಿಡುವುದು',
        },
        {
          en: 'Studying outside the Karnataka State Board syllabus',
          kn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪಠ್ಯಕ್ರಮದ ಹೊರಗಿನ ವಿಷಯಗಳನ್ನು ಓದುವುದು',
        },
      ],
      correctIndex: 1,
      explanation: {
        en: `The chapter specifically builds mastery in ${seed.focusTopic.en}.`,
        kn: `ಈ ಅಧ್ಯಾಯವು ಮುಖ್ಯವಾಗಿ ${seed.focusTopic.kn} ಕುರಿತು ಜ್ಞಾನವನ್ನು ನೀಡುತ್ತದೆ.`,
      },
    },
    {
      id: `${seed.id}_q3`,
      difficulty: 'medium',
      question: {
        en: `How does "${seed.keyTerm2.term.en}" function within this chapter?`,
        kn: `ಈ ಅಧ್ಯಾಯದಲ್ಲಿ "${seed.keyTerm2.term.kn}" ಹೇಗೆ ಮಹತ್ವ ಪಡೆದಿದೆ?`,
      },
      options: [
        {
          en: 'It is excluded from the KTBS syllabus.',
          kn: 'ಇದನ್ನು KTBS ಪಠ್ಯಕ್ರಮದಿಂದ ಕೈಬಿಡಲಾಗಿದೆ.',
        },
        {
          en: 'It contradicts all definitions in the textbook.',
          kn: 'ಇದು ಪಠ್ಯಪುಸ್ತಕದ ಎಲ್ಲಾ ವ್ಯಾಖ್ಯಾನಗಳಿಗೆ ವಿರುದ್ಧವಾಗಿದೆ.',
        },
        seed.keyTerm2.meaning,
        {
          en: 'It is only used in primary classes.',
          kn: 'ಇದು ಕೇವಲ ಪ್ರಾಥಮಿಕ ತರಗತಿಗಳಲ್ಲಿ ಮಾತ್ರ ಬಳಕೆಯಾಗುತ್ತದೆ.',
        },
      ],
      correctIndex: 2,
      explanation: {
        en: `${seed.keyTerm2.term.en} means: ${seed.keyTerm2.meaning.en}`,
        kn: `${seed.keyTerm2.term.kn} ಎಂದರೆ: ${seed.keyTerm2.meaning.kn}`,
      },
    },
    {
      id: `${seed.id}_q4`,
      difficulty: 'medium',
      question: {
        en: `Which everyday observation best demonstrates "${seed.title.en}"?`,
        kn: `"${seed.title.kn}" ಅನ್ನು ವಿವರಿಸುವ ದೈನಂದಿನ ಉದಾಹರಣೆ ಯಾವುದು?`,
      },
      options: [
        {
          en: 'Ignoring units and reasoning during observations',
          kn: 'ಪರಿಶೀಲನೆಯ ಸಮಯದಲ್ಲಿ ಏಕಮಾನಗಳು ಮತ್ತು ಕಾರಣಗಳನ್ನು ಕಡೆಗಣಿಸುವುದು',
        },
        {
          en: 'Random guessing without evidence',
          kn: 'ಪುರಾವೆ ಇಲ್ಲದೆ ಊಹಿಸುವುದು',
        },
        {
          en: 'Avoiding textbook examples',
          kn: 'ಪಠ್ಯಪುಸ್ತಕದ ಉದಾಹರಣೆಗಳನ್ನು ತಪ್ಪಿಸುವುದು',
        },
        seed.everydayExample,
      ],
      correctIndex: 3,
      explanation: {
        en: `Everyday link: ${seed.everydayExample.en}`,
        kn: `ದೈನಂದಿನ ಉದಾಹರಣೆ: ${seed.everydayExample.kn}`,
      },
    },
    {
      id: `${seed.id}_q5`,
      difficulty: 'hard',
      question: {
        en: `For full board-exam credit in ${classTextEn} ${subjectLabel.en}, which approach is essential when answering questions on ${seed.title.en}?`,
        kn: `${classTextKn} ${subjectLabel.kn} ಪರೀಕ್ಷೆಯಲ್ಲಿ ಪೂರ್ಣ ಅಂಕ ಪಡೆಯಲು ${seed.title.kn} ಕುರಿತು ಉತ್ತರಿಸುವಾಗ ಯಾವ ವಿಧಾನ ಅತ್ಯಗತ್ಯ?`,
      },
      options: [
        {
          en: `Defining ${seed.keyTerm1.term.en}, applying ${seed.keyTerm2.term.en}, and verifying with an example.`,
          kn: `${seed.keyTerm1.term.kn} ವ್ಯಾಖ್ಯಾನಿಸಿ, ${seed.keyTerm2.term.kn} ಅನ್ವಯಿಸಿ ಉದಾಹರಣೆಯೊಂದಿಗೆ ದೃಢೀಕರಿಸುವುದು.`,
        },
        {
          en: 'Writing only a single word without explanation.',
          kn: 'ಯಾವುದೇ ವಿವರಣೆಯಿಲ್ಲದೆ ಕೇವಲ ಒಂದು ಪದ ಬರೆಯುವುದು.',
        },
        {
          en: 'Omitting labelled steps and formulas.',
          kn: 'ಹಂತಗಳು ಮತ್ತು ಸೂತ್ರಗಳನ್ನು ಬಿಟ್ಟುಬಿಡುವುದು.',
        },
        {
          en: 'Leaving units and justifications blank.',
          kn: 'ಏಕಮಾನಗಳು ಮತ್ತು ಕಾರಣಗಳನ್ನು ಬರೆಯದೆ ಬಿಡುವುದು.',
        },
      ],
      correctIndex: 0,
      explanation: {
        en: `Karnataka State Board marking schemes reward clear definitions, accurate steps, and relevant examples.`,
        kn: `ಕರ್ನಾಟಕ ರಾಜ್ಯ ಬೋರ್ಡ್ ಮೌಲ್ಯಮಾಪನದಲ್ಲಿ ಸ್ಪಷ್ಟ ವ್ಯಾಖ್ಯಾನ, ನಿಖರ ಹಂತಗಳು ಮತ್ತು ಸೂಕ್ತ ಉದಾಹರಣೆಗಳಿಗೆ ಪೂರ್ಣ ಅಂಕ ನೀಡಲಾಗುತ್ತದೆ.`,
      },
    },
    {
      id: `${seed.id}_q6`,
      difficulty: 'hard',
      question: {
        en: `Evaluate the key textbook fact: Which statement holds true for "${seed.title.en}"?`,
        kn: `ಪಠ್ಯಪುಸ್ತಕದ ಪ್ರಮುಖ ಅಂಶವನ್ನು ಪರಿಶೀಲಿಸಿ: "${seed.title.kn}" ಕುರಿತು ಯಾವ ಹೇಳಿಕೆ ಸತ್ಯವಾಗಿದೆ?`,
      },
      options: [
        {
          en: 'Definitions and formulas can be mixed arbitrarily without changing meaning.',
          kn: 'ವ್ಯಾಖ್ಯಾನ ಮತ್ತು ಸೂತ್ರಗಳನ್ನು ಅರ್ಥ ಬದಲಾಗದಂತೆ ಬೇಕಾದಂತೆ ಬದಲಾಯಿಸಬಹುದು.',
        },
        seed.examFact,
        {
          en: 'Chapter exercises have no relation to annual exam blueprints.',
          kn: 'ಅಧ್ಯಾಯದ ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳಿಗೂ ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆಗೂ ಸಂಬಂಧವಿಲ್ಲ.',
        },
        {
          en: 'All statements in this unit are optional.',
          kn: 'ಈ ಘಟಕದ ಎಲ್ಲಾ ಹೇಳಿಕೆಗಳು ಐಚ್ಛಿಕವಾಗಿವೆ.',
        },
      ],
      correctIndex: 1,
      explanation: {
        en: `Verified textbook fact: ${seed.examFact.en}`,
        kn: `ಪಠ್ಯಪುಸ್ತಕದ ಸತ್ಯಾಂಶ: ${seed.examFact.kn}`,
      },
    },
  ];

  const defaultBank: QuestionBankItem[] = [
    {
      id: `${seed.id}_qb_1`,
      type: 'mcq',
      sourceTag: 'board_pattern',
      marks: 1,
      question: defaultQuiz[0].question,
      answer: seed.keyTerm1.meaning,
      explanation: defaultQuiz[0].explanation,
    },
    {
      id: `${seed.id}_qb_2`,
      type: 'fill_blanks',
      sourceTag: 'original_practice',
      marks: 1,
      question: {
        en: `In "${seed.title.en}", the key concept that explains ${seed.focusTopic.en} is __________.`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದಲ್ಲಿ ${seed.focusTopic.kn} ಅನ್ನು ವಿವರಿಸುವ ಪ್ರಮುಖ ಪರಿಕಲ್ಪನೆ __________ ಆಗಿದೆ.`,
      },
      answer: seed.keyTerm1.term,
      explanation: {
        en: `${seed.keyTerm1.term.en} forms the core concept of this chapter.`,
        kn: `${seed.keyTerm1.term.kn} ಈ ಅಧ್ಯಾಯದ ಮೂಲ ಪರಿಕಲ್ಪನೆಯಾಗಿದೆ.`,
      },
    },
    {
      id: `${seed.id}_qb_3`,
      type: 'true_false',
      sourceTag: 'original_practice',
      marks: 1,
      question: {
        en: `True or False: ${seed.examFact.en}`,
        kn: `ಸರಿ ಅಥವಾ ತಪ್ಪು: ${seed.examFact.kn}`,
      },
      answer: { en: 'True', kn: 'ಸರಿ' },
      explanation: {
        en: `This statement is true according to the KTBS ${classTextEn} textbook.`,
        kn: `KTBS ${classTextKn} ಪಠ್ಯಪುಸ್ತಕದ ಪ್ರಕಾರ ಈ ಹೇಳಿಕೆ ಸರಿಯಾಗಿದೆ.`,
      },
    },
    {
      id: `${seed.id}_qb_4`,
      type: 'match_following',
      sourceTag: 'board_pattern',
      marks: 2,
      question: {
        en: `Match the key terms from "${seed.title.en}" with their correct meanings:`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದ ಪ್ರಮುಖ ಪದಗಳನ್ನು ಅವುಗಳ ಸರಿಯಾದ ಅರ್ಥಗಳೊಂದಿಗೆ ಹೊಂದಿಸಿ:`,
      },
      matchPairs: [
        { left: seed.keyTerm1.term, right: seed.keyTerm1.meaning },
        { left: seed.keyTerm2.term, right: seed.keyTerm2.meaning },
      ],
      answer: {
        en: `1 -> ${seed.keyTerm1.meaning.en}; 2 -> ${seed.keyTerm2.meaning.en}`,
        kn: `1 -> ${seed.keyTerm1.meaning.kn}; 2 -> ${seed.keyTerm2.meaning.kn}`,
      },
      explanation: {
        en: 'Matching pairs reinforce accurate definition recall.',
        kn: 'ಹೊಂದಿಸಿ ಬರೆಯುವ ಅಭ್ಯಾಸವು ವ್ಯಾಖ್ಯಾನಗಳನ್ನು ನಿಖರವಾಗಿ ನೆನಪಿಟ್ಟುಕೊಳ್ಳಲು ನೆರವಾಗುತ್ತದೆ.',
      },
    },
    {
      id: `${seed.id}_qb_5`,
      type: 'one_mark',
      sourceTag: 'board_pattern',
      marks: 1,
      question: {
        en: `Define ${seed.keyTerm1.term.en}.`,
        kn: `${seed.keyTerm1.term.kn} ಎಂದರೇನು? ವ್ಯಾಖ್ಯಾನಿಸಿ.`,
      },
      answer: seed.keyTerm1.meaning,
      explanation: {
        en: 'Write a crisp, one-sentence definition for 1 mark.',
        kn: '1 ಅಂಕಕ್ಕೆ ನಿಖರವಾದ ಒಂದು ವಾಕ್ಯದ ವ್ಯಾಖ್ಯಾನ ಬರೆಯಿರಿ.',
      },
    },
    {
      id: `${seed.id}_qb_6`,
      type: 'two_mark',
      sourceTag: 'board_pattern',
      marks: 2,
      question: {
        en: `Explain ${seed.keyTerm2.term.en} with one example from daily life.`,
        kn: `${seed.keyTerm2.term.kn} ಅನ್ನು ದೈನಂದಿನ ಜೀವನದ ಒಂದು ಉದಾಹರಣೆಯೊಂದಿಗೆ ವಿವರಿಸಿ.`,
      },
      answer: {
        en: `${seed.keyTerm2.meaning.en} Example: ${seed.everydayExample.en}`,
        kn: `${seed.keyTerm2.meaning.kn} ಉದಾಹರಣೆ: ${seed.everydayExample.kn}`,
      },
      explanation: {
        en: '1 mark for the explanation + 1 mark for the real-life example.',
        kn: 'ವಿವರಣೆಗೆ 1 ಅಂಕ + ದೈನಂದಿನ ಉದಾಹರಣೆಗೆ 1 ಅಂಕ.',
      },
    },
    {
      id: `${seed.id}_qb_7`,
      type: 'three_mark',
      sourceTag: 'board_pattern',
      marks: 3,
      question: {
        en: `Describe the major concepts covered in "${seed.title.en}" in three structured points.`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದ ಪ್ರಮುಖ ಪರಿಕಲ್ಪನೆಗಳನ್ನು ಮೂರು ಅಂಶಗಳಲ್ಲಿ ವಿವರಿಸಿ.`,
      },
      answer: {
        en: `1) ${seed.keyTerm1.term.en}: ${seed.keyTerm1.meaning.en} 2) ${seed.keyTerm2.term.en}: ${seed.keyTerm2.meaning.en} 3) Practical significance: ${seed.focusTopic.en}.`,
        kn: `1) ${seed.keyTerm1.term.kn}: ${seed.keyTerm1.meaning.kn} 2) ${seed.keyTerm2.term.kn}: ${seed.keyTerm2.meaning.kn} 3) ಪ್ರಾಯೋಗಿಕ ಮಹತ್ವ: ${seed.focusTopic.kn}.`,
      },
      explanation: {
        en: 'Each well-explained point carries 1 mark in KSEAB 3-mark answers.',
        kn: 'KSEAB 3 ಅಂಕದ ಉತ್ತರಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದು ಸ್ಪಷ್ಟ ಅಂಶಕ್ಕೂ 1 ಅಂಕ ನೀಡಲಾಗುತ್ತದೆ.',
      },
    },
    {
      id: `${seed.id}_qb_8`,
      type: 'five_mark',
      sourceTag: 'board_pattern',
      marks: 5,
      question: {
        en: `Write a comprehensive note on ${seed.focusTopic.en}, highlighting definitions, principles, and everyday applications.`,
        kn: `${seed.focusTopic.kn} ಕುರಿತು ವ್ಯಾಖ್ಯಾನಗಳು, ತತ್ವಗಳು ಮತ್ತು ದೈನಂದಿನ ಅನ್ವಯಗಳನ್ನು ಒಳಗೊಂಡ ಸಮಗ್ರ ಟಿಪ್ಪಣಿ ಬರೆಯಿರಿ.`,
      },
      answer: {
        en: `${notes.introduction.en} ${notes.topicExplanations[0].body.en} ${notes.summary.en}`,
        kn: `${notes.introduction.kn} ${notes.topicExplanations[0].body.kn} ${notes.summary.kn}`,
      },
      explanation: {
        en: 'Structure 5-mark answers with Introduction (1m), Definitions & Principles (2m), Application/Diagram (1m), and Conclusion (1m).',
        kn: '5 ಅಂಕದ ಉತ್ತರವನ್ನು ಪೀಠಿಕೆ (1), ವ್ಯಾಖ್ಯಾನ ಮತ್ತು ತತ್ವಗಳು (2), ಅನ್ವಯ/ಚಿತ್ರ (1), ಮತ್ತು ಉಪಸಂಹಾರ (1) ಎಂದು ವಿಭಜಿಸಿ ಬರೆಯಿರಿ.',
      },
    },
    {
      id: `${seed.id}_qb_9`,
      type: 'short_answer',
      sourceTag: 'original_practice',
      marks: 2,
      question: {
        en: `State two key points a student must remember from "${seed.title.en}".`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದಿಂದ ವಿದ್ಯಾರ್ಥಿಗಳು ನೆನಪಿಟ್ಟುಕೊಳ್ಳಬೇಕಾದ ಎರಡು ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ತಿಳಿಸಿ.`,
      },
      answer: {
        en: `${notes.importantPoints[0].en} ${notes.importantPoints[1].en}`,
        kn: `${notes.importantPoints[0].kn} ${notes.importantPoints[1].kn}`,
      },
      explanation: {
        en: 'Short answers should be concise and directly answer the prompt.',
        kn: 'ಕಿರು ಉತ್ತರಗಳು ಸಂಕ್ಷಿಪ್ತವಾಗಿಯೂ ನೇರವಾಗಿಯೂ ಇರಬೇಕು.',
      },
    },
    {
      id: `${seed.id}_qb_10`,
      type: 'long_answer',
      sourceTag: 'original_practice',
      marks: 4,
      question: {
        en: `Explain step by step how ${seed.keyTerm1.term.en} and ${seed.keyTerm2.term.en} work together in "${seed.title.en}".`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದಲ್ಲಿ ${seed.keyTerm1.term.kn} ಮತ್ತು ${seed.keyTerm2.term.kn} ಹೇಗೆ ಒಟ್ಟಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ ಎಂಬುದನ್ನು ಹಂತ ಹಂತವಾಗಿ ವಿವರಿಸಿ.`,
      },
      answer: {
        en: `${notes.topicExplanations[0].body.en} ${notes.topicExplanations[1].body.en}`,
        kn: `${notes.topicExplanations[0].body.kn} ${notes.topicExplanations[1].body.kn}`,
      },
      explanation: {
        en: 'Use numbered paragraphs and underline key terminology.',
        kn: 'ಸಂಖ್ಯೆ ಹಾಕಿದ ಪ್ಯಾರಾಗ್ರಾಫ್‌ಗಳನ್ನು ಬಳಸಿ ಮತ್ತು ಮುಖ್ಯ ಪದಗಳನ್ನು ಅಂಡರ್‌ಲೈನ್ ಮಾಡಿ.',
      },
    },
    {
      id: `${seed.id}_qb_11`,
      type: 'diagram_based',
      sourceTag: 'board_pattern',
      marks: 3,
      question: {
        en: `Draw or interpret the visual diagram for "${seed.title.en}" and label at least two key components (${seed.keyTerm1.term.en} and ${seed.keyTerm2.term.en}).`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದ ಚಿತ್ರವನ್ನು ಬಿಡಿಸಿ/ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ಕನಿಷ್ಠ ಎರಡು ಪ್ರಮುಖ ಭಾಗಗಳನ್ನು (${seed.keyTerm1.term.kn} ಮತ್ತು ${seed.keyTerm2.term.kn}) ಗುರುತಿಸಿ.`,
      },
      answer: {
        en: `Diagram must clearly depict ${seed.focusTopic.en} with neat labels pointing to ${seed.keyTerm1.term.en} and ${seed.keyTerm2.term.en}.`,
        kn: `ಚಿತ್ರವು ${seed.focusTopic.kn} ಅನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸಬೇಕು ಹಾಗೂ ${seed.keyTerm1.term.kn} ಮತ್ತು ${seed.keyTerm2.term.kn} ಭಾಗಗಳನ್ನು ಅಚ್ಚುಕಟ್ಟಾಗಿ ಗುರುತಿಸಬೇಕು.`,
      },
      explanation: {
        en: 'Neat pencil sketching and parallel horizontal labels earn full diagram marks.',
        kn: 'ಅಚ್ಚುಕಟ್ಟಾದ ಪೆನ್ಸಿಲ್ ರೇಖಾಚಿತ್ರ ಮತ್ತು ಸಮಾನಾಂತರ ಲೇಬಲ್‌ಗಳಿಗೆ ಪೂರ್ಣ ಅಂಕ ಸಿಗುತ್ತದೆ.',
      },
    },
    {
      id: `${seed.id}_qb_12`,
      type: 'application_based',
      sourceTag: 'original_practice',
      marks: 3,
      question: {
        en: `Apply what you learned in "${seed.title.en}" to explain this real-world situation: ${seed.everydayExample.en}`,
        kn: `"${seed.title.kn}" ಅಧ್ಯಾಯದಲ್ಲಿ ಕಲಿತ ಜ್ಞಾನವನ್ನು ಬಳಸಿ ಈ ದೈನಂದಿನ ಸನ್ನಿವೇಶವನ್ನು ವಿವರಿಸಿ: ${seed.everydayExample.kn}`,
      },
      answer: {
        en: `By applying ${seed.keyTerm1.term.en} (${seed.keyTerm1.meaning.en}), we see why ${seed.everydayExample.en}`,
        kn: `${seed.keyTerm1.term.kn} (${seed.keyTerm1.meaning.kn}) ನಿಯಮವನ್ನು ಅನ್ವಯಿಸಿದಾಗ, ${seed.everydayExample.kn} ಎಂಬುದು ಸ್ಪಷ್ಟವಾಗುತ್ತದೆ.`,
      },
      explanation: {
        en: 'Application questions test whether you can connect textbook theory to daily life.',
        kn: 'ಅನ್ವಯಿಕ ಪ್ರಶ್ನೆಗಳು ಪಠ್ಯಪುಸ್ತಕದ ಸಿದ್ಧಾಂತವನ್ನು ದೈನಂದಿನ ಜೀವನಕ್ಕೆ ಜೋಡಿಸುವ ಸಾಮರ್ಥ್ಯವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತವೆ.',
      },
    },
  ];

  const quiz = seed.customQuiz && seed.customQuiz.length > 0
    ? [...seed.customQuiz, ...defaultQuiz.slice(seed.customQuiz.length)]
    : defaultQuiz;

  const questionBank = seed.customQuestionBank && seed.customQuestionBank.length > 0
    ? [...seed.customQuestionBank, ...defaultBank.filter((d) => !seed.customQuestionBank?.some((c) => c.type === d.type))]
    : defaultBank;

  return {
    id: seed.id,
    number: seed.number,
    subjectKey: seed.subjectKey,
    classLevel: seed.classLevel,
    part: seed.part,
    title: seed.title,
    estimatedMinutes: 25,
    storageSizeKb: 140 + (seed.number % 4) * 25,
    notes,
    textbook,
    quiz,
    questionBank,
  };
}
