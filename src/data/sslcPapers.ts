import { SSLCPaper } from '../types/syllabus';

export const KSEAB_OFFICIAL_URL = 'https://kseab.karnataka.gov.in';

export const SSLC_PAPERS: SSLCPaper[] = [
  {
    id: 'sslc_math_2024_annual',
    subjectKey: 'mathematics',
    year: 2024,
    examType: 'annual',
    title: {
      en: 'SSLC March/April 2024 Annual Examination — Mathematics',
      kn: 'SSLC ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2024 ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ — ಗಣಿತ',
    },
    durationMinutes: 195,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Aligned with KSEAB SSLC March/April 2024 Annual Examination pattern (80 Marks, 38 Questions). Official full PDF is archived on kseab.karnataka.gov.in.',
      kn: 'KSEAB SSLC ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2024 ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆಯ ಮಾದರಿಗೆ ಅನುಗುಣವಾಗಿದೆ (80 ಅಂಕಗಳು). ಪೂರ್ಣ ಅಧಿಕೃತ PDF kseab.karnataka.gov.in ನಲ್ಲಿ ಲಭ್ಯವಿದೆ.',
    },
    storageSizeKb: 210,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'I. Multiple Choice Questions (1 Mark Each)', kn: 'I. ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು (ತಲಾ 1 ಅಂಕ)' },
        items: [
          {
            id: 'sslc_m24_q1',
            section: 'Part A — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: 'In an Arithmetic Progression, if aₙ = 2n + 1, then the common difference (d) of the given progression is:',
              kn: 'ಒಂದು ಸಮಾಂತರ ಶ್ರೇಢಿಯಲ್ಲಿ aₙ = 2n + 1 ಆದರೆ, ಆ ಶ್ರೇಢಿಯ ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ (d) ಎಷ್ಟು?',
            },
            options: [
              { en: '0', kn: '0' },
              { en: '1', kn: '1' },
              { en: '2', kn: '2' },
              { en: '3', kn: '3' },
            ],
            correctOptionIndex: 2,
            modelAnswer: { en: '2', kn: '2' },
            markingGuidance: {
              en: 'a₁ = 2(1)+1 = 3, a₂ = 2(2)+1 = 5. Therefore d = a₂ − a₁ = 5 − 3 = 2 (1 Mark).',
              kn: 'a₁ = 3, a₂ = 5. ಆದ್ದರಿಂದ d = 5 − 3 = 2 (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_m24_q2',
            section: 'Part A — MCQ',
            questionNumber: 2,
            marks: 1,
            isObjective: true,
            question: {
              en: 'The pair of linear equations x + 2y − 4 = 0 and 2x + 4y − 12 = 0 represent:',
              kn: 'x + 2y − 4 = 0 ಮತ್ತು 2x + 4y − 12 = 0 ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳ ಜೋಡಿಯು ಪ್ರತಿನಿಧಿಸುವ ರೇಖೆಗಳು:',
            },
            options: [
              { en: 'Intersecting lines', kn: 'ಛೇದಿಸುವ ರೇಖೆಗಳು' },
              { en: 'Parallel lines', kn: 'ಸಮಾಂತರ ರೇಖೆಗಳು' },
              { en: 'Coincident lines', kn: 'ಐಕ್ಯವಾಗುವ ರೇಖೆಗಳು' },
              { en: 'Perpendicular lines', kn: 'ಲಂಬ ರೇಖೆಗಳು' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: 'Parallel lines', kn: 'ಸಮಾಂತರ ರೇಖೆಗಳು' },
            markingGuidance: {
              en: 'a₁/a₂ = 1/2, b₁/b₂ = 2/4 = 1/2, c₁/c₂ = −4/−12 = 1/3. Since a₁/a₂ = b₁/b₂ ≠ c₁/c₂, the lines are parallel (1 Mark).',
              kn: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ಆಗಿರುವುದರಿಂದ ಅವು ಸಮಾಂತರ ರೇಖೆಗಳು (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_m24_q3',
            section: 'Part A — MCQ',
            questionNumber: 3,
            marks: 1,
            isObjective: true,
            question: {
              en: 'The value of sin² 30° + cos² 30° is:',
              kn: 'sin² 30° + cos² 30° ಇದರ ಬೆಲೆ:',
            },
            options: [
              { en: '0', kn: '0' },
              { en: '1/2', kn: '1/2' },
              { en: '1', kn: '1' },
              { en: '√3/2', kn: '√3/2' },
            ],
            correctOptionIndex: 2,
            modelAnswer: { en: '1', kn: '1' },
            markingGuidance: {
              en: 'By trigonometric identity sin²θ + cos²θ = 1 (1 Mark).',
              kn: 'ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣ sin²θ + cos²θ = 1 ಪ್ರಕಾರ ಉತ್ತರ 1 (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_m24_q4',
            section: 'Part A — MCQ',
            questionNumber: 4,
            marks: 1,
            isObjective: true,
            question: {
              en: 'The discriminant of the quadratic equation x² − 4x + 4 = 0 is:',
              kn: 'x² − 4x + 4 = 0 ವರ್ಗ ಸಮೀಕರಣದ ಶೋಧಕದ ಬೆಲೆ:',
            },
            options: [
              { en: '0', kn: '0' },
              { en: '8', kn: '8' },
              { en: '16', kn: '16' },
              { en: '−16', kn: '−16' },
            ],
            correctOptionIndex: 0,
            modelAnswer: { en: '0', kn: '0' },
            markingGuidance: {
              en: 'Δ = b² − 4ac = (−4)² − 4(1)(4) = 16 − 16 = 0 (1 Mark).',
              kn: 'Δ = (−4)² − 4(1)(4) = 16 − 16 = 0 (1 ಅಂಕ).',
            },
          },
        ],
      },
      {
        pageNumber: 2,
        sectionLabel: { en: 'II. Short & Long Answer Questions (2, 3 & 4 Marks)', kn: 'II. ಕಿರು ಮತ್ತು ದೀರ್ಘ ಉತ್ತರ ಪ್ರಶ್ನೆಗಳು (2, 3 ಮತ್ತು 4 ಅಂಕ)' },
        items: [
          {
            id: 'sslc_m24_q5',
            section: 'Part B — 2 Marks',
            questionNumber: 5,
            marks: 2,
            isObjective: false,
            question: {
              en: 'Find the sum of the first 20 terms of the Arithmetic Progression 3, 8, 13, ... using the formula.',
              kn: 'ಸೂತ್ರವನ್ನು ಬಳಸಿ 3, 8, 13, ... ಸಮಾಂತರ ಶ್ರೇಢಿಯ ಮೊದಲ 20 ಪದಗಳ ಮೊತ್ತವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.',
            },
            modelAnswer: {
              en: 'Given: a = 3, d = 8 − 3 = 5, n = 20.\nSₙ = (n/2)[2a + (n − 1)d]\nS₂₀ = (20/2)[2(3) + (20 − 1)5] = 10[6 + 95] = 10 × 101 = 1010.',
              kn: 'ದತ್ತ: a = 3, d = 5, n = 20.\nSₙ = (n/2)[2a + (n − 1)d]\nS₂₀ = 10[6 + 19(5)] = 10 × 101 = 1010.',
            },
            markingGuidance: {
              en: '½ Mark for writing a, d, n · ½ Mark for formula · ½ Mark for substitution · ½ Mark for final answer 1010.',
              kn: 'ದತ್ತಾಂಶಕ್ಕೆ ½ ಅಂಕ · ಸೂತ್ರಕ್ಕೆ ½ ಅಂಕ · ಆದೇಶಕ್ಕೆ ½ ಅಂಕ · ಅಂತಿಮ ಉತ್ತರ 1010ಕ್ಕೆ ½ ಅಂಕ.',
            },
          },
          {
            id: 'sslc_m24_q6',
            section: 'Part C — 4 Marks Theorem',
            questionNumber: 6,
            marks: 4,
            isObjective: false,
            question: {
              en: 'State and prove Thales Theorem (Basic Proportionality Theorem).',
              kn: 'ಥೇಲ್ಸ್ ಪ್ರಮೇಯವನ್ನು (ಮೂಲ ಅನುಪಾತತೆ ಪ್ರಮೇಯ) ನಿರೂಪಿಸಿ ಸಾಧಿಸಿ.',
            },
            modelAnswer: {
              en: 'Statement: If a line is drawn parallel to one side of a triangle intersecting the other two sides, then it divides the two sides in the same ratio.\nProof: Construct ΔABC with DE || BC, join BE and CD, draw EN ⊥ AB and DM ⊥ AC. Compare Area(ΔADE)/Area(ΔBDE) = AD/DB and Area(ΔADE)/Area(ΔCED) = AE/EC. Since ΔBDE and ΔCED lie on same base DE and between parallels DE || BC, their areas are equal. Hence AD/DB = AE/EC.',
              kn: 'ನಿರೂಪಣೆ: ತ್ರಿಭುಜದ ಒಂದು ಬಾಹುವಿಗೆ ಸಮಾಂತರವಾಗಿ ಎಳೆದ ಸರಳರೇಖೆಯು ಉಳಿದೆರಡು ಬಾಹುಗಳನ್ನು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ.\nಸಾಧನೆ: ΔABC ಯಲ್ಲಿ DE || BC ಎಳೆದು BE ಮತ್ತು CD ಸೇರಿಸಿ, EN ⊥ AB ಮತ್ತು DM ⊥ AC ರಚಿಸಿ ವಿಸ್ತೀರ್ಣಗಳ ಅನುಪಾತದಿಂದ AD/DB = AE/EC ಎಂದು ಸಾಧಿಸಬೇಕು.',
            },
            markingGuidance: {
              en: '1 Mark for Statement · ½ Mark for Diagram & Given · ½ Mark for Construction · 2 Marks for logical proof.',
              kn: 'ನಿರೂಪಣೆಗೆ 1 ಅಂಕ · ಚಿತ್ರ ಮತ್ತು ದತ್ತಕ್ಕೆ ½ ಅಂಕ · ರಚನೆಗೆ ½ ಅಂಕ · ಸಾಧನೆಗೆ 2 ಅಂಕಗಳು.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_math_2025_model',
    subjectKey: 'mathematics',
    year: 2025,
    examType: 'model',
    title: {
      en: 'KSEAB SSLC 2024–25 Official Model Question Paper — Mathematics',
      kn: 'KSEAB SSLC 2024–25 ಅಧಿಕೃತ ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ — ಗಣಿತ',
    },
    durationMinutes: 195,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Follows the 2024–25 KSEAB SSLC Model Question Paper blueprint. Full set downloadable from kseab.karnataka.gov.in.',
      kn: '2024–25 KSEAB SSLC ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ನೀಲನಕ್ಷೆಯಂತೆ ರಚಿಸಲಾಗಿದೆ.',
    },
    storageSizeKb: 185,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'I. Objective Practice Questions', kn: 'I. ಬಹು ಆಯ್ಕೆ ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_m25m_q1',
            section: 'Part A — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: 'If the roots of ax² + bx + c = 0 are real and equal, then:',
              kn: 'ax² + bx + c = 0 ವರ್ಗ ಸಮೀಕರಣದ ಮೂಲಗಳು ವಾಸ್ತವ ಮತ್ತು ಸಮನಾಗಿದ್ದರೆ:',
            },
            options: [
              { en: 'b² − 4ac > 0', kn: 'b² − 4ac > 0' },
              { en: 'b² − 4ac = 0', kn: 'b² − 4ac = 0' },
              { en: 'b² − 4ac < 0', kn: 'b² − 4ac < 0' },
              { en: 'b² + 4ac = 0', kn: 'b² + 4ac = 0' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: 'b² − 4ac = 0', kn: 'b² − 4ac = 0' },
            markingGuidance: {
              en: 'Equal real roots occur strictly when Discriminant Δ = 0 (1 Mark).',
              kn: 'ಶೋಧಕ Δ = 0 ಆದಾಗ ಮಾತ್ರ ಮೂಲಗಳು ವಾಸ್ತವ ಮತ್ತು ಸಮನಾಗಿರುತ್ತವೆ (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_m25m_q2',
            section: 'Part A — MCQ',
            questionNumber: 2,
            marks: 1,
            isObjective: true,
            question: {
              en: 'The empirical relationship between Mean, Median and Mode is:',
              kn: 'ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ ಮತ್ತು ಬಹುಲಕಗಳ ನಡುವಿನ ಪ್ರಾಯೋಗಿಕ ಸಂಬಂಧ:',
            },
            options: [
              { en: '3 Median = Mode + 2 Mean', kn: '3 ಮಧ್ಯಾಂಕ = ಬಹುಲಕ + 2 ಸರಾಸರಿ' },
              { en: '3 Mean = Mode + 2 Median', kn: '3 ಸರಾಸರಿ = ಬಹುಲಕ + 2 ಮಧ್ಯಾಂಕ' },
              { en: 'Mode = 2 Median − 3 Mean', kn: 'ಬಹುಲಕ = 2 ಮಧ್ಯಾಂಕ − 3 ಸರಾಸರಿ' },
              { en: 'Median = Mode + Mean', kn: 'ಮಧ್ಯಾಂಕ = ಬಹುಲಕ + ಸರಾಸರಿ' },
            ],
            correctOptionIndex: 0,
            modelAnswer: { en: '3 Median = Mode + 2 Mean', kn: '3 ಮಧ್ಯಾಂಕ = ಬಹುಲಕ + 2 ಸರಾಸರಿ' },
            markingGuidance: {
              en: 'Standard KSEAB formula recall (1 Mark).',
              kn: 'ಪ್ರಮಾಣಿತ ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಸೂತ್ರ (1 ಅಂಕ).',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_sci_2024_annual',
    subjectKey: 'science',
    year: 2024,
    examType: 'annual',
    title: {
      en: 'SSLC March/April 2024 Annual Examination — Science',
      kn: 'SSLC ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2024 ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ — ವಿಜ್ಞಾನ',
    },
    durationMinutes: 195,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Covers Physics, Chemistry, and Biology sections per KSEAB SSLC 2024 Annual Paper blueprint (80 Marks).',
      kn: 'KSEAB SSLC 2024 ವಾರ್ಷಿಕ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ಮಾದರಿಯಂತೆ ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ ಮತ್ತು ಜೀವಶಾಸ್ತ್ರ ವಿಭಾಗಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
    },
    storageSizeKb: 225,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'Part A — Physics & Chemistry MCQs', kn: 'ವಿಭಾಗ A — ಭೌತ ಮತ್ತು ರಸಾಯನಶಾಸ್ತ್ರ ಬಹು ಆಯ್ಕೆ' },
        items: [
          {
            id: 'sslc_s24_q1',
            section: 'Physics — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: 'The SI unit of electric potential difference is:',
              kn: 'ವಿದ್ಯುತ್ ವಿಭವಾಂತರದ SI ಏಕಮಾನ ಯಾವುದು?',
            },
            options: [
              { en: 'Ampere (A)', kn: 'ಆಂಪಿಯರ್ (A)' },
              { en: 'Ohm (Ω)', kn: 'ಓಮ್ (Ω)' },
              { en: 'Volt (V)', kn: 'ವೋಲ್ಟ್ (V)' },
              { en: 'Watt (W)', kn: 'ವ್ಯಾಟ್ (W)' },
            ],
            correctOptionIndex: 2,
            modelAnswer: { en: 'Volt (V)', kn: 'ವೋಲ್ಟ್ (V)' },
            markingGuidance: {
              en: '1 Volt = 1 Joule / 1 Coulomb (1 Mark).',
              kn: '1 ವೋಲ್ಟ್ = 1 ಜೌಲ್ / 1 ಕೂಲಂಬ್ (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_s24_q2',
            section: 'Chemistry — MCQ',
            questionNumber: 2,
            marks: 1,
            isObjective: true,
            question: {
              en: 'The salt used by doctors for supporting fractured bones in the right position is:',
              kn: 'ಮುರಿದ ಮೂಳೆಗಳಿಗೆ ಸರಿಯಾದ ಸ್ಥಿತಿಯಲ್ಲಿ ಆಧಾರ ನೀಡಲು ವೈದ್ಯರು ಬಳಸುವ ಲವಣ:',
            },
            options: [
              { en: 'Sodium carbonate (Na₂CO₃·10H₂O)', kn: 'ಸೋಡಿಯಂ ಕಾರ್ಬೋನೇಟ್' },
              { en: 'Plaster of Paris (CaSO₄·½H₂O)', kn: 'ಪ್ಲಾಸ್ಟರ್ ಆಫ್ ಪ್ಯಾರಿಸ್ (CaSO₄·½H₂O)' },
              { en: 'Bleaching powder (CaOCl₂)', kn: 'ಚೆಲುವೆ ಪುಡಿ (CaOCl₂)' },
              { en: 'Sodium hydrogen carbonate (NaHCO₃)', kn: 'ಅಡುಗೆ ಸೋಡಾ (NaHCO₃)' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: 'Plaster of Paris (CaSO₄·½H₂O)', kn: 'ಪ್ಲಾಸ್ಟರ್ ಆಫ್ ಪ್ಯಾರಿಸ್ (CaSO₄·½H₂O)' },
            markingGuidance: {
              en: 'Plaster of Paris sets into a hard gypsum mass when mixed with water (1 Mark).',
              kn: 'ನೀರಿನೊಂದಿಗೆ ಬೆರೆಸಿದಾಗ ಪ್ಲಾಸ್ಟರ್ ಆಫ್ ಪ್ಯಾರಿಸ್ ಗಟ್ಟಿಯಾದ ಜಿಪ್ಸಮ್ ಆಗುತ್ತದೆ (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_s24_q3',
            section: 'Biology — MCQ',
            questionNumber: 3,
            marks: 1,
            isObjective: true,
            question: {
              en: 'Which part of the human brain maintains posture and equilibrium of the body?',
              kn: 'ಮಾನವ ಮಿದುಳಿನ ಯಾವ ಭಾಗವು ದೇಹದ ಭಂಗಿ ಮತ್ತು ಸಮತೋಲನವನ್ನು ಕಾಪಾಡುತ್ತದೆ?',
            },
            options: [
              { en: 'Cerebrum', kn: 'ಮಹಾಮಸ್ತಿಷ್ಕ (Cerebrum)' },
              { en: 'Medulla', kn: 'ಮೆಡುಲ್ಲಾ' },
              { en: 'Cerebellum', kn: 'ಅನುಮಸ್ತಿಷ್ಕ (Cerebellum)' },
              { en: 'Pons', kn: 'ಪಾನ್ಸ್' },
            ],
            correctOptionIndex: 2,
            modelAnswer: { en: 'Cerebellum', kn: 'ಅನುಮಸ್ತಿಷ್ಕ (Cerebellum)' },
            markingGuidance: {
              en: 'Cerebellum coordinates voluntary movements, posture, and balance (1 Mark).',
              kn: 'ಅನುಮಸ್ತಿಷ್ಕವು ದೇಹದ ಸಮತೋಲನ ಮತ್ತು ಐಚ್ಛಿಕ ಚಲನೆಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ (1 ಅಂಕ).',
            },
          },
        ],
      },
      {
        pageNumber: 2,
        sectionLabel: { en: 'Part B — Descriptive & Diagram Questions', kn: 'ವಿಭಾಗ B — ವಿವರಣಾತ್ಮಕ ಮತ್ತು ಚಿತ್ರ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_s24_q4',
            section: 'Physics — 2 Marks',
            questionNumber: 4,
            marks: 2,
            isObjective: false,
            question: {
              en: 'State Ohm’s Law. Why are copper and aluminium wires usually employed for electricity transmission?',
              kn: 'ಓಮ್‌ನ ನಿಯಮವನ್ನು ನಿರೂಪಿಸಿ. ವಿದ್ಯುತ್ ಪ್ರಸರಣಕ್ಕೆ ಸಾಮಾನ್ಯವಾಗಿ ತಾಮ್ರ ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂ ತಂತಿಗಳನ್ನು ಏಕೆ ಬಳಸುತ್ತಾರೆ?',
            },
            modelAnswer: {
              en: 'Ohm’s Law: At constant temperature, the potential difference V across the ends of a given metallic wire in an electric circuit is directly proportional to the current flowing through it (V = IR).\nCopper and aluminium have very low electrical resistivity, allowing smooth current flow with minimal heat loss.',
              kn: 'ಓಮ್‌ನ ನಿಯಮ: ಸ್ಥಿರ ತಾಪಮಾನದಲ್ಲಿ ವಾಹಕದ ತುದಿಗಳ ನಡುವಿನ ವಿಭವಾಂತರವು ಅದರ ಮೂಲಕ ಹರಿಯುವ ವಿದ್ಯುತ್ ಪ್ರವಾಹಕ್ಕೆ ನೇರ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ (V = IR).\nತಾಮ್ರ ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂ ಅತ್ಯಂತ ಕಡಿಮೆ ರೋಧಶೀಲತೆ ಹೊಂದಿರುವ ಉತ್ತಮ ವಿದ್ಯುತ್ ವಾಹಕಗಳಾಗಿವೆ.',
            },
            markingGuidance: {
              en: '1 Mark for Ohm’s law statement + 1 Mark for low resistivity reason.',
              kn: 'ನಿಯಮ ನಿರೂಪಣೆಗೆ 1 ಅಂಕ + ಕಡಿಮೆ ರೋಧಶೀಲತೆ ಕಾರಣಕ್ಕೆ 1 ಅಂಕ.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_sci_2023_supp',
    subjectKey: 'science',
    year: 2023,
    examType: 'supplementary',
    title: {
      en: 'SSLC June 2023 Supplementary Examination — Science',
      kn: 'SSLC ಜೂನ್ 2023 ಪೂರಕ ಪರೀಕ್ಷೆ — ವಿಜ್ಞಾನ',
    },
    durationMinutes: 195,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Structured practice paper matching KSEAB June 2023 Supplementary Science format.',
      kn: 'KSEAB ಜೂನ್ 2023 ಪೂರಕ ವಿಜ್ಞಾನ ಪರೀಕ್ಷೆಯ ಮಾದರಿಗೆ ಅನುಗುಣವಾಗಿದೆ.',
    },
    storageSizeKb: 195,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'Objective Questions', kn: 'ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_s23s_q1',
            section: 'Chemistry — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: 'During the electrolysis of water, the volume ratio of Hydrogen to Oxygen gas liberated is:',
              kn: 'ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆಯಲ್ಲಿ ಬಿಡುಗಡೆಯಾಗುವ ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಅನಿಲಗಳ ಗಾತ್ರದ ಅನುಪಾತ:',
            },
            options: [
              { en: '1 : 2', kn: '1 : 2' },
              { en: '2 : 1', kn: '2 : 1' },
              { en: '1 : 1', kn: '1 : 1' },
              { en: '1 : 8', kn: '1 : 8' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: '2 : 1', kn: '2 : 1' },
            markingGuidance: {
              en: 'From 2H₂O → 2H₂ + O₂, 2 volumes of H₂ and 1 volume of O₂ are produced (1 Mark).',
              kn: '2H₂O → 2H₂ + O₂ ಸಮೀಕರಣದಂತೆ 2 ಭಾಗ ಹೈಡ್ರೋಜನ್ ಮತ್ತು 1 ಭಾಗ ಆಕ್ಸಿಜನ್ (1 ಅಂಕ).',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_soc_2024_annual',
    subjectKey: 'social_science',
    year: 2024,
    examType: 'annual',
    title: {
      en: 'SSLC March/April 2024 Annual Examination — Social Science',
      kn: 'SSLC ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2024 ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ — ಸಮಾಜ ವಿಜ್ಞಾನ',
    },
    durationMinutes: 195,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Follows KSEAB March/April 2024 Social Science pattern across History, Geography, Civics, Sociology, Economics & Business Studies.',
      kn: 'KSEAB ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2024 ಸಮಾಜ ವಿಜ್ಞಾನ ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆಯ ಮಾದರಿಯಲ್ಲಿದೆ.',
    },
    storageSizeKb: 205,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'I. Multiple Choice Questions', kn: 'I. ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_soc24_q1',
            section: 'History — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: 'The "Blue Water Policy" was implemented by:',
              kn: '"ನೀಲಿ ನೀರಿನ ನೀತಿ"ಯನ್ನು (Blue Water Policy) ಜಾರಿಗೆ ತಂದವರು:',
            },
            options: [
              { en: 'Vasco da Gama', kn: 'ವಾಸ್ಕೋಡಗಾಮ' },
              { en: 'Francisco de Almeida', kn: 'ಫ್ರಾನ್ಸಿಸ್ಕೋ ಡಿ ಅಲ್ಮೇಡಾ' },
              { en: 'Alfonso de Albuquerque', kn: 'ಅಲ್ಫೋನ್ಸೋ ಡಿ ಅಲ್ಬುಕರ್ಕ್' },
              { en: 'Robert Clive', kn: 'ರಾಬರ್ಟ್ ಕ್ಲೈವ್' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: 'Francisco de Almeida', kn: 'ಫ್ರಾನ್ಸಿಸ್ಕೋ ಡಿ ಅಲ್ಮೇಡಾ' },
            markingGuidance: {
              en: 'Francisco de Almeida introduced Blue Water Policy to establish naval supremacy over the sea (1 Mark).',
              kn: 'ಸಮುದ್ರದ ಮೇಲಿನ ಏಕಸ್ವಾಮ್ಯ ಸಾಧಿಸಲು ಫ್ರಾನ್ಸಿಸ್ಕೋ ಡಿ ಅಲ್ಮೇಡಾ ಈ ನೀತಿ ತಂದನು (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_soc24_q2',
            section: 'Business Studies — MCQ',
            questionNumber: 2,
            marks: 1,
            isObjective: true,
            question: {
              en: 'World Consumer Rights Day is celebrated every year on:',
              kn: 'ಪ್ರತಿ ವರ್ಷ "ವಿಶ್ವ ಗ್ರಾಹಕರ ಹಕ್ಕುಗಳ ದಿನ"ವನ್ನು ಆಚರಿಸುವ ದಿನಾಂಕ:',
            },
            options: [
              { en: 'March 15', kn: 'ಮಾರ್ಚ್ 15' },
              { en: 'April 15', kn: 'ಏಪ್ರಿಲ್ 15' },
              { en: 'December 10', kn: 'ಡಿಸೆಂಬರ್ 10' },
              { en: 'June 5', kn: 'ಜೂನ್ 5' },
            ],
            correctOptionIndex: 0,
            modelAnswer: { en: 'March 15', kn: 'ಮಾರ್ಚ್ 15' },
            markingGuidance: {
              en: 'March 15 is observed globally as World Consumer Rights Day (1 Mark).',
              kn: 'ಮಾರ್ಚ್ 15 ವಿಶ್ವ ಗ್ರಾಹಕರ ಹಕ್ಕುಗಳ ದಿನ (1 ಅಂಕ).',
            },
          },
        ],
      },
      {
        pageNumber: 2,
        sectionLabel: { en: 'II. 3-Mark & 4-Mark Long Answers', kn: 'II. 3 ಮತ್ತು 4 ಅಂಕದ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_soc24_q3',
            section: 'History — 3 Marks',
            questionNumber: 3,
            marks: 3,
            isObjective: false,
            question: {
              en: 'Explain the achievements of Raja Ram Mohan Roy and the Brahmo Samaj.',
              kn: 'ರಾಜಾ ರಾಮ್ ಮೋಹನ್ ರಾಯ್ ಮತ್ತು ಬ್ರಹ್ಮ ಸಮಾಜದ ಸಾಧನೆಗಳನ್ನು ವಿವರಿಸಿ.',
            },
            modelAnswer: {
              en: '1. Founded Brahmo Samaj (1828) to oppose idol worship and caste rigidity.\n2. Campaigned relentlessly against Sati, leading Lord William Bentinck to ban Sati in 1829.\n3. Advocated English/modern science education, women’s education, and published "Samvada Kaumudi".',
              kn: '1. 1828ರಲ್ಲಿ ಬ್ರಹ್ಮ ಸಮಾಜ ಸ್ಥಾಪಿಸಿ ಮೂರ್ತಿಪೂಜೆ ಮತ್ತು ಜಾತಿ ಪದ್ಧತಿಯನ್ನು ವಿರೋಧಿಸಿದರು.\n2. ಸತಿ ಪದ್ಧತಿ ವಿರುದ್ಧ ಹೋರಾಡಿ 1829ರಲ್ಲಿ ನಿಷೇಧಕ್ಕೆ ಕಾರಣರಾದರು.\n3. ಮಹಿಳಾ ಶಿಕ್ಷಣ, ಆಧುನಿಕ ವಿಜ್ಞಾನ ಶಿಕ್ಷಣ ಬೆಂಬಲಿಸಿ "ಸಂವಾದ ಕೌಮುದಿ" ಪತ್ರಿಕೆ ಪ್ರಕಟಿಸಿದರು.',
            },
            markingGuidance: {
              en: '½ mark per valid point (6 points = 3 Marks).',
              kn: 'ಪ್ರತಿ ಸರಿಯಾದ ಅಂಶಕ್ಕೆ ½ ಅಂಕದಂತೆ 6 ಅಂಶಗಳಿಗೆ 3 ಅಂಕಗಳು.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_kan_2024_annual',
    subjectKey: 'kannada_first',
    year: 2024,
    examType: 'annual',
    title: {
      en: 'SSLC March/April 2024 Annual — First Language Kannada',
      kn: 'SSLC ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2024 ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ — ಪ್ರಥಮ ಭಾಷೆ ಕನ್ನಡ',
    },
    durationMinutes: 195,
    maxMarks: 100,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Follows KSEAB First Language Kannada 100-Mark SSLC blueprint.',
      kn: 'KSEAB ಪ್ರಥಮ ಭಾಷೆ ಕನ್ನಡ (100 ಅಂಕಗಳು) ಪರೀಕ್ಷಾ ನೀಲನಕ್ಷೆಯಂತೆ ರಚಿಸಲಾಗಿದೆ.',
    },
    storageSizeKb: 180,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'I. ವ್ಯಾಕರಣ ಮತ್ತು ಗದ್ಯ ಬಹು ಆಯ್ಕೆ', kn: 'I. ವ್ಯಾಕರಣ ಮತ್ತು ಗದ್ಯ ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_k24_q1',
            section: 'ವ್ಯಾಕರಣ — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: '"ಭಾಗ್ಯಶಿಲ್ಪಿಗಳು" ಪಾಠದಲ್ಲಿ ಉಲ್ಲೇಖಿಸಿರುವ ಕೆ.ಆರ್.ಎಸ್ ಅಣೆಕಟ್ಟನ್ನು ನಿರ್ಮಿಸಿದ ಮಹಾನ್ ಅಭಿಯಂತರರು ಯಾರು?',
              kn: '"ಭಾಗ್ಯಶಿಲ್ಪಿಗಳು" ಪಾಠದಲ್ಲಿ ಉಲ್ಲೇಖಿಸಿರುವ ಕೆ.ಆರ್.ಎಸ್ ಅಣೆಕಟ್ಟನ್ನು ನಿರ್ಮಿಸಿದ ಮಹಾನ್ ಅಭಿಯಂತರರು ಯಾರು?',
            },
            options: [
              { en: 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ', kn: 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ' },
              { en: 'ಸರ್ ಮಿರ್ಜಾ ಇಸ್ಮಾಯಿಲ್', kn: 'ಸರ್ ಮಿರ್ಜಾ ಇಸ್ಮಾಯಿಲ್' },
              { en: 'ಕುವೆಂಪು', kn: 'ಕುವೆಂಪು' },
              { en: 'ದ.ರಾ. ಬೇಂದ್ರೆ', kn: 'ದ.ರಾ. ಬೇಂದ್ರೆ' },
            ],
            correctOptionIndex: 0,
            modelAnswer: { en: 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ', kn: 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ' },
            markingGuidance: {
              en: 'Sir M. Visvesvaraya designed and built Krishnaraja Sagara (KRS) dam (1 Mark).',
              kn: 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯನವರು ಕೆ.ಆರ್.ಎಸ್ ಅಣೆಕಟ್ಟು ನಿರ್ಮಿಸಿದರು (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_k24_q2',
            section: 'ಸಂಧಿ — MCQ',
            questionNumber: 2,
            marks: 1,
            isObjective: true,
            question: {
              en: '"ಸೂರ್ಯೋದಯ" ಪದವು ಯಾವ ಸಂಧಿಗೆ ಉದಾಹರಣೆಯಾಗಿದೆ?',
              kn: '"ಸೂರ್ಯೋದಯ" ಪದವು ಯಾವ ಸಂಧಿಗೆ ಉದಾಹರಣೆಯಾಗಿದೆ?',
            },
            options: [
              { en: 'ಲೋಪ ಸಂಧಿ', kn: 'ಲೋಪ ಸಂಧಿ' },
              { en: 'ಆಗಮ ಸಂಧಿ', kn: 'ಆಗಮ ಸಂಧಿ' },
              { en: 'ಗುಣ ಸಂಧಿ', kn: 'ಗುಣ ಸಂಧಿ' },
              { en: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ', kn: 'ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ' },
            ],
            correctOptionIndex: 2,
            modelAnswer: { en: 'ಗುಣ ಸಂಧಿ (ಸೂರ್ಯ + ಉದಯ)', kn: 'ಗುಣ ಸಂಧಿ (ಸೂರ್ಯ + ಉದಯ)' },
            markingGuidance: {
              en: 'ಅ/ಆ ಕಾರದ ಮುಂದೆ ಉ/ಊ ಬಂದರೆ ಓ ಕಾರ ಆದೇಶವಾಗುವುದು ಗುಣ ಸಂಧಿ (1 ಅಂಕ).',
              kn: 'ಸೂರ್ಯ + ಉದಯ = ಸೂರ್ಯೋದಯ (ಗುಣ ಸಂಧಿ - 1 ಅಂಕ).',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_eng_2024_annual',
    subjectKey: 'english_second',
    year: 2024,
    examType: 'annual',
    title: {
      en: 'SSLC March/April 2024 Annual — Second Language English',
      kn: 'SSLC ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2024 ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ — ದ್ವಿತೀಯ ಭಾಷೆ ಇಂಗ್ಲಿಷ್',
    },
    durationMinutes: 180,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Follows KSEAB Second Language English 80-Mark SSLC examination pattern.',
      kn: 'KSEAB ದ್ವಿತೀಯ ಭಾಷೆ ಇಂಗ್ಲಿಷ್ 80 ಅಂಕಗಳ ಪರೀಕ್ಷಾ ಮಾದರಿಯಲ್ಲಿದೆ.',
    },
    storageSizeKb: 175,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'I. Grammar & Prose Objective Questions', kn: 'I. ವ್ಯಾಕರಣ ಮತ್ತು ಗದ್ಯ ಬಹು ಆಯ್ಕೆ' },
        items: [
          {
            id: 'sslc_e24_q1',
            section: 'Grammar — Question Tag',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: 'Choose the appropriate question tag: "Baleshwar saved Roma’s life, ________?"',
              kn: 'ಸರಿಯಾದ ಕ್ವೆಶ್ಚನ್ ಟ್ಯಾಗ್ ಆಯ್ಕೆಮಾಡಿ: "Baleshwar saved Roma’s life, ________?"',
            },
            options: [
              { en: "doesn't he?", kn: "doesn't he?" },
              { en: "didn't he?", kn: "didn't he?" },
              { en: 'did he?', kn: 'did he?' },
              { en: "wasn't he?", kn: "wasn't he?" },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: "didn't he?", kn: "didn't he?" },
            markingGuidance: {
              en: 'Simple past positive verb "saved" takes negative past auxiliary "didn’t he?" (1 Mark).',
              kn: 'ಭೂತಕಾಲದ ಸಕಾರಾತ್ಮಕ ವಾಕ್ಯಕ್ಕೆ "didn’t he?" ಸೂಕ್ತ ಉತ್ತರ (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_e24_q2',
            section: 'Poem — 4 Marks Memorisation',
            questionNumber: 2,
            marks: 4,
            isObjective: false,
            question: {
              en: 'Quote from memory the first 8 lines of "Quality of Mercy" by William Shakespeare.',
              kn: 'ವಿಲಿಯಂ ಶೇಕ್ಸ್‌ಪಿಯರ್ ಅವರ "Quality of Mercy" ಕವಿತೆಯ ಮೊದಲ 8 ಸಾಲುಗಳನ್ನು ಕಂಠಪಾಠದಿಂದ ಬರೆಯಿರಿ.',
            },
            modelAnswer: {
              en: 'The quality of mercy is not strain’d;\nIt droppeth as the gentle rain from heaven\nUpon the place beneath. It is twice blest:\nIt blesseth him that gives, and him that takes.\n’Tis mightiest in the mightiest; it becomes\nThe throned monarch better than his crown.\nHis sceptre shows the force of temporal power,\nThe attribute to awe and majesty,',
              kn: 'The quality of mercy is not strain’d;\nIt droppeth as the gentle rain from heaven...\n(ಕವಿತೆಯ ಮೊದಲ 8 ಸಾಲುಗಳನ್ನು ನಿಖರ ಚಿಹ್ನೆಗಳೊಂದಿಗೆ ಬರೆಯಬೇಕು).',
            },
            markingGuidance: {
              en: '½ Mark per accurately written line with spelling and punctuation (Total 4 Marks).',
              kn: 'ಪ್ರತಿ ಸರಿಯಾದ ಸಾಲಿಗೆ ½ ಅಂಕದಂತೆ ಒಟ್ಟು 4 ಅಂಕಗಳು.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_hin_2024_annual',
    subjectKey: 'hindi_third',
    year: 2024,
    examType: 'annual',
    title: {
      en: 'SSLC March/April 2024 Annual — Third Language Hindi',
      kn: 'SSLC ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2024 ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ — ತೃತೀಯ ಭಾಷೆ ಹಿಂದಿ',
    },
    durationMinutes: 180,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Follows KSEAB Third Language Hindi 80-Mark SSLC examination pattern.',
      kn: 'KSEAB ತೃತೀಯ ಭಾಷೆ ಹಿಂದಿ 80 ಅಂಕಗಳ ಪರೀಕ್ಷಾ ಮಾದರಿಯಲ್ಲಿದೆ.',
    },
    storageSizeKb: 165,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'I. वस्तुनिष्ठ प्रश्न (Objective Questions)', kn: 'I. ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_h24_q1',
            section: 'Prose — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: '"गिल्लू" पाठ की लेखिका कौन हैं? (Who is the author of "Gillu"?)',
              kn: '"ಗಿಲ್ಲು" ಪಾಠದ ಲೇಖಕಿ ಯಾರು? ("गिल्लू" पाठ की लेखिका कौन हैं?)',
            },
            options: [
              { en: 'सुभद्रा कुमारी चौहान', kn: 'ಸುಭದ್ರಾ ಕುಮಾರಿ ಚೌಹಾಣ್ (सुभद्रा कुमारी चौहान)' },
              { en: 'महादेवी वर्मा', kn: 'ಮಹಾದೇವಿ ವರ್ಮಾ (महादेवी वर्मा)' },
              { en: 'मीराबाई', kn: 'ಮೀರಾಬಾಯಿ (मीराबाई)' },
              { en: 'मन्नू भंडारी', kn: 'ಮನ್ನು ಭಂಡಾರಿ (मन्नू भंडारी)' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: 'महादेवी वर्मा', kn: 'ಮಹಾದೇವಿ ವರ್ಮಾ (महादेवी वर्मा)' },
            markingGuidance: {
              en: 'Mahadevi Verma authored "Gillu" (1 Mark).',
              kn: 'ಮಹಾದೇವಿ ವರ್ಮಾ "ಗಿಲ್ಲು" ಪಾಠದ ಲೇಖಕಿ (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_h24_q2',
            section: 'Prose — 2 Marks',
            questionNumber: 2,
            marks: 2,
            isObjective: false,
            question: {
              en: 'लेखक ने कश्मीरी सेब खरीदते समय क्या गलती की? (What mistake did the writer make while buying Kashmiri apples?)',
              kn: 'ಕಾಶ್ಮೀರಿ ಸೇಬು ಖರೀದಿಸುವಾಗ ಲೇಖಕರು ಮಾಡಿದ ತಪ್ಪೇನು?',
            },
            modelAnswer: {
              en: 'लेखक ने दुकानदार पर भरोसा करके बिना देखे ही सेब पैक करवा लिए। घर आकर देखा तो सभी सेब सड़े हुए निकले। इससे हमें सावधान ग्राहक बनने की सीख मिलती है।',
              kn: 'ಲೇಖಕರು ಅಂಗಡಿಯವನನ್ನು ನಂಬಿ ಪರೀಕ್ಷಿಸದೆ ಸೇಬುಗಳನ್ನು ತೆಗೆದುಕೊಂಡರು; ಮನೆಗೆ ಬಂದು ನೋಡಿದಾಗ ಅವು ಕೊಳೆತಿದ್ದವು.',
            },
            markingGuidance: {
              en: '1 Mark for describing blind trust without inspection + 1 Mark for the consumer awareness lesson.',
              kn: 'ಪರೀಕ್ಷಿಸದೆ ಖರೀದಿಸಿದ್ದಕ್ಕೆ 1 ಅಂಕ + ಗ್ರಾಹಕ ಜಾಗೃತಿ ಸಂದೇಶಕ್ಕೆ 1 ಅಂಕ.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_math_2023_annual',
    subjectKey: 'mathematics',
    year: 2023,
    examType: 'annual',
    title: {
      en: 'SSLC March/April 2023 Annual Examination — Mathematics',
      kn: 'SSLC ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2023 ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ — ಗಣಿತ',
    },
    durationMinutes: 195,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Structured along the KSEAB March/April 2023 SSLC Annual Mathematics Examination pattern (80 Marks).',
      kn: 'KSEAB ಮಾರ್ಚ್/ಏಪ್ರಿಲ್ 2023 SSLC ವಾರ್ಷಿಕ ಗಣಿತ ಪರೀಕ್ಷಾ ಮಾದರಿಯಲ್ಲಿದೆ (80 ಅಂಕಗಳು).',
    },
    storageSizeKb: 200,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'I. Objective Practice Questions', kn: 'I. ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_m23_q1',
            section: 'Part A — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: 'The distance of the point P(3, 4) from the origin O(0, 0) is:',
              kn: 'ಮೂಲಬಿಂದು O(0, 0) ದಿಂದ P(3, 4) ಬಿಂದುವಿಗಿರುವ ದೂರ ಎಷ್ಟು?',
            },
            options: [
              { en: '3 units', kn: '3 ಮಾನಗಳು' },
              { en: '4 units', kn: '4 ಮಾನಗಳು' },
              { en: '5 units', kn: '5 ಮಾನಗಳು' },
              { en: '7 units', kn: '7 ಮಾನಗಳು' },
            ],
            correctOptionIndex: 2,
            modelAnswer: { en: '5 units', kn: '5 ಮಾನಗಳು' },
            markingGuidance: {
              en: 'd = √(x² + y²) = √(3² + 4²) = √25 = 5 units (1 Mark).',
              kn: 'd = √(3² + 4²) = √25 = 5 ಮಾನಗಳು (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_m23_q2',
            section: 'Part A — MCQ',
            questionNumber: 2,
            marks: 1,
            isObjective: true,
            question: {
              en: 'If a pair of linear equations is consistent with infinitely many solutions, the lines are:',
              kn: 'ಒಂದು ಜೊತೆ ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳು ಅಪರಿಮಿತ ಪರಿಹಾರಗಳನ್ನು ಹೊಂದಿದ್ದರೆ, ಆ ರೇಖೆಗಳು:',
            },
            options: [
              { en: 'Parallel', kn: 'ಸಮಾಂತರ' },
              { en: 'Coincident', kn: 'ಐಕ್ಯವಾಗುವ ರೇಖೆಗಳು' },
              { en: 'Intersecting at one point', kn: 'ಒಂದೇ ಬಿಂದುವಿನಲ್ಲಿ ಛೇದಿಸುವ ರೇಖೆಗಳು' },
              { en: 'Perpendicular', kn: 'ಲಂಬ ರೇಖೆಗಳು' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: 'Coincident', kn: 'ಐಕ್ಯವಾಗುವ ರೇಖೆಗಳು' },
            markingGuidance: {
              en: 'a₁/a₂ = b₁/b₂ = c₁/c₂ corresponds to coincident lines (1 Mark).',
              kn: 'a₁/a₂ = b₁/b₂ = c₁/c₂ ಆದಾಗ ರೇಖೆಗಳು ಐಕ್ಯವಾಗುತ್ತವೆ (1 ಅಂಕ).',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sslc_soc_2025_model',
    subjectKey: 'social_science',
    year: 2025,
    examType: 'model',
    title: {
      en: 'KSEAB SSLC 2024–25 Official Model Question Paper — Social Science',
      kn: 'KSEAB SSLC 2024–25 ಅಧಿಕೃತ ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ — ಸಮಾಜ ವಿಜ್ಞಾನ',
    },
    durationMinutes: 195,
    maxMarks: 80,
    officialSourceUrl: KSEAB_OFFICIAL_URL,
    verifiedNote: {
      en: 'Aligned with the 2024–25 KSEAB Model Social Science blueprint (80 Marks).',
      kn: '2024–25 KSEAB ಸಮಾಜ ವಿಜ್ಞಾನ ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ನೀಲನಕ್ಷೆಯಂತೆ ರಚಿಸಲಾಗಿದೆ.',
    },
    storageSizeKb: 190,
    pages: [
      {
        pageNumber: 1,
        sectionLabel: { en: 'I. Multiple Choice Questions', kn: 'I. ಬಹು ಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು' },
        items: [
          {
            id: 'sslc_soc25m_q1',
            section: 'History — MCQ',
            questionNumber: 1,
            marks: 1,
            isObjective: true,
            question: {
              en: 'Which Congress Session was presided over by Mahatma Gandhi in 1924?',
              kn: '1924ರಲ್ಲಿ ಮಹಾತ್ಮ ಗಾಂಧೀಜಿಯವರು ಅಧ್ಯಕ್ಷತೆ ವಹಿಸಿದ್ದ ಕಾಂಗ್ರೆಸ್ ಅಧಿವೇಶನ ಯಾವುದು?',
            },
            options: [
              { en: 'Lahore Session', kn: 'ಲಾಹೋರ್ ಅಧಿವೇಶನ' },
              { en: 'Belagavi Session', kn: 'ಬೆಳಗಾವಿ ಅಧಿವೇಶನ' },
              { en: 'Mumbai Session', kn: 'ಮುಂಬೈ ಅಧಿವೇಶನ' },
              { en: 'Surat Session', kn: 'ಸೂರತ್ ಅಧಿವೇಶನ' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: 'Belagavi Session', kn: 'ಬೆಳಗಾವಿ ಅಧಿವೇಶನ' },
            markingGuidance: {
              en: '1924 Belagavi INC Session was chaired by Mahatma Gandhi (1 Mark).',
              kn: '1924ರ ಬೆಳಗಾವಿ ಅಧಿವೇಶನ (1 ಅಂಕ).',
            },
          },
          {
            id: 'sslc_soc25m_q2',
            section: 'Geography — MCQ',
            questionNumber: 2,
            marks: 1,
            isObjective: true,
            question: {
              en: 'Which soil type is known as "Regur Soil" and is best suited for cotton cultivation?',
              kn: '"ರೇಗೂರ್ ಮಣ್ಣು" ಎಂದು ಕರೆಯಲ್ಪಡುವ ಮತ್ತು ಹತ್ತಿ ಬೆಳೆಗೆ ಸೂಕ್ತವಾದ ಮಣ್ಣು ಯಾವುದು?',
            },
            options: [
              { en: 'Alluvial Soil', kn: 'ಮೆಕ್ಕಲು ಮಣ್ಣು' },
              { en: 'Black Soil', kn: 'ಕಪ್ಪು ಮಣ್ಣು' },
              { en: 'Laterite Soil', kn: 'ಲ್ಯಾಟರೈಟ್ ಮಣ್ಣು' },
              { en: 'Red Soil', kn: 'ಕೆಂಪು ಮಣ್ಣು' },
            ],
            correctOptionIndex: 1,
            modelAnswer: { en: 'Black Soil', kn: 'ಕಪ್ಪು ಮಣ್ಣು' },
            markingGuidance: {
              en: 'Black soil retains moisture and is ideal for cotton (1 Mark).',
              kn: 'ಕಪ್ಪು ಮಣ್ಣು ತೇವಾಂಶ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಹತ್ತಿಗೆ ಸೂಕ್ತವಾಗಿದೆ (1 ಅಂಕ).',
            },
          },
        ],
      },
    ],
  },
];
