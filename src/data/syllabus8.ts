import { SubjectInfo } from '../types/syllabus';
import { buildChapterData } from './contentBuilder';

export const CLASS_8_SUBJECTS: SubjectInfo[] = [
  {
    key: 'mathematics',
    classLevel: 8,
    title: { en: 'Mathematics', kn: 'ಗಣಿತ' },
    textbookName: { en: 'Mathematics (Part 1 & Part 2) — Class 8', kn: 'ಗಣಿತ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 8ನೇ ತರಗತಿ' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c8_math_1',
        number: 1,
        classLevel: 8,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Playing with Numbers', kn: 'ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಆಟ' },
        focusTopic: {
          en: 'generalised form of 2-digit and 3-digit numbers, divisibility tests by 2, 3, 5, 9, and 10, and cryptarithms',
          kn: 'ಎರಡು ಮತ್ತು ಮೂರು ಅಂಕಿಗಳ ಸಂಖ್ಯೆಗಳ ಸಾಮಾನ್ಯ ರೂಪ, 2, 3, 5, 9, 10ರ ಭಾಜ್ಯತಾ ನಿಯಮಗಳು ಹಾಗೂ ಸಂಖ್ಯಾ ಒಗಟುಗಳು',
        },
        keyTerm1: {
          term: { en: 'Generalised Form (ab = 10a + b)', kn: 'ಸಾಮಾನ್ಯ ರೂಪ (ab = 10a + b)' },
          meaning: {
            en: 'Expressing a multi-digit number as the sum of products of its digits with their respective place values (1, 10, 100).',
            kn: 'ಸಂಖ್ಯೆಯ ಪ್ರತಿಯೊಂದು ಅಂಕಿಯನ್ನು ಅದರ ಸ್ಥಾನಬೆಲೆಯೊಂದಿಗೆ (1, 10, 100) ಗುಣಿಸಿ ಮೊತ್ತದ ರೂಪದಲ್ಲಿ ಬರೆಯುವುದು.',
          },
        },
        keyTerm2: {
          term: { en: 'Divisibility Test for 9 and 3', kn: '9 ಮತ್ತು 3ರ ಭಾಜ್ಯತಾ ನಿಯಮ' },
          meaning: {
            en: 'A number is divisible by 9 (or 3) if and only if the sum of its digits is divisible by 9 (or 3).',
            kn: 'ಒಂದು ಸಂಖ್ಯೆಯ ಅಂಕಿಗಳ ಮೊತ್ತವು 9 (ಅಥವಾ 3)ರಿಂದ ಭಾಗವಾದರೆ ಆ ಸಂಖ್ಯೆಯು 9 (ಅಥವಾ 3)ರಿಂದ ನಿಶ್ಶೇಷವಾಗಿ ಭಾಗವಾಗುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: '3-Digit General Form', kn: '3-ಅಂಕಿಯ ಸಾಮಾನ್ಯ ರೂಪ' },
          expression: 'abc = 100a + 10b + c',
          usage: {
            en: 'Used to prove why ab + ba is always divisible by 11 and |ab − ba| is always divisible by 9.',
            kn: 'ab + ba ಯಾವಾಗಲೂ 11ರಿಂದ ಮತ್ತು |ab − ba| ಯಾವಾಗಲೂ 9ರಿಂದ ಭಾಗವಾಗುತ್ತದೆ ಎಂದು ಸಾಧಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Checking quickly whether ₹2,475 can be equally divided among 9 students without remainder (2+4+7+5 = 18, divisible by 9).',
          kn: '₹2,475 ಹಣವನ್ನು 9 ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶೇಷವಿಲ್ಲದೆ ಸಮಾನವಾಗಿ ಹಂಚಬಹುದೇ ಎಂದು ಅಂಕಿಗಳ ಮೊತ್ತದಿಂದ (2+4+7+5=18) ತಕ್ಷಣ ಪರಿಶೀಲಿಸುವುದು.',
        },
        examFact: {
          en: 'Any 2-digit number ab minus its reverse ba equals 9(a − b), always divisible by 9.',
          kn: 'ಯಾವುದೇ 2-ಅಂಕಿಯ ಸಂಖ್ಯೆ ab ಮತ್ತು ಅದರ ವಿಲೋಮ ba ನಡುವಿನ ವ್ಯತ್ಯಾಸ 9(a − b) ಯಾವಾಗಲೂ 9ರಿಂದ ಭಾಗವಾಗುತ್ತದೆ.',
        },
        customQuiz: [
          {
            id: 'c8_m1_q1',
            difficulty: 'easy',
            question: {
              en: 'If 21y5 is a multiple of 9, where y is a single digit, what is the value of y?',
              kn: '21y5 ಎಂಬುದು 9ರ ಗುಣಕವಾಗಿದ್ದರೆ (ಇಲ್ಲಿ y ಒಂದು ಅಂಕಿ), y ನ ಬೆಲೆ ಎಷ್ಟು?',
            },
            options: [
              { en: '1', kn: '1' },
              { en: '2', kn: '2' },
              { en: '4', kn: '4' },
              { en: '9', kn: '9' },
            ],
            correctIndex: 0,
            explanation: {
              en: 'Sum of digits = 2 + 1 + y + 5 = 8 + y. The nearest multiple of 9 is 9, so y = 1.',
              kn: 'ಅಂಕಿಗಳ ಮೊತ್ತ = 2 + 1 + y + 5 = 8 + y. 9ರ ಹತ್ತಿರದ ಗುಣಕ 9 ಆಗಿರುವುದರಿಂದ y = 1.',
            },
          },
        ],
      }),
      buildChapterData({
        id: 'c8_math_2',
        number: 2,
        classLevel: 8,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Rational Numbers', kn: 'ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಗಳು' },
        focusTopic: {
          en: 'closure, commutativity, associativity, additive & multiplicative identities, and representing rational numbers on a number line',
          kn: 'ಆವೃತ, ಪರಿವರ್ತನೀಯ ಮತ್ತು ಸಹವರ್ತನೀಯ ಗುಣಗಳು, ಸಂಕಲನ ಮತ್ತು ಗುಣಾಕಾರ ಅನನ್ಯತೆ ಹಾಗೂ ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ ಪ್ರತಿನಿಧಿಸುವಿಕೆ',
        },
        keyTerm1: {
          term: { en: 'Rational Number (p/q)', kn: 'ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ (p/q)' },
          meaning: {
            en: 'Any number expressible in the form p/q where p and q are integers and q ≠ 0.',
            kn: 'p ಮತ್ತು q ಪೂರ್ಣಾಂಕಗಳಾಗಿದ್ದು q ≠ 0 ಆಗಿರುವಂತೆ p/q ರೂಪದಲ್ಲಿ ಬರೆಯಬಹುದಾದ ಸಂಖ್ಯೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Multiplicative Inverse (Reciprocal)', kn: 'ಗುಣಾಕಾರ ವಿಲೋಮ (ವ್ಯುತ್ಕ್ರಮ)' },
          meaning: {
            en: 'For a non-zero rational number a/b, its reciprocal is b/a such that (a/b) × (b/a) = 1.',
            kn: 'ಶೂನ್ಯವಲ್ಲದ a/b ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಯ ಗುಣಾಕಾರ ವಿಲೋಮ b/a ಆಗಿದ್ದು, (a/b) × (b/a) = 1 ಆಗುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: 'Distributive Property', kn: 'ವಿಭಾಜಕ ನಿಯಮ' },
          expression: 'a × (b + c) = (a × b) + (a × c)',
          usage: {
            en: 'Simplifies rational number expressions without long fraction multiplications.',
            kn: 'ಭಿನ್ನರಾಶಿಗಳ ಗುಣಾಕಾರವನ್ನು ಸುಲಭವಾಗಿ ಸರಳೀಕರಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Measuring 3/4 litre of milk or dividing 2.5 acres of farmland into equal 1/4-acre plots.',
          kn: '3/4 ಲೀಟರ್ ಹಾಲು ಅಳೆಯುವುದು ಅಥವಾ 2.5 ಎಕರೆ ಜಮೀನನ್ನು 1/4 ಎಕರೆ ಭಾಗಗಳಾಗಿ ಹಂಚುವುದು.',
        },
        examFact: {
          en: 'Zero (0) is the additive identity and One (1) is the multiplicative identity for rational numbers.',
          kn: 'ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಗಳಿಗೆ 0 ಸಂಕಲನ ಅನನ್ಯತೆಯಾಗಿದ್ದು, 1 ಗುಣಾಕಾರ ಅನನ್ಯತೆಯಾಗಿದೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_math_3',
        number: 3,
        classLevel: 8,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Linear Equations in One Variable', kn: 'ಒಂದು ಚರಾಕ್ಷರವುಳ್ಳ ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳು' },
        focusTopic: {
          en: 'solving algebraic equations of degree 1 by transposition and framing word problems',
          kn: 'ಪಕ್ಷಾಂತರ ವಿಧಾನದಿಂದ ಏಕಚರಾಕ್ಷರ ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳನ್ನು ಬಿಡಿಸುವುದು ಮತ್ತು ಪದ ಸಮಸ್ಯೆಗಳು',
        },
        keyTerm1: {
          term: { en: 'Linear Equation', kn: 'ರೇಖಾತ್ಮಕ ಸಮೀಕರಣ' },
          meaning: {
            en: 'An algebraic equality involving one variable whose highest exponent is 1 (e.g. 2x − 3 = 7).',
            kn: 'ಚರಾಕ್ಷರದ ಗರಿಷ್ಠ ಘಾತಾಂಕ 1 ಇರುವ ಸಮೀಕರಣ (ಉದಾ: 2x − 3 = 7).',
          },
        },
        keyTerm2: {
          term: { en: 'Transposition', kn: 'ಪಕ್ಷಾಂತರ' },
          meaning: {
            en: 'Shifting a term from LHS to RHS (or vice versa) while reversing its sign (+ becomes −, × becomes ÷).',
            kn: 'ಸಮೀಕರಣದ ಒಂದು ಬದಿಯಿಂದ ಇನ್ನೊಂದು ಬದಿಗೆ ಪದವನ್ನು ಚಿಹ್ನೆ ಬದಲಾಯಿಸಿ ಕೊಂಡೊಯ್ಯುವ ವಿಧಾನ.',
          },
        },
        formula: {
          title: { en: 'Standard Linear Form', kn: 'ಆದರ್ಶ ರೇಖಾತ್ಮಕ ರೂಪ' },
          expression: 'ax + b = 0  ⇒  x = -b / a (a ≠ 0)',
          usage: {
            en: 'Every single-variable linear equation reduces to this form to yield one unique solution.',
            kn: 'ಪ್ರತಿಯೊಂದು ಏಕಚರಾಕ್ಷರ ರೇಖಾತ್ಮಕ ಸಮೀಕರಣವೂ ಒಂದೇ ಅನನ್ಯ ಪರಿಹಾರವನ್ನು ನೀಡುತ್ತದೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Finding the price of 1 notebook if 4 notebooks and a ₹10 pen together cost ₹90 (4x + 10 = 90 ⇒ x = ₹20).',
          kn: '4 ನೋಟ್‌ಬುಕ್ ಮತ್ತು ₹10 ಪೆನ್ನಿನ ಒಟ್ಟು ಬೆಲೆ ₹90 ಆದರೆ 1 ನೋಟ್‌ಬುಕ್ ಬೆಲೆ ಕಂಡುಹಿಡಿಯುವುದು (4x + 10 = 90 ⇒ x = ₹20).',
        },
        examFact: {
          en: 'A linear equation in one variable has exactly one unique solution.',
          kn: 'ಒಂದು ಚರಾಕ್ಷರವುಳ್ಳ ರೇಖಾತ್ಮಕ ಸಮೀಕರಣವು ಕೇವಲ ಒಂದು ಅನನ್ಯ ಪರಿಹಾರವನ್ನು ಹೊಂದಿರುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_math_4',
        number: 4,
        classLevel: 8,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Understanding Quadrilaterals', kn: 'ಚತುರ್ಭುಜಗಳ ಪರಿಚಯ' },
        focusTopic: {
          en: 'polygons, angle-sum property of quadrilaterals (360°), parallelograms, rhombus, rectangle, square, and kite',
          kn: 'ಬಹುಭುಜಾಕೃತಿಗಳು, ಚತುರ್ಭುಜದ ಕೋನಗಳ ಮೊತ್ತ 360°, ಸಮಾಂತರ ಚತುರ್ಭುಜ, ವಜ್ರಾಕೃತಿ, ಆಯತ ಮತ್ತು ಚೌಕ',
        },
        keyTerm1: {
          term: { en: 'Angle Sum of a Polygon', kn: 'ಬಹುಭುಜಾಕೃತಿಯ ಒಳಕೋನಗಳ ಮೊತ್ತ' },
          meaning: {
            en: 'The sum of interior angles of an n-sided convex polygon is (n − 2) × 180°.',
            kn: 'n ಬಾಹುಗಳನ್ನು ಹೊಂದಿರುವ ಬಹುಭುಜಾಕೃತಿಯ ಒಳಕೋನಗಳ ಮೊತ್ತ (n − 2) × 180° ಆಗಿರುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Exterior Angle Sum', kn: 'ಬಾಹ್ಯಕೋನಗಳ ಮೊತ್ತ' },
          meaning: {
            en: 'The sum of measures of the exterior angles of any polygon is always 360°.',
            kn: 'ಯಾವುದೇ ಬಹುಭುಜಾಕೃತಿಯ ಬಾಹ್ಯಕೋನಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 360° ಆಗಿರುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: 'Each Exterior Angle of Regular Polygon', kn: 'ನಿಯತ ಬಹುಭುಜಾಕೃತಿಯ ಪ್ರತಿ ಬಾಹ್ಯಕೋನ' },
          expression: 'Exterior Angle = 360° / n',
          usage: {
            en: 'Find the number of sides of a regular polygon when one exterior angle is given.',
            kn: 'ಒಂದು ಬಾಹ್ಯಕೋನದ ಅಳತೆ ನೀಡಿದಾಗ ನಿಯತ ಬಹುಭುಜಾಕೃತಿಯ ಬಾಹುಗಳ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಲು.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Window panes (rectangles), floor tiles (squares), and traditional diamond rangoli patterns (rhombus).',
          kn: 'ಕಿಟಕಿಯ ಗಾಜುಗಳು (ಆಯತ), ನೆಲದ ಟೈಲ್ಸ್ (ಚೌಕ) ಮತ್ತು ರಂಗೋಲಿಯ ವಜ್ರಾಕೃತಿ ವಿನ್ಯಾಸಗಳು.',
        },
        examFact: {
          en: 'In a parallelogram, opposite sides and opposite angles are equal, and diagonals bisect each other.',
          kn: 'ಸಮಾಂತರ ಚತುರ್ಭುಜದಲ್ಲಿ ಅಭಿಮುಖ ಬಾಹುಗಳು ಮತ್ತು ಅಭಿಮುಖ ಕೋನಗಳು ಸಮನಾಗಿರುತ್ತವೆ ಹಾಗೂ ಕರ್ಣಗಳು ಪರಸ್ಪರ ಅರ್ಧಿಸುತ್ತವೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_math_5',
        number: 5,
        classLevel: 8,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Squares and Square Roots', kn: 'ವರ್ಗಗಳು ಮತ್ತು ವರ್ಗಮೂಲಗಳು' },
        focusTopic: {
          en: 'properties of square numbers, Pythagorean triplets, prime factorisation and long-division method for square roots',
          kn: 'ವರ್ಗ ಸಂಖ್ಯೆಗಳ ಗುಣಗಳು, ಪೈಥಾಗೊರಸ್ ತ್ರಿವಳಿಗಳು, ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನ ಮತ್ತು ಭಾಗಾಕಾರ ವಿಧಾನದಿಂದ ವರ್ಗಮೂಲ',
        },
        keyTerm1: {
          term: { en: 'Perfect Square', kn: 'ಪೂರ್ಣ ವರ್ಗ ಸಂಖ್ಯೆ' },
          meaning: {
            en: 'A natural number m expressed as n² where n is a natural number (e.g., 1, 4, 9, 16, 25).',
            kn: 'n² ರೂಪದಲ್ಲಿ ವ್ಯಕ್ತಪಡಿಸಬಹುದಾದ ಸ್ವಾಭಾವಿಕ ಸಂಖ್ಯೆ (ಉದಾ: 1, 4, 9, 16, 25).',
          },
        },
        keyTerm2: {
          term: { en: 'Pythagorean Triplet', kn: 'ಪೈಥಾಗೊರಸ್ ತ್ರಿವಳಿ' },
          meaning: {
            en: 'For any natural number m > 1, (2m, m² − 1, m² + 1) forms a Pythagorean triplet.',
            kn: 'm > 1 ಆದಾಗ (2m, m² − 1, m² + 1) ಎಂಬುದು ಪೈಥಾಗೊರಸ್ ತ್ರಿವಳಿಯನ್ನು ರಚಿಸುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: 'Sum of First n Odd Numbers', kn: 'ಮೊದಲ n ಬೆಸ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ' },
          expression: '1 + 3 + 5 + ... + (2n − 1) = n²',
          usage: {
            en: 'Quickly computes squares or checks if a number is a perfect square via repeated subtraction.',
            kn: 'ಪುನರಾವರ್ತಿತ ವ್ಯವಕಲನ ವಿಧಾನದಿಂದ ವರ್ಗಮೂಲ ಕಂಡುಹಿಡಿಯಲು ಬಳಸಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Finding the side length of a square paddy field whose area is 625 m² (√625 = 25 m).',
          kn: '625 ಚದರ ಮೀಟರ್ ವಿಸ್ತೀರ್ಣವಿರುವ ಚೌಕಾಕಾರದ ಗದ್ದೆಯ ಬಾಹುವಿನ ಉದ್ದ (√625 = 25 ಮೀ) ಕಂಡುಹಿಡಿಯುವುದು.',
        },
        examFact: {
          en: 'A number ending in 2, 3, 7, or 8 is never a perfect square.',
          kn: '2, 3, 7 ಅಥವಾ 8 ಅಂಕಿಗಳಿಂದ ಕೊನೆಗೊಳ್ಳುವ ಸಂಖ್ಯೆಯು ಎಂದಿಗೂ ಪೂರ್ಣ ವರ್ಗವಾಗಿರುವುದಿಲ್ಲ.',
        },
      }),
      buildChapterData({
        id: 'c8_math_6',
        number: 6,
        classLevel: 8,
        subjectKey: 'mathematics',
        part: 'Part 2',
        title: { en: 'Algebraic Expressions and Identities', kn: 'ಬೀಜೋಕ್ತಿಗಳು ಮತ್ತು ನಿತ್ಯಸಮೀಕರಣಗಳು' },
        focusTopic: {
          en: 'monomials, binomials, polynomials, multiplication of algebraic expressions, and standard identities',
          kn: 'ಏಕಪದೋಕ್ತಿ, ದ್ವಿಪದೋಕ್ತಿ, ಬಹುಪದೋಕ್ತಿಗಳ ಗುಣಾಕಾರ ಹಾಗೂ ಪ್ರಮಾಣಿತ ನಿತ್ಯಸಮೀಕರಣಗಳು',
        },
        keyTerm1: {
          term: { en: 'Algebraic Identity', kn: 'ಬೀಜಗಣಿತೀಯ ನಿತ್ಯಸಮೀಕರಣ' },
          meaning: {
            en: 'An equality true for every value of the variables in it, such as (a + b)² = a² + 2ab + b².',
            kn: 'ಚರಾಕ್ಷರದ ಎಲ್ಲಾ ಬೆಲೆಗಳಿಗೂ ಸತ್ಯವಾಗುವ ಸಮೀಕರಣ (ಉದಾ: (a + b)² = a² + 2ab + b²).',
          },
        },
        keyTerm2: {
          term: { en: 'Like Terms', kn: 'ಸಜಾತಿ ಪದಗಳು' },
          meaning: {
            en: 'Terms having the exact same variable factors with identical exponents.',
            kn: 'ಒಂದೇ ರೀತಿಯ ಚರಾಕ್ಷರಗಳು ಮತ್ತು ಒಂದೇ ಘಾತಾಂಕಗಳನ್ನು ಹೊಂದಿರುವ ಪದಗಳು.',
          },
        },
        formula: {
          title: { en: 'Four Standard Identities', kn: 'ನಾಲ್ಕು ಪ್ರಮಾಣಿತ ನಿತ್ಯಸಮೀಕರಣಗಳು' },
          expression: '(a±b)² = a² ± 2ab + b²  |  (a+b)(a−b) = a² − b²',
          usage: {
            en: 'Used to compute products like 103 × 97 = (100+3)(100−3) = 9991 mentally.',
            kn: '103 × 97 = (100+3)(100−3) = 9991 ನಂತಹ ಗುಣಾಕಾರಗಳನ್ನು ಸುಲಭವಾಗಿ ಮಾಡಲು.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Calculating the extra border area around a rectangular courtyard.',
          kn: 'ಆಯತಾಕಾರದ ಅಂಗಳದ ಸುತ್ತಲಿನ ಅಂಚಿನ ವಿಸ್ತೀರ್ಣವನ್ನು ಬೀಜೋಕ್ತಿಗಳಿಂದ ಲೆಕ್ಕಹಾಕುವುದು.',
        },
        examFact: {
          en: '(x + a)(x + b) = x² + (a + b)x + ab is Identity IV in the KTBS textbook.',
          kn: '(x + a)(x + b) = x² + (a + b)x + ab ಎಂಬುದು KTBS ಪಠ್ಯಪುಸ್ತಕದ 4ನೇ ನಿತ್ಯಸಮೀಕರಣವಾಗಿದೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_math_7',
        number: 7,
        classLevel: 8,
        subjectKey: 'mathematics',
        part: 'Part 2',
        title: { en: 'Mensuration', kn: 'ಕ್ಷೇತ್ರಗಣಿತ' },
        focusTopic: {
          en: 'area of trapezium, rhombus, general quadrilateral, and surface area & volume of cube, cuboid, and cylinder',
          kn: 'ತ್ರಾಪಿಜ್ಯ, ವಜ್ರಾಕೃತಿ, ಚತುರ್ಭುಜಗಳ ವಿಸ್ತೀರ್ಣ ಹಾಗೂ ಘನ, ಆಯತಘನ ಮತ್ತು ಸಿಲಿಂಡರ್‌ಗಳ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಘನಫಲ',
        },
        keyTerm1: {
          term: { en: 'Area of Trapezium', kn: 'ತ್ರಾಪಿಜ್ಯದ ವಿಸ್ತೀರ್ಣ' },
          meaning: {
            en: 'Half the sum of parallel sides multiplied by the perpendicular distance between them: ½(a + b)h.',
            kn: 'ಸಮಾಂತರ ಬಾಹುಗಳ ಮೊತ್ತದ ಅರ್ಧ ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಲಂಬ ದೂರದ ಗುಣಲಬ್ಧ: ½(a + b)h.',
          },
        },
        keyTerm2: {
          term: { en: 'Total Surface Area of Cylinder', kn: 'ಸಿಲಿಂಡರ್‌ನ ಪೂರ್ಣ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ' },
          meaning: {
            en: 'Sum of curved surface area and two circular bases: 2πr(r + h).',
            kn: 'ವಕ್ರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಎರಡು ವೃತ್ತಾಕಾರದ ಪಾದಗಳ ಮೊತ್ತ: 2πr(r + h).',
          },
        },
        formula: {
          title: { en: 'Volume of Cylinder', kn: 'ಸಿಲಿಂಡರ್‌ನ ಘನಫಲ' },
          expression: 'V = πr²h  (1 m³ = 1000 Litres)',
          usage: {
            en: 'Calculates water tank capacity in cubic metres and litres.',
            kn: 'ನೀರಿನ ಟ್ಯಾಂಕ್‌ನ ಸಾಮರ್ಥ್ಯವನ್ನು ಘನ ಮೀಟರ್ ಮತ್ತು ಲೀಟರ್‌ಗಳಲ್ಲಿ ಕಂಡುಹಿಡಿಯಲು.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Calculating how many litres of drinking water a cylindrical village overhead tank holds.',
          kn: 'ಗ್ರಾಮದ ವೃತ್ತಾಕಾರದ ನೀರಿನ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಎಷ್ಟು ಲೀಟರ್ ನೀರು ಹಿಡಿಯುತ್ತದೆ ಎಂದು ಲೆಕ್ಕಹಾಕುವುದು.',
        },
        examFact: {
          en: '1 cm³ = 1 mL and 1 m³ = 1000 Litres.',
          kn: '1 ಘನ ಸೆಂ.ಮೀ = 1 ಮಿ.ಲೀ ಮತ್ತು 1 ಘನ ಮೀ = 1000 ಲೀಟರ್.',
        },
      }),
      buildChapterData({
        id: 'c8_math_8',
        number: 8,
        classLevel: 8,
        subjectKey: 'mathematics',
        part: 'Part 2',
        title: { en: 'Factorisation', kn: 'ಅಪವರ್ತನೀಕರಣ' },
        focusTopic: {
          en: 'factorising algebraic expressions using common factors, regrouping, identities, and polynomial division',
          kn: 'ಸಾಮಾನ್ಯ ಅಪವರ್ತನ, ಗುಂಪುಗೂಡಿಸುವಿಕೆ, ನಿತ್ಯಸಮೀಕರಣಗಳು ಮತ್ತು ಬಹುಪದೋಕ್ತಿಗಳ ಭಾಗಾಕಾರ',
        },
        keyTerm1: {
          term: { en: 'Irreducible Factor', kn: 'ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನ' },
          meaning: {
            en: 'A factor that cannot be expressed further as a product of simpler algebraic factors.',
            kn: 'ಇನ್ನಷ್ಟು ಸಣ್ಣ ಬೀಜಗಣಿತೀಯ ಅಪವರ್ತನಗಳಾಗಿ ವಿಭಜಿಸಲಾಗದ ಪದ.',
          },
        },
        keyTerm2: {
          term: { en: 'Splitting the Middle Term', kn: 'ಮಧ್ಯಪದವನ್ನು ವಿಭಜಿಸುವ ವಿಧಾನ' },
          meaning: {
            en: 'Factorising x² + px + q by finding two numbers a and b such that a + b = p and ab = q.',
            kn: 'a + b = p ಮತ್ತು ab = q ಆಗುವಂತೆ ಎರಡು ಸಂಖ್ಯೆಗಳನ್ನು ಹುಡುಕಿ x² + px + q ಅನ್ನು ಅಪವರ್ತಿಸುವುದು.',
          },
        },
        formula: {
          title: { en: 'Difference of Squares', kn: 'ವರ್ಗಗಳ ವ್ಯತ್ಯಾಸ' },
          expression: 'a² − b² = (a + b)(a − b)',
          usage: {
            en: 'Used extensively to factorise expressions and simplify algebraic fractions.',
            kn: 'ಬೀಜೋಕ್ತಿಗಳನ್ನು ಅಪವರ್ತಿಸಲು ಮತ್ತು ಭಿನ್ನರಾಶಿಗಳನ್ನು ಸರಳೀಕರಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Finding length and breadth of a rectangle whose area is given as x² + 5x + 6 = (x + 2)(x + 3).',
          kn: 'x² + 5x + 6 ವಿಸ್ತೀರ್ಣವಿರುವ ಆಯತದ ಉದ್ದ (x+3) ಮತ್ತು ಅಗಲ (x+2) ಕಂಡುಹಿಡಿಯುವುದು.',
        },
        examFact: {
          en: 'Always check for a common numerical/variable factor first before applying identities.',
          kn: 'ನಿತ್ಯಸಮೀಕರಣಗಳನ್ನು ಬಳಸುವ ಮೊದಲು ಯಾವಾಗಲೂ ಸಾಮಾನ್ಯ ಅಪವರ್ತನವಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
        },
      }),
    ],
  },
  {
    key: 'science',
    classLevel: 8,
    title: { en: 'Science', kn: 'ವಿಜ್ಞಾನ' },
    textbookName: { en: 'Science (Part 1 & Part 2) — Class 8', kn: 'ವಿಜ್ಞಾನ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 8ನೇ ತರಗತಿ' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c8_sci_1',
        number: 1,
        classLevel: 8,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Crop Production and Management', kn: 'ಬೆಳೆ ಉತ್ಪಾದನೆ ಮತ್ತು ನಿರ್ವಹಣೆ' },
        focusTopic: {
          en: 'Kharif and Rabi crops, agricultural implements, soil preparation, irrigation (drip & sprinkler), and grain storage',
          kn: 'ಮುಂಗಾರು (ಖರೀಫ್) ಮತ್ತು ಹಿಂಗಾರು (ರಬಿ) ಬೆಳೆಗಳು, ಕೃಷಿ ಉಪಕರಣಗಳು, ಮಣ್ಣು ಹದಗೊಳಿಸುವಿಕೆ, ಹನಿ ನೀರಾವರಿ ಮತ್ತು ಧಾನ್ಯ ಸಂಗ್ರಹಣೆ',
        },
        keyTerm1: {
          term: { en: 'Kharif vs Rabi Crops', kn: 'ಖರೀಫ್ ಮತ್ತು ರಬಿ ಬೆಳೆಗಳು' },
          meaning: {
            en: 'Kharif crops (paddy, maize, ragi) are sown in the rainy season (June–Sept); Rabi crops (wheat, gram) grow in winter (Oct–March).',
            kn: 'ಖರೀಫ್ ಬೆಳೆಗಳನ್ನು (ಭತ್ತ, ಮೆಕ್ಕೆಜೋಳ) ಮಳೆಗಾಲದಲ್ಲಿ (ಜೂನ್-ಸೆಪ್ಟೆಂಬರ್) ಮತ್ತು ರಬಿ ಬೆಳೆಗಳನ್ನು (ಗೋಧಿ, ಕಡಲೆ) ಚಳಿಗಾಲದಲ್ಲಿ (ಅಕ್ಟೋಬರ್-ಮಾರ್ಚ್) ಬೆಳೆಯಲಾಗುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Drip Irrigation', kn: 'ಹನಿ ನೀರಾವರಿ ಪದ್ಧತಿ' },
          meaning: {
            en: 'A water-saving method that delivers water drop by drop directly near plant roots, ideal for dry regions.',
            kn: 'ಸಸ್ಯಗಳ ಬೇರುಗಳ ಹತ್ತಿರ ಹನಿ ಹನಿಯಾಗಿ ನೀರನ್ನು ಒದಗಿಸುವ ಮೂಲಕ ನೀರು ಉಳಿಸುವ ಆಧುನಿಕ ಪದ್ಧತಿ.',
          },
        },
        diagramType: 'cell',
        everydayExample: {
          en: 'Farmers in Karnataka using ragi threshers, Rhizobium bio-fertilisers in legume roots, and drip lines in orchards.',
          kn: 'ಕರ್ನಾಟಕದ ರೈತರು ರಾಗಿ ಒಕ್ಕಣೆ ಯಂತ್ರ, ದ್ವಿದಳ ಧಾನ್ಯಗಳಲ್ಲಿ ರೈಜೋಬಿಯಂ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ತೋಟಗಳಲ್ಲಿ ಹನಿ ನೀರಾವರಿ ಬಳಸುವುದು.',
        },
        examFact: {
          en: 'Manure improves soil water-holding capacity and humus, whereas fertilisers supply concentrated NPK nutrients.',
          kn: 'ಸಾವಯವ ಗೊಬ್ಬರವು ಮಣ್ಣಿನ ನೀರು ಹಿಡಿದಿಡುವ ಸಾಮರ್ಥ್ಯವನ್ನು ಹೆಚ್ಚಿಸಿದರೆ, ರಾಸಾಯನಿಕ ಗೊಬ್ಬರಗಳು NPK ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡುತ್ತವೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_sci_2',
        number: 2,
        classLevel: 8,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Microorganisms: Friend and Foe', kn: 'ಸೂಕ್ಷ್ಮಜೀವಿಗಳು: ಮಿತ್ರ ಮತ್ತು ಶತ್ರು' },
        focusTopic: {
          en: 'bacteria, fungi, protozoa, algae, viruses, fermentation, vaccines, nitrogen fixation, and food preservation',
          kn: 'ಬ್ಯಾಕ್ಟೀರಿಯಾ, ಶಿಲೀಂಧ್ರ, ಪ್ರೋಟೋಜೋವಾ, ಶೈವಲ, ವೈರಸ್, ಹುದುಗುವಿಕೆ, ಲಸಿಕೆಗಳು ಮತ್ತು ನೈಟ್ರೋಜನ್ ಸ್ಥಿರೀಕರಣ',
        },
        keyTerm1: {
          term: { en: 'Fermentation', kn: 'ಹುದುಗುವಿಕೆ (ಕಿಣ್ವನ)' },
          meaning: {
            en: 'Conversion of sugar into alcohol (or acids) by yeast; discovered by Louis Pasteur in 1857.',
            kn: 'ಯೀಸ್ಟ್ ಸಹಾಯದಿಂದ ಸಕ್ಕರೆಯನ್ನು ಆಲ್ಕೋಹಾಲ್ ಆಗಿ ಪರಿವರ್ತಿಸುವ ಪ್ರಕ್ರಿಯೆ (ಲೂಯಿಸ್ ಪಾಶ್ಚರ್ ಕಂಡುಹಿಡಿದರು).',
          },
        },
        keyTerm2: {
          term: { en: 'Pasteurisation', kn: 'ಪಾಶ್ಚರೀಕರಣ' },
          meaning: {
            en: 'Heating milk to about 70°C for 15–30 seconds and suddenly chilling it to prevent microbial growth.',
            kn: 'ಹಾಲನ್ನು 70°C ವರೆಗೆ 15-30 ಸೆಕೆಂಡ್ ಕಾಯಿಸಿ ತಕ್ಷಣ ತಂಪಾಗಿಸಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳ ಬೆಳವಣಿಗೆ ತಡೆಯುವ ವಿಧಾನ.',
          },
        },
        diagramType: 'cell',
        everydayExample: {
          en: 'Lactobacillus bacteria turning warm milk into curd overnight, and yeast making idli/dosa batter rise.',
          kn: 'ಲ್ಯಾಕ್ಟೋಬ್ಯಾಸಿಲಸ್ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಹಾಲನ್ನು ಮೊಸರಾಗಿ ಮಾಡುವುದು ಮತ್ತು ಇಡ್ಲಿ/ದೋಸೆ ಹಿಟ್ಟು ಉಬ್ಬುವುದು.',
        },
        examFact: {
          en: 'Rhizobium lives in root nodules of leguminous plants and fixes atmospheric nitrogen into usable compounds.',
          kn: 'ರೈಜೋಬಿಯಂ ಬ್ಯಾಕ್ಟೀರಿಯಾವು ದ್ವಿದಳ ಧಾನ್ಯಗಳ ಬೇರುಗಳಲ್ಲಿ ವಾಸಿಸಿ ವಾತಾವರಣದ ನೈಟ್ರೋಜನ್ ಅನ್ನು ಸ್ಥಿರೀಕರಿಸುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_sci_3',
        number: 3,
        classLevel: 8,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Materials: Metals and Non-Metals', kn: 'ವಸ್ತುಗಳು: ಲೋಹಗಳು ಮತ್ತು ಅಲೋಹಗಳು' },
        focusTopic: {
          en: 'malleability, ductility, sonority, conductivity, reactions with oxygen/water/acids, and displacement reactions',
          kn: 'ಕುಟ್ಯತೆ, ತನ್ಯತೆ, ಶಾಬ್ದನ ಗುಣ, ವಾಹಕತೆ, ಆಮ್ಲಜನಕ/ನೀರು/ಆಮ್ಲಗಳೊಂದಿಗೆ ವರ್ತನೆ ಮತ್ತು ಸ್ಥಾನಪಲ್ಲಟ ಕ್ರಿಯೆಗಳು',
        },
        keyTerm1: {
          term: { en: 'Malleability & Ductility', kn: 'ಕುಟ್ಯತೆ ಮತ್ತು ತನ್ಯತೆ' },
          meaning: {
            en: 'Malleability is the property of metals being beaten into thin sheets; ductility is being drawn into wires.',
            kn: 'ಲೋಹಗಳನ್ನು ಬಡಿದು ತೆಳುವಾದ ತಗಡುಗಳನ್ನಾಗಿ ಮಾಡುವ ಗುಣ ಕುಟ್ಯತೆ; ತಂತಿಗಳನ್ನಾಗಿ ಎಳೆಯುವ ಗುಣ ತನ್ಯತೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Displacement Reaction', kn: 'ಸ್ಥಾನಪಲ್ಲಟ ಕ್ರಿಯೆ' },
          meaning: {
            en: 'A more reactive metal displaces a less reactive metal from its salt solution (e.g. Zn + CuSO₄ → ZnSO₄ + Cu).',
            kn: 'ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಲೋಹವು ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ ಲೋಹವನ್ನು ಅದರ ಲವಣ ದ್ರಾವಣದಿಂದ ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: 'Iron + Copper Sulphate', kn: 'ಕಬ್ಬಿಣ + ತಾಮ್ರದ ಸಲ್ಫೇಟ್' },
          expression: 'Fe + CuSO₄ (Blue) → FeSO₄ (Green) + Cu',
          usage: {
            en: 'Explains why copper sulphate solution turns pale green when an iron nail is dipped in it.',
            kn: 'ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ದ್ರಾವಣದಲ್ಲಿ ಕಬ್ಬಿಣದ ಮೊಳೆ ಹಾಕಿದಾಗ ಹಸಿರು ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವುದನ್ನು ವಿವರಿಸುತ್ತದೆ.',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'Aluminium foil wrapping food (malleability), copper electrical wiring (conductivity), and school bells ringing (sonority).',
          kn: 'ಅಲ್ಯೂಮಿನಿಯಂ ಫಾಯಿಲ್, ತಾಮ್ರದ ವಿದ್ಯುತ್ ತಂತಿಗಳು ಮತ್ತು ಶಾಲಾ ಗಂಟೆಯ ಶಬ್ದ.',
        },
        examFact: {
          en: 'Sodium and Potassium are stored in kerosene because they react vigorously with oxygen and water.',
          kn: 'ಸೋಡಿಯಂ ಮತ್ತು ಪೊಟ್ಯಾಸಿಯಂ ಗಾಳಿ ಹಾಗೂ ನೀರಿನೊಂದಿಗೆ ತೀವ್ರವಾಗಿ ವರ್ತಿಸುವುದರಿಂದ ಅವುಗಳನ್ನು ಸೀಮೆಎಣ್ಣೆಯಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_sci_4',
        number: 4,
        classLevel: 8,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Cell — Structure and Functions', kn: 'ಜೀವಕೋಶ — ರಚನೆ ಮತ್ತು ಕಾರ್ಯಗಳು' },
        focusTopic: {
          en: 'discovery of cells by Robert Hooke, prokaryotic vs eukaryotic cells, organelles, and plant vs animal cells',
          kn: 'ರಾಬರ್ಟ್ ಹುಕ್ ಅವರಿಂದ ಜೀವಕೋಶದ ಆವಿಷ್ಕಾರ, ಪ್ರೋಕ್ಯಾರಿಯೋಟಿಕ್ ಮತ್ತು ಯೂಕ್ಯಾರಿಯೋಟಿಕ್ ಕೋಶಗಳು, ಸಸ್ಯ ಮತ್ತು ಪ್ರಾಣಿ ಕೋಶಗಳ ವ್ಯತ್ಯಾಸ',
        },
        keyTerm1: {
          term: { en: 'Cell Membrane & Cell Wall', kn: 'ಕೋಶಪೊರೆ ಮತ್ತು ಕೋಶಭಿತ್ತಿ' },
          meaning: {
            en: 'Cell membrane encloses cytoplasm in all cells; plant cells additionally have a rigid outer cellulose cell wall.',
            kn: 'ಎಲ್ಲಾ ಜೀವಕೋಶಗಳಲ್ಲಿ ಕೋಶಪೊರೆ ಇದ್ದರೆ, ಸಸ್ಯ ಕೋಶಗಳಲ್ಲಿ ಹೆಚ್ಚುವರಿಯಾಗಿ ಗಟ್ಟಿಯಾದ ಕೋಶಭಿತ್ತಿ ಇರುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Nucleus & Chloroplast', kn: 'ಕೋಶಕೇಂದ್ರ ಮತ್ತು ಕ್ಲೋರೋಪ್ಲಾಸ್ಟ್' },
          meaning: {
            en: 'The nucleus controls cell activities and carries chromosomes; chloroplasts contain chlorophyll for photosynthesis.',
            kn: 'ಕೋಶಕೇಂದ್ರವು ಜೀವಕೋಶದ ಚಟುವಟಿಕೆಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ; ಕ್ಲೋರೋಪ್ಲಾಸ್ಟ್ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಗೆ ನೆರವಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'cell',
        everydayExample: {
          en: 'A hen’s egg is a single large cell visible to the naked eye, while onion peel cells are viewed under a microscope.',
          kn: 'ಕೋಳಿಯ ಮೊಟ್ಟೆಯು ಬರಿಗಣ್ಣಿಗೆ ಕಾಣುವ ಏಕಕೋಶವಾಗಿದ್ದು, ಈರುಳ್ಳಿ ಪೊರೆಯ ಕೋಶಗಳನ್ನು ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ನೋಡಬಹುದು.',
        },
        examFact: {
          en: 'Plant cells possess a cell wall, plastids (chloroplasts), and a large central vacuole, which animal cells lack.',
          kn: 'ಸಸ್ಯ ಜೀವಕೋಶಗಳು ಕೋಶಭಿತ್ತಿ, ಪ್ಲಾಸ್ಟಿಡ್‌ಗಳು ಮತ್ತು ದೊಡ್ಡ ರಸದಾನಿಯನ್ನು ಹೊಂದಿದ್ದು ಪ್ರಾಣಿ ಕೋಶಗಳಲ್ಲಿ ಇವು ಇರುವುದಿಲ್ಲ.',
        },
      }),
      buildChapterData({
        id: 'c8_sci_5',
        number: 5,
        classLevel: 8,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Force and Pressure', kn: 'ಬಲ ಮತ್ತು ಒತ್ತಡ' },
        focusTopic: {
          en: 'contact & non-contact forces, pressure = force/area, liquid pressure, and atmospheric pressure',
          kn: 'ಸಂಪರ್ಕ ಮತ್ತು ಸಂಪರ್ಕೇತರ ಬಲಗಳು, ಒತ್ತಡ = ಬಲ/ವಿಸ್ತೀರ್ಣ, ದ್ರವದ ಒತ್ತಡ ಮತ್ತು ವಾಯುಮಂಡಲದ ಒತ್ತಡ',
        },
        keyTerm1: {
          term: { en: 'Force (Newton, N)', kn: 'ಬಲ (ನ್ಯೂಟನ್, N)' },
          meaning: {
            en: 'A push or pull that can change the state of motion or shape of an object.',
            kn: 'ವಸ್ತುವಿನ ಚಲನೆಯ ಸ್ಥಿತಿ ಅಥವಾ ಆಕಾರವನ್ನು ಬದಲಾಯಿಸಬಲ್ಲ ತಳ್ಳುವಿಕೆ ಅಥವಾ ಎಳೆಯುವಿಕೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Pressure (Pascal, Pa)', kn: 'ಒತ್ತಡ (ಪ್ಯಾಸ್ಕಲ್, Pa)' },
          meaning: {
            en: 'Force acting per unit area of a surface: P = F / A.',
            kn: 'ಏಕಮಾನ ವಿಸ್ತೀರ್ಣದ ಮೇಲೆ ವರ್ತಿಸುವ ಬಲ: P = F / A.',
          },
        },
        formula: {
          title: { en: 'Pressure Equation', kn: 'ಒತ್ತಡದ ಸೂತ್ರ' },
          expression: 'Pressure (P) = Force (F) / Area (A)   [1 Pa = 1 N/m²]',
          usage: {
            en: 'Smaller area produces greater pressure for the same force (sharp knife cuts better).',
            kn: 'ಕಡಿಮೆ ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಒತ್ತಡ ಹೆಚ್ಚಾಗುತ್ತದೆ (ಹರಿತವಾದ ಚಾಕು ಸುಲಭವಾಗಿ ಕತ್ತರಿಸುತ್ತದೆ).',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'Wide straps on school bags reduce shoulder pressure, and sharp iron nails pierce wood easily.',
          kn: 'ಶಾಲಾ ಬ್ಯಾಗ್‌ಗಳ ಅಗಲವಾದ ಪಟ್ಟಿಗಳು ಭುಜದ ಮೇಲಿನ ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ.',
        },
        examFact: {
          en: 'Liquids exert equal pressure at the same depth on the walls of the container.',
          kn: 'ದ್ರವಗಳು ಒಂದೇ ಆಳದಲ್ಲಿ ಪಾತ್ರೆಯ ಗೋಡೆಗಳ ಮೇಲೆ ಸಮಾನ ಒತ್ತಡವನ್ನು ಉಂಟುಮಾಡುತ್ತವೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_sci_6',
        number: 6,
        classLevel: 8,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Sound', kn: 'ಶಬ್ದ' },
        focusTopic: {
          en: 'sound produced by vibrating bodies, amplitude, frequency (Hz), loudness, pitch, audible range (20 Hz–20,000 Hz), and noise pollution',
          kn: 'ಕಂಪನದಿಂದ ಶಬ್ದದ ಉತ್ಪತ್ತಿ, ಪಾರ, ಆವೃತ್ತಿ (Hz), ಶಬ್ದದ ತೀವ್ರತೆ, ಸ್ಥಾಯಿ, ಶ್ರವಣ ವ್ಯಾಪ್ತಿ (20 Hz–20,000 Hz) ಮತ್ತು ಶಬ್ದ ಮಾಲಿನ್ಯ',
        },
        keyTerm1: {
          term: { en: 'Frequency (Hertz, Hz)', kn: 'ಆವೃತ್ತಿ (ಹರ್ಟ್ಜ್, Hz)' },
          meaning: {
            en: 'Number of oscillations per second. Pitch of sound depends directly on frequency.',
            kn: 'ಒಂದು ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ಉಂಟಾಗುವ ಕಂಪನಗಳ ಸಂಖ್ಯೆ. ಶಬ್ದದ ಸ್ಥಾಯಿ ಆವೃತ್ತಿಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Amplitude & Loudness', kn: 'ಪಾರ ಮತ್ತು ಶಬ್ದದ ಜೋರು' },
          meaning: {
            en: 'Maximum displacement of a vibrating particle from mean position; loudness is proportional to square of amplitude (in dB).',
            kn: 'ಕಂಪಿಸುವ ಕಣದ ಗರಿಷ್ಠ ಸ್ಥಾನಪಲ್ಲಟ; ಶಬ್ದದ ಜೋರು ಪಾರದ ವರ್ಗಕ್ಕೆ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: 'Frequency & Time Period', kn: 'ಆವೃತ್ತಿ ಮತ್ತು ಆವರ್ತಕಾಲ' },
          expression: 'f = 1 / T   (Unit: Hz)',
          usage: {
            en: 'Computes frequency from time period T of a pendulum or vibrating string.',
            kn: 'ಆವರ್ತಕಾಲ T ದಿಂದ ಆವೃತ್ತಿ f ಅನ್ನು ಕಂಡುಹಿಡಿಯಲು ಬಳಸಲಾಗುತ್ತದೆ.',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'Tabla membrane vibrating when struck, and human vocal cords vibrating in the larynx.',
          kn: 'ತಬಲಾದ ಪೊರೆ ಕಂಪಿಸುವುದು ಮತ್ತು ಗಂಟಲಿನ ಧ್ವನಿಪೆಟ್ಟಿಗೆಯ ಕಂಪನದಿಂದ ಮಾತು ಬರುವುದು.',
        },
        examFact: {
          en: 'Sound needs a medium (solid, liquid, or gas) to travel and cannot travel through vacuum.',
          kn: 'ಶಬ್ದವು ಪ್ರಸಾರವಾಗಲು ಮಾಧ್ಯಮ ಅಗತ್ಯ; ಅದು ನಿರ್ವಾತದಲ್ಲಿ ಚಲಿಸುವುದಿಲ್ಲ.',
        },
      }),
      buildChapterData({
        id: 'c8_sci_7',
        number: 7,
        classLevel: 8,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Light', kn: 'ಬೆಳಕು' },
        focusTopic: {
          en: 'laws of reflection, regular vs diffused reflection, multiple images in plane mirrors, kaleidoscope, and structure of human eye',
          kn: 'ಪ್ರತಿಫಲನದ ನಿಯಮಗಳು, ನಿಯಮಿತ ಮತ್ತು ಚದುರಿದ ಪ್ರತಿಫಲನ, ಸಮತಲ ದರ್ಪಣದಲ್ಲಿ ಬಹು ಪ್ರತಿಬಿಂಬಗಳು ಮತ್ತು ಮಾನವ ಕಣ್ಣಿನ ರಚನೆ',
        },
        keyTerm1: {
          term: { en: 'Laws of Reflection', kn: 'ಪ್ರತಿಫಲನದ ನಿಯಮಗಳು' },
          meaning: {
            en: '1) Angle of incidence equals angle of reflection (∠i = ∠r). 2) Incident ray, normal, and reflected ray lie in the same plane.',
            kn: '1) ಪತನ ಕೋನವು ಪ್ರತಿಫಲನ ಕೋನಕ್ಕೆ ಸಮ (∠i = ∠r). 2) ಪತನ ಕಿರಣ, ಲಂಬ ಮತ್ತು ಪ್ರತಿಫಲಿತ ಕಿರಣ ಒಂದೇ ಸಮತಲದಲ್ಲಿರುತ್ತವೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Retina, Cones & Rods', kn: 'ರೆಟಿನಾ, ಶಂಕು ಮತ್ತು ದಂಡ ಕೋಶಗಳು' },
          meaning: {
            en: 'Retina acts as the screen of the eye; cones sense bright light and colour, rods sense dim light.',
            kn: 'ರೆಟಿನಾ ಕಣ್ಣಿನ ಪರದೆಯಂತೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ; ಶಂಕು ಕೋಶಗಳು ಬಣ್ಣವನ್ನು ಮತ್ತು ದಂಡ ಕೋಶಗಳು ಮಂದ ಬೆಳಕನ್ನು ಗುರುತಿಸುತ್ತವೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Barber shop mirrors creating multiple reflections and Braille tactile script helping visually impaired learners.',
          kn: 'ಕ್ಷೌರದ ಅಂಗಡಿಯ ಕನ್ನಡಿಗಳಲ್ಲಿ ಬಹು ಪ್ರತಿಬಿಂಬಗಳು ಮತ್ತು ದೃಷ್ಟಿಹೀನರಿಗೆ ಬ್ರೈಲ್ ಲಿಪಿ.',
        },
        examFact: {
          en: 'The persistence of vision on the human retina lasts for about 1/16th of a second.',
          kn: 'ಮಾನವನ ಕಣ್ಣಿನ ರೆಟಿನಾದ ಮೇಲೆ ಪ್ರತಿಬಿಂಬದ ಛಾಯೆ ಸುಮಾರು 1/16 ಸೆಕೆಂಡ್‌ಗಳವರೆಗೆ ಉಳಿಯುತ್ತದೆ.',
        },
      }),
    ],
  },
  {
    key: 'social_science',
    classLevel: 8,
    title: { en: 'Social Science', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ' },
    textbookName: { en: 'Social Science (Part 1 & Part 2) — Class 8', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 8ನೇ ತರಗತಿ' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c8_soc_1',
        number: 1,
        classLevel: 8,
        subjectKey: 'social_science',
        part: 'History',
        title: { en: 'Sources', kn: 'ಆಧಾರಗಳು' },
        focusTopic: {
          en: 'literary sources (native & foreign) and archaeological sources (inscriptions, coins, monuments, excavations) used to reconstruct history',
          kn: 'ಇತಿಹಾಸ ರಚನೆಗೆ ಬಳಸುವ ಸಾಹಿತ್ಯ ಆಧಾರಗಳು ಮತ್ತು ಪ್ರಾಕ್ತನ ಆಧಾರಗಳು (ಶಾಸನಗಳು, ನಾಣ್ಯಗಳು, ಸ್ಮಾರಕಗಳು)',
        },
        keyTerm1: {
          term: { en: 'Inscriptions (Epigraphy)', kn: 'ಶಾಸನಗಳು (ಶಾಸನಶಾಸ್ತ್ರ)' },
          meaning: {
            en: 'Engravings on stone, copper plates, or pillars—such as Ashoka’s Brahmagiri edict and Halmidi inscription.',
            kn: 'ಕಲ್ಲು, ತಾಮ್ರದ ಹಲಗೆ ಅಥವಾ ಸ್ತಂಭಗಳ ಮೇಲೆ ಕೆತ್ತಲಾದ ಬರಹಗಳು (ಉದಾ: ಅಶೋಕನ ಬ್ರಹ್ಮಗಿರಿ ಮತ್ತು ಹಲ್ಮಿಡಿ ಶಾಸನ).',
          },
        },
        keyTerm2: {
          term: { en: 'Numismatics', kn: 'ನಾಣ್ಯಶಾಸ್ತ್ರ' },
          meaning: {
            en: 'Study of ancient coins to determine trade routes, metallurgy, ruling dynasties, and chronology.',
            kn: 'ಪ್ರಾಚೀನ ನಾಣ್ಯಗಳ ಅಧ್ಯಯನದ ಮೂಲಕ ವ್ಯಾಪಾರ, ಲೋಹಶಾಸ್ತ್ರ ಮತ್ತು ರಾಜವಂಶಗಳ ಕಾಲಮಾನ ತಿಳಿಯುವುದು.',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Visiting local stone inscriptions or heritage temples in Karnataka towns like Badami, Hampi, or Talakadu.',
          kn: 'ಬಾದಾಮಿ, ಹಂಪಿ ಅಥವಾ ತಲಕಾಡಿನಂತಹ ಸ್ಥಳೀಯ ದೇವಾಲಯಗಳ ಶಾಸನಗಳನ್ನು ವೀಕ್ಷಿಸುವುದು.',
        },
        examFact: {
          en: 'The Halmidi inscription (c. 450 CE) is the earliest known Kannada stone inscription.',
          kn: 'ಹಲ್ಮಿಡಿ ಶಾಸನ (ಕ್ರಿ.ಶ. 450) ಕನ್ನಡದ ಪ್ರಪ್ರಥಮ ಕಲ್ಲಿನ ಶಾಸನವಾಗಿದೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_soc_2',
        number: 2,
        classLevel: 8,
        subjectKey: 'social_science',
        part: 'History',
        title: { en: 'Guptas and Vardhanas', kn: 'ಗುಪ್ತರು ಮತ್ತು ವರ್ಧನರು' },
        focusTopic: {
          en: 'Samudragupta, Chandragupta II, Kalidasa, Aryabhata, Nalanda University, and Harshavardhana',
          kn: 'ಸಮುದ್ರಗುಪ್ತ, ಎರಡನೇ ಚಂದ್ರಗುಪ್ತ, ಕಾಳಿದಾಸ, ಆರ್ಯಭಟ, ನಳಂದ ವಿಶ್ವವಿದ್ಯಾಲಯ ಮತ್ತು ಹರ್ಷವರ್ಧನ',
        },
        keyTerm1: {
          term: { en: 'Golden Age of Indian History', kn: 'ಭಾರತೀಯ ಇತಿಹಾಸದ ಸುವರ್ಣ ಯುಗ' },
          meaning: {
            en: 'The Gupta period saw extraordinary advances in Sanskrit literature, mathematics (Aryabhata), medicine, and temple architecture.',
            kn: 'ಗುಪ್ತರ ಕಾಲದಲ್ಲಿ ಸಂಸ್ಕೃತ ಸಾಹಿತ್ಯ, ಗಣಿತ (ಆರ್ಯಭಟ), ವೈದ್ಯಕೀಯ ಮತ್ತು ವಾಸ್ತುಶಿಲ್ಪದಲ್ಲಿ ಅಪಾರ ಪ್ರಗತಿಯಾಯಿತು.',
          },
        },
        keyTerm2: {
          term: { en: 'Prayag Prashasti', kn: 'ಪ್ರಯಾಗ್ ಪ್ರಶಸ್ತಿ (ಅಲಹಾಬಾದ್ ಸ್ತಂಭ ಶಾಸನ)' },
          meaning: {
            en: 'Composed by Harisena in Sanskrit, recording the military conquests of Samudragupta.',
            kn: 'ಹರಿಸೇನನು ರಚಿಸಿದ ಈ ಶಾಸನವು ಸಮುದ್ರಗುಪ್ತನ ದಿಗ್ವಿಜಯಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ.',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Using the decimal place-value system and zero, pioneered in classical Indian mathematics.',
          kn: 'ದಶಮಾಂಶ ಪದ್ಧತಿ ಮತ್ತು ಶೂನ್ಯದ ಪರಿಕಲ್ಪನೆಯನ್ನು ದೈನಂದಿನ ಲೆಕ್ಕಾಚಾರಗಳಲ್ಲಿ ಬಳಸುವುದು.',
        },
        examFact: {
          en: 'Pulakeshi II of the Badami Chalukyas defeated Harshavardhana on the banks of the Narmada River.',
          kn: 'ಬಾದಾಮಿ ಚಾಲುಕ್ಯರ ಇಮ್ಮಡಿ ಪುಲಕೇಶಿಯು ನರ್ಮದಾ ನದಿಯ ದಡದಲ್ಲಿ ಹರ್ಷವರ್ಧನನನ್ನು ಸೋಲಿಸಿದನು.',
        },
      }),
      buildChapterData({
        id: 'c8_soc_3',
        number: 3,
        classLevel: 8,
        subjectKey: 'social_science',
        part: 'Political Science',
        title: { en: 'Local Self Government', kn: 'ಸ್ಥಳೀಯ ಸ್ವಯಂ ಸರ್ಕಾರಗಳು' },
        focusTopic: {
          en: 'Gram Panchayat, Taluk Panchayat, Zilla Panchayat, Municipalities, and the 73rd & 74th Constitutional Amendments',
          kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ, ತಾಲ್ಲೂಕು ಪಂಚಾಯಿತಿ, ಜಿಲ್ಲಾ ಪಂಚಾಯಿತಿ, ನಗರಸಭೆಗಳು ಮತ್ತು 73-74ನೇ ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿಗಳು',
        },
        keyTerm1: {
          term: { en: 'Gram Sabha', kn: 'ಗ್ರಾಮ ಸಭೆ' },
          meaning: {
            en: 'General assembly of all registered voters in a village panchayat area that reviews development works and beneficiaries.',
            kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯ ಎಲ್ಲಾ ಮತದಾರರ ಸಭೆಯಾಗಿದ್ದು, ಅಭಿವೃದ್ಧಿ ಕಾಮಗಾರಿಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Three-Tier Panchayat Raj', kn: 'ಮೂರು ಹಂತದ ಪಂಚಾಯತ್ ರಾಜ್ ವ್ಯವಸ್ಥೆ' },
          meaning: {
            en: 'Gram Panchayat (village), Taluk Panchayat (taluk), and Zilla Panchayat (district) established under the 73rd Amendment.',
            kn: '73ನೇ ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿಯಡಿ ಸ್ಥಾಪಿತವಾದ ಗ್ರಾಮ, ತಾಲ್ಲೂಕು ಮತ್ತು ಜಿಲ್ಲಾ ಪಂಚಾಯಿತಿ ವ್ಯವಸ್ಥೆ.',
          },
        },
        diagramType: 'map',
        everydayExample: {
          en: 'Gram Panchayats maintaining village drinking water pipelines, street lights, and rural roads.',
          kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳು ಗ್ರಾಮದ ಕುಡಿಯುವ ನೀರು, ಬೀದಿ ದೀಪ ಮತ್ತು ರಸ್ತೆಗಳನ್ನು ನಿರ್ವಹಿಸುವುದು.',
        },
        examFact: {
          en: 'In Karnataka Panchayat Raj institutions, 50% of seats are reserved for women.',
          kn: 'ಕರ್ನಾಟಕದ ಪಂಚಾಯತ್ ರಾಜ್ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಮಹಿಳೆಯರಿಗೆ ಶೇ. 50ರಷ್ಟು ಸ್ಥಾನಗಳನ್ನು ಮೀಸಲಿಡಲಾಗಿದೆ.',
        },
      }),
      buildChapterData({
        id: 'c8_soc_4',
        number: 4,
        classLevel: 8,
        subjectKey: 'social_science',
        part: 'Geography',
        title: { en: 'Earth — Our Living Planet', kn: 'ಭೂಮಿ — ನಮ್ಮ ಜೀವಂತ ಗ್ರಹ' },
        focusTopic: {
          en: 'shape and size of Earth, continents and oceans, latitudes, longitudes, local time, IST (82.5° E), and International Date Line',
          kn: 'ಭೂಮಿಯ ಆಕಾರ ಮತ್ತು ಗಾತ್ರ, ಖಂಡಗಳು ಮತ್ತು ಸಾಗರಗಳು, ಅಕ್ಷಾಂಶ-ರೇಖಾಂಶಗಳು, ಭಾರತೀಯ ಪ್ರಮಾಣಿತ ವೇಳೆ (82.5° ಪೂ)',
        },
        keyTerm1: {
          term: { en: 'Latitudes & Longitudes', kn: 'ಅಕ್ಷಾಂಶಗಳು ಮತ್ತು ರೇಖಾಂಶಗಳು' },
          meaning: {
            en: 'Latitudes are horizontal circles parallel to the Equator (0°); longitudes are vertical semicircles from North to South Pole.',
            kn: 'ಅಕ್ಷಾಂಶಗಳು ಸಮಭಾಜಕ ವೃತ್ತಕ್ಕೆ ಸಮಾನಾಂತರವಾದ ಅಡ್ಡ ರೇಖೆಗಳು; ರೇಖಾಂಶಗಳು ಉತ್ತರ-ದಕ್ಷಿಣ ಧ್ರುವಗಳನ್ನು ಸೇರಿಸುವ ಅರ್ಧವೃತ್ತಗಳು.',
          },
        },
        keyTerm2: {
          term: { en: 'Indian Standard Time (IST)', kn: 'ಭಾರತೀಯ ಪ್ರಮಾಣಿತ ವೇಳೆ (IST)' },
          meaning: {
            en: 'Calculated along the 82°30′ East longitude passing near Prayagraj; it is 5 hours 30 minutes ahead of GMT.',
            kn: '82°30′ ಪೂರ್ವ ರೇಖಾಂಶದ ಆಧಾರದ ಮೇಲೆ ನಿರ್ಧರಿಸಲಾಗಿದ್ದು, GMT ಗಿಂತ 5 ಗಂಟೆ 30 ನಿಮಿಷ ಮುಂದಿದೆ.',
          },
        },
        diagramType: 'map',
        everydayExample: {
          en: 'Using GPS coordinates and time zones when calling relatives abroad.',
          kn: 'ಮೊಬೈಲ್ GPS ಸ್ಥಾನ ಮತ್ತು ವಿದೇಶದ ಸಮಯ ವ್ಯತ್ಯಾಸವನ್ನು ತಿಳಿಯುವುದು.',
        },
        examFact: {
          en: 'Earth rotates 1° of longitude every 4 minutes (360° in 24 hours).',
          kn: 'ಭೂಮಿಯು 1° ರೇಖಾಂಶವನ್ನು ತಿರುಗಲು 4 ನಿಮಿಷಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ (24 ಗಂಟೆಯಲ್ಲಿ 360°).',
        },
      }),
      buildChapterData({
        id: 'c8_soc_5',
        number: 5,
        classLevel: 8,
        subjectKey: 'social_science',
        part: 'Economics',
        title: { en: 'Introduction to Economics', kn: 'ಅರ್ಥಶಾಸ್ತ್ರದ ಪರಿಚಯ' },
        focusTopic: {
          en: 'meaning of economics, wants vs resources, scarcity, economic activities (production, consumption, distribution), and micro vs macro economics',
          kn: 'ಅರ್ಥಶಾಸ್ತ್ರದ ಅರ್ಥ, ಬಯಕೆಗಳು ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು, ಕೊರತೆ, ಉತ್ಪಾದನೆ-ಬಳಕೆ-ಹಂಚಿಕೆ ಮತ್ತು ಸೂಕ್ಷ್ಮ-ಸ್ಥೂಲ ಅರ್ಥಶಾಸ್ತ್ರ',
        },
        keyTerm1: {
          term: { en: 'Scarcity & Choice', kn: 'ಕೊರತೆ ಮತ್ತು ಆಯ್ಕೆ' },
          meaning: {
            en: 'Human wants are unlimited while productive resources are limited, forcing individuals and society to make choices.',
            kn: 'ಮಾನವನ ಬಯಕೆಗಳು ಅಪರಿಮಿತವಾಗಿದ್ದು ಸಂಪನ್ಮೂಲಗಳು ಸೀಮಿತವಾಗಿರುವುದರಿಂದ ಆಯ್ಕೆ ಮಾಡಬೇಕಾಗುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Four Factors of Production', kn: 'ಉತ್ಪಾದನೆಯ ನಾಲ್ಕು ಅಂಗಗಳು' },
          meaning: {
            en: 'Land (rent), Labour (wages), Capital (interest), and Organisation/Entrepreneurship (profit).',
            kn: 'ಭೂಮಿ (ಗೇಣಿ), ಶ್ರಮ (ಕೂಲಿ), ಬಂಡವಾಳ (ಬಡ್ಡಿ) ಮತ್ತು ಸಂಘಟನೆ (ಲಾಭ).',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'A farming family deciding whether to allocate limited borewell water to paddy or vegetables.',
          kn: 'ಒಂದು ರೈತ ಕುಟುಂಬವು ಸೀಮಿತ ನೀರನ್ನು ಭತ್ತಕ್ಕೆ ಅಥವಾ ತರಕಾರಿಗೆ ಬಳಸಬೇಕೆಂದು ನಿರ್ಧರಿಸುವುದು.',
        },
        examFact: {
          en: 'Adam Smith is widely regarded as the Father of Economics (author of The Wealth of Nations, 1776).',
          kn: 'ಆಡಮ್ ಸ್ಮಿತ್ ಅವರನ್ನು ಅರ್ಥಶಾಸ್ತ್ರದ ಪಿತಾಮಹ ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ.',
        },
      }),
    ],
  },
  {
    key: 'kannada_first',
    classLevel: 8,
    title: { en: 'First Language Kannada', kn: 'ಪ್ರಥಮ ಭಾಷೆ ಕನ್ನಡ (ಸಿರಿ ಕನ್ನಡ)' },
    textbookName: { en: 'Siri Kannada — Class 8 (First Language)', kn: 'ಸಿರಿ ಕನ್ನಡ — 8ನೇ ತರಗತಿ (ಪ್ರಥಮ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c8_kan_1',
        number: 1,
        classLevel: 8,
        subjectKey: 'kannada_first',
        part: 'ಗದ್ಯ (Prose)',
        title: { en: 'Maggada Saheba (ಮಗ್ಗದ ಸಾಹೇಬ)', kn: 'ಮಗ್ಗದ ಸಾಹೇಬ' },
        focusTopic: {
          en: 'the life, craftsmanship, and moral dignity of Abdul Rahiman (Maggada Saheba), a traditional handloom weaver by Bagalodi Devaraya',
          kn: 'ಬಾಗಲೋಡಿ ದೇವರಾಯ ವಿರಚಿತ ಅಬ್ದುಲ್ ರಹಿಮಾನ್ (ಮಗ್ಗದ ಸಾಹೇಬ) ಅವರ ಕೈಮಗ್ಗ ಕೌಶಲ್ಯ, ಪ್ರಾಮಾಣಿಕತೆ ಮತ್ತು ಸ್ವಾಭಿಮಾನದ ಬದುಕು',
        },
        keyTerm1: {
          term: { en: 'ಕೈಮಗ್ಗ ನೇಯ್ಗೆ (Handloom Craft)', kn: 'ಕೈಮಗ್ಗ ನೇಯ್ಗೆ' },
          meaning: {
            en: 'Traditional manual weaving of cloth that embodies patience, artistic perfection, and honest livelihood.',
            kn: 'ತಾಳ್ಮೆ, ಕಲಾತ್ಮಕ ಪರಿಪೂರ್ಣತೆ ಮತ್ತು ಶ್ರಮದ ಘನತೆಯನ್ನು ಪ್ರತಿಬಿಂಬಿಸುವ ಸಾಂಪ್ರದಾಯಿಕ ಬಟ್ಟೆ ನೇಯ್ಗೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'ಕತೃ ಪರಿಚಯ — ಬಾಗಲೋಡಿ ದೇವರಾಯ', kn: 'ಬಾಗಲೋಡಿ ದೇವರಾಯ' },
          meaning: {
            en: 'Renowned Kannada prose writer celebrated for humane rural character sketches.',
            kn: 'ಗ್ರಾಮೀಣ ಬದುಕಿನ ಮಾನವೀಯ ಪಾತ್ರಗಳನ್ನು ಸೃಷ್ಟಿಸಿದ ಪ್ರಸಿದ್ಧ ಕನ್ನಡ ಕಥೆಗಾರರು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Respecting local artisans, weavers, and potters whose skills sustain rural Karnataka culture.',
          kn: 'ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕದ ಕೈಮಗ್ಗ ನೇಕಾರರು, ಕುಂಬಾರರು ಮತ್ತು ಕುಶಲಕರ್ಮಿಗಳ ಶ್ರಮವನ್ನು ಗೌರವಿಸುವುದು.',
        },
        examFact: {
          en: 'Remember the full author profile of Bagalodi Devaraya and key Sandhi/Samasa grammar forms from this prose lesson.',
          kn: 'ಬಾಗಲೋಡಿ ದೇವರಾಯರ ಕವಿ/ಲೇಖಕರ ಪರಿಚಯ ಮತ್ತು ಪಾಠದ ಸಂಧಿ-ಸಮಾಸ ವ್ಯಾಕರಣಾಂಶಗಳನ್ನು ಪರೀಕ್ಷೆಗೆ ಅಭ್ಯಾಸ ಮಾಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c8_kan_2',
        number: 2,
        classLevel: 8,
        subjectKey: 'kannada_first',
        part: 'ಗದ್ಯ (Prose)',
        title: { en: 'Talakadina Vaibhava (ತಲಕಾಡಿನ ವೈಭವ)', kn: 'ತಲಕಾಡಿನ ವೈಭವ' },
        focusTopic: {
          en: 'historical grandeur of Talakadu on the Kaveri riverbanks, Ganga dynasty heritage, Panchalinga temples, and sand dunes',
          kn: 'ಕಾವೇರಿ ನದಿಯ ದಂಡೆಯ ಮೇಲಿರುವ ತಲಕಾಡಿನ ಐತಿಹಾಸಿಕ ವೈಭವ, ಗಂಗರ ಆಳ್ವಿಕೆ, ಪಂಚಲಿಂಗ ದೇವಾಲಯಗಳು ಮತ್ತು ಮರಳುಗಾಡು',
        },
        keyTerm1: {
          term: { en: 'ಪಂಚಲಿಂಗ ದರ್ಶನ', kn: 'ಪಂಚಲಿಂಗ ದರ್ಶನ' },
          meaning: {
            en: 'The sacred festival held at the five Shiva temples in Talakadu (Vaidyanatheshwara, Pataleshwara, Maraleshwara, Arkeshwara, Mallikarjuna).',
            kn: 'ತಲಕಾಡಿನ ವೈದ್ಯನಾಥೇಶ್ವರ, ಪಾತಾಳೇಶ್ವರ, ಮರುಳೇಶ್ವರ, ಅರ್ಕೇಶ್ವರ ಮತ್ತು ಮಲ್ಲಿಕಾರ್ಜುನ ದೇವಾಲಯಗಳಲ್ಲಿ ನಡೆಯುವ ಉತ್ಸವ.',
          },
        },
        keyTerm2: {
          term: { en: 'ಗಂಗರ ರಾಜಧಾನಿ', kn: 'ಗಂಗರ ರಾಜಧಾನಿ' },
          meaning: {
            en: 'Talakadu served as the proud capital of the Western Ganga dynasty of Karnataka.',
            kn: 'ತಲಕಾಡು ಕರ್ನಾಟಕದ ಪ್ರಸಿದ್ಧ ಗಂಗ ರಾಜವಂಶದ ರಾಜಧಾನಿಯಾಗಿತ್ತು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Preserving Karnataka’s riverside temples and local heritage monuments.',
          kn: 'ಕರ್ನಾಟಕದ ನದಿ ದಂಡೆಯ ಐತಿಹಾಸಿಕ ಸ್ಮಾರಕಗಳನ್ನು ಸಂರಕ್ಷಿಸುವುದು.',
        },
        examFact: {
          en: 'Learn the names of all five temples (Panchalingas) and the legend of Alamelamma associated with Talakadu.',
          kn: 'ಪಂಚಲಿಂಗ ದೇವಾಲಯಗಳ ಹೆಸರುಗಳು ಮತ್ತು ಅಲಮೇಲಮ್ಮನ ಐತಿಹ್ಯವನ್ನು ಸರಿಯಾಗಿ ನೆನಪಿಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c8_kan_3',
        number: 3,
        classLevel: 8,
        subjectKey: 'kannada_first',
        part: 'ಪದ್ಯ (Poetry)',
        title: { en: 'Kannadigara Tayi (ಕನ್ನಡಿಗರ ತಾಯಿ)', kn: 'ಕನ್ನಡಿಗರ ತಾಯಿ' },
        focusTopic: {
          en: 'Rashtrakavi M. Govinda Pai’s patriotic Kannada poem celebrating Karnataka’s natural beauty, rivers, poets, and cultural unity',
          kn: 'ರಾಷ್ಟ್ರಕವಿ ಎಂ. ಗೋವಿಂದ ಪೈ ವಿರಚಿತ ಕನ್ನಡ ನಾಡಿನ ನಿಸರ್ಗ ಸೌಂದರ್ಯ, ನದಿಗಳು, ಕವಿಪರಂಪರೆ ಮತ್ತು ಏಕತೆಯ ಗೀತೆ',
        },
        keyTerm1: {
          term: { en: 'ಎಂ. ಗೋವಿಂದ ಪೈ (ಮೊದಲ ರಾಷ್ಟ್ರಕವಿ)', kn: 'ಎಂ. ಗೋವಿಂದ ಪೈ' },
          meaning: {
            en: 'First Rashtrakavi of Kannada literature (1883–1963), scholar of over 25 languages.',
            kn: 'ಕನ್ನಡದ ಪ್ರಪ್ರಥಮ ರಾಷ್ಟ್ರಕವಿಗಳು (1883–1963), 25ಕ್ಕೂ ಹೆಚ್ಚು ಭಾಷೆಗಳ ವಿದ್ವಾಂಸರು.',
          },
        },
        keyTerm2: {
          term: { en: 'ಕಂದ ಪದ್ಯ / ಪ್ರಾಸ', kn: 'ಪ್ರಾಸ ಮತ್ತು ಛಂದಸ್ಸು' },
          meaning: {
            en: 'Poetic metre and alliteration giving lyrical rhythm to the tribute to Mother Kannada.',
            kn: 'ಪದ್ಯಕ್ಕೆ ಲಯ ಮತ್ತು ಸೌಂದರ್ಯ ತರುವ ಆದಿಪ್ರಾಸ ಹಾಗೂ ಛಂದಸ್ಸಿನ ನಿಯಮಗಳು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Singing Kannada state poems during Kannada Rajyotsava celebrations in school.',
          kn: 'ಶಾಲೆಯಲ್ಲಿ ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವದಂದು ನಾಡಗೀತೆ ಮತ್ತು ಕನ್ನಡ ಗೀತೆಗಳನ್ನು ಹಾಡುವುದು.',
        },
        examFact: {
          en: 'Memorise the first two stanzas and the poet’s birthplace (Manjeshwara) and major works (Gilivindu, Golgotha).',
          kn: 'ಕವಿಯ ಜನ್ಮಸ್ಥಳ (ಮಂಜೇಶ್ವರ), ಕೃತಿಗಳು (ಗಿಳಿವಿಂಡು, ಗೋಲ್ಗೊಥಾ) ಮತ್ತು ಪದ್ಯದ ಮೊದಲ ಭಾಗವನ್ನು ಕಂಠಪಾಠ ಮಾಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c8_kan_4',
        number: 4,
        classLevel: 8,
        subjectKey: 'kannada_first',
        part: 'ಪದ್ಯ (Poetry)',
        title: { en: 'Vachanamrut (ವಚನಾಮೃತ)', kn: 'ವಚನಾಮೃತ' },
        focusTopic: {
          en: '12th-century Kannada Vachana philosophy by Basavanna, Akka Mahadevi, and Allama Prabhu on truth, compassion, and kayaka',
          kn: 'ಬಸವಣ್ಣ, ಅಕ್ಕಮಹಾದೇವಿ ಮತ್ತು ಅಲ್ಲಮಪ್ರಭು ಅವರ ಸತ್ಯ, ಕರುಣೆ, ಕಾಯಕ ಮತ್ತು ದಾಸೋಹ ತತ್ವಗಳ ವಚನಗಳು',
        },
        keyTerm1: {
          term: { en: 'ಕಾಯಕವೇ ಕೈಲಾಸ', kn: 'ಕಾಯಕವೇ ಕೈಲಾಸ' },
          meaning: {
            en: 'Honest, dedicated work performed without ego is itself worship.',
            kn: 'ಅಹಂಕಾರವಿಲ್ಲದೆ ಮಾಡುವ ಪ್ರಾಮಾಣಿಕ ದುಡಿಮೆಯೇ ದೈವಪೂಜೆ ಎಂಬ ಶರಣರ ತತ್ವ.',
          },
        },
        keyTerm2: {
          term: { en: 'ಅಂಕಿತನಾಮ (Ankitanama)', kn: 'ಅಂಕಿತನಾಮ' },
          meaning: {
            en: 'The spiritual signature at the end of a vachana (e.g., Koodalasangamadeva, Channamallikarjuna).',
            kn: 'ವಚನಗಳ ಕೊನೆಯಲ್ಲಿ ಬರುವ ಕವಿಯ ದೈವಿಕ ಮುದ್ರೆ (ಉದಾ: ಕೂಡಲಸಂಗಮದೇವ, ಚನ್ನಮಲ್ಲಿಕಾರ್ಜುನ).',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Speaking gently and helping classmates in need, reflecting Basavanna’s "Dayave dharmada mulavayya".',
          kn: '"ದಯವೇ ಧರ್ಮದ ಮೂಲವಯ್ಯ" ಎಂಬಂತೆ ಸಹಪಾಠಿಗಳಿಗೆ ಕರುಣೆ ಮತ್ತು ಸಹಾಯ ತೋರುವುದು.',
        },
        examFact: {
          en: 'Questions frequently ask to match Vachanakaras with their Ankitanama and explain the moral of a quoted Vachana.',
          kn: 'ವಚನಕಾರರು ಮತ್ತು ಅವರ ಅಂಕಿತನಾಮಗಳನ್ನು ಹೊಂದಿಸಿ ಬರೆಯುವುದು ಪರೀಕ್ಷೆಯಲ್ಲಿ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಯಾಗಿದೆ.',
        },
      }),
    ],
  },
  {
    key: 'english_second',
    classLevel: 8,
    title: { en: 'Second Language English', kn: 'ದ್ವಿತೀಯ ಭಾಷೆ ಇಂಗ್ಲಿಷ್' },
    textbookName: { en: 'English Reader — Class 8 (Second Language)', kn: 'ಇಂಗ್ಲಿಷ್ ರೀಡರ್ — 8ನೇ ತರಗತಿ (ದ್ವಿತೀಯ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c8_eng_1',
        number: 1,
        classLevel: 8,
        subjectKey: 'english_second',
        part: 'Prose & Poem 1',
        title: { en: 'A Heavenly Parasol & Beauty', kn: 'ಎ ಹೆವೆನ್ಲಿ ಪ್ಯಾರಸೋಲ್ ಮತ್ತು ಬ್ಯೂಟಿ' },
        focusTopic: {
          en: 'generosity and gratitude in the Kashmiri folktale of Lalitaditya and the poem "Beauty" by E-Yeh-Shure',
          kn: 'ದಾನಶೀಲತೆ ಮತ್ತು ಕೃತಜ್ಞತೆಯ ಕಥೆ "ಎ ಹೆವೆನ್ಲಿ ಪ್ಯಾರಸೋಲ್" ಹಾಗೂ "ಬ್ಯೂಟಿ" ಕವಿತೆಯ ಸಾರಾಂಶ',
        },
        keyTerm1: {
          term: { en: 'Selfless Generosity', kn: 'ನಿಸ್ವಾರ್ಥ ದಾನಗುಣ' },
          meaning: {
            en: 'Giving freely to someone in need without expecting any reward in return.',
            kn: 'ಯಾವುದೇ ಪ್ರತಿಫಲವನ್ನು ನಿರೀಕ್ಷಿಸದೆ ಅಗತ್ಯವಿರುವವರಿಗೆ ಸಹಾಯ ಮಾಡುವುದು.',
          },
        },
        keyTerm2: {
          term: { en: 'Parts of Speech & Synonyms', kn: 'ಶಬ್ದಜಾತಿ ಮತ್ತು ಸಮನಾರ್ಥಕ ಪದಗಳು' },
          meaning: {
            en: 'Identifying nouns, adjectives, verbs, and contextual synonyms used in the lesson.',
            kn: 'ಪಾಠದಲ್ಲಿರುವ ನಾಮಪದ, ವಿಶೇಷಣ, ಕ್ರಿಯಾಪದ ಮತ್ತು ಸಮನಾರ್ಥಕ ಪದಗಳನ್ನು ಗುರುತಿಸುವುದು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Seeing beauty in everyday kindness, morning sunlight, and honest hard work.',
          kn: 'ದೈನಂದಿನ ದಯೆ, ಬೆಳಗಿನ ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ಪ್ರಾಮಾಣಿಕ ಶ್ರಮದಲ್ಲಿ ಸೌಂದರ್ಯವನ್ನು ಕಾಣುವುದು.',
        },
        examFact: {
          en: 'Remember the 3 places where the poet finds beauty: sunlight/trees, quiet night, and in yourself (good deeds and happy thoughts).',
          kn: 'ಕವಯಿತ್ರಿ ಸೌಂದರ್ಯವನ್ನು ಕಾಣುವ ಮೂರು ಹಂತಗಳನ್ನು (ಬೆಳಗು, ರಾತ್ರಿ, ಮತ್ತು ನಮ್ಮ ಒಳ್ಳೆಯ ಕಾರ್ಯಗಳು) ನೆನಪಿಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c8_eng_2',
        number: 2,
        classLevel: 8,
        subjectKey: 'english_second',
        part: 'Prose & Poem 2',
        title: { en: 'The Boy Who Sold Wisdom', kn: 'ದಿ ಬಾಯ್ ಹೂ ಸೋಲ್ಡ್ ವಿಸ್‌ಡಮ್' },
        focusTopic: {
          en: 'quick wit, presence of mind, active/passive voice, and direct-indirect speech grammar',
          kn: 'ಸಮಯಪ್ರಜ್ಞೆ, ಬುದ್ಧಿವಂತಿಕೆ ಹಾಗೂ ಇಂಗ್ಲಿಷ್ ವ್ಯಾಕರಣ (Active/Passive Voice)',
        },
        keyTerm1: {
          term: { en: 'Presence of Mind', kn: 'ಸಮಯಪ್ರಜ್ಞೆ' },
          meaning: {
            en: 'The ability to remain calm and make clever, sensible decisions in unexpected situations.',
            kn: 'ಅನಿರೀಕ್ಷಿತ ಸನ್ನಿವೇಶಗಳಲ್ಲಿ ಶಾಂತವಾಗಿ ಯೋಚಿಸಿ ಬುದ್ಧಿವಂತ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಸಾಮರ್ಥ್ಯ.',
          },
        },
        keyTerm2: {
          term: { en: 'Prepositions & Articles', kn: 'ಉಪಸರ್ಗಗಳು ಮತ್ತು ಆರ್ಟಿಕಲ್ಸ್' },
          meaning: {
            en: 'Accurate usage of a, an, the and spatial/time prepositions (in, on, at, under, beside).',
            kn: 'a, an, the ಮತ್ತು ಸ್ಥಳ/ಸಮಯ ಸೂಚಿಸುವ ಪದಗಳ ನಿಖರ ಬಳಕೆ.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Using polite English dialogues and clear sentences when writing formal leave letters to a headmaster.',
          kn: 'ಮುಖ್ಯೋಪಾಧ್ಯಾಯರಿಗೆ ರಜಾ ಪತ್ರ ಬರೆಯುವಾಗ ಸ್ಪಷ್ಟ ಇಂಗ್ಲಿಷ್ ವಾಕ್ಯಗಳನ್ನು ಬಳಸುವುದು.',
        },
        examFact: {
          en: 'Practise transforming affirmative sentences into interrogatives and negatives for 1-mark grammar questions.',
          kn: '1 ಅಂಕದ ವ್ಯಾಕರಣ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸಕಾರಾತ್ಮಕ ವಾಕ್ಯಗಳನ್ನು ಪ್ರಶ್ನಾರ್ಥಕ ಮತ್ತು ನಕಾರಾತ್ಮಕ ರೂಪಕ್ಕೆ ಬದಲಾಯಿಸುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
        },
      }),
    ],
  },
  {
    key: 'hindi_third',
    classLevel: 8,
    title: { en: 'Third Language Hindi', kn: 'ತೃತೀಯ ಭಾಷೆ ಹಿಂದಿ (ಹಿಂದಿ ವಲ್ಲರಿ)' },
    textbookName: { en: 'Hindi Vallari — Class 8 (Third Language)', kn: 'ಹಿಂದಿ ವಲ್ಲರಿ — 8ನೇ ತರಗತಿ (ತೃತೀಯ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c8_hin_1',
        number: 1,
        classLevel: 8,
        subjectKey: 'hindi_third',
        part: 'पद्य (Poem 1)',
        title: { en: 'Prarthana (प्रार्थना)', kn: 'ಪ್ರಾರ್ಥನಾ (प्रार्थना)' },
        focusTopic: {
          en: 'morning prayer for truth, knowledge, compassion, and unity; Hindi Varnamala, Vilom Shabd, and Paryayvachi Shabd',
          kn: 'ಸತ್ಯ, ಜ್ಞಾನ, ಕರುಣೆ ಮತ್ತು ಏಕತೆಗಾಗಿ ಪ್ರಾರ್ಥನೆ; ಹಿಂದಿ ವಿರುದ್ಧಾರ್ಥಕ ಮತ್ತು ಸಮನಾರ್ಥಕ ಪದಗಳು',
        },
        keyTerm1: {
          term: { en: 'विलोम शब्द (Antonyms)', kn: 'ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳು (विलोम शब्द)' },
          meaning: {
            en: 'Opposite-meaning pairs such as सत्य × असत्य (truth × falsehood), ज्ञान × अज्ञान (knowledge × ignorance).',
            kn: 'ಸತ್ಯ × ಅಸತ್ಯ, ಜ್ಞಾನ × ಅಜ್ಞಾನ ಮುಂತಾದ ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳು.',
          },
        },
        keyTerm2: {
          term: { en: 'पर्यायवाची शब्द (Synonyms)', kn: 'ಸಮನಾರ್ಥಕ ಪದಗಳು (पर्यायवाची)' },
          meaning: {
            en: 'Words with similar meanings, such as जल – पानी, नीर; सूर्य – रवि, दिनकर.',
            kn: 'ಜಲ – ಪಾನಿ, ನೀರ್; ಸೂರ್ಯ – ರವಿ, ದಿನಕರ್ ಮುಂತಾದ ಸಮನಾರ್ಥಕ ಪದಗಳು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Reciting morning school prayer and greeting teachers politely in Hindi.',
          kn: 'ಶಾಲೆಯ ಬೆಳಗಿನ ಪ್ರಾರ್ಥನೆ ಹಾಗೂ ಶಿಕ್ಷಕರಿಗೆ ಗೌರವಪೂರ್ವಕ ನಮಸ್ಕಾರ.',
        },
        examFact: {
          en: 'Memorise the 4-line poem completion (पद्य पूर्ण कीजिए) which carries 4 marks in Class 8 Hindi.',
          kn: '8ನೇ ತರಗತಿ ಹಿಂದಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ 4 ಅಂಕಗಳ "ಪದ್ಯ ಪೂರ್ಣ ಕೀಜಿಯೇ" ಪ್ರಶ್ನೆಗೆ ಪದ್ಯವನ್ನು ಕಂಠಪಾಠ ಮಾಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c8_hin_2',
        number: 2,
        classLevel: 8,
        subjectKey: 'hindi_third',
        part: 'गद्य (Prose 2)',
        title: { en: 'Mirch-Masala (मिर्च-मसाला)', kn: 'ಮಿರ್ಚ್-ಮಸಾಲಾ (मिर्च-मसाला)' },
        focusTopic: {
          en: 'how rumours exaggerate small incidents when passed from person to person, and Hindi Ling/Vachan grammar',
          kn: 'ವದಂತಿಗಳು ಒಬ್ಬರಿಂದ ಒಬ್ಬರಿಗೆ ಹರಡುವಾಗ ಹೇಗೆ ದೊಡ್ಡದಾಗುತ್ತವೆ ಎಂಬ ಕಥೆ ಹಾಗೂ ಲಿಂಗ-ವಚನ ವ್ಯಾಕರಣ',
        },
        keyTerm1: {
          term: { en: 'अफवाह (Rumour Caution)', kn: 'ವದಂತಿಗಳಿಂದ ಎಚ್ಚರ' },
          meaning: {
            en: 'Verifying facts before repeating hearsay prevents panic and misunderstanding.',
            kn: 'ಕೇಳಿದ ಮಾತನ್ನು ಪರಿಶೀಲಿಸದೆ ಹರಡುವುದರಿಂದ ತಪ್ಪು ತಿಳುವಳಿಕೆ ಉಂಟಾಗುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'वचन बदलिए (Singular/Plural)', kn: 'ವಚನ ಬದಲಿಸಿ (एकवचन–बहुवचन)' },
          meaning: {
            en: 'Changing nouns cleanly from singular to plural (कथा → कथाएँ, बात → बातें).',
            kn: 'ಏಕವಚನದಿಂದ ಬಹುವಚನಕ್ಕೆ ಬದಲಾಯಿಸುವ ನಿಯಮಗಳು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Verifying school holiday notices officially instead of trusting forwarded gossip.',
          kn: 'ಗಾಳಿಸುದ್ದಿಯನ್ನು ನಂಬದೆ ಶಾಲೆಯ ಅಧಿಕೃತ ಪ್ರಕಟಣೆಯನ್ನು ಪರಿಶೀಲಿಸುವುದು.',
        },
        examFact: {
          en: 'Be prepared for "किसने किससे कहा?" (Who said to whom?) questions from this story.',
          kn: 'ಈ ಕಥೆಯಿಂದ "ಯಾರು ಯಾರಿಗೆ ಹೇಳಿದರು?" (किसने किससे कहा) ಪ್ರಶ್ನೆಗಳನ್ನು ಪರೀಕ್ಷೆಯಲ್ಲಿ ಕೇಳಲಾಗುತ್ತದೆ.',
        },
      }),
    ],
  },
];
