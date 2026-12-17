import { SubjectInfo } from '../types/syllabus';
import { buildChapterData } from './contentBuilder';

export const CLASS_10_SUBJECTS: SubjectInfo[] = [
  {
    key: 'mathematics',
    classLevel: 10,
    title: { en: 'Mathematics', kn: 'ಗಣಿತ' },
    textbookName: { en: 'Mathematics (Part 1 & Part 2) — Class 10 SSLC', kn: 'ಗಣಿತ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 10ನೇ ತರಗತಿ SSLC' },
    editionYear: '2024–25 KTBS SSLC',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c10_math_1',
        number: 1,
        classLevel: 10,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Arithmetic Progressions', kn: 'ಸಮಾಂತರ ಶ್ರೇಢಿಗಳು' },
        focusTopic: {
          en: 'general term aₙ = a + (n−1)d, common difference d, and sum of first n terms Sₙ = (n/2)[2a + (n−1)d]',
          kn: 'ಸಾಮಾನ್ಯ ಪದ aₙ = a + (n−1)d, ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ d ಮತ್ತು ಮೊದಲ n ಪದಗಳ ಮೊತ್ತ Sₙ',
        },
        keyTerm1: {
          term: { en: 'Common Difference (d)', kn: 'ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ (d)' },
          meaning: {
            en: 'The fixed constant difference between any two consecutive terms: d = aₙ₊₁ − aₙ.',
            kn: 'ಶ್ರೇಢಿಯ ಯಾವುದೇ ಎರಡು ಅನುಕ್ರಮ ಪದಗಳ ನಡುವಿನ ಸ್ಥಿರ ವ್ಯತ್ಯಾಸ: d = aₙ₊₁ − aₙ.',
          },
        },
        keyTerm2: {
          term: { en: 'nth Term of an AP (aₙ)', kn: 'ಸಮಾಂತರ ಶ್ರೇಢಿಯ nನೇ ಪದ (aₙ)' },
          meaning: {
            en: 'Calculated directly from first term a and common difference d using aₙ = a + (n − 1)d.',
            kn: 'ಮೊದಲ ಪದ a ಮತ್ತು ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ d ದಿಂದ aₙ = a + (n − 1)d ಸೂತ್ರದ ಮೂಲಕ ಕಂಡುಹಿಡಿಯಲಾಗುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: 'AP nth Term & Sum Formulae', kn: 'AP ಸೂತ್ರಗಳು' },
          expression: 'aₙ = a + (n − 1)d  |  Sₙ = (n/2)[2a + (n − 1)d]  |  Sₙ = (n/2)(a + l)',
          usage: {
            en: 'Guaranteed 1-mark, 2-mark, and 3/4-mark word problems in Karnataka SSLC Maths.',
            kn: 'ಕರ್ನಾಟಕ SSLC ಗಣಿತದಲ್ಲಿ 1, 2 ಮತ್ತು 3/4 ಅಂಕಗಳ ಖಚಿತ ಪ್ರಶ್ನೆಗಳಿಗೆ ಬಳಸಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Saving ₹50 in week 1, ₹75 in week 2, ₹100 in week 3 (+₹25 each week) or stacking logs in rows.',
          kn: 'ಮೊದಲ ವಾರ ₹50, ಎರಡನೇ ವಾರ ₹75, ಮೂರನೇ ವಾರ ₹100 ಉಳಿತಾಯ ಮಾಡುವುದು (+₹25 ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ).',
        },
        examFact: {
          en: 'If Sₙ is given, the nth term is aₙ = Sₙ − Sₙ₋₁.',
          kn: 'ಮೊದಲ n ಪದಗಳ ಮೊತ್ತ Sₙ ನೀಡಿದರೆ, nನೇ ಪದ aₙ = Sₙ − Sₙ₋₁ ಆಗಿರುತ್ತದೆ.',
        },
        customQuiz: [
          {
            id: 'c10_m1_q1',
            difficulty: 'easy',
            question: {
              en: 'In the Arithmetic Progression 10, 7, 4, ..., what is the 10th term?',
              kn: '10, 7, 4, ... ಸಮಾಂತರ ಶ್ರೇಢಿಯ 10ನೇ ಪದ ಯಾವುದು?',
            },
            options: [
              { en: '−17', kn: '−17' },
              { en: '−20', kn: '−20' },
              { en: '17', kn: '17' },
              { en: '−14', kn: '−14' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Here a = 10, d = 7 − 10 = −3. a₁₀ = 10 + (10 − 1)(−3) = 10 − 27 = −17.',
              kn: 'ಇಲ್ಲಿ a = 10, d = −3. ಆದ್ದರಿಂದ a₁₀ = 10 + 9(−3) = 10 − 27 = −17.',
            },
          },
        ],
      }),
      buildChapterData({
        id: 'c10_math_2',
        number: 2,
        classLevel: 10,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Triangles', kn: 'ತ್ರಿಭುಜಗಳು' },
        focusTopic: {
          en: 'Thales Theorem (BPT), similarity criteria (AAA, SAS, SSS), areas of similar triangles, and Pythagoras Theorem',
          kn: 'ಥೇಲ್ಸ್ ಪ್ರಮೇಯ (ಮೂಲ ಅನುಪಾತತೆ ಪ್ರಮೇಯ), ಸಮರೂಪತೆ, ಸಮರೂಪ ತ್ರಿಭುಜಗಳ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಪೈಥಾಗೊರಸ್ ಪ್ರಮೇಯ',
        },
        keyTerm1: {
          term: { en: 'Basic Proportionality Theorem (Thales)', kn: 'ಮೂಲ ಅನುಪಾತತೆ ಪ್ರಮೇಯ (ಥೇಲ್ಸ್)' },
          meaning: {
            en: 'A line drawn parallel to one side of a triangle intersecting the other two sides divides them in the same ratio (AD/DB = AE/EC).',
            kn: 'ತ್ರಿಭುಜದ ಒಂದು ಬಾಹುವಿಗೆ ಸಮಾಂತರವಾಗಿ ಎಳೆದ ರೇಖೆಯು ಉಳಿದೆರಡು ಬಾಹುಗಳನ್ನು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Pythagoras Theorem', kn: 'ಪೈಥಾಗೊರಸ್ ಪ್ರಮೇಯ' },
          meaning: {
            en: 'In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: AC² = AB² + BC².',
            kn: 'ಲಂಬಕೋನ ತ್ರಿಭುಜದಲ್ಲಿ ವಿಕರ್ಣದ ಮೇಲಿನ ವರ್ಗವು ಉಳಿದೆರಡು ಬಾಹುಗಳ ವರ್ಗಗಳ ಮೊತ್ತಕ್ಕೆ ಸಮನಾಗಿರುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: 'Similar Triangle Area Theorem', kn: 'ಸಮರೂಪ ತ್ರಿಭುಜಗಳ ವಿಸ್ತೀರ್ಣ ಪ್ರಮೇಯ' },
          expression: 'Area(ΔABC) / Area(ΔPQR) = (AB / PQ)² = (BC / QR)² = (AC / PR)²',
          usage: {
            en: 'Ratio of areas equals the square of ratio of corresponding sides.',
            kn: 'ವಿಸ್ತೀರ್ಣಗಳ ಅನುಪಾತವು ಅನುರೂಪ ಬಾಹುಗಳ ವರ್ಗಗಳ ಅನುಪಾತಕ್ಕೆ ಸಮ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Measuring the height of a flagpole using its shadow and a 1-metre vertical stick’s shadow (AA similarity).',
          kn: '1 ಮೀಟರ್ ಕೋಲಿನ ನೆರಳಿನ ಸಹಾಯದಿಂದ ಧ್ವಜಸ್ತಂಭದ ಎತ್ತರವನ್ನು ಸಮರೂಪ ತ್ರಿಭುಜಗಳಿಂದ ಕಂಡುಹಿಡಿಯುವುದು.',
        },
        examFact: {
          en: 'One 4-mark or 5-mark theorem proof (Thales, AAA Similarity, Areas of Similar Triangles, or Pythagoras) is a staple in SSLC Maths!',
          kn: 'SSLC ಗಣಿತ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಥೇಲ್ಸ್, ಸಮರೂಪತೆ ಅಥವಾ ಪೈಥಾಗೊರಸ್ ಪ್ರಮೇಯದ ಸಾಧನೆ 4 ಅಥವಾ 5 ಅಂಕಕ್ಕೆ ಖಚಿತವಾಗಿ ಬರುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c10_math_3',
        number: 3,
        classLevel: 10,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Pair of Linear Equations in Two Variables', kn: 'ಎರಡು ಚರಾಕ್ಷರಗಳಿರುವ ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳ ಜೋಡಿ' },
        focusTopic: {
          en: 'graphical method (intersecting, parallel, coincident lines), substitution, elimination, and cross-multiplication methods',
          kn: 'ನಕ್ಷಾ ವಿಧಾನ (ಛೇದಿಸುವ, ಸಮಾಂತರ, ಐಕ್ಯ ರೇಖೆಗಳು), ಆದೇಶ ವಿಧಾನ ಮತ್ತು ವರ್ಜಿಸುವ ವಿಧಾನ',
        },
        keyTerm1: {
          term: { en: 'Consistency Conditions (a₁/a₂, b₁/b₂, c₁/c₂)', kn: 'ಅನುಪಾತಗಳ ಹೋಲಿಕೆ' },
          meaning: {
            en: 'a₁/a₂ ≠ b₁/b₂ ⇒ unique solution (intersecting); a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ infinitely many; a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ no solution (parallel).',
            kn: 'a₁/a₂ ≠ b₁/b₂ ⇒ ಅನನ್ಯ ಪರಿಹಾರ; ಎಲ್ಲವೂ ಸಮ ⇒ ಅಪರಿಮಿತ ಪರಿಹಾರ; c₁/c₂ ಭಿನ್ನ ⇒ ಪರಿಹಾರವಿಲ್ಲ (ಸಮಾಂತರ).',
          },
        },
        keyTerm2: {
          term: { en: 'Elimination Method', kn: 'ವರ್ಜಿಸುವ ವಿಧಾನ' },
          meaning: {
            en: 'Making coefficients of one variable numerically equal and adding/subtracting equations to solve for the other variable.',
            kn: 'ಒಂದು ಚರಾಕ್ಷರದ ಸಹಗುಣಕಗಳನ್ನು ಸಮಗೊಳಿಸಿ ಕೂಡುವುದು ಅಥವಾ ಕಳೆಯುವ ಮೂಲಕ ಪರಿಹಾರ ಕಂಡುಹಿಡಿಯುವುದು.',
          },
        },
        formula: {
          title: { en: 'General Pair Form', kn: 'ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳ ಸಾಮಾನ್ಯ ರೂಪ' },
          expression: 'a₁x + b₁y + c₁ = 0   &   a₂x + b₂y + c₂ = 0',
          usage: {
            en: 'Graphing both equations on a Cartesian plane carries 4 marks in Karnataka SSLC exams.',
            kn: 'ನಕ್ಷೆಯ ಮೂಲಕ ಬಿಡಿಸುವ ಲೆಕ್ಕವು SSLC ಪರೀಕ್ಷೆಯಲ್ಲಿ 4 ಅಂಕಗಳಿಗೆ ಬರುತ್ತದೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Determining fixed auto-rickshaw base fare and per-kilometre charge from two passenger trip bills.',
          kn: 'ಎರಡು ಪ್ರಯಾಣದ ಬಿಲ್‌ಗಳಿಂದ ಆಟೋರಿಕ್ಷಾದ ನಿಗದಿತ ದರ ಮತ್ತು ಪ್ರತಿ ಕಿ.ಮೀ ದರವನ್ನು ಕಂಡುಹಿಡಿಯುವುದು.',
        },
        examFact: {
          en: 'Always write the scale (e.g., 1 cm = 1 unit) clearly on your 4-mark graphical solution!',
          kn: '4 ಅಂಕದ ನಕ್ಷೆ ಪ್ರಶ್ನೆಯಲ್ಲಿ ಪ್ರಮಾಣ (Scale) ಬರೆಯುವುದನ್ನು ಮರೆಯಬೇಡಿ!',
        },
      }),
      buildChapterData({
        id: 'c10_math_4',
        number: 4,
        classLevel: 10,
        subjectKey: 'mathematics',
        part: 'Part 2',
        title: { en: 'Quadratic Equations', kn: 'ವರ್ಗ ಸಮೀಕರಣಗಳು' },
        focusTopic: {
          en: 'standard form ax² + bx + c = 0, factorisation, quadratic formula, and discriminant Δ = b² − 4ac for nature of roots',
          kn: 'ಆದರ್ಶ ರೂಪ ax² + bx + c = 0, ಅಪವರ್ತನ, ಸೂತ್ರ ವಿಧಾನ ಮತ್ತು ಶೋಧಕ Δ = b² − 4ac ದಿಂದ ಮೂಲಗಳ ಸ್ವಭಾವ',
        },
        keyTerm1: {
          term: { en: 'Quadratic Formula (Sridharacharya)', kn: 'ವರ್ಗ ಸಮೀಕರಣದ ಸೂತ್ರ (ಶ್ರೀಧರಾಚಾರ್ಯ)' },
          meaning: {
            en: 'Roots of ax² + bx + c = 0 are given by x = [−b ± √(b² − 4ac)] / (2a).',
            kn: 'ax² + bx + c = 0 ಸಮೀಕರಣದ ಮೂಲಗಳು x = [−b ± √(b² − 4ac)] / (2a).',
          },
        },
        keyTerm2: {
          term: { en: 'Discriminant (Δ = b² − 4ac)', kn: 'ಶೋಧಕ (Δ = b² − 4ac)' },
          meaning: {
            en: 'Δ > 0 ⇒ two distinct real roots; Δ = 0 ⇒ two equal real roots; Δ < 0 ⇒ no real roots.',
            kn: 'Δ > 0 ⇒ ಎರಡು ಭಿನ್ನ ವಾಸ್ತವ ಮೂಲಗಳು; Δ = 0 ⇒ ಎರಡು ಸಮನಾದ ವಾಸ್ತವ ಮೂಲಗಳು; Δ < 0 ⇒ ವಾಸ್ತವ ಮೂಲಗಳಿಲ್ಲ.',
          },
        },
        formula: {
          title: { en: 'Quadratic Formula & Discriminant', kn: 'ಸೂತ್ರ ಮತ್ತು ಶೋಧಕ' },
          expression: 'x = (−b ± √Δ) / 2a   where Δ = b² − 4ac',
          usage: {
            en: 'Directly tested as 2-mark formula questions and 3-mark word problems in SSLC.',
            kn: 'SSLC ಪರೀಕ್ಷೆಯಲ್ಲಿ 2 ಅಂಕದ ಸೂತ್ರ ಲೆಕ್ಕ ಮತ್ತು 3 ಅಂಕದ ಪದ ಸಮಸ್ಯೆಗಳಲ್ಲಿ ಕೇಳಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Finding dimensions of a rectangular prayer hall whose area is 300 m² and length is 1 m more than twice its breadth.',
          kn: '300 ಚದರ ಮೀಟರ್ ವಿಸ್ತೀರ್ಣವಿರುವ ಪ್ರಾರ್ಥನಾ ಮಂದಿರದ ಉದ್ದ ಮತ್ತು ಅಗಲ ಕಂಡುಹಿಡಿಯುವುದು.',
        },
        examFact: {
          en: 'If a quadratic equation has two equal real roots, immediately set b² − 4ac = 0 to find unknown k.',
          kn: 'ವರ್ಗ ಸಮೀಕರಣವು ಸಮನಾದ ವಾಸ್ತವ ಮೂಲಗಳನ್ನು ಹೊಂದಿದ್ದರೆ, k ಬೆಲೆ ಕಂಡುಹಿಡಿಯಲು b² − 4ac = 0 ಬಳಸಿ.',
        },
      }),
      buildChapterData({
        id: 'c10_math_5',
        number: 5,
        classLevel: 10,
        subjectKey: 'mathematics',
        part: 'Part 2',
        title: { en: 'Introduction to Trigonometry', kn: 'ತ್ರಿಕೋನಮಿತಿಯ ಪ್ರಸ್ತಾವನೆ' },
        focusTopic: {
          en: 'six trigonometric ratios (sin, cos, tan, cosec, sec, cot), standard angles (0°, 30°, 45°, 60°, 90°), and trigonometric identities',
          kn: 'ಆರು ತ್ರಿಕೋನಮಿತಿ ಅನುಪಾತಗಳು, ನಿರ್ದಿಷ್ಟ ಕೋನಗಳ ಬೆಲೆಗಳು (0°, 30°, 45°, 60°, 90°) ಮತ್ತು ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣಗಳು',
        },
        keyTerm1: {
          term: { en: 'Primary Trigonometric Ratios', kn: 'ಮೂಲ ತ್ರಿಕೋನಮಿತಿ ಅನುಪಾತಗಳು' },
          meaning: {
            en: 'sin θ = Opposite / Hypotenuse; cos θ = Adjacent / Hypotenuse; tan θ = Opposite / Adjacent.',
            kn: 'sin θ = ಅಭಿಮುಖ ಬಾಹು / ವಿಕರ್ಣ; cos θ = ಪಾರ್ಶ್ವ ಬಾಹು / ವಿಕರ್ಣ; tan θ = ಅಭಿಮುಖ / ಪಾರ್ಶ್ವ.',
          },
        },
        keyTerm2: {
          term: { en: 'Fundamental Identities', kn: 'ಮೂಲ ನಿತ್ಯಸಮೀಕರಣಗಳು' },
          meaning: {
            en: 'sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.',
            kn: 'sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.',
          },
        },
        formula: {
          title: { en: 'Standard Values & Identities', kn: 'ನಿರ್ದಿಷ್ಟ ಬೆಲೆಗಳು' },
          expression: 'sin 30° = ½  |  cos 60° = ½  |  tan 45° = 1  |  sin²θ + cos²θ = 1',
          usage: {
            en: 'Used to prove trigonometric identities and solve angle of elevation/depression problems.',
            kn: 'ತ್ರಿಕೋನಮಿತಿ ನಿತ್ಯಸಮೀಕರಣಗಳನ್ನು ಸಾಧಿಸಲು ಮತ್ತು ಉನ್ನತಿ/ಅವನತಿ ಕೋನದ ಲೆಕ್ಕಗಳನ್ನು ಬಿಡಿಸಲು.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Calculating the height of a temple gopura or mobile tower from a measured horizontal distance and angle of elevation.',
          kn: 'ನೆಲದಿಂದ ಉನ್ನತಿ ಕೋನವನ್ನು ಅಳೆದು ದೇವಾಲಯದ ಗೋಪುರ ಅಥವಾ ಗೋಪುರದ ಎತ್ತರವನ್ನು ಕಂಡುಹಿಡಿಯುವುದು.',
        },
        examFact: {
          en: 'Note that tan θ = sin θ / cos θ and cot θ = 1 / tan θ.',
          kn: 'tan θ = sin θ / cos θ ಮತ್ತು cot θ = 1 / tan θ ಎಂಬುದನ್ನು ಸದಾ ನೆನಪಿಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c10_math_6',
        number: 6,
        classLevel: 10,
        subjectKey: 'mathematics',
        part: 'Part 2',
        title: { en: 'Statistics & Probability', kn: 'ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಮತ್ತು ಸಂಭವನೀಯತೆ' },
        focusTopic: {
          en: 'mean, median, and mode of grouped data, cumulative frequency ogives, and theoretical probability P(E)',
          kn: 'ವರ್ಗೀಕೃತ ದತ್ತಾಂಶಗಳ ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ, ಓಜೀವ್ ನಕ್ಷೆಗಳು ಮತ್ತು ಸಂಭವನೀಯತೆ P(E)',
        },
        keyTerm1: {
          term: { en: 'Empirical Relation (Mean, Median, Mode)', kn: 'ಪ್ರಾಯೋಗಿಕ ಸಂಬಂಧ' },
          meaning: {
            en: '3 × Median = Mode + 2 × Mean.',
            kn: '3 × ಮಧ್ಯಾಂಕ = ಬಹುಲಕ + 2 × ಸರಾಸರಿ.',
          },
        },
        keyTerm2: {
          term: { en: 'Probability P(E)', kn: 'ಸಂಭವನೀಯತೆ P(E)' },
          meaning: {
            en: 'P(E) = (Number of outcomes favourable to E) / (Total possible outcomes), where 0 ≤ P(E) ≤ 1.',
            kn: 'P(E) = ಅನುಕೂಲಕರ ಫಲಿತಾಂಶಗಳ ಸಂಖ್ಯೆ / ಒಟ್ಟು ಸಾಧ್ಯ ಫಲಿತಾಂಶಗಳ ಸಂಖ್ಯೆ (0 ≤ P(E) ≤ 1).',
          },
        },
        formula: {
          title: { en: 'Grouped Mode & Median', kn: 'ಬಹುಲಕ ಮತ್ತು ಮಧ್ಯಾಂಕ ಸೂತ್ರಗಳು' },
          expression: 'Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h  |  P(E) + P(not E) = 1',
          usage: {
            en: 'A 3-mark Mean/Median/Mode calculation and a 3-mark Ogive graph appear regularly in SSLC Maths.',
            kn: '3 ಅಂಕದ ಸರಾಸರಿ/ಮಧ್ಯಾಂಕ/ಬಹುಲಕ ಲೆಕ್ಕ ಮತ್ತು 3 ಅಂಕದ ಓಜೀವ್ ನಕ್ಷೆ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಖಚಿತವಾಗಿ ಬರುತ್ತವೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Analysing class test marks distribution and calculating the chance of drawing a winning raffle ticket.',
          kn: 'ತರಗತಿ ಪರೀಕ್ಷೆಯ ಅಂಕಗಳ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಲಾಟರಿ/ನಾಣ್ಯ ಎಸೆತದ ಸಂಭವನೀಯತೆ ಲೆಕ್ಕಾಚಾರ.',
        },
        examFact: {
          en: 'Probability of a sure event is 1 and of an impossible event is 0.',
          kn: 'ಖಚಿತ ಘಟನೆಯ ಸಂಭವನೀಯತೆ 1 ಮತ್ತು ಅಸಾಧ್ಯ ಘಟನೆಯ ಸಂಭವನೀಯತೆ 0 ಆಗಿರುತ್ತದೆ.',
        },
      }),
    ],
  },
  {
    key: 'science',
    classLevel: 10,
    title: { en: 'Science', kn: 'ವಿಜ್ಞಾನ' },
    textbookName: { en: 'Science (Part 1 & Part 2) — Class 10 SSLC', kn: 'ವಿಜ್ಞಾನ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 10ನೇ ತರಗತಿ SSLC' },
    editionYear: '2024–25 KTBS SSLC',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c10_sci_1',
        number: 1,
        classLevel: 10,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Chemical Reactions and Equations', kn: 'ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು ಮತ್ತು ಸಮೀಕರಣಗಳು' },
        focusTopic: {
          en: 'balancing chemical equations, combination, decomposition, displacement, double displacement, oxidation-reduction (redox), and rancidity',
          kn: 'ರಾಸಾಯನಿಕ ಸಮೀಕರಣ ಸರಿದೂಗಿಸುವಿಕೆ, ಸಂಯೋಗ, ವಿಭಜನೆ, ಸ್ಥಾನಪಲ್ಲಟ, ದ್ವಿಸ್ಥಾನಪಲ್ಲಟ, ಉತ್ಕರ್ಷಣ-ಅಪಕರ್ಷಣ ಮತ್ತು ಕಮಟುವಿಕೆ',
        },
        keyTerm1: {
          term: { en: 'Redox Reaction (Oxidation & Reduction)', kn: 'ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆ (ಉತ್ಕರ್ಷಣ-ಅಪಕರ್ಷಣ)' },
          meaning: {
            en: 'Oxidation is gain of oxygen / loss of hydrogen; reduction is loss of oxygen / gain of hydrogen. Both occur simultaneously.',
            kn: 'ಆಕ್ಸಿಜನ್ ಪಡೆಯುವಿಕೆ ಉತ್ಕರ್ಷಣ; ಆಕ್ಸಿಜನ್ ಕಳೆದುಕೊಳ್ಳುವಿಕೆ ಅಪಕರ್ಷಣ. ಎರಡೂ ಒಟ್ಟಾಗಿ ನಡೆದರೆ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Rancidity & Corrosion', kn: 'ಕಮಟುವಿಕೆ ಮತ್ತು ನಶಿಸುವಿಕೆ' },
          meaning: {
            en: 'Oxidation of fats/oils spoils food smell/taste (prevented by nitrogen flushing); corrosion rusts iron.',
            kn: 'ಕೊಬ್ಬು ಮತ್ತು ಎಣ್ಣೆಗಳ ಉತ್ಕರ್ಷಣದಿಂದ ಆಹಾರ ಕೆಡುವುದು ಕಮಟುವಿಕೆ (ಚಿಪ್ಸ್ ಪ್ಯಾಕೆಟ್‌ಗಳಲ್ಲಿ ನೈಟ್ರೋಜನ್ ತುಂಬಲಾಗುತ್ತದೆ).',
          },
        },
        formula: {
          title: { en: 'Quicklime & Electrolysis of Water', kn: 'ಸುಟ್ಟ ಸುಣ್ಣ ಮತ್ತು ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆ' },
          expression: 'CaO + H₂O → Ca(OH)₂ + Heat  |  2H₂O → 2H₂ + O₂ (2:1 vol)',
          usage: {
            en: 'Classic combination (exothermic) and electrolytic decomposition examples in SSLC Science.',
            kn: 'SSLC ವಿಜ್ಞಾನದಲ್ಲಿ ಸಂಯೋಗ (ಬಹಿರುಷ್ಣಕ) ಮತ್ತು ವಿದ್ಯುದ್ವಿಭಜನೆ ಕ್ರಿಯೆಗಳ ಪ್ರಮುಖ ಉದಾಹರಣೆಗಳು.',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'Whitewashing walls with slaked lime Ca(OH)₂ which reacts with CO₂ in air to form shiny CaCO₃ after 2–3 days.',
          kn: 'ಗೋಡೆಗಳಿಗೆ ಸುಣ್ಣ ಹಚ್ಚಿದ 2-3 ದಿನಗಳಲ್ಲಿ ಗಾಳಿಯ CO₂ ಜೊತೆ ವರ್ತಿಸಿ ಹೊಳಪಿನ CaCO₃ ಪದರ ಉಂಟಾಗುವುದು.',
        },
        examFact: {
          en: 'In electrolysis of water, hydrogen gas collected at the cathode is double the volume of oxygen gas at the anode (2:1).',
          kn: 'ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆಯಲ್ಲಿ ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ ಸಂಗ್ರಹವಾಗುವ ಹೈಡ್ರೋಜನ್ ಅನಿಲವು ಆನೋಡ್‌ನ ಆಕ್ಸಿಜನ್‌ಗಿಂತ ದುಪ್ಪಟ್ಟಿರುತ್ತದೆ (2:1).',
        },
      }),
      buildChapterData({
        id: 'c10_sci_2',
        number: 2,
        classLevel: 10,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Acids, Bases and Salts', kn: 'ಆಮ್ಲಗಳು, ಪ್ರತ್ಯಾಮ್ಲಗಳು ಮತ್ತು ಲವಣಗಳು' },
        focusTopic: {
          en: 'indicators, pH scale (0–14), neutralisation, Chlor-alkali process, Bleaching powder, Baking soda, Washing soda, and Plaster of Paris',
          kn: 'ಸೂಚಕಗಳು, pH ಅಳತೆಪಟ್ಟಿ, ತಟಸ್ಥೀಕರಣ, ಕ್ಲೋರ್-ಕ್ಷಾರ ಪ್ರಕ್ರಿಯೆ, ಚೆಲುವೆ ಪುಡಿ, ಅಡುಗೆ ಸೋಡಾ ಮತ್ತು ಪ್ಲಾಸ್ಟರ್ ಆಫ್ ಪ್ಯಾರಿಸ್',
        },
        keyTerm1: {
          term: { en: 'pH Scale (0 to 14)', kn: 'pH ಅಳತೆಪಟ್ಟಿ (0 ರಿಂದ 14)' },
          meaning: {
            en: 'pH < 7 is acidic, pH = 7 is neutral (pure water), pH > 7 is basic/alkaline.',
            kn: 'pH < 7 ಆಮ್ಲೀಯ, pH = 7 ತಟಸ್ಥ (ಶುದ್ಧ ನೀರು), pH > 7 ಪ್ರತ್ಯಾಮ್ಲೀಯ.',
          },
        },
        keyTerm2: {
          term: { en: 'Plaster of Paris (CaSO₄·½H₂O)', kn: 'ಪ್ಲಾಸ್ಟರ್ ಆಫ್ ಪ್ಯಾರಿಸ್ (CaSO₄·½H₂O)' },
          meaning: {
            en: 'Prepared by heating gypsum (CaSO₄·2H₂O) at 373 K; used for setting fractured bones and making statues.',
            kn: 'ಜಿಪ್ಸಮ್ ಅನ್ನು 373 K ನಲ್ಲಿ ಕಾಯಿಸಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ; ಮುರಿದ ಮೂಳೆಗಳ ಜೋಡಣೆಗೆ ಬಳಸುತ್ತಾರೆ.',
          },
        },
        formula: {
          title: { en: 'Important Industrial Salts', kn: 'ಪ್ರಮುಖ ಲವಣಗಳ ಸೂತ್ರಗಳು' },
          expression: 'Bleaching Powder: CaOCl₂  |  Baking Soda: NaHCO₃  |  Washing Soda: Na₂CO₃·10H₂O',
          usage: {
            en: 'Memorise chemical names, formulae, and uses of all four salts for 1-mark and 2-mark SSLC questions.',
            kn: 'SSLC ಪರೀಕ್ಷೆಯಲ್ಲಿ ಈ ನಾಲ್ಕು ಲವಣಗಳ ರಾಸಾಯನಿಕ ಹೆಸರು, ಸೂತ್ರ ಮತ್ತು ಉಪಯೋಗಗಳನ್ನು ಕೇಳಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'Using mild base Milk of Magnesia Mg(OH)₂ as an antacid for stomach acidity, or rubbing baking soda on an ant sting.',
          kn: 'ಹೊಟ್ಟೆಯ ಆಮ್ಲೀಯತೆಗೆ ಆಮ್ಲಶಾಮಕ (Milk of Magnesia) ಮತ್ತು ಇರುವೆ ಕಚ್ಚಿದಾಗ ಅಡುಗೆ ಸೋಡಾ ಹಚ್ಚುವುದು.',
        },
        examFact: {
          en: 'Always add acid slowly to water with constant stirring—never water to concentrated acid (highly exothermic!).',
          kn: 'ಯಾವಾಗಲೂ ಆಮ್ಲವನ್ನು ನಿಧಾನವಾಗಿ ನೀರಿಗೆ ಸೇರಿಸಬೇಕೇ ಹೊರತು, ಸಾರೀಕೃತ ಆಮ್ಲಕ್ಕೆ ನೀರನ್ನು ಹಾಕಬಾರದು.',
        },
      }),
      buildChapterData({
        id: 'c10_sci_3',
        number: 3,
        classLevel: 10,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Life Processes', kn: 'ಜೀವ ಕ್ರಿಯೆಗಳು' },
        focusTopic: {
          en: 'autotrophic & heterotrophic nutrition, human digestive system, aerobic/anaerobic respiration, heart & double circulation, xylem/phloem, and nephron excretion',
          kn: 'ಸ್ವಪೋಷಣೆ ಮತ್ತು ಪರಪೋಷಣೆ, ಜೀರ್ಣಾಂಗವ್ಯೂಹ, ಶ್ವಾಸಕ್ರಿಯೆ, ಹೃದಯದ ಇಮ್ಮಡಿ ರಕ್ತ ಪರಿಚಲನೆ, ಜೈಲಂ-ಫ್ಲೋಯಂ ಮತ್ತು ನೆಫ್ರಾನ್',
        },
        keyTerm1: {
          term: { en: 'Double Circulation in Human Heart', kn: 'ಮಾನವ ಹೃದಯದಲ್ಲಿ ಇಮ್ಮಡಿ ರಕ್ತ ಪರಿಚಲನೆ' },
          meaning: {
            en: 'Blood passes through the four-chambered heart twice during one complete cycle (pulmonary + systemic circulation), preventing mixing of oxygenated and deoxygenated blood.',
            kn: 'ಒಂದು ಪೂರ್ಣ ಸುತ್ತಿನಲ್ಲಿ ರಕ್ತವು ಹೃದಯದ ಮೂಲಕ ಎರಡು ಬಾರಿ ಹಾದುಹೋಗುವುದರಿಂದ ಆಮ್ಲಜನಕಯುಕ್ತ ಮತ್ತು ರಹಿತ ರಕ್ತ ಬೆರೆಯುವುದಿಲ್ಲ.',
          },
        },
        keyTerm2: {
          term: { en: 'Nephron (Excretory Unit)', kn: 'ನೆಫ್ರಾನ್ (ವಿಸರ್ಜನಾ ಘಟಕ)' },
          meaning: {
            en: 'Functional filtration unit of the kidney containing Bowman’s capsule, glomerulus, and tubular reabsorption.',
            kn: 'ಮೂತ್ರಪಿಂಡದಲ್ಲಿ ರಕ್ತವನ್ನು ಶೋಧಿಸುವ ಮೂಲ ಘಟಕ (ಬೌಮನ್ ಕೋಶ ಮತ್ತು ಗ್ಲಾಮರುಲಸ್ ಒಳಗೊಂಡಿರುತ್ತದೆ).',
          },
        },
        formula: {
          title: { en: 'Photosynthesis Equation', kn: 'ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಸಮೀಕರಣ' },
          expression: '6CO₂ + 12H₂O —(Chlorophyll, Sunlight)→ C₆H₁₂O₆ + 6O₂ + 6H₂O',
          usage: {
            en: 'Shows conversion of solar energy to chemical glucose energy in chloroplasts.',
            kn: 'ಕ್ಲೋರೋಪ್ಲಾಸ್ಟ್‌ನಲ್ಲಿ ಸೌರಶಕ್ತಿಯು ರಾಸಾಯನಿಕ ಗ್ಲೂಕೋಸ್ ಶಕ್ತಿಯಾಗಿ ಪರಿವರ್ತನೆಯಾಗುವುದನ್ನು ತೋರಿಸುತ್ತದೆ.',
          },
        },
        diagramType: 'cell',
        everydayExample: {
          en: 'Muscle cramps after sudden sprinting caused by lactic acid build-up during temporary anaerobic respiration.',
          kn: 'ವೇಗವಾಗಿ ಓಡಿದಾಗ ಆಮ್ಲಜನಕದ ಕೊರತೆಯಿಂದ ಸ್ನಾಯುಗಳಲ್ಲಿ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಉತ್ಪತ್ತಿಯಾಗಿ ಸೆಳೆತ ಉಂಟಾಗುವುದು.',
        },
        examFact: {
          en: 'Practice drawing and labelling the Human Heart (schematic) and Open/Closed Stomata diagrams—very high-weightage in SSLC Biology!',
          kn: 'ಮಾನವನ ಹೃದಯದ ರೇಖಾಚಿತ್ರ ಮತ್ತು ಪತ್ರರಂಧ್ರದ ಚಿತ್ರವನ್ನು ಗುರುತಿಸಿ ಅಭ್ಯಾಸ ಮಾಡಿ—SSLC ಯಲ್ಲಿ ಅತಿ ಮುಖ್ಯ.',
        },
      }),
      buildChapterData({
        id: 'c10_sci_4',
        number: 4,
        classLevel: 10,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Electricity', kn: 'ವಿದ್ಯುಚ್ಛಕ್ತಿ' },
        focusTopic: {
          en: 'electric current (I = Q/t), potential difference (V = W/Q), Ohm’s Law (V = IR), series & parallel resistors, Joule’s heating, and electric power',
          kn: 'ವಿದ್ಯುತ್ ಪ್ರವಾಹ, ವಿಭವಾಂತರ, ಓಮ್‌ನ ನಿಯಮ (V = IR), ಸರಣಿ ಮತ್ತು ಸಮಾಂತರ ರೋಧಗಳು, ಜೌಲ್ ಉಷ್ಣ ನಿಯಮ ಮತ್ತು ವಿದ್ಯುತ್ ಸಾಮರ್ಥ್ಯ',
        },
        keyTerm1: {
          term: { en: 'Ohm’s Law', kn: 'ಓಮ್‌ನ ನಿಯಮ' },
          meaning: {
            en: 'At constant temperature, potential difference V across a metallic conductor is directly proportional to current I: V = I × R.',
            kn: 'ಸ್ಥಿರ ತಾಪಮಾನದಲ್ಲಿ ವಾಹಕದ ತುದಿಗಳ ನಡುವಿನ ವಿಭವಾಂತರ V ವಿದ್ಯುತ್ ಪ್ರವಾಹ I ಗೆ ನೇರ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ: V = IR.',
          },
        },
        keyTerm2: {
          term: { en: 'Series vs Parallel Resistors', kn: 'ಸರಣಿ ಮತ್ತು ಸಮಾಂತರ ಜೋಡಣೆ' },
          meaning: {
            en: 'Series: Rₛ = R₁ + R₂ + R₃ (same current). Parallel: 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃ (same voltage, household wiring).',
            kn: 'ಸರಣಿ: Rₛ = R₁ + R₂ + R₃; ಸಮಾಂತರ: 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃ (ಮನೆಗಳ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ).',
          },
        },
        formula: {
          title: { en: 'Joule’s Law & Electric Power', kn: 'ಜೌಲ್ ನಿಯಮ ಮತ್ತು ಸಾಮರ್ಥ್ಯ' },
          expression: 'H = I²Rt   |   P = VI = I²R = V²/R   |   R = ρ(l/A)',
          usage: {
            en: 'Solves SSLC 2-mark and 3-mark electricity numericals (bulb resistance, fuse rating, kWh bill).',
            kn: 'ವಿದ್ಯುತ್ ಬಲ್ಬ್ ರೋಧ, ಫ್ಯೂಸ್ ಮತ್ತು ವಿದ್ಯುತ್ ಬಿಲ್ ಲೆಕ್ಕಾಚಾರಗಳಿಗೆ ಬಳಸಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'Domestic household appliances connected in parallel so every bulb/fan receives 220V and works independently.',
          kn: 'ಮನೆಯ ಎಲ್ಲಾ ಉಪಕರಣಗಳಿಗೆ 220V ವಿಭವಾಂತರ ಸಿಗಲು ಅವುಗಳನ್ನು ಸಮಾಂತರವಾಗಿ ಜೋಡಿಸಲಾಗುತ್ತದೆ.',
        },
        examFact: {
          en: 'Tungsten (high melting point 3380°C) is used for bulb filaments; Nichrome alloy is used in electric heaters.',
          kn: 'ಬಲ್ಬ್ ಫಿಲಮೆಂಟ್‌ಗೆ ಟಂಗ್‌ಸ್ಟನ್ (3380°C) ಮತ್ತು ಹೀಟರ್‌ಗಳಲ್ಲಿ ನೈಕ್ರೋಮ್ ಮಿಶ್ರಲೋಹವನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c10_sci_5',
        number: 5,
        classLevel: 10,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Light — Reflection and Refraction', kn: 'ಬೆಳಕು — ಪ್ರತಿಫಲನ ಮತ್ತು ವಕ್ರೀಭವನ' },
        focusTopic: {
          en: 'spherical mirrors (concave/convex), ray diagrams, mirror formula, Snell’s law of refraction, lenses, and power of a lens (Dioptre)',
          kn: 'ಗೋಳೀಯ ದರ್ಪಣಗಳು, ಕಿರಣ ರೇಖಾಚಿತ್ರಗಳು, ದರ್ಪಣ ಸೂತ್ರ, ವಕ್ರೀಭವನದ ನಿಯಮಗಳು, ಮಸೂರ ಸೂತ್ರ ಮತ್ತು ಮಸೂರದ ಸಾಮರ್ಥ್ಯ (ಡಯಾಪ್ಟರ್)',
        },
        keyTerm1: {
          term: { en: 'Mirror & Lens Formulae', kn: 'ದರ್ಪಣ ಮತ್ತು ಮಸೂರ ಸೂತ್ರಗಳು' },
          meaning: {
            en: 'Mirror: 1/v + 1/u = 1/f. Lens: 1/v − 1/u = 1/f (New Cartesian Sign Convention applies).',
            kn: 'ದರ್ಪಣ: 1/v + 1/u = 1/f. ಮಸೂರ: 1/v − 1/u = 1/f.',
          },
        },
        keyTerm2: {
          term: { en: 'Power of a Lens (D)', kn: 'ಮಸೂರದ ಸಾಮರ್ಥ್ಯ (ಡಯಾಪ್ಟರ್, D)' },
          meaning: {
            en: 'Reciprocal of focal length in metres: P = 1 / f(m). Positive for convex lens, negative for concave lens.',
            kn: 'ಮೀಟರ್‌ನಲ್ಲಿರುವ ಸಂಗಮದೂರದ ವ್ಯುತ್ಕ್ರಮ: P = 1 / f(m). ಪೀನ ಮಸೂರಕ್ಕೆ ಧನಾತ್ಮಕ, ನಿಮ್ನ ಮಸೂರಕ್ಕೆ ಋಣಾತ್ಮಕ.',
          },
        },
        formula: {
          title: { en: 'Snell’s Law & Magnification', kn: 'ಸ್ನೆಲ್ ನಿಯಮ ಮತ್ತು ವರ್ಧನೆ' },
          expression: 'n = sin i / sin r = c / v  |  Mirror m = −v/u  |  Lens m = v/u',
          usage: {
            en: 'Crucial for SSLC ray diagram questions and numericals.',
            kn: 'SSLC ಕಿರಣ ರೇಖಾಚಿತ್ರ ಮತ್ತು ಲೆಕ್ಕಗಳಿಗೆ ಅತ್ಯಗತ್ಯ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Convex mirrors used as rear-view wing mirrors in buses/bikes for a wide, erect field of view; concave mirrors in vehicle headlights.',
          kn: 'ವಾಹನಗಳ ಹಿನ್ನೋಟ ಕನ್ನಡಿಯಲ್ಲಿ ಪೀನ ದರ್ಪಣ (ವಿಶಾಲ ದೃಷ್ಟಿಕ್ಷೇತ್ರ) ಮತ್ತು ಹೆಡ್‌ಲೈಟ್‌ನಲ್ಲಿ ನಿಮ್ನ ದರ್ಪಣ ಬಳಕೆ.',
        },
        examFact: {
          en: 'Practice all 6 ray-diagram cases of a concave mirror and convex lens—2 marks or 3 marks are commonly allotted to ray diagrams.',
          kn: 'ನಿಮ್ನ ದರ್ಪಣ ಮತ್ತು ಪೀನ ಮಸೂರದ ಕಿರಣ ರೇಖಾಚಿತ್ರಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ—ಇವು 2 ಅಥವಾ 3 ಅಂಕಗಳಿಗೆ ಬರುತ್ತವೆ.',
        },
      }),
      buildChapterData({
        id: 'c10_sci_6',
        number: 6,
        classLevel: 10,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Control and Coordination & Our Environment', kn: 'ನಿಯಂತ್ರಣ ಮತ್ತು ಸಹಭಾಗಿತ್ವ ಹಾಗೂ ನಮ್ಮ ಪರಿಸರ' },
        focusTopic: {
          en: 'neuron, reflex arc, human brain (cerebrum, cerebellum, medulla), plant hormones (auxin, gibberellin), food chains, 10% energy law, and ozone layer',
          kn: 'ನರಕೋಶ, ಪರಾವರ್ತಿತ ಚಾಪ, ಮಾನವ ಮಿದುಳು, ಸಸ್ಯ ಹಾರ್ಮೋನುಗಳು, ಆಹಾರ ಸರಪಳಿ, 10% ಶಕ್ತಿ ನಿಯಮ ಮತ್ತು ಓಜೋನ್ ಪದರ',
        },
        keyTerm1: {
          term: { en: 'Reflex Arc', kn: 'ಪರಾವರ್ತಿತ ಚಾಪ' },
          meaning: {
            en: 'Rapid involuntary neural pathway from receptor → sensory neuron → spinal cord → motor neuron → effector muscle.',
            kn: 'ಗ್ರಾಹಕ → ಸಂವೇದಿ ನರ → ಮೆದುಳುಬಳ್ಳಿ → ಚಾಲಕ ನರ → ಕಾರ್ಯನಿರ್ವಾಹಕ ಸ್ನಾಯು ಮೂಲಕ ನಡೆಯುವ ತಕ್ಷಣದ ಪ್ರತಿಕ್ರಿಯೆ.',
          },
        },
        keyTerm2: {
          term: { en: '10% Law of Energy Flow', kn: 'ಶಕ್ತಿ ಹರಿವಿನ 10% ನಿಯಮ' },
          meaning: {
            en: 'Only about 10% of energy at one trophic level is transferred to the next higher trophic level in a food chain.',
            kn: 'ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಒಂದು ಪೋಷಣಾ ಸ್ತರದಿಂದ ಮುಂದಿನ ಸ್ತರಕ್ಕೆ ಕೇವಲ 10% ಶಕ್ತಿ ಮಾತ್ರ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'cell',
        everydayExample: {
          en: 'Immediately pulling your hand away from a hot vessel before even feeling pain, and segregating wet biodegradable kitchen waste from plastics.',
          kn: 'ಬಿಸಿ ಪಾತ್ರೆ ಮುಟ್ಟಿದ ತಕ್ಷಣ ಕೈ ಹಿಂದೆ ಎಳೆಯುವುದು ಮತ್ತು ಕೊಳೆಯುವ ಕಸವನ್ನು ಪ್ಲಾಸ್ಟಿಕ್‌ನಿಂದ ಬೇರ್ಪಡಿಸುವುದು.',
        },
        examFact: {
          en: 'Cerebellum maintains body posture and balance; Medulla controls involuntary actions like blood pressure, salivation, and vomiting.',
          kn: 'ಅನುಮಸ್ತಿಷ್ಕ (Cerebellum) ದೇಹದ ಸಮತೋಲನ ಕಾಪಾಡುತ್ತದೆ; ಮೆಡುಲ್ಲಾ ಅನೈಚ್ಛಿಕ ಕ್ರಿಯೆಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ.',
        },
      }),
    ],
  },
  {
    key: 'social_science',
    classLevel: 10,
    title: { en: 'Social Science', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ' },
    textbookName: { en: 'Social Science (Part 1 & Part 2) — Class 10 SSLC', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 10ನೇ ತರಗತಿ SSLC' },
    editionYear: '2024–25 KTBS SSLC',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c10_soc_1',
        number: 1,
        classLevel: 10,
        subjectKey: 'social_science',
        part: 'History',
        title: { en: 'The Advent of Europeans to India', kn: 'ಭಾರತಕ್ಕೆ ಯುರೋಪಿಯನ್ನರ ಆಗಮನ' },
        focusTopic: {
          en: 'fall of Constantinople (1453), Vasco da Gama reaching Kappadu (1498), Portuguese, Dutch, French, British trade companies, and Battle of Plassey & Buxar',
          kn: 'ಕಾನ್‌ಸ್ಟಾಂಟಿನೋಪಲ್ ಪತನ (1453), ವಾಸ್ಕೋಡಗಾಮ ಆಗಮನ (1498), ಕರ್ನಾಟಿಕ್ ಯುದ್ಧಗಳು, ಪ್ಲಾಸಿ ಮತ್ತು ಬಕ್ಸಾರ್ ಕದನಗಳು',
        },
        keyTerm1: {
          term: { en: 'Dual Government (Robert Clive)', kn: 'ದ್ವಿ ಸರ್ಕಾರ ಪದ್ಧತಿ (ರಾಬರ್ಟ್ ಕ್ಲೈವ್)' },
          meaning: {
            en: 'After Battle of Buxar (1764), the British held Diwani (revenue) rights while the Nawab bore administrative responsibility.',
            kn: 'ಬಕ್ಸಾರ್ ಕದನದ (1764) ನಂತರ ಬ್ರಿಟಿಷರು ದಿವಾನಿ (ಕಂದಾಯ) ಹಕ್ಕು ಪಡೆದು ನವಾಬನಿಗೆ ಆಡಳಿತದ ಜವಾಬ್ದಾರಿ ನೀಡಿದರು.',
          },
        },
        keyTerm2: {
          term: { en: 'Battle of Plassey (1757)', kn: 'ಪ್ಲಾಸಿ ಕದನ (1757)' },
          meaning: {
            en: 'Fought between Siraj-ud-Daulah and Robert Clive; British victory laid the foundation of British political rule in India.',
            kn: 'ಸಿರಾಜ್-ಉದ್-ದೌಲ ಮತ್ತು ರಾಬರ್ಟ್ ಕ್ಲೈವ್ ನಡುವೆ ನಡೆದು ಭಾರತದಲ್ಲಿ ಬ್ರಿಟಿಷ್ ಆಳ್ವಿಕೆಗೆ ಬುನಾದಿ ಹಾಕಿತು.',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Tracing why Indian black pepper and cardamom from the Malabar and Karwar coast drew European maritime explorers.',
          kn: 'ಮಲಬಾರ್ ಮತ್ತು ಕರಾವಳಿ ತೀರದ ಕರಿಮೆಣಸು-ಏಲಕ್ಕಿ ವ್ಯಾಪಾರವು ಯುರೋಪಿಯನ್ನರನ್ನು ಹೇಗೆ ಆಕರ್ಷಿಸಿತು ಎಂಬುದನ್ನು ಅರಿಯುವುದು.',
        },
        examFact: {
          en: 'Blue Water Policy was introduced by Francisco de Almeida (first Portuguese Viceroy).',
          kn: '"ನೀಲಿ ನೀರಿನ ನೀತಿ"ಯನ್ನು ಫ್ರಾನ್ಸಿಸ್ಕೋ ಡಿ ಅಲ್ಮೇಡಾ ಜಾರಿಗೆ ತಂದನು.',
        },
      }),
      buildChapterData({
        id: 'c10_soc_2',
        number: 2,
        classLevel: 10,
        subjectKey: 'social_science',
        part: 'History',
        title: { en: 'Social and Religious Reform Movements', kn: 'ಸಾಮಾಜಿಕ ಮತ್ತು ಧಾರ್ಮಿಕ ಸುಧಾರಣಾ ಚಳವಳಿಗಳು' },
        focusTopic: {
          en: 'Brahmo Samaj (Raja Ram Mohan Roy), Arya Samaj (Dayananda Saraswati), Satyashodhak Samaj (Jyotiba Phule), Ramakrishna Mission (Swami Vivekananda), and Sri Narayana Guru',
          kn: 'ಬ್ರಹ್ಮ ಸಮಾಜ, ಆರ್ಯ ಸಮಾಜ, ಸತ್ಯಶೋಧಕ ಸಮಾಜ, ರಾಮಕೃಷ್ಣ ಮಿಷನ್ ಮತ್ತು ಶ್ರೀ ನಾರಾಯಣ ಗುರು ಚಳವಳಿ',
        },
        keyTerm1: {
          term: { en: 'Raja Ram Mohan Roy (Brahmo Samaj, 1828)', kn: 'ರಾಜಾ ರಾಮ್ ಮೋಹನ್ ರಾಯ್ (ಬ್ರಹ್ಮ ಸಮಾಜ)' },
          meaning: {
            en: 'Father of Indian Renaissance; campaigned against Sati (banned 1829), child marriage, and idol worship; published Samvada Kaumudi.',
            kn: 'ಭಾರತೀಯ ನವೋದಯದ ಪಿತಾಮಹ; ಸತಿ ಪದ್ಧತಿ ನಿಷೇಧಕ್ಕೆ (1829) ಶ್ರಮಿಸಿದರು, "ಸಂವಾದ ಕೌಮುದಿ" ಪತ್ರಿಕೆ ಪ್ರಕಟಿಸಿದರು.',
          },
        },
        keyTerm2: {
          term: { en: 'Swami Vivekananda (1893 Chicago)', kn: 'ಸ್ವಾಮಿ ವಿವೇಕಾನಂದರು (1893 ಚಿಕಾಗೋ)' },
          meaning: {
            en: 'Founded Ramakrishna Mission (1897) to spread education, service to humanity, and youth awakening.',
            kn: '1897ರಲ್ಲಿ ರಾಮಕೃಷ್ಣ ಮಿಷನ್ ಸ್ಥಾಪಿಸಿ ಯುವಜನತೆಗೆ ಜಾಗೃತಿ ಮತ್ತು ಸೇವಾ ಮನೋಭಾವದ ಸಂದೇಶ ನೀಡಿದರು.',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Equal access to education for girls and all sections of society in every village school today.',
          kn: 'ಇಂದು ಪ್ರತಿಯೊಂದು ಗ್ರಾಮದ ಶಾಲೆಯಲ್ಲೂ ಹೆಣ್ಣುಮಕ್ಕಳಿಗೆ ಮತ್ತು ಎಲ್ಲರಿಗೂ ಸಿಗುತ್ತಿರುವ ಸಮಾನ ಶಿಕ್ಷಣದ ಹಕ್ಕು.',
        },
        examFact: {
          en: '"Back to the Vedas" was given by Dayananda Saraswati (author of Satyartha Prakasha); "Gulamgiri" was written by Jyotiba Phule.',
          kn: '"ವೇದಗಳಿಗೆ ಹಿಂತಿರುಗಿ" – ದಯಾನಂದ ಸರಸ್ವತಿ (ಸತ್ಯಾರ್ಥ ಪ್ರಕಾಶ); "ಗುಲಾಮಗಿರಿ" – ಜ್ಯೋತಿಬಾ ಫುಲೆ.',
        },
      }),
      buildChapterData({
        id: 'c10_soc_3',
        number: 3,
        classLevel: 10,
        subjectKey: 'social_science',
        part: 'History',
        title: { en: 'The Freedom Struggle & Karnataka’s Role', kn: 'ಭಾರತದ ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟ ಮತ್ತು ಕರ್ನಾಟಕ' },
        focusTopic: {
          en: '1857 Revolt, Moderates & Extremists, Gandhian Era (Non-Cooperation, Dandi March, Quit India), Subhas Chandra Bose, and Dr. B.R. Ambedkar',
          kn: '1857ರ ಪ್ರಥಮ ಸ್ವಾತಂತ್ರ್ಯ ಸಂಗ್ರಾಮ, ಮಂದಗಾಮಿ-ತೀವ್ರಗಾಮಿ, ಗಾಂಧಿ ಯುಗ (ದಂಡಿ ಸತ್ಯಾಗ್ರಹ, ಕ್ವಿಟ್ ಇಂಡಿಯಾ) ಮತ್ತು ಕರ್ನಾಟಕದ ಕೊಡುಗೆ',
        },
        keyTerm1: {
          term: { en: 'Civil Disobedience & Dandi March (1930)', kn: 'ಕಾನೂನು ಭಂಗ ಮತ್ತು ದಂಡಿ ಉಪ್ಪಿನ ಸತ್ಯಾಗ್ರಹ (1930)' },
          meaning: {
            en: 'Gandhiji marched from Sabarmati Ashram to Dandi to break the British salt tax; paralleled in Karnataka by Ankola Salt Satyagraha.',
            kn: 'ಗಾಂಧೀಜಿಯವರು ಸಬರಮತಿಯಿಂದ ದಂಡಿಗೆ ಪಾದಯಾತ್ರೆ ನಡೆಸಿ ಉಪ್ಪಿನ ಕಾನೂನು ಮುರಿದರು (ಕರ್ನಾಟಕದಲ್ಲಿ ಅಂಕೋಲಾ ಉಪ್ಪಿನ ಸತ್ಯಾಗ್ರಹ).',
          },
        },
        keyTerm2: {
          term: { en: 'Quit India Movement (1942)', kn: 'ಭಾರತ ಬಿಟ್ಟು ತೊಲಗಿ ಚಳವಳಿ (1942)' },
          meaning: {
            en: 'Gandhiji’s "Do or Die" call; witnessed heroic underground resistance like Isuru village declaring independence in Shivamogga.',
            kn: '"ಮಾಡು ಇಲ್ಲವೇ ಮಡಿ" ಘೋಷಣೆಯೊಂದಿಗೆ ನಡೆದ ಅಂತಿಮ ಹೋರಾಟ; ಶಿವಮೊಗ್ಗದ ಈಸೂರು ಗ್ರಾಮದ ಸ್ವಾತಂತ್ರ್ಯ ಘೋಷಣೆ.',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Hoisting the national tricolour on August 15 and remembering local martyrs like Mailara Mahadevappa and Sangolli Rayanna.',
          kn: 'ಆಗಸ್ಟ್ 15ರಂದು ಧ್ವಜಾರೋಹಣ ಮಾಡಿ ಮೈಲಾರ ಮಹದೇವಪ್ಪ, ಸಂಗೊಳ್ಳಿ ರಾಯಣ್ಣನಂತಹ ವೀರರನ್ನು ಸ್ಮರಿಸುವುದು.',
        },
        examFact: {
          en: 'The Belagavi Congress Session of 1924 was the only Indian National Congress session presided over by Mahatma Gandhi.',
          kn: '1924ರ ಬೆಳಗಾವಿ ಕಾಂಗ್ರೆಸ್ ಅಧಿವೇಶನವು ಮಹಾತ್ಮ ಗಾಂಧೀಜಿ ಅಧ್ಯಕ್ಷತೆ ವಹಿಸಿದ್ದ ಏಕೈಕ ಅಧಿವೇಶನವಾಗಿದೆ.',
        },
      }),
      buildChapterData({
        id: 'c10_soc_4',
        number: 4,
        classLevel: 10,
        subjectKey: 'social_science',
        part: 'Geography',
        title: { en: 'India — Seasons, Soils & Water Resources', kn: 'ಭಾರತ — ಋತುಗಳು, ಮಣ್ಣುಗಳು ಮತ್ತು ಜಲಸಂಪನ್ಮೂಲಗಳು' },
        focusTopic: {
          en: 'South-West Monsoon, Alluvial/Black/Red/Laterite soils, multipurpose river valley projects (Bhakra Nangal, Tungabhadra, Krishna Upper), and rainwater harvesting',
          kn: 'ನೈಋತ್ಯ ಮಾನ್ಸೂನ್, ಮೆಕ್ಕಲು/ಕಪ್ಪು/ಕೆಂಪು/ಲ್ಯಾಟರೈಟ್ ಮಣ್ಣುಗಳು, ಬಹುಪಯೋಗಿ ನದಿ ಕಣಿವೆ ಯೋಜನೆಗಳು ಮತ್ತು ಮಳೆನೀರು ಕೊಯ್ಲು',
        },
        keyTerm1: {
          term: { en: 'Black Soil (Regur Soil)', kn: 'ಕಪ್ಪು ಮಣ್ಣು (ರೇಗೂರ್ ಮಣ್ಣು)' },
          meaning: {
            en: 'Formed from weathered basalt rocks in the Deccan Trap; retains moisture well and is ideal for cotton cultivation.',
            kn: 'ಡೆಕ್ಕನ್ ಪ್ರಸ್ಥಭೂಮಿಯ ಬಸಾಲ್ಟ್ ಶಿಲೆಗಳಿಂದ ಉಂಟಾಗಿದ್ದು, ತೇವಾಂಶ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಹತ್ತಿ ಬೆಳೆಗೆ ಸೂಕ್ತವಾಗಿದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Multipurpose River Valley Projects', kn: 'ಬಹುಪಯೋಗಿ ನದಿ ಕಣಿವೆ ಯೋಜನೆಗಳು' },
          meaning: {
            en: 'Dams serving irrigation, hydroelectricity, flood control, and drinking water (e.g., Almatti, Tungabhadra, Hirakud, Damodar).',
            kn: 'ನೀರಾವರಿ, ಜಲವಿದ್ಯುತ್, ಪ್ರವಾಹ ನಿಯಂತ್ರಣ ಮತ್ತು ಕುಡಿಯುವ ನೀರು ಒದಗಿಸುವ ಯೋಜನೆಗಳು (ಆಲಮಟ್ಟಿ, ತುಂಗಭದ್ರಾ).',
          },
        },
        diagramType: 'map',
        everydayExample: {
          en: 'Rooftop rainwater harvesting pits recharging village borewells during South-West monsoon showers.',
          kn: 'ಮಳೆಗಾಲದಲ್ಲಿ ಛಾವಣಿ ಮಳೆನೀರು ಕೊಯ್ಲು ಗುಂಡಿಗಳ ಮೂಲಕ ಬೋರ್‌ವೆಲ್‌ಗಳ ಅಂತರ್ಜಲ ಹೆಚ್ಚಿಸುವುದು.',
        },
        examFact: {
          en: 'Practice marking important dams, ports, and latitudes (82½° E, Tropic of Cancer 23½° N) on the India outline map—4 marks in SSLC!',
          kn: 'ಭಾರತದ ನಕ್ಷೆಯಲ್ಲಿ ಪ್ರಮುಖ ಅಣೆಕಟ್ಟುಗಳು, ಬಂದರುಗಳು ಮತ್ತು ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ ಗುರುತಿಸುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ (4 ಅಂಕ).',
        },
      }),
      buildChapterData({
        id: 'c10_soc_5',
        number: 5,
        classLevel: 10,
        subjectKey: 'social_science',
        part: 'Economics & Business',
        title: { en: 'Rural Development, Banking & Consumer Protection', kn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ, ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಗ್ರಾಹಕರ ರಕ್ಷಣೆ' },
        focusTopic: {
          en: 'decentralisation, Women Self-Help Groups (SHGs), types of bank accounts, Postal Savings, and Consumer Protection Act',
          kn: 'ವಿಕೇಂದ್ರೀಕರಣ, ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಗುಂಪುಗಳು, ಬ್ಯಾಂಕ್ ಖಾತೆಗಳ ವಿಧಗಳು ಮತ್ತು ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ',
        },
        keyTerm1: {
          term: { en: 'Panchayat Raj & SHGs', kn: 'ಪಂಚಾಯತ್ ರಾಜ್ ಮತ್ತು ಸ್ವಸಹಾಯ ಗುಂಪುಗಳು' },
          meaning: {
            en: 'Decentralisation empowers villages via Gram Sabhas; SHGs enable rural women to save and access micro-credit.',
            kn: 'ಅಧಿಕಾರ ವಿಕೇಂದ್ರೀಕರಣ ಮತ್ತು ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಗುಂಪುಗಳು ಗ್ರಾಮೀಣ ಆರ್ಥಿಕ ಸಬಲೀಕರಣಕ್ಕೆ ನೆರವಾಗುತ್ತವೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Consumer Rights & District Commission', kn: 'ಗ್ರಾಹಕ ಹಕ್ಕುಗಳು ಮತ್ತು ಜಿಲ್ಲಾ ವೇದಿಕೆ' },
          meaning: {
            en: 'Consumers have the right to safety, information, choice, and redressal; March 15 is World Consumer Rights Day.',
            kn: 'ಸುರಕ್ಷತೆ, ಮಾಹಿತಿ, ಆಯ್ಕೆ ಮತ್ತು ಪರಿಹಾರ ಪಡೆಯುವ ಹಕ್ಕುಗಳು; ಮಾರ್ಚ್ 15 ವಿಶ್ವ ಗ್ರಾಹಕರ ದಿನ.',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Checking the MRP, ISI/FSSAI/AGMARK seal, and expiry date before buying groceries, and keeping a Recurring Deposit (RD) account.',
          kn: 'ದಿನಸಿ ಖರೀದಿಸುವಾಗ MRP, ISI/AGMARK ಮುದ್ರೆ ಮತ್ತು ಅವಧಿ ಮೀರಿದ ದಿನಾಂಕವನ್ನು ಪರಿಶೀಲಿಸುವುದು.',
        },
        examFact: {
          en: 'In SSLC Business Studies, distinguish clearly between Savings Bank Account, Current Account, Recurring Deposit, and Term Deposit.',
          kn: 'ಉಳಿತಾಯ ಖಾತೆ, ಚಾಲ್ತಿ ಖಾತೆ, ಆವರ್ತ ಠೇವಣಿ ಮತ್ತು ನಿಶ್ಚಿತ ಠೇವಣಿ ಖಾತೆಗಳ ವ್ಯತ್ಯಾಸವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿದಿರಿ.',
        },
      }),
    ],
  },
  {
    key: 'kannada_first',
    classLevel: 10,
    title: { en: 'First Language Kannada', kn: 'ಪ್ರಥಮ ಭಾಷೆ ಕನ್ನಡ (ಸಿರಿ ಕನ್ನಡ)' },
    textbookName: { en: 'Siri Kannada — Class 10 SSLC (First Language)', kn: 'ಸಿರಿ ಕನ್ನಡ — 10ನೇ ತರಗತಿ SSLC (ಪ್ರಥಮ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS SSLC',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c10_kan_1',
        number: 1,
        classLevel: 10,
        subjectKey: 'kannada_first',
        part: 'ಗದ್ಯ (Prose)',
        title: { en: 'Yuddha (ಯುದ್ಧ)', kn: 'ಯುದ್ಧ' },
        focusTopic: {
          en: 'Sara Aboobacker’s moving prose story showing humanity rising above hatred and war through the kindness of Rahil and a mother',
          kn: 'ಸಾರಾ ಅಬೂಬಕ್ಕರ್ ವಿರಚಿತ ಯುದ್ಧದ ಭೀಕರತೆಯ ನಡುವೆಯೂ ಮಾನವೀಯತೆ ಮತ್ತು ಮಾತೃಹೃದಯ ಮಿಡಿಯುವ ಕಥೆ',
        },
        keyTerm1: {
          term: { en: 'ಸಾರಾ ಅಬೂಬಕ್ಕರ್', kn: 'ಸಾರಾ ಅಬೂಬಕ್ಕರ್' },
          meaning: {
            en: 'Celebrated Kannada novelist ("Chandragiriya Teeradalli"), Nadoja awardee known for social sensitivity.',
            kn: '"ಚಂದ್ರಗಿರಿಯ ತೀರದಲ್ಲಿ" ಕಾದಂಬರಿ ಹಾಗೂ ನಾಡೋಜ ಪ್ರಶಸ್ತಿ ಪುರಸ್ಕೃತ ಖ್ಯಾತ ಕನ್ನಡ ಲೇಖಕಿ.',
          },
        },
        keyTerm2: {
          term: { en: 'ಮಾನವೀಯ ಮೌಲ್ಯಗಳು', kn: 'ಮಾನವೀಯ ಮೌಲ್ಯಗಳು' },
          meaning: {
            en: 'Compassion for an injured enemy soldier proves that humanity transcends borders.',
            kn: 'ಗಾಯಗೊಂಡ ಶತ್ರು ಸೈನಿಕನಿಗೂ ಆಶ್ರಯ ನೀಡುವ ತಾಯಿಯ ಕರುಣೆ ಮಾನವೀಯತೆಗೆ ಸಾಕ್ಷಿ.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Helping anyone in distress with empathy rather than prejudice.',
          kn: 'ಯಾವುದೇ ಭೇದಭಾವವಿಲ್ಲದೆ ಕಷ್ಟದಲ್ಲಿರುವವರಿಗೆ ಸಹಾಯ ಹಸ್ತ ಚಾಚುವುದು.',
        },
        examFact: {
          en: 'Very high-probability 4-mark essay/long answer & Sandarba question in SSLC First Language Kannada.',
          kn: 'SSLC ಪ್ರಥಮ ಭಾಷೆ ಕನ್ನಡದಲ್ಲಿ 4 ಅಂಕದ ದೀರ್ಘ ಉತ್ತರ ಮತ್ತು ಸಂದರ್ಭ ಪ್ರಶ್ನೆಗೆ ಬಹುಮುಖ್ಯ ಪಾಠ.',
        },
      }),
      buildChapterData({
        id: 'c10_kan_2',
        number: 2,
        classLevel: 10,
        subjectKey: 'kannada_first',
        part: 'ಗದ್ಯ (Prose)',
        title: { en: 'Shabari (ಶಬರಿ)', kn: 'ಶಬರಿ' },
        focusTopic: {
          en: 'Pu. Ti. Narasimhachar’s lyrical play depicting Shabari’s selfless devotion, patience, and Rama’s humble grace',
          kn: 'ಪು.ತಿ. ನರಸಿಂಹಾಚಾರ್ ವಿರಚಿತ ಶಬರಿಯ ನಿಷ್ಕಲ್ಮಶ ಭಕ್ತಿ, ಕಾಯುವಿಕೆ ಮತ್ತು ಶ್ರೀರಾಮನ ವಿನಯದ ಗೀತನಾಟಕ',
        },
        keyTerm1: {
          term: { en: 'ಪು.ತಿ. ನರಸಿಂಹಾಚಾರ್ (ಪು.ತಿ.ನ.)', kn: 'ಪು.ತಿ. ನರಸಿಂಹಾಚಾರ್ (ಪು.ತಿ.ನ.)' },
          meaning: {
            en: 'Master of Kannada Navodaya poetry and musical plays (Geetanataka), recipient of Pampa and Kendra Sahitya Akademi awards.',
            kn: 'ನವೋದಯ ಕಾವ್ಯ ಮತ್ತು ಗೀತನಾಟಕಗಳ ಶ್ರೇಷ್ಠ ಕವಿ, ಪಂಪ ಪ್ರಶಸ್ತಿ ವಿಜೇತರು.',
          },
        },
        keyTerm2: {
          term: { en: 'ಆತಿಥ್ಯ ಮತ್ತು ಭಕ್ತಿ', kn: 'ಆತಿಥ್ಯ ಮತ್ತು ಭಕ್ತಿ' },
          meaning: {
            en: 'Shabari’s simple forest fruits offered with pure love receive greater honour than royal feasts.',
            kn: 'ಶಬರಿಯು ಶುದ್ಧ ಪ್ರೀತಿಯಿಂದ ನೀಡಿದ ಕಾಡಿನ ಹಣ್ಣುಗಳು ರಾಜಭೋಜನಕ್ಕಿಂತ ಶ್ರೇಷ್ಠವಾಗುತ್ತವೆ.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Welcoming guests warmly with sincerity and humility regardless of wealth.',
          kn: 'ಅತಿಥಿಗಳನ್ನು ಪ್ರೀತಿ ಮತ್ತು ವಿನಯದಿಂದ ಸ್ವಾಗತಿಸುವ ಭಾರತೀಯ ಸಂಸ್ಕೃತಿ.',
        },
        examFact: {
          en: 'Focus on the dialogue "ಆತಿಥ್ಯಕೆ ಈ ಕಾನನದಲಿ..." for SSLC Sandarba answers.',
          kn: '"ಆತಿಥ್ಯಕೆ ಈ ಕಾನನದಲಿ..." ವಾಕ್ಯದ ಸಂದರ್ಭ ಸಹಿತ ಸ್ವಾರಸ್ಯವನ್ನು ಚೆನ್ನಾಗಿ ಅಭ್ಯಾಸ ಮಾಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c10_kan_3',
        number: 3,
        classLevel: 10,
        subjectKey: 'kannada_first',
        part: 'ಗದ್ಯ (Prose)',
        title: { en: 'Bhagya Shilpigalu (ಭಾಗ್ಯ ಶಿಲ್ಪಿಗಳು)', kn: 'ಭಾಗ್ಯ ಶಿಲ್ಪಿಗಳು' },
        focusTopic: {
          en: 'biographical profiles of Nalwadi Krishnaraja Wadiyar and Sir M. Visvesvaraya—architects of modern Mysuru and Karnataka',
          kn: 'ಆಧುನಿಕ ಮೈಸೂರಿನ ಭಾಗ್ಯಶಿಲ್ಪಿಗಳಾದ ನಾಲ್ವಡಿ ಕೃಷ್ಣರಾಜ ಒಡೆಯರ್ ಮತ್ತು ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ ಅವರ ಸಾಧನೆಗಳು',
        },
        keyTerm1: {
          term: { en: 'ನಾಲ್ವಡಿ ಕೃಷ್ಣರಾಜ ಒಡೆಯರ್', kn: 'ನಾಲ್ವಡಿ ಕೃಷ್ಣರಾಜ ಒಡೆಯರ್' },
          meaning: {
            en: 'Pioneered Mysore University, free primary education, social justice reforms, and public infrastructure.',
            kn: 'ಮೈಸೂರು ವಿಶ್ವವಿದ್ಯಾಲಯ, ಉಚಿತ ಪ್ರಾಥಮಿಕ ಶಿಕ್ಷಣ ಮತ್ತು ಸಾಮಾಜಿಕ ನ್ಯಾಯದ ಹರಿಕಾರರು.',
          },
        },
        keyTerm2: {
          term: { en: 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ', kn: 'ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ' },
          meaning: {
            en: 'Bharat Ratna engineer-statesman; built KRS Dam, Bhadravati Iron Works, Mysore Soap Factory, and State Bank of Mysore.',
            kn: 'ಭಾರತರತ್ನ ಅಭಿಯಂತರರು; ಕೆ.ಆರ್.ಎಸ್ ಅಣೆಕಟ್ಟು, ಭದ್ರಾವತಿ ಕಬ್ಬಿಣ ಕಾರ್ಖಾನೆ ಮತ್ತು ಮೈಸೂರು ಸಾಬೂನು ಕಾರ್ಖಾನೆ ಸ್ಥಾಪಕರು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Benefiting from KRS dam irrigation canals and government schools established in Karnataka.',
          kn: 'ಕೆ.ಆರ್.ಎಸ್ ಅಣೆಕಟ್ಟಿನ ನೀರಾವರಿ ಮತ್ತು ರಾಜ್ಯದ ಸಾರ್ವಜನಿಕ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳ ಪ್ರಯೋಜನ ಪಡೆಯುವುದು.',
        },
        examFact: {
          en: 'Engineers’ Day in India (September 15) honours Sir M. Visvesvaraya’s birthday.',
          kn: 'ಸೆಪ್ಟೆಂಬರ್ 15ರಂದು ಸರ್ ಎಂ. ವಿಶ್ವೇಶ್ವರಯ್ಯ ಅವರ ಜನ್ಮದಿನವನ್ನು ಅಭಿಯಂತರರ ದಿನವನ್ನಾಗಿ ಆಚರಿಸಲಾಗುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c10_kan_4',
        number: 4,
        classLevel: 10,
        subjectKey: 'kannada_first',
        part: 'ಪದ್ಯ (Poetry)',
        title: { en: 'Sankalpa Geete & Hasuru (ಸಂಕಲ್ಪ ಗೀತೆ ಮತ್ತು ಹಸಿರು)', kn: 'ಸಂಕಲ್ಪ ಗೀತೆ ಮತ್ತು ಹಸಿರು' },
        focusTopic: {
          en: 'G.S. Shivarudrappa’s poem of determined optimism ("Sankalpa Geete") and Kuvempu’s celebration of Malnad’s greenery ("Hasuru")',
          kn: 'ಜಿ.ಎಸ್. ಶಿವರುದ್ರಪ್ಪನವರ ಆಶಾವಾದದ "ಸಂಕಲ್ಪ ಗೀತೆ" ಮತ್ತು ಕುವೆಂಪು ಅವರ ಪ್ರಕೃತಿ ವರ್ಣನೆಯ "ಹಸಿರು" ಕವಿತೆ',
        },
        keyTerm1: {
          term: { en: 'ಜಿ.ಎಸ್. ಶಿವರುದ್ರಪ್ಪ (ರಾಷ್ಟ್ರಕವಿ)', kn: 'ಜಿ.ಎಸ್. ಶಿವರುದ್ರಪ್ಪ' },
          meaning: {
            en: 'Encourages lighting a small lamp in darkness and turning polluted rivers into clean waters through resolve.',
            kn: 'ಕತ್ತಲೆಯ ದಾರಿಯಲ್ಲಿ ಹಣತೆ ಹಚ್ಚುವ ಮತ್ತು ಕಲುಷಿತ ನದಿಗಳನ್ನು ಶುದ್ಧಗೊಳಿಸುವ ದೃಢ ಸಂಕಲ್ಪದ ಕವಿ.',
          },
        },
        keyTerm2: {
          term: { en: 'ಕುವೆಂಪು (ಹಸಿರು - ಅಶ್ವಿಜ ಮಾಸ)', kn: 'ಕುವೆಂಪು ("ಹಸಿರು")' },
          meaning: {
            en: 'Depicts lush post-monsoon greenery across fields, hills, and skies in Malnad.',
            kn: 'ಅಶ್ವಿಜ ಮಾಸದಲ್ಲಿ ಮಲೆನಾಡಿನ ಗದ್ದೆ, ಬಾನು, ಮತ್ತು ಗಿರಿಗಳಲ್ಲಿ ತುಂಬಿದ ಹಸಿರಿನ ಸೌಂದರ್ಯ ವರ್ಣನೆ.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Planting saplings around school campuses and keeping local tanks/streams clean.',
          kn: 'ಶಾಲಾ ಆವರಣದಲ್ಲಿ ಸಸಿಗಳನ್ನು ನೆಡುವುದು ಮತ್ತು ಸ್ಥಳೀಯ ಕೆರೆ-ಹಳ್ಳಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡುವುದು.',
        },
        examFact: {
          en: '4-mark memorisation (ಪದ್ಯ ಭಾಗ ಪೂರ್ಣಗೊಳಿಸಿ) in SSLC Kannada almost always selects a stanza from Sankalpa Geete or Halagali Bedaru.',
          kn: 'SSLC ಕನ್ನಡ ಪರೀಕ್ಷೆಯ 4 ಅಂಕದ ಕಂಠಪಾಠ ಪದ್ಯಕ್ಕೆ "ಸಂಕಲ್ಪ ಗೀತೆ" ಮತ್ತು "ಹಲಗಲಿ ಬೇಡರು" ಪದ್ಯಗಳನ್ನು ಚೆನ್ನಾಗಿ ಕಂಠಪಾಠ ಮಾಡಿ.',
        },
      }),
    ],
  },
  {
    key: 'english_second',
    classLevel: 10,
    title: { en: 'Second Language English', kn: 'ದ್ವಿತೀಯ ಭಾಷೆ ಇಂಗ್ಲಿಷ್' },
    textbookName: { en: 'English Reader — Class 10 SSLC (Second Language)', kn: 'ಇಂಗ್ಲಿಷ್ ರೀಡರ್ — 10ನೇ ತರಗತಿ SSLC (ದ್ವಿತೀಯ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS SSLC',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c10_eng_1',
        number: 1,
        classLevel: 10,
        subjectKey: 'english_second',
        part: 'Prose & Poem 1',
        title: { en: 'A Hero & Grandma Climbs a Tree', kn: 'ಎ ಹೀರೋ ಮತ್ತು ಗ್ರ್ಯಾಂಡ್‌ಮಾ ಕ್ಲೈಂಬ್ಸ್ ಎ ಟ್ರೀ' },
        focusTopic: {
          en: 'R.K. Narayan’s humorous story of Swami’s unexpected courage, and Ruskin Bond’s affectionate poem about his tree-climbing grandmother',
          kn: 'ಆರ್.ಕೆ. ನಾರಾಯಣ್ ಅವರ ಸ್ವಾಮಿಯ ಸಾಹಸದ ಕಥೆ ಮತ್ತು ರಸ್ಕಿನ್ ಬಾಂಡ್ ಅವರ ಕವಿತೆ',
        },
        keyTerm1: {
          term: { en: 'Courage vs Strength (A Hero)', kn: 'ಧೈರ್ಯ ಮತ್ತು ಶಕ್ತಿ' },
          meaning: {
            en: 'Swami’s father insists that courage is everything—strength and age are not important.',
            kn: 'ವಯಸ್ಸು ಮತ್ತು ಬಲಕ್ಕಿಂತ ಧೈರ್ಯವೇ ಮುಖ್ಯ ಎಂಬುದು ಸ್ವಾಮಿಯ ತಂದೆಯ ವಾದ.',
          },
        },
        keyTerm2: {
          term: { en: '4-Mark Poem Summary', kn: '4 ಅಂಕದ ಕವಿತೆಯ ಸಾರಾಂಶ' },
          meaning: {
            en: 'Ruskin Bond’s grandmother climbed trees even at age 62 and finally got a treetop house built by her son.',
            kn: '62ನೇ ವಯಸ್ಸಿನಲ್ಲೂ ಮರ ಹತ್ತುತ್ತಿದ್ದ ಅಜ್ಜಿಗೆ ಮಗ ಮರದ ಮೇಲೆಯೇ ಮನೆ ಕಟ್ಟಿಸಿಕೊಟ್ಟ ಪ್ರೀತಿಯ ಕಥೆ.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Overcoming nighttime fears by staying calm and alert.',
          kn: 'ರಾತ್ರಿಯ ಭಯವನ್ನು ಬಿಟ್ಟು ಧೈರ್ಯದಿಂದ ವರ್ತಿಸುವುದು.',
        },
        examFact: {
          en: '"Grandma Climbs a Tree" summary is one of the most repeated 4-mark answers in KSEAB SSLC Second Language English.',
          kn: '"Grandma Climbs a Tree" ಸಾರಾಂಶವು SSLC ಇಂಗ್ಲಿಷ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ 4 ಅಂಕಗಳಿಗೆ ಅತಿ ಹೆಚ್ಚು ಬಾರಿ ಕೇಳಲಾಗಿದೆ.',
        },
      }),
      buildChapterData({
        id: 'c10_eng_2',
        number: 2,
        classLevel: 10,
        subjectKey: 'english_second',
        part: 'Prose & Poem 2',
        title: { en: 'There’s a Girl by the Tracks! & Quality of Mercy', kn: 'ದೇರ್ಸ್ ಎ ಗರ್ಲ್ ಬೈ ದಿ ಟ್ರ್ಯಾಕ್ಸ್ ಮತ್ತು ಕ್ವಾಲಿಟಿ ಆಫ್ ಮರ್ಸಿ' },
        focusTopic: {
          en: 'Baleshwar Mishra’s selfless rescue of Roma Talreja, and William Shakespeare’s "Quality of Mercy" (memorisation poem)',
          kn: 'ಬಾಲೇಶ್ವರ ಮಿಶ್ರಾ ಅವರ ಮಾನವೀಯ ರಕ್ಷಣಾ ಕಾರ್ಯ ಮತ್ತು ಶೇಕ್ಸ್‌ಪಿಯರ್ ಅವರ "ಕ್ವಾಲಿಟಿ ಆಫ್ ಮರ್ಸಿ" ಕಂಠಪಾಠ ಪದ್ಯ',
        },
        keyTerm1: {
          term: { en: 'Civic Empathy (Baleshwar Mishra)', kn: 'ಮಾನವೀಯ ಸ್ಪಂದನೆ (ಬಾಲೇಶ್ವರ ಮಿಶ್ರಾ)' },
          meaning: {
            en: 'When commuters hesitated, Baleshwar risked his own safety to pull Roma off the railway tracks and get her to hospital.',
            kn: 'ಉಳಿದ ಪ್ರಯಾಣಿಕರು ಹಿಂಜರಿದಾಗ ಬಾಲೇಶ್ವರ ಮಿಶ್ರಾ ಧೈರ್ಯದಿಂದ ಹಳಿಯ ಮೇಲಿಂದ ರೋಮಾಳನ್ನು ರಕ್ಷಿಸಿ ಆಸ್ಪತ್ರೆಗೆ ಸೇರಿಸಿದರು.',
          },
        },
        keyTerm2: {
          term: { en: 'Quality of Mercy (Memorisation)', kn: 'ಕಂಠಪಾಠ ಪದ್ಯ (Quality of Mercy)' },
          meaning: {
            en: 'Mercy is twice blessed—it blesses both him that gives and him that takes, and becomes a king better than his crown.',
            kn: 'ಕರುಣೆ ಎಂಬುದು ನೀಡುವವರಿಗೂ ಪಡೆಯುವವರಿಗೂ ಎರಡು ಬಾರಿ ಆಶೀರ್ವಾದ ತರುತ್ತದೆ.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Calling 108 ambulance immediately and helping accident victims during the golden hour.',
          kn: 'ಅಪಘಾತವಾದಾಗ ತಕ್ಷಣ 108 ಆಂಬ್ಯುಲೆನ್ಸ್‌ಗೆ ಕರೆ ಮಾಡಿ ಮಾನವೀಯತೆ ಮೆರೆಯುವುದು.',
        },
        examFact: {
          en: 'Memorise all 14 lines of "Quality of Mercy" word for word with punctuation for 4 guaranteed SSLC marks!',
          kn: 'SSLC ಪರೀಕ್ಷೆಯಲ್ಲಿ 4 ಖಚಿತ ಅಂಕಗಳಿಗಾಗಿ "Quality of Mercy" ಕವಿತೆಯ ಎಲ್ಲಾ ಸಾಲುಗಳನ್ನು ತಪ್ಪಿಲ್ಲದೆ ಕಂಠಪಾಠ ಮಾಡಿ.',
        },
      }),
    ],
  },
  {
    key: 'hindi_third',
    classLevel: 10,
    title: { en: 'Third Language Hindi', kn: 'ತೃತೀಯ ಭಾಷೆ ಹಿಂದಿ (ಹಿಂದಿ ವಲ್ಲರಿ)' },
    textbookName: { en: 'Hindi Vallari — Class 10 SSLC (Third Language)', kn: 'ಹಿಂದಿ ವಲ್ಲರಿ — 10ನೇ ತರಗತಿ SSLC (ತೃತೀಯ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS SSLC',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c10_hin_1',
        number: 1,
        classLevel: 10,
        subjectKey: 'hindi_third',
        part: 'पद्य (Poem 1)',
        title: { en: 'Matrubhoomi (मातृभूमि)', kn: 'ಮಾತೃಭೂಮಿ (मातृभूमि)' },
        focusTopic: {
          en: 'Bhagawaticharan Verma’s hymn to Motherland India and Sandhi/Samas grammar in SSLC Hindi',
          kn: 'ಭಗವತಿಚರಣ ವರ್ಮಾ ಅವರ "ಮಾತೃಭೂಮಿ" ದೇಶಭಕ್ತಿ ಕವಿತೆ ಮತ್ತು SSLC ಹಿಂದಿ ವ್ಯಾಕರಣ',
        },
        keyTerm1: {
          term: { en: 'मातृभूमि का महत्व', kn: 'ಮಾತೃಭೂಮಿಯ ಮಹತ್ವ' },
          meaning: {
            en: 'India’s green plains, Himalayas, Ganga-Yamuna rivers, and rich cultural legacy inspire selfless devotion.',
            kn: 'ಭಾರತದ ಹಸಿರು ಬಯಲು, ಹಿಮಾಲಯ ಮತ್ತು ಗಂಗಾ-ಯಮುನಾ ನದಿಗಳ ವೈಭವ.',
          },
        },
        keyTerm2: {
          term: { en: 'संधि और समास', kn: 'ಸಂಧಿ ಮತ್ತು ಸಮಾಸ' },
          meaning: {
            en: 'Practising Sandhi-vicched (हिम + आलय = हिमालय) and Samas recognition for 1-mark SSLC grammar.',
            kn: 'हिम + आलय = हिमालय ನಂತಹ ಸಂಧಿ ವಿಚ್ಛೇದ ಮತ್ತು ಸಮಾಸ ವ್ಯಾಕರಣ.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Reciting "Matrubhoomi" poem lines neatly with correct Devanagari matras.',
          kn: 'ದೇವನಾಗರಿ ಲಿಪಿಯ ಮಾತ್ರೆಗಳನ್ನು ತಪ್ಪಿಲ್ಲದೆ "ಮಾತೃಭೂಮಿ" ಪದ್ಯ ಬರೆಯುವುದು.',
        },
        examFact: {
          en: 'SSLC Third Language Hindi includes a guaranteed 4-mark poem completion from Matrubhoomi or Tulsidas/Surdas Dohas.',
          kn: 'SSLC ತೃತೀಯ ಭಾಷೆ ಹಿಂದಿಯಲ್ಲಿ "ಮಾತೃಭೂಮಿ" ಅಥವಾ "ದೋಹೆ" ಪದ್ಯ ಪೂರ್ಣಗೊಳಿಸುವುದು 4 ಅಂಕಗಳಿಗೆ ಬರುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c10_hin_2',
        number: 2,
        classLevel: 10,
        subjectKey: 'hindi_third',
        part: 'गद्य (Prose 2)',
        title: { en: 'Kashmiri Seb & Gillu (कश्मीरी सेब / गिल्लू)', kn: 'ಕಾಶ್ಮೀರಿ ಸೇಬ್ ಮತ್ತು ಗಿಲ್ಲು' },
        focusTopic: {
          en: 'Premchand’s warning about consumer awareness ("Kashmiri Seb") and Mahadevi Verma’s compassion for animals ("Gillu")',
          kn: 'ಪ್ರೇಮ್‌ಚಂದ್ ಅವರ ಗ್ರಾಹಕ ಜಾಗೃತಿ ಕಥೆ "ಕಾಶ್ಮೀರಿ ಸೇಬ್" ಮತ್ತು ಮಹಾದೇವಿ ವರ್ಮಾ ಅವರ "ಗಿಲ್ಲು" ಪ್ರಾಣಿದಯೆ ಕಥೆ',
        },
        keyTerm1: {
          term: { en: 'ग्राहक जागरूकता (Consumer Vigilance)', kn: 'ಗ್ರಾಹಕರ ಜಾಗೃತಿ' },
          meaning: {
            en: 'Premchand shows that buyers must inspect goods carefully rather than blindly trusting appearances.',
            kn: 'ಬಾಹ್ಯ ಆಕರ್ಷಣೆಗೆ ಮರುಳಾಗದೆ ವಸ್ತುಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ ಖರೀದಿಸಬೇಕೆಂಬ ಪ್ರೇಮ್‌ಚಂದ್ ಅವರ ಸಂದೇಶ.',
          },
        },
        keyTerm2: {
          term: { en: 'प्राणी-दया (गिल्लू)', kn: 'ಪ್ರಾಣಿ ದಯೆ (ಗಿಲ್ಲು ಅಳಿಲು)' },
          meaning: {
            en: 'Mahadevi Verma nurses an injured baby squirrel back to health, showing gentle bond between humans and nature.',
            kn: 'ಗಾಯಗೊಂಡ ಪುಟ್ಟ ಅಳಿಲನ್ನು ಮಹಾದೇವಿ ವರ್ಮಾ ಪ್ರೀತಿಯಿಂದ ಆರೈಕೆ ಮಾಡಿದ ಮಾನವೀಯ ಕಥೆ.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Checking fruit quality carefully at the weekly village market (santhe) and caring for injured birds.',
          kn: 'ವಾರದ ಸಂತೆಯಲ್ಲಿ ಹಣ್ಣು-ತರಕಾರಿಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ ಖರೀದಿಸುವುದು ಮತ್ತು ಪ್ರಾಣಿ-ಪಕ್ಷಿಗಳನ್ನು ಪ್ರೀತಿಸುವುದು.',
        },
        examFact: {
          en: 'Expect 2-mark and 3-mark character/theme questions from both Kashmiri Seb and Gillu in SSLC Hindi.',
          kn: 'ಕಾಶ್ಮೀರಿ ಸೇಬ್ ಮತ್ತು ಗಿಲ್ಲು ಪಾಠಗಳಿಂದ 2 ಮತ್ತು 3 ಅಂಕಗಳ ಪ್ರಶ್ನೆಗಳು SSLC ಪರೀಕ್ಷೆಯಲ್ಲಿ ಖಚಿತವಾಗಿ ಬರುತ್ತವೆ.',
        },
      }),
    ],
  },
];
