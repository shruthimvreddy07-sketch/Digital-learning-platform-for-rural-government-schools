import { SubjectInfo } from '../types/syllabus';
import { buildChapterData } from './contentBuilder';

export const CLASS_9_SUBJECTS: SubjectInfo[] = [
  {
    key: 'mathematics',
    classLevel: 9,
    title: { en: 'Mathematics', kn: 'ಗಣಿತ' },
    textbookName: { en: 'Mathematics (Part 1 & Part 2) — Class 9', kn: 'ಗಣಿತ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 9ನೇ ತರಗತಿ' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c9_math_1',
        number: 1,
        classLevel: 9,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Number Systems', kn: 'ಸಂಖ್ಯಾ ಪದ್ಧತಿ' },
        focusTopic: {
          en: 'rational and irrational numbers, real numbers, decimal expansions, rationalising denominators, and laws of exponents',
          kn: 'ಭಾಗಲಬ್ಧ ಮತ್ತು ಅಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಗಳು, ವಾಸ್ತವ ಸಂಖ್ಯೆಗಳು, ದಶಮಾಂಶ ವಿಸ್ತರಣೆ, ಛೇದವನ್ನು ಅಕರಣೀಕರಿಸುವುದು ಮತ್ತು ಘಾತಾಂಕ ನಿಯಮಗಳು',
        },
        keyTerm1: {
          term: { en: 'Irrational Number', kn: 'ಅಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ' },
          meaning: {
            en: 'A number whose decimal expansion is non-terminating and non-recurring (e.g., √2, √3, π) and cannot be written as p/q.',
            kn: 'p/q ರೂಪದಲ್ಲಿ ಬರೆಯಲಾಗದ, ಅಂತ್ಯಗೊಳ್ಳದ ಮತ್ತು ಆವರ್ತವಾಗದ ದಶಮಾಂಶ ವಿಸ್ತರಣೆ ಹೊಂದಿರುವ ಸಂಖ್ಯೆ (ಉದಾ: √2, √3, π).',
          },
        },
        keyTerm2: {
          term: { en: 'Rationalising the Denominator', kn: 'ಛೇದವನ್ನು ಅಕರಣೀಕರಿಸುವುದು' },
          meaning: {
            en: 'Multiplying numerator and denominator by the conjugate surd (e.g., √a − √b) to remove radicals from the denominator.',
            kn: 'ಛೇದದಲ್ಲಿರುವ ವರ್ಗಮೂಲ ಚಿಹ್ನೆಯನ್ನು ತೆಗೆದುಹಾಕಲು ಅನುಬದ್ಧ ಕರಣಿಯಿಂದ ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಗುಣಿಸುವುದು.',
          },
        },
        formula: {
          title: { en: 'Laws of Real Exponents', kn: 'ಘಾತಾಂಕಗಳ ನಿಯಮಗಳು' },
          expression: 'aᵖ · aᑫ = aᵖ⁺ᑫ  |  (aᵖ)ᑫ = aᵖᑫ  |  a⁻ⁿ = 1 / aⁿ',
          usage: {
            en: 'Evaluates fractional exponents such as 64^(1/2) = 8 and 125^(1/3) = 5.',
            kn: '64^(1/2) = 8 ಮತ್ತು 125^(1/3) = 5 ನಂತಹ ಭಿನ್ನರಾಶಿ ಘಾತಾಂಕಗಳನ್ನು ಲೆಕ್ಕಹಾಕಲು.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Measuring diagonal length √2 metres of a 1 m × 1 m square tile using Pythagoras theorem.',
          kn: '1 ಮೀ × 1 ಮೀ ಚೌಕಾಕಾರದ ಟೈಲ್‌ನ ಕರ್ಣದ ಉದ್ದ √2 ಮೀಟರ್ ಅನ್ನು ಪೈಥಾಗೊರಸ್ ಪ್ರಮೇಯದಿಂದ ಅಳೆಯುವುದು.',
        },
        examFact: {
          en: 'Every rational number has either a terminating decimal expansion or a non-terminating recurring decimal expansion.',
          kn: 'ಪ್ರತಿಯೊಂದು ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಯೂ ಅಂತ್ಯಗೊಳ್ಳುವ ಅಥವಾ ಆವರ್ತ ದಶಮಾಂಶ ವಿಸ್ತರಣೆಯನ್ನು ಹೊಂದಿರುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c9_math_2',
        number: 2,
        classLevel: 9,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Polynomials', kn: 'ಬಹುಪದೋಕ್ತಿಗಳು' },
        focusTopic: {
          en: 'degree of polynomials, zeroes of a polynomial, Remainder Theorem, Factor Theorem, and algebraic identities',
          kn: 'ಬಹುಪದೋಕ್ತಿಯ ಮಹತ್ತಮ ಘಾತ (ಡಿಗ್ರಿ), ಶೂನ್ಯತೆಗಳು, ಶೇಷ ಪ್ರಮೇಯ, ಅಪವರ್ತನ ಪ್ರಮೇಯ ಮತ್ತು ನಿತ್ಯಸಮೀಕರಣಗಳು',
        },
        keyTerm1: {
          term: { en: 'Zero of a Polynomial', kn: 'ಬಹುಪದೋಕ್ತಿಯ ಶೂನ್ಯತೆ' },
          meaning: {
            en: 'A real number c such that p(c) = 0. For linear polynomial ax + b, the zero is −b/a.',
            kn: 'p(c) = 0 ಆಗುವಂತೆ ಇರುವ ವಾಸ್ತವ ಸಂಖ್ಯೆ c. ರೇಖಾತ್ಮಕ ಬಹುಪದೋಕ್ತಿ ax + b ಗೆ ಶೂನ್ಯತೆ −b/a ಆಗಿರುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Factor Theorem', kn: 'ಅಪವರ್ತನ ಪ್ರಮೇಯ' },
          meaning: {
            en: 'If p(x) is a polynomial of degree n ≥ 1, then (x − a) is a factor of p(x) if and only if p(a) = 0.',
            kn: 'p(a) = 0 ಆದರೆ ಮಾತ್ರ (x − a) ಎಂಬುದು p(x) ನ ಒಂದು ಅಪವರ್ತನವಾಗಿರುತ್ತದೆ.',
          },
        },
        formula: {
          title: { en: 'Cubic & Trinomial Identities', kn: 'ಘನ ನಿತ್ಯಸಮೀಕರಣಗಳು' },
          expression: '(x+y+z)² = x²+y²+z²+2xy+2yz+2zx  |  x³+y³+z³−3xyz = (x+y+z)(x²+y²+z²−xy−yz−zx)',
          usage: {
            en: 'When x + y + z = 0, then x³ + y³ + z³ = 3xyz (frequently tested in Class 9 board-style papers).',
            kn: 'x + y + z = 0 ಆದಾಗ x³ + y³ + z³ = 3xyz ಆಗುತ್ತದೆ (9ನೇ ತರಗತಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಅತಿ ಮುಖ್ಯ).',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Modelling parabolic trajectories of thrown balls or rectangular garden dimensions using quadratic polynomials.',
          kn: 'ಎಸೆದ ಚೆಂಡಿನ ಪಥ ಅಥವಾ ಆಯತಾಕಾರದ ತೋಟದ ಅಳತೆಗಳನ್ನು ವರ್ಗ ಬಹುಪದೋಕ್ತಿಗಳಿಂದ ನಿರೂಪಿಸುವುದು.',
        },
        examFact: {
          en: 'The degree of a non-zero constant polynomial is 0, while the degree of the zero polynomial is not defined.',
          kn: 'ಶೂನ್ಯವಲ್ಲದ ಸ್ಥಿರ ಬಹುಪದೋಕ್ತಿಯ ಡಿಗ್ರಿ 0, ಆದರೆ ಶೂನ್ಯ ಬಹುಪದೋಕ್ತಿಯ ಡಿಗ್ರಿ ವ್ಯಾಖ್ಯಾನಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
        },
      }),
      buildChapterData({
        id: 'c9_math_3',
        number: 3,
        classLevel: 9,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Coordinate Geometry', kn: 'ನಿರ್ದೇಶಾಂಕ ರೇಖಾಗಣಿತ' },
        focusTopic: {
          en: 'Cartesian plane, x-axis, y-axis, origin (0,0), four quadrants, abscissa, ordinate, and plotting points',
          kn: 'ಕಾರ್ಟೀಸಿಯನ್ ಸಮತಲ, x-ಅಕ್ಷ, y-ಅಕ್ಷ, ಮೂಲಬಿಂದು (0,0), ನಾಲ್ಕು ಚತುರ್ಥಕಗಳು, ಕ್ಷಿತಿಜ ಮತ್ತು ಲಂಬ ದೂರಗಳು',
        },
        keyTerm1: {
          term: { en: 'Abscissa & Ordinate', kn: 'x-ನಿರ್ದೇಶಾಂಕ ಮತ್ತು y-ನಿರ್ದೇಶಾಂಕ' },
          meaning: {
            en: 'In ordered pair (x, y), x (distance from y-axis) is the abscissa and y (distance from x-axis) is the ordinate.',
            kn: '(x, y) ಕ್ರಮಯುಗ್ಮದಲ್ಲಿ x (y-ಅಕ್ಷದಿಂದ ದೂರ) ಮತ್ತು y (x-ಅಕ್ಷದಿಂದ ದೂರ) ನಿರ್ದೇಶಾಂಕಗಳಾಗಿವೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Four Quadrants', kn: 'ನಾಲ್ಕು ಚತುರ್ಥಕಗಳು' },
          meaning: {
            en: 'Quadrant I (+,+), Quadrant II (−,+), Quadrant III (−,−), Quadrant IV (+,−).',
            kn: 'ಚತುರ್ಥಕ I (+,+), II (−,+), III (−,−), IV (+,−).',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Locating a seat in an auditorium by row and column number, or mapping grid coordinates on land surveys.',
          kn: 'ಸಭಾಂಗಣದಲ್ಲಿ ಆಸನದ ಸಾಲು-ಕಂಬ ಸಂಖ್ಯೆ ಗುರುತಿಸುವುದು ಅಥವಾ ಭೂ ನಕ್ಷೆಯ ಗ್ರಿಡ್ ಸ್ಥಾನ.',
        },
        examFact: {
          en: 'Any point on the x-axis has coordinates (x, 0), and any point on the y-axis has coordinates (0, y).',
          kn: 'x-ಅಕ್ಷದ ಮೇಲಿನ ಯಾವುದೇ ಬಿಂದುವಿನ ನಿರ್ದೇಶಾಂಕ (x, 0) ಮತ್ತು y-ಅಕ್ಷದ ಮೇಲಿನದು (0, y) ಆಗಿರುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c9_math_4',
        number: 4,
        classLevel: 9,
        subjectKey: 'mathematics',
        part: 'Part 1',
        title: { en: 'Lines and Angles', kn: 'ರೇಖೆಗಳು ಮತ್ತು ಕೋನಗಳು' },
        focusTopic: {
          en: 'linear pair axiom, vertically opposite angles, transversal across parallel lines, and angle sum property of triangles',
          kn: 'ರೇಖಾತ್ಮಕ ಜೋಡಿ ಸ್ವಯಂಸಿದ್ಧ, ಶೃಂಗಾಭಿಮುಖ ಕೋನಗಳು, ಸಮಾಂತರ ರೇಖೆಗಳ ಛೇದಕ ಮತ್ತು ತ್ರಿಭುಜದ ಕೋನಗಳ ಮೊತ್ತ 180°',
        },
        keyTerm1: {
          term: { en: 'Linear Pair of Angles', kn: 'ಕೋನಗಳ ರೇಖಾತ್ಮಕ ಜೋಡಿ' },
          meaning: {
            en: 'If a ray stands on a line, the sum of the two adjacent angles formed is 180°.',
            kn: 'ಒಂದು ಸರಳರೇಖೆಯ ಮೇಲೆ ಒಂದು ಕಿರಣ ನಿಂತಾಗ ಉಂಟಾಗುವ ಪಾರ್ಶ್ವ ಕೋನಗಳ ಮೊತ್ತ 180° ಆಗಿರುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Corresponding & Alternate Interior Angles', kn: 'ಅನುರೂಪ ಮತ್ತು ಪರ್ಯಾಯ ಅಂತಃ ಕೋನಗಳು' },
          meaning: {
            en: 'When a transversal intersects two parallel lines, pairs of corresponding angles and alternate interior angles are equal.',
            kn: 'ಎರಡು ಸಮಾಂತರ ರೇಖೆಗಳನ್ನು ಒಂದು ಛೇದಕ ಕತ್ತರಿಸಿದಾಗ ಅನುರೂಪ ಮತ್ತು ಪರ್ಯಾಯ ಅಂತಃ ಕೋನಗಳು ಸಮನಾಗಿರುತ್ತವೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Railway tracks (parallel lines) crossed by railway crossing gates (transversals).',
          kn: 'ರೈಲು ಹಳಿಗಳು (ಸಮಾಂತರ ರೇಖೆಗಳು) ಮತ್ತು ಕ್ರಾಸಿಂಗ್ ಗೇಟ್‌ಗಳು ಉಂಟುಮಾಡುವ ಕೋನಗಳು.',
        },
        examFact: {
          en: 'Theorem: The sum of the three interior angles of a triangle is 180° (often asked as a 3-mark proof).',
          kn: 'ಪ್ರಮೇಯ: ಒಂದು ತ್ರಿಭುಜದ ಮೂರು ಒಳಕೋನಗಳ ಮೊತ್ತ 180° ಆಗಿರುತ್ತದೆ (3 ಅಂಕದ ಮುಖ್ಯ ಸಾಧನೆ).',
        },
      }),
      buildChapterData({
        id: 'c9_math_5',
        number: 5,
        classLevel: 9,
        subjectKey: 'mathematics',
        part: 'Part 2',
        title: { en: 'Triangles', kn: 'ತ್ರಿಭುಜಗಳು' },
        focusTopic: {
          en: 'congruence of triangles (SAS, ASA, AAS, SSS, RHS), properties of isosceles triangles, and triangle inequalities',
          kn: 'ತ್ರಿಭುಜಗಳ ಸರ್ವಸಮತೆ (SAS, ASA, SSS, RHS), ಸಮದ್ವಿಬಾಹು ತ್ರಿಭುಜದ ಗುಣಗಳು ಮತ್ತು ಅಸಮಾನತೆಗಳು',
        },
        keyTerm1: {
          term: { en: 'Congruent Triangles', kn: 'ಸರ್ವಸಮ ತ್ರಿಭುಜಗಳು' },
          meaning: {
            en: 'Two triangles having exact same shape and size; corresponding sides and angles are equal (CPCT).',
            kn: 'ಒಂದೇ ಆಕಾರ ಮತ್ತು ಅಳತೆಯನ್ನು ಹೊಂದಿರುವ ತ್ರಿಭುಜಗಳು; ಅನುರೂಪ ಬಾಹುಗಳು ಮತ್ತು ಕೋನಗಳು ಸಮನಾಗಿರುತ್ತವೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Isosceles Triangle Theorem', kn: 'ಸಮದ್ವಿಬಾಹು ತ್ರಿಭುಜ ಪ್ರಮೇಯ' },
          meaning: {
            en: 'Angles opposite to equal sides of an isosceles triangle are equal (and conversely, sides opposite equal angles are equal).',
            kn: 'ಸಮದ್ವಿಬಾಹು ತ್ರಿಭುಜದಲ್ಲಿ ಸಮನಾದ ಬಾಹುಗಳಿಗೆ ಅಭಿಮುಖವಾಗಿರುವ ಕೋನಗಳು ಸಮನಾಗಿರುತ್ತವೆ.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Triangular roof trusses in rural houses and bridge girders providing rigid structural strength.',
          kn: 'ಮನೆಗಳ ತ್ರಿಕೋನಾಕಾರದ ಛಾವಣಿ ರಚನೆ ಮತ್ತು ಸೇತುವೆಗಳ ಕಮಾನುಗಳು.',
        },
        examFact: {
          en: 'The sum of any two sides of a triangle is always strictly greater than the third side.',
          kn: 'ತ್ರಿಭುಜದ ಯಾವುದೇ ಎರಡು ಬಾಹುಗಳ ಮೊತ್ತವು ಮೂರನೇ ಬಾಹುವಿಗಿಂತ ಯಾವಾಗಲೂ ಹೆಚ್ಚಾಗಿರುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c9_math_6',
        number: 6,
        classLevel: 9,
        subjectKey: 'mathematics',
        part: 'Part 2',
        title: { en: 'Heron’s Formula & Surface Areas', kn: 'ಹೆರಾನ್ ಸೂತ್ರ ಮತ್ತು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣಗಳು' },
        focusTopic: {
          en: 'area of triangles using Heron’s formula, and surface areas & volumes of cone, sphere, and hemisphere',
          kn: 'ಹೆರಾನ್ ಸೂತ್ರದಿಂದ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಹಾಗೂ ಶಂಕು, ಗೋಳ ಮತ್ತು ಅರ್ಧಗೋಳದ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಘನಫಲ',
        },
        keyTerm1: {
          term: { en: 'Semi-perimeter (s)', kn: 'ಅರ್ಧ ಸುತ್ತಳತೆ (s)' },
          meaning: {
            en: 'Half the perimeter of a triangle with sides a, b, c: s = (a + b + c) / 2.',
            kn: 'a, b, c ಬಾಹುಗಳಿರುವ ತ್ರಿಭುಜದ ಸುತ್ತಳತೆಯ ಅರ್ಧ: s = (a + b + c) / 2.',
          },
        },
        keyTerm2: {
          term: { en: 'Slant Height of Cone (l)', kn: 'ಶಂಕುವಿನ ಓರೆ ಎತ್ತರ (l)' },
          meaning: {
            en: 'Distance from vertex to rim of circular base: l = √(r² + h²).',
            kn: 'ಶಂಕುವಿನ ಶೃಂಗದಿಂದ ಪಾದದ ಪರಿಧಿಗಿರುವ ದೂರ: l = √(r² + h²).',
          },
        },
        formula: {
          title: { en: 'Heron’s Formula', kn: 'ಹೆರಾನ್ ಸೂತ್ರ' },
          expression: 'Area = √[s(s − a)(s − b)(s − c)]  |  Cone V = (1/3)πr²h',
          usage: {
            en: 'Finds the exact area of any scalene triangle or irregular triangular plot without knowing its altitude.',
            kn: 'ಎತ್ತರ ತಿಳಿಯದಿದ್ದರೂ ಮೂರು ಬಾಹುಗಳ ಅಳತೆಯಿಂದ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಲು.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Measuring the area of an irregularly shaped triangular agricultural field using a tape measure.',
          kn: 'ತ್ರಿಕೋನಾಕಾರದ ಜಮೀನಿನ ಮೂರು ಬಾಹುಗಳನ್ನು ಅಳೆದು ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯುವುದು.',
        },
        examFact: {
          en: 'Total surface area of a solid hemisphere is 3πr², whereas its curved surface area is 2πr².',
          kn: 'ಘನ ಅರ್ಧಗೋಳದ ಪೂರ್ಣ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ 3πr² ಮತ್ತು ವಕ್ರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ 2πr² ಆಗಿರುತ್ತದೆ.',
        },
      }),
    ],
  },
  {
    key: 'science',
    classLevel: 9,
    title: { en: 'Science', kn: 'ವಿಜ್ಞಾನ' },
    textbookName: { en: 'Science (Part 1 & Part 2) — Class 9', kn: 'ವಿಜ್ಞಾನ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 9ನೇ ತರಗತಿ' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c9_sci_1',
        number: 1,
        classLevel: 9,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Matter in Our Surroundings', kn: 'ನಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ದ್ರವ್ಯಗಳು' },
        focusTopic: {
          en: 'particulate nature of matter, states of matter (solid, liquid, gas), latent heat, sublimation, and evaporation cooling',
          kn: 'ದ್ರವ್ಯದ ಕಣಗಳ ಸ್ವರೂಪ, ದ್ರವ್ಯದ ಸ್ಥಿತಿಗಳು, ಗುಪ್ತೋಷ್ಣ, ಉತ್ಪತನ ಮತ್ತು ಆವಿಯಾಗುವಿಕೆಯಿಂದ ತಂಪಾಗುವಿಕೆ',
        },
        keyTerm1: {
          term: { en: 'Latent Heat of Vaporisation', kn: 'ಆವಿಯಾಗುವಿಕೆಯ ಗುಪ್ತೋಷ್ಣ' },
          meaning: {
            en: 'Heat energy required to change 1 kg of a liquid to gas at atmospheric pressure at its boiling point without temperature rise.',
            kn: 'ಉಷ್ಣತೆಯಲ್ಲಿ ಬದಲಾವಣೆಯಾಗದೆ 1 ಕೆ.ಜಿ ದ್ರವವನ್ನು ಅದರ ಕುದಿಯುವ ಬಿಂದುವಿನಲ್ಲಿ ಅನಿಲವಾಗಿ ಪರಿವರ್ತಿಸಲು ಬೇಕಾದ ಉಷ್ಣಶಕ್ತಿ.',
          },
        },
        keyTerm2: {
          term: { en: 'Sublimation', kn: 'ಉತ್ಪತನ' },
          meaning: {
            en: 'Direct change of state from solid to gas without passing through the liquid state (e.g., camphor, naphthalene).',
            kn: 'ಘನ ಸ್ಥಿತಿಯಿಂದ ದ್ರವ ಸ್ಥಿತಿಗೆ ಬಾರದೆ ನೇರವಾಗಿ ಅನಿಲ ಸ್ಥಿತಿಗೆ ಬದಲಾಗುವ ಪ್ರಕ್ರಿಯೆ (ಉದಾ: ಕರ್ಪೂರ).',
          },
        },
        formula: {
          title: { en: 'Kelvin–Celsius Conversion', kn: 'ಕೆಲ್ವಿನ್–ಸೆಲ್ಸಿಯಸ್ ಪರಿವರ್ತನೆ' },
          expression: 'K = °C + 273.15  (≈ °C + 273)',
          usage: {
            en: 'Converts SI temperature (Kelvin) to Celsius and back.',
            kn: 'ಸೆಲ್ಸಿಯಸ್ ತಾಪಮಾನವನ್ನು SI ಏಕಮಾನವಾದ ಕೆಲ್ವಿನ್‌ಗೆ ಪರಿವರ್ತಿಸಲು.',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'Earthen pots (matka) keeping drinking water cool in summer because water evaporates through tiny pores.',
          kn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಮಣ್ಣಿನ ಮಡಕೆಯ ರಂಧ್ರಗಳ ಮೂಲಕ ನೀರು ಆವಿಯಾಗಿ ಮಡಕೆಯಲ್ಲಿರುವ ನೀರು ತಂಪಾಗುವುದು.',
        },
        examFact: {
          en: 'Rate of evaporation increases with surface area, temperature, and wind speed, and decreases with humidity.',
          kn: 'ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ, ತಾಪ ಮತ್ತು ಗಾಳಿಯ ವೇಗ ಹೆಚ್ಚಾದಂತೆ ಆವಿಯಾಗುವಿಕೆ ದರ ಹೆಚ್ಚಾಗುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c9_sci_2',
        number: 2,
        classLevel: 9,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'Atoms and Molecules', kn: 'ಪರಮಾಣುಗಳು ಮತ್ತು ಅಣುಗಳು' },
        focusTopic: {
          en: 'laws of chemical combination, Dalton’s atomic theory, atomic mass, chemical formulae, and mole concept',
          kn: 'ರಾಸಾಯನಿಕ ಸಂಯೋಜನೆಯ ನಿಯಮಗಳು, ಡಾಲ್ಟನ್ ಪರಮಾಣು ಸಿದ್ಧಾಂತ, ಪರಮಾಣು ರಾಶಿ, ರಾಸಾಯನಿಕ ಸೂತ್ರಗಳು ಮತ್ತು ಮೋಲ್ ಪರಿಕಲ್ಪನೆ',
        },
        keyTerm1: {
          term: { en: 'Law of Conservation of Mass', kn: 'ರಾಶಿ ಸಂರಕ್ಷಣಾ ನಿಯಮ' },
          meaning: {
            en: 'Mass can neither be created nor destroyed in a chemical reaction (Lavoisier).',
            kn: 'ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಯಲ್ಲಿ ದ್ರವ್ಯರಾಶಿಯನ್ನು ಸೃಷ್ಟಿಸಲೂ ಸಾಧ್ಯವಿಲ್ಲ, ನಾಶಪಡಿಸಲೂ ಸಾಧ್ಯವಿಲ್ಲ.',
          },
        },
        keyTerm2: {
          term: { en: 'Avogadro Constant (Mole)', kn: 'ಅವೊಗಾಡ್ರೊ ಸ್ಥಿರಾಂಕ (ಮೋಲ್)' },
          meaning: {
            en: 'One mole of any species contains exactly 6.022 × 10²³ particles.',
            kn: 'ಯಾವುದೇ ಪದಾರ್ಥದ ಒಂದು ಮೋಲ್‌ನಲ್ಲಿ 6.022 × 10²³ ಕಣಗಳು ಇರುತ್ತವೆ.',
          },
        },
        formula: {
          title: { en: 'Number of Moles', kn: 'ಮೋಲ್‌ಗಳ ಸಂಖ್ಯೆ' },
          expression: 'n = Given Mass (m) / Molar Mass (M)',
          usage: {
            en: 'Converts mass in grams into chemical moles.',
            kn: 'ಗ್ರಾಂನಲ್ಲಿರುವ ರಾಶಿಯನ್ನು ಮೋಲ್‌ಗಳಿಗೆ ಪರಿವರ್ತಿಸಲು.',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'Water (H₂O) always contains hydrogen and oxygen in the fixed mass ratio 1:8, whether from a well or river.',
          kn: 'ಬಾವಿಯ ನೀರಾಗಲಿ ಅಥವಾ ನದಿಯ ನೀರಾಗಲಿ (H₂O), ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಯಾವಾಗಲೂ 1:8 ರಾಶಿ ಅನುಪಾತದಲ್ಲಿರುತ್ತವೆ.',
        },
        examFact: {
          en: 'Use valency cross-over to write formulae like Al₂O₃ (Al³⁺ and O²⁻) and Ca(OH)₂.',
          kn: 'ವೇಲೆನ್ಸಿ ಕ್ರಾಸ್-ಓವರ್ ವಿಧಾನದಿಂದ Al₂O₃ ಮತ್ತು Ca(OH)₂ ಸೂತ್ರಗಳನ್ನು ಬರೆಯುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c9_sci_3',
        number: 3,
        classLevel: 9,
        subjectKey: 'science',
        part: 'Part 1',
        title: { en: 'The Fundamental Unit of Life', kn: 'ಜೀವದ ಮೂಲ ಘಟಕ' },
        focusTopic: {
          en: 'plasma membrane osmosis (hypotonic, isotonic, hypertonic), nucleus, ER, Golgi apparatus, lysosomes, mitochondria, plastids',
          kn: 'ಪ್ಲಾಸ್ಮಾ ಪೊರೆ ಅಭಿಸರಣೆ, ಕೋಶಕೇಂದ್ರ, ಎಂಡೋಪ್ಲಾಸ್ಮಿಕ್ ರೆಟಿಕ್ಯುಲಂ, ಗಾಲ್ಗಿ ಸಂಕೀರ್ಣ, ಲೈಸೋಸೋಮ್ ಮತ್ತು ಮೈಟೋಕಾಂಡ್ರಿಯಾ',
        },
        keyTerm1: {
          term: { en: 'Osmosis', kn: 'ಅಭಿಸರಣೆ (Osmosis)' },
          meaning: {
            en: 'Movement of water molecules from a region of higher water concentration to lower water concentration through a selectively permeable membrane.',
            kn: 'ಅರೆಪಾರಗಮ್ಯ ಪೊರೆಯ ಮೂಲಕ ನೀರಿನ ಅಣುಗಳು ಹೆಚ್ಚಿನ ಸಾರತೆಯ ಪ್ರದೇಶದಿಂದ ಕಡಿಮೆ ಸಾರತೆಯ ಪ್ರದೇಶಕ್ಕೆ ಚಲಿಸುವುದು.',
          },
        },
        keyTerm2: {
          term: { en: 'Mitochondria (Powerhouse)', kn: 'ಮೈಟೋಕಾಂಡ್ರಿಯಾ (ಶಕ್ತಿಕೇಂದ್ರ)' },
          meaning: {
            en: 'Organelle that releases energy required for chemical activities in the form of ATP molecules.',
            kn: 'ಜೀವಕೋಶದ ಚಟುವಟಿಕೆಗಳಿಗೆ ಅಗತ್ಯವಾದ ಶಕ್ತಿಯನ್ನು ATP ರೂಪದಲ್ಲಿ ಬಿಡುಗಡೆ ಮಾಡುವ ಕಣದಂಗ.',
          },
        },
        diagramType: 'cell',
        everydayExample: {
          en: 'Dry raisins swelling when soaked in plain water (endosmosis) and shrinking in concentrated salt/sugar syrup.',
          kn: 'ಒಣ ದ್ರಾಕ್ಷಿಯನ್ನು ನೀರಿನಲ್ಲಿ ನೆನೆಸಿದಾಗ ಉಬ್ಬುವುದು ಮತ್ತು ಸಕ್ಕರೆ ಪಾಕದಲ್ಲಿ ಹಾಕಿದಾಗ ಕುಗ್ಗುವುದು.',
        },
        examFact: {
          en: 'Lysosomes are called "suicide bags" because they contain digestive enzymes capable of digesting worn-out cell organelles.',
          kn: 'ಲೈಸೋಸೋಮ್‌ಗಳನ್ನು ಜೀವಕೋಶದ "ಆತ್ಮಹತ್ಯಾ ಚೀಲಗಳು" ಎಂದು ಕರೆಯುತ್ತಾರೆ.',
        },
      }),
      buildChapterData({
        id: 'c9_sci_4',
        number: 4,
        classLevel: 9,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Motion', kn: 'ಚಲನೆ' },
        focusTopic: {
          en: 'distance vs displacement, speed vs velocity, acceleration, distance-time & velocity-time graphs, and three equations of motion',
          kn: 'ದೂರ ಮತ್ತು ಸ್ಥಾನಪಲ್ಲಟ, ಜವ ಮತ್ತು ವೇಗ, ವೇಗೋತ್ಕರ್ಷ, ಗ್ರಾಫ್‌ಗಳು ಮತ್ತು ಚಲನೆಯ ಮೂರು ಸಮೀಕರಣಗಳು',
        },
        keyTerm1: {
          term: { en: 'Displacement', kn: 'ಸ್ಥಾನಪಲ್ಲಟ' },
          meaning: {
            en: 'The shortest straight-line distance measured from the initial to the final position of an object (vector quantity).',
            kn: 'ವಸ್ತುವಿನ ಆರಂಭಿಕ ಮತ್ತು ಅಂತಿಮ ಸ್ಥಾನಗಳ ನಡುವಿನ ಕನಿಷ್ಠ ನೇರ ದೂರ (ಸದಿಶ ಪರಿಮಾಣ).',
          },
        },
        keyTerm2: {
          term: { en: 'Acceleration (a)', kn: 'ವೇಗೋತ್ಕರ್ಷ (a)' },
          meaning: {
            en: 'Rate of change of velocity per unit time: a = (v − u) / t (SI unit: m/s²).',
            kn: 'ಏಕಮಾನ ಕಾಲದಲ್ಲಿ ವೇಗದಲ್ಲಿ ಆಗುವ ಬದಲಾವಣೆಯ ದರ: a = (v − u) / t (SI ಏಕಮಾನ: m/s²).',
          },
        },
        formula: {
          title: { en: 'Three Equations of Motion', kn: 'ಚಲನೆಯ ಮೂರು ಸಮೀಕರಣಗಳು' },
          expression: 'v = u + at  |  s = ut + ½at²  |  v² − u² = 2as',
          usage: {
            en: 'Solves all uniform acceleration numerical problems.',
            kn: 'ಏಕರೂಪ ವೇಗೋತ್ಕರ್ಷದ ಎಲ್ಲಾ ಗಣಿತೀಯ ಲೆಕ್ಕಗಳನ್ನು ಬಿಡಿಸಲು.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'A bus starting from rest at a bus stand, accelerating smoothly along a highway, and braking at the next stop.',
          kn: 'ನಿಲ್ದಾಣದಿಂದ ಹೊರಟ ಬಸ್ ವೇಗ ಪಡೆದು ಮುಂದಿನ ನಿಲ್ದಾಣದಲ್ಲಿ ಬ್ರೇಕ್ ಹಾಕಿ ನಿಲ್ಲುವುದು.',
        },
        examFact: {
          en: 'Area under a velocity–time graph gives the total displacement (distance travelled) by the object.',
          kn: 'ವೇಗ–ಕಾಲ ನಕ್ಷೆಯ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣವು ವಸ್ತುವಿನ ಒಟ್ಟು ಸ್ಥಾನಪಲ್ಲಟವನ್ನು ನೀಡುತ್ತದೆ.',
        },
      }),
      buildChapterData({
        id: 'c9_sci_5',
        number: 5,
        classLevel: 9,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Force and Laws of Motion', kn: 'ಬಲ ಮತ್ತು ಚಲನೆಯ ನಿಯಮಗಳು' },
        focusTopic: {
          en: 'Newton’s First, Second, and Third Laws of Motion, inertia, momentum (p = mv), and conservation of momentum',
          kn: 'ನ್ಯೂಟನ್‌ನ ಚಲನೆಯ 1, 2, ಮತ್ತು 3ನೇ ನಿಯಮಗಳು, ಜಡತ್ವ, ಸಂವೇಗ (p = mv) ಮತ್ತು ಸಂವೇಗ ಸಂರಕ್ಷಣಾ ನಿಯಮ',
        },
        keyTerm1: {
          term: { en: 'Inertia (Newton’s 1st Law)', kn: 'ಜಡತ್ವ (ನ್ಯೂಟನ್‌ನ ಮೊದಲ ನಿಯಮ)' },
          meaning: {
            en: 'Natural tendency of an object to resist a change in its state of rest or uniform motion; mass measures inertia.',
            kn: 'ವಸ್ತುವು ತನ್ನ ನಿಶ್ಚಲ ಸ್ಥಿತಿ ಅಥವಾ ಏಕರೂಪ ಚಲನೆಯ ಸ್ಥಿತಿಯಲ್ಲಿನ ಬದಲಾವಣೆಯನ್ನು ವಿರೋಧಿಸುವ ಸ್ವಾಭಾವಿಕ ಗುಣ.',
          },
        },
        keyTerm2: {
          term: { en: 'Momentum (p)', kn: 'ಸಂವೇಗ (p)' },
          meaning: {
            en: 'Product of mass and velocity of a body: p = m × v (SI unit: kg·m/s).',
            kn: 'ವಸ್ತುವಿನ ದ್ರವ್ಯರಾಶಿ ಮತ್ತು ವೇಗದ ಗುಣಲಬ್ಧ: p = m × v.',
          },
        },
        formula: {
          title: { en: 'Newton’s Second Law', kn: 'ನ್ಯೂಟನ್‌ನ ಎರಡನೇ ನಿಯಮ' },
          expression: 'F = m × a   (1 N = 1 kg·m/s²)',
          usage: {
            en: 'Force equals rate of change of momentum.',
            kn: 'ಬಲವು ಸಂವೇಗ ಬದಲಾವಣೆಯ ದರಕ್ಕೆ ನೇರ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ.',
          },
        },
        diagramType: 'circuit',
        everydayExample: {
          en: 'A cricketer pulling hands backward while catching a fast ball to increase stopping time and reduce impact force.',
          kn: 'ಕ್ರಿಕೆಟ್ ಆಟಗಾರನು ವೇಗವಾಗಿ ಬರುವ ಚೆಂಡನ್ನು ಹಿಡಿಯುವಾಗ ಕೈಗಳನ್ನು ಹಿಂದಕ್ಕೆ ಎಳೆಯುವುದು.',
        },
        examFact: {
          en: 'Newton’s Third Law: To every action, there is an equal and opposite reaction acting on two different bodies.',
          kn: 'ಪ್ರತಿಯೊಂದು ಕ್ರಿಯೆಗೂ ಸಮನಾದ ಮತ್ತು ವಿರುದ್ಧ ದಿಕ್ಕಿನ ಪ್ರತಿಕ್ರಿಯೆ ಇರುತ್ತದೆ (ಇವು ಬೇರೆ ಬೇರೆ ವಸ್ತುಗಳ ಮೇಲೆ ವರ್ತಿಸುತ್ತವೆ).',
        },
      }),
      buildChapterData({
        id: 'c9_sci_6',
        number: 6,
        classLevel: 9,
        subjectKey: 'science',
        part: 'Part 2',
        title: { en: 'Gravitation & Work and Energy', kn: 'ಗುರುತ್ವ ಹಾಗೂ ಕೆಲಸ ಮತ್ತು ಶಕ್ತಿ' },
        focusTopic: {
          en: 'Universal Law of Gravitation, free fall (g = 9.8 m/s²), mass vs weight, Archimedes’ principle, kinetic & potential energy',
          kn: 'ವಿಶ್ವವ್ಯಾಪಿ ಗುರುತ್ವಾಕರ್ಷಣ ನಿಯಮ, ರಾಶಿ ಮತ್ತು ತೂಕ, ಆರ್ಕಿಮಿಡಿಸ್ ತತ್ವ, ಚಲನ ಶಕ್ತಿ ಮತ್ತು ಪ್ರಚ್ಛನ್ನ ಶಕ್ತಿ',
        },
        keyTerm1: {
          term: { en: 'Universal Law of Gravitation', kn: 'ವಿಶ್ವವ್ಯಾಪಿ ಗುರುತ್ವಾಕರ್ಷಣ ನಿಯಮ' },
          meaning: {
            en: 'Every object attracts every other object with a force proportional to product of masses and inversely to square of distance.',
            kn: 'ವಿಶ್ವದ ಪ್ರತಿಯೊಂದು ವಸ್ತುವೂ ಮತ್ತೊಂದು ವಸ್ತುವನ್ನು ಅವುಗಳ ರಾಶಿಗಳ ಗುಣಲಬ್ಧಕ್ಕೆ ನೇರ ಮತ್ತು ದೂರದ ವರ್ಗಕ್ಕೆ ವಿಲೋಮ ಅನುಪಾತದಲ್ಲಿ ಆಕರ್ಷಿಸುತ್ತದೆ.',
          },
        },
        keyTerm2: {
          term: { en: 'Kinetic & Potential Energy', kn: 'ಚಲನ ಶಕ್ತಿ ಮತ್ತು ಪ್ರಚ್ಛನ್ನ ಶಕ್ತಿ' },
          meaning: {
            en: 'Kinetic Energy = ½mv² (due to motion); Potential Energy = mgh (due to height/position).',
            kn: 'ಚಲನ ಶಕ್ತಿ = ½mv²; ಪ್ರಚ್ಛನ್ನ ಶಕ್ತಿ = mgh.',
          },
        },
        formula: {
          title: { en: 'Gravitation & Energy Formulae', kn: 'ಗುರುತ್ವ ಮತ್ತು ಶಕ್ತಿ ಸೂತ್ರಗಳು' },
          expression: 'F = G(M·m)/d²  |  KE = ½mv²  |  PE = mgh',
          usage: {
            en: '1 kWh (1 commercial unit of energy) = 3.6 × 10⁶ Joules.',
            kn: '1 ಕಿಲೋವ್ಯಾಟ್ ಗಂಟೆ (1 ಯೂನಿಟ್) = 3.6 × 10⁶ ಜೌಲ್‌ಗಳು.',
          },
        },
        diagramType: 'geometry',
        everydayExample: {
          en: 'Water stored high in a dam (potential energy) flowing down to spin turbines (kinetic energy) to generate electricity.',
          kn: 'ಅಣೆಕಟ್ಟಿನಲ್ಲಿ ಸಂಗ್ರಹವಾದ ನೀರು (ಪ್ರಚ್ಛನ್ನ ಶಕ್ತಿ) ಕೆಳಗೆ ಬಿದ್ದು ಟರ್ಬೈನ್ ತಿರುಗಿಸಿ ವಿದ್ಯುತ್ ಉತ್ಪಾದಿಸುವುದು.',
        },
        examFact: {
          en: 'Weight of an object on the Moon is 1/6th of its weight on Earth, while mass remains constant everywhere.',
          kn: 'ಚಂದ್ರನ ಮೇಲೆ ವಸ್ತುವಿನ ತೂಕವು ಭೂಮಿಯ ಮೇಲಿನ ತೂಕದ 1/6 ರಷ್ಟಿರುತ್ತದೆ, ಆದರೆ ದ್ರವ್ಯರಾಶಿ ಬದಲಾಗುವುದಿಲ್ಲ.',
        },
      }),
    ],
  },
  {
    key: 'social_science',
    classLevel: 9,
    title: { en: 'Social Science', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ' },
    textbookName: { en: 'Social Science (Part 1 & Part 2) — Class 9', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ (ಭಾಗ 1 ಮತ್ತು ಭಾಗ 2) — 9ನೇ ತರಗತಿ' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c9_soc_1',
        number: 1,
        classLevel: 9,
        subjectKey: 'social_science',
        part: 'History',
        title: { en: 'Religious Promoters and Social Reformers', kn: 'ಧರ್ಮ ಪ್ರವರ್ತಕರು ಮತ್ತು ಸಮಾಜ ಸುಧಾರಕರು' },
        focusTopic: {
          en: 'Shankaracharya (Advaita), Ramanujacharya (Vishishtadvaita), Madhvacharya (Dvaita), and Basaveshwara (Shakti Vishishtadvaita & Vachana movement)',
          kn: 'ಶಂಕರಾಚಾರ್ಯರು (ಅದ್ವೈತ), ರಾಮಾನುಜಾಚಾರ್ಯರು (ವಿಶಿಷ್ಟಾದ್ವೈತ), ಮಧ್ವಾಚಾರ್ಯರು (ದ್ವೈತ) ಮತ್ತು ಬಸವೇಶ್ವರರ ವಚನ ಚಳುವಳಿ',
        },
        keyTerm1: {
          term: { en: 'Anubhava Mantapa (Basavakalyana)', kn: 'ಅನುಭವ ಮಂಟಪ (ಬಸವಕಲ್ಯಾಣ)' },
          meaning: {
            en: 'The 12th-century spiritual and social parliament founded by Basaveshwara promoting equality regardless of caste or gender.',
            kn: 'ಜಾತಿ ಮತ್ತು ಲಿಂಗ ತಾರತಮ್ಯವಿಲ್ಲದೆ ಸಮಾನತೆ ಸಾರಲು ಬಸವೇಶ್ವರರು ಸ್ಥಾಪಿಸಿದ 12ನೇ ಶತಮಾನದ ಆಧ್ಯಾತ್ಮಿಕ ಸಂಸತ್ತು.',
          },
        },
        keyTerm2: {
          term: { en: 'Three Vedanta Philosophies', kn: 'ವೇದಾಂತದ ಮೂರು ದರ್ಶನಗಳು' },
          meaning: {
            en: 'Advaita (Shankaracharya), Vishishtadvaita (Ramanujacharya), and Dvaita (Madhvacharya, born at Pajaka near Udupi).',
            kn: 'ಅದ್ವೈತ (ಶಂಕರಾಚಾರ್ಯ), ವಿಶಿಷ್ಟಾದ್ವೈತ (ರಾಮಾನುಜಾಚಾರ್ಯ) ಮತ್ತು ದ್ವೈತ (ಉಡುಪಿಯ ಪಾಜಕದ ಮಧ್ವಾಚಾರ್ಯರು).',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Practising equality, dignity of labour (Kayaka), and community sharing (Dasoha) in school life.',
          kn: 'ಶಾಲಾ ಜೀವನದಲ್ಲಿ ಸಮಾನತೆ, ಕಾಯಕ ನಿಷ್ಠೆ ಮತ್ತು ದಾಸೋಹ ಭಾವನೆಯನ್ನು ಪಾಲಿಸುವುದು.',
        },
        examFact: {
          en: 'Madhvacharya established the Ashtamathas at Udupi and propounded Dvaita philosophy.',
          kn: 'ಮಧ್ವಾಚಾರ್ಯರು ಉಡುಪಿಯಲ್ಲಿ ಅಷ್ಟಮಠಗಳನ್ನು ಸ್ಥಾಪಿಸಿ ದ್ವೈತ ಸಿದ್ಧಾಂತವನ್ನು ಪ್ರತಿಪಾದಿಸಿದರು.',
        },
      }),
      buildChapterData({
        id: 'c9_soc_2',
        number: 2,
        classLevel: 9,
        subjectKey: 'social_science',
        part: 'History',
        title: { en: 'Vijayanagara Empire and Bahamani Kingdom', kn: 'ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ ಮತ್ತು ಬಹಮನಿ ರಾಜ್ಯ' },
        focusTopic: {
          en: 'Harihara & Bukka, Krishnadevaraya, Hampi architecture, and Bahamani rulers like Mahmud Gawan',
          kn: 'ಹರಿಹರ-ಬುಕ್ಕರು, ಶ್ರೀಕೃಷ್ಣದೇವರಾಯ, ಹಂಪಿಯ ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಮಹಮೂದ್ ಗವಾನ್ ಆಡಳಿತ',
        },
        keyTerm1: {
          term: { en: 'Krishnadevaraya (1509–1529 CE)', kn: 'ಶ್ರೀಕೃಷ್ಣದೇವರಾಯ (1509–1529)' },
          meaning: {
            en: 'Greatest ruler of Vijayanagara; patron of Ashtadiggajas, author of Amuktamalyada, and builder of Vittala & Hazara Rama temples.',
            kn: 'ವಿಜಯನಗರದ ಶ್ರೇಷ್ಠ ಚಕ್ರವರ್ತಿ; ಅಷ್ಟದಿಗ್ಗಜರ ಆಶ್ರಯದಾತ, "ಆಮುಕ್ತಮಾಲ್ಯದ" ಗ್ರಂಥದ ಕರ್ತೃ.',
          },
        },
        keyTerm2: {
          term: { en: 'Mahmud Gawan', kn: 'ಮಹಮೂದ್ ಗವಾನ್' },
          meaning: {
            en: 'Able Prime Minister of the Bahamani kingdom who built the famous Bidar Madrasa and reformed revenue administration.',
            kn: 'ಬೀದರ್‌ನಲ್ಲಿ ಪ್ರಸಿದ್ಧ ಮದರಸಾ ನಿರ್ಮಿಸಿ, ಕಂದಾಯ ವ್ಯವಸ್ಥೆಯನ್ನು ಸುಧಾರಿಸಿದ ಬಹಮನಿ ಪ್ರಧಾನಮಂತ್ರಿ.',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Hampi’s Stone Chariot and Musical Pillars standing today as a UNESCO World Heritage treasure in Karnataka.',
          kn: 'ಕರ್ನಾಟಕದ ಹಂಪಿಯಲ್ಲಿರುವ ಕಲ್ಲಿನ ರಥ ಮತ್ತು ಸಂಗೀತ ಕಂಬಗಳು ಯುನೆಸ್ಕೋ ವಿಶ್ವ ಪರಂಪರೆಯ ತಾಣವಾಗಿವೆ.',
        },
        examFact: {
          en: 'The Battle of Talikota (Rakkasa-Tangadi) took place in 1565 CE.',
          kn: 'ತಾಳಿಕೋಟೆ (ರಕ್ಕಸ-ತಂಗಡಿ) ಯುದ್ಧವು ಕ್ರಿ.ಶ. 1565ರಲ್ಲಿ ನಡೆಯಿತು.',
        },
      }),
      buildChapterData({
        id: 'c9_soc_3',
        number: 3,
        classLevel: 9,
        subjectKey: 'social_science',
        part: 'Geography',
        title: { en: 'Our State — Karnataka (Physiography & Climate)', kn: 'ನಮ್ಮ ರಾಜ್ಯ — ಕರ್ನಾಟಕ (ಪ್ರಾಕೃತಿಕ ವಿಭಾಗಗಳು ಮತ್ತು ವಾಯುಗುಣ)' },
        focusTopic: {
          en: 'location and districts of Karnataka, Coastal Plains (Karavali), Malnad, and Maidan (Northern & Southern), and four seasons',
          kn: 'ಕರ್ನಾಟಕದ ಸ್ಥಾನ-ವಿಸ್ತೀರ್ಣ, ಕರಾವಳಿ, ಮಲೆನಾಡು, ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಮೈದಾನ ಹಾಗೂ ನಾಲ್ಕು ಋತುಮಾನಗಳು',
        },
        keyTerm1: {
          term: { en: 'Three Physiographic Divisions', kn: 'ಮೂರು ಪ್ರಾಕೃತಿಕ ವಿಭಾಗಗಳು' },
          meaning: {
            en: '1) The Coastal Region (Karavali), 2) The Malnad Region (Western Ghats), and 3) The Maidan (Plateau) Region.',
            kn: '1) ಕರಾವಳಿ ಪ್ರದೇಶ, 2) ಮಲೆನಾಡು ಪ್ರದೇಶ, ಮತ್ತು 3) ಮೈದಾನ ಪ್ರದೇಶ (ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಮೈದಾನ).',
          },
        },
        keyTerm2: {
          term: { en: 'Mullayanagiri & Agumbe', kn: 'ಮುಳ್ಳಯ್ಯನಗಿರಿ ಮತ್ತು ಆಗುಂಬೆ' },
          meaning: {
            en: 'Mullayanagiri (1913 m) in Chikkamagaluru is Karnataka’s highest peak; Agumbe receives very heavy rainfall ("Cherrapunji of South India").',
            kn: 'ಚಿಕ್ಕಮಗಳೂರಿನ ಮುಳ್ಳಯ್ಯನಗಿರಿ (1913 ಮೀ) ಕರ್ನಾಟಕದ ಅತಿ ಎತ್ತರದ ಶಿಖರ; ಆಗುಂಬೆ ಅತಿ ಹೆಚ್ಚು ಮಳೆ ಪಡೆಯುವ ಪ್ರದೇಶ.',
          },
        },
        diagramType: 'map',
        everydayExample: {
          en: 'Noticing how Malnad grows coffee and arecanut in heavy monsoon rain while Northern Maidan grows jowar and cotton.',
          kn: 'ಮಲೆನಾಡಿನಲ್ಲಿ ಕಾಫಿ-ಅಡಿಕೆ ಹಾಗೂ ಉತ್ತರ ಮೈದಾನದಲ್ಲಿ ಜೋಳ-ಹತ್ತಿ ಬೆಳೆಯುವ ಭೌಗೋಳಿಕ ವ್ಯತ್ಯಾಸ.',
        },
        examFact: {
          en: 'Karnataka’s coastline stretches 320 km from Mangaluru to Karwar along the Arabian Sea.',
          kn: 'ಕರ್ನಾಟಕದ ಕರಾವಳಿಯು ಮಂಗಳೂರಿನಿಂದ ಕಾರವಾರದವರೆಗೆ 320 ಕಿ.ಮೀ ಉದ್ದವಿದೆ.',
        },
      }),
      buildChapterData({
        id: 'c9_soc_4',
        number: 4,
        classLevel: 9,
        subjectKey: 'social_science',
        part: 'Political Science',
        title: { en: 'Our Constitution', kn: 'ನಮ್ಮ ಸಂವಿಧಾನ' },
        focusTopic: {
          en: 'Drafting Committee chaired by Dr. B.R. Ambedkar, Preamble ideals, Fundamental Rights (Articles 14–32), and Fundamental Duties',
          kn: 'ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್ ಅಧ್ಯಕ್ಷತೆಯ ಕರಡು ಸಮಿತಿ, ಪ್ರಸ್ತಾವನೆ, ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ಮತ್ತು ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳು',
        },
        keyTerm1: {
          term: { en: 'Preamble of the Constitution', kn: 'ಸಂವಿಧಾನದ ಪ್ರಸ್ತಾವನೆ' },
          meaning: {
            en: 'Declares India a Sovereign, Socialist, Secular, Democratic Republic ensuring Justice, Liberty, Equality, and Fraternity.',
            kn: 'ಭಾರತವನ್ನು ಸಾರ್ವಭೌಮ, ಸಮಾಜವಾದಿ, ಜಾತ್ಯತೀತ, ಪ್ರಜಾಸತ್ತಾತ್ಮಕ ಗಣರಾಜ್ಯವೆಂದು ಘೋಷಿಸುವ ಮುನ್ನುಡಿ.',
          },
        },
        keyTerm2: {
          term: { en: 'Six Fundamental Rights', kn: 'ಆರು ಮೂಲಭೂತ ಹಕ್ಕುಗಳು' },
          meaning: {
            en: 'Right to Equality, Freedom, Against Exploitation, Freedom of Religion, Cultural & Educational Rights, Constitutional Remedies.',
            kn: 'ಸಮಾನತೆಯ ಹಕ್ಕು, ಸ್ವಾತಂತ್ರ್ಯದ ಹಕ್ಕು, ಶೋಷಣೆ ವಿರುದ್ಧದ ಹಕ್ಕು, ಧಾರ್ಮಿಕ ಸ್ವಾತಂತ್ರ್ಯ, ಸಾಂಸ್ಕೃತಿಕ-ಶೈಕ್ಷಣಿಕ ಹಕ್ಕು ಮತ್ತು ಸಂವಿಧಾನಾತ್ಮಕ ಪರಿಹಾರದ ಹಕ್ಕು.',
          },
        },
        diagramType: 'timeline',
        everydayExample: {
          en: 'Right to Education (Article 21A) guaranteeing free schooling for children aged 6 to 14.',
          kn: '6 ರಿಂದ 14 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ ಖಾತರಿಪಡಿಸುವ ಶಿಕ್ಷಣದ ಹಕ್ಕು (ವಿಧಿ 21A).',
        },
        examFact: {
          en: 'The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950.',
          kn: 'ಸಂವಿಧಾನವನ್ನು 1949 ನವೆಂಬರ್ 26ರಂದು ಅಂಗೀಕರಿಸಲಾಯಿತು ಮತ್ತು 1950 ಜನವರಿ 26ರಂದು ಜಾರಿಗೆ ತರಲಾಯಿತು.',
        },
      }),
    ],
  },
  {
    key: 'kannada_first',
    classLevel: 9,
    title: { en: 'First Language Kannada', kn: 'ಪ್ರಥಮ ಭಾಷೆ ಕನ್ನಡ (ಸಿರಿ ಕನ್ನಡ)' },
    textbookName: { en: 'Siri Kannada — Class 9 (First Language)', kn: 'ಸಿರಿ ಕನ್ನಡ — 9ನೇ ತರಗತಿ (ಪ್ರಥಮ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c9_kan_1',
        number: 1,
        classLevel: 9,
        subjectKey: 'kannada_first',
        part: 'ಗದ್ಯ (Prose)',
        title: { en: 'Kannada Moulvi (ಕನ್ನಡ ಮೌಲ್ವಿ)', kn: 'ಕನ್ನಡ ಮೌಲ್ವಿ' },
        focusTopic: {
          en: 'Gorur Ramaswamy Iyengar’s heartfelt portrayal of a rural Muslim scholar who loved Kannada literature and communal harmony',
          kn: 'ಗೊರೂರು ರಾಮಸ್ವಾಮಿ ಅಯ್ಯಂಗಾರ್ ವಿರಚಿತ ಕನ್ನಡ ಸಾಹಿತ್ಯ ಪ್ರೇಮಿ ಮೌಲ್ವಿ ಸಾಹೇಬರ ಭಾವೈಕ್ಯತೆ ಮತ್ತು ವಿದ್ವತ್ತಿನ ಚಿತ್ರಣ',
        },
        keyTerm1: {
          term: { en: 'ಭಾವೈಕ್ಯತೆ (Communal Harmony)', kn: 'ಭಾವೈಕ್ಯತೆ' },
          meaning: {
            en: 'Respecting and celebrating shared Kannada language and culture across communities.',
            kn: 'ಎಲ್ಲಾ ಸಮುದಾಯಗಳ ಜನರು ಕನ್ನಡ ಭಾಷೆ ಮತ್ತು ಸಂಸ್ಕೃತಿಯನ್ನು ಒಟ್ಟಾಗಿ ಪ್ರೀತಿಸುವುದು.',
          },
        },
        keyTerm2: {
          term: { en: 'ಗೊರೂರು ರಾಮಸ್ವಾಮಿ ಅಯ್ಯಂಗಾರ್', kn: 'ಗೊರೂರು ರಾಮಸ್ವಾಮಿ ಅಯ್ಯಂಗಾರ್' },
          meaning: {
            en: 'Pioneering Kannada writer of "Halliya Chitragalu" and "Namma Oorina Rasikaru".',
            kn: '"ಹಳ್ಳಿಯ ಚಿತ್ರಗಳು" ಮತ್ತು "ನಮ್ಮ ಊರಿನ ರಸಿಕರು" ಕೃತಿಗಳ ಖ್ಯಾತ ಲೇಖಕರು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Friends from different communities studying Kannada poetry and celebrating festivals together.',
          kn: 'ವಿವಿಧ ಸಮುದಾಯಗಳ ಸ್ನೇಹಿತರು ಒಟ್ಟಾಗಿ ಕನ್ನಡ ಕಾವ್ಯ ಓದುವುದು ಮತ್ತು ಹಬ್ಬಗಳನ್ನು ಆಚರಿಸುವುದು.',
        },
        examFact: {
          en: 'Learn the key character traits of Moulvi Sahebaru and Tatsama-Tadbhava pairs from this lesson.',
          kn: 'ಮೌಲ್ವಿ ಸಾಹೇಬರ ವ್ಯಕ್ತಿತ್ವದ ಗುಣಲಕ್ಷಣಗಳು ಮತ್ತು ಪಾಠದ ತತ್ಸಮ-ತದ್ಭವ ಪದಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c9_kan_2',
        number: 2,
        classLevel: 9,
        subjectKey: 'kannada_first',
        part: 'ಪದ್ಯ (Poetry)',
        title: { en: 'Hosa Haadu (ಹೊಸ ಹಾಡು)', kn: 'ಹೊಸ ಹಾಡು' },
        focusTopic: {
          en: 'Kayyara Kinhanna Rai’s inspiring call to youth to shed laziness, build a harmonious new world, and sing a new song of progress',
          kn: 'ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ ವಿರಚಿತ ಯುವಜನತೆಗೆ ಆಲಸ್ಯ ಬಿಟ್ಟು ಸಮಾನತೆಯ ನವಸಮಾಜ ಕಟ್ಟಲು ಕರೆ ನೀಡುವ ಕವಿತೆ',
        },
        keyTerm1: {
          term: { en: 'ನವಸಮಾಜ ನಿರ್ಮಾಣ', kn: 'ನವಸಮಾಜ ನಿರ್ಮಾಣ' },
          meaning: {
            en: 'A call to overcome inequality, superstition, and fear through courage and collective effort.',
            kn: 'ಅಸಮಾನತೆ ಮತ್ತು ಭಯವನ್ನು ತೊರೆದು ಧೈರ್ಯದಿಂದ ಹೊಸ ಸಮಾಜವನ್ನು ಕಟ್ಟುವ ಸಂದೇಶ.',
          },
        },
        keyTerm2: {
          term: { en: 'ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ', kn: 'ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ' },
          meaning: {
            en: 'Renowned poet and Kasaragod unification activist, author of "Shreemukha" and "Aikyagana".',
            kn: 'ಕನ್ನಡದ ಹಿರಿಯ ಕವಿ ಮತ್ತು ಕಾಸರಗೋಡು ಏಕೀಕರಣ ಹೋರಾಟಗಾರರು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Students uniting for tree plantation and village literacy drives.',
          kn: 'ವಿದ್ಯಾರ್ಥಿಗಳು ಸಸಿ ನೆಡುವಿಕೆ ಮತ್ತು ಸಾಕ್ಷರತಾ ಅಭಿಯಾನದಲ್ಲಿ ಒಟ್ಟಾಗಿ ಪಾಲ್ಗೊಳ್ಳುವುದು.',
        },
        examFact: {
          en: 'Remember the Sandarba Sahita Svarasya (Reference to Context) lines from "Hosa Haadu".',
          kn: '"ಹೊಸ ಹಾಡು" ಪದ್ಯದ ಸಂದರ್ಭ ಸಹಿತ ಸ್ವಾರಸ್ಯ ಬರೆಯುವ ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c9_kan_3',
        number: 3,
        classLevel: 9,
        subjectKey: 'kannada_first',
        part: 'ಗದ್ಯ (Prose)',
        title: { en: 'Janapada Kalegala Vaibhava (ಜನಪದ ಕಲೆಗಳ ವೈಭವ)', kn: 'ಜನಪದ ಕಲೆಗಳ ವೈಭವ' },
        focusTopic: {
          en: 'Karnataka’s rich folk performing arts—Yakshagana, Dollu Kunitha, Veeragase, Kamsale, and Togalu Gombeyata',
          kn: 'ಕರ್ನಾಟಕದ ಸಮೃದ್ಧ ಜನಪದ ಕಲೆಗಳಾದ ಯಕ್ಷಗಾನ, ಡೊಳ್ಳು ಕುಣಿತ, ವೀರಗಾಸೆ, ಕಂಸಾಳೆ ಮತ್ತು ತೊಗಲು ಗೊಂಬೆಯಾಟ',
        },
        keyTerm1: {
          term: { en: 'ಯಕ್ಷಗಾನ ಮತ್ತು ಡೊಳ್ಳು ಕುಣಿತ', kn: 'ಯಕ್ಷಗಾನ ಮತ್ತು ಡೊಳ್ಳು ಕುಣಿತ' },
          meaning: {
            en: 'Iconic folk theatre and drum-dance traditions preserving Karnataka’s oral epics and rhythm.',
            kn: 'ಕರ್ನಾಟಕದ ಪುರಾಣ ಕಥೆಗಳು ಮತ್ತು ಲಯಬದ್ಧ ನೃತ್ಯವನ್ನು ಉಳಿಸಿರುವ ಪ್ರಸಿದ್ಧ ಕಲಾ ಪ್ರಕಾರಗಳು.',
          },
        },
        keyTerm2: {
          term: { en: 'ಕಂಸಾಳೆ ಮತ್ತು ವೀರಗಾಸೆ', kn: 'ಕಂಸಾಳೆ ಮತ್ತು ವೀರಗಾಸೆ' },
          meaning: {
            en: 'Traditional devotional folk dances of Southern and Central Karnataka.',
            kn: 'ಮಲೆ ಮಹದೇಶ್ವರ ಮತ್ತು ವೀರಭದ್ರ ಪರಂಪರೆಯ ಭಕ್ತಿಪೂರ್ವಕ ಜನಪದ ನೃತ್ಯಗಳು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Watching Dollu Kunitha or Yakshagana performances during village fairs (Jatre) and Rajyotsava.',
          kn: 'ಗ್ರಾಮದ ಜಾತ್ರೆ ಮತ್ತು ರಾಜ್ಯೋತ್ಸವಗಳಲ್ಲಿ ಡೊಳ್ಳು ಕುಣಿತ ಮತ್ತು ಯಕ್ಷಗಾನ ಪ್ರದರ್ಶನ ನೋಡುವುದು.',
        },
        examFact: {
          en: 'Distinguish between Bayalata, Yakshagana (Tenkutittu/Badagutittu), and Togalu Gombeyata.',
          kn: 'ಬಯಲಾಟ, ಯಕ್ಷಗಾನ (ತೆಂಕುತಿಟ್ಟು/ಬಡಗುತಿಟ್ಟು) ಮತ್ತು ತೊಗಲು ಗೊಂಬೆಯಾಟಗಳ ವ್ಯತ್ಯಾಸ ತಿಳಿದಿರಿ.',
        },
      }),
    ],
  },
  {
    key: 'english_second',
    classLevel: 9,
    title: { en: 'Second Language English', kn: 'ದ್ವಿತೀಯ ಭಾಷೆ ಇಂಗ್ಲಿಷ್' },
    textbookName: { en: 'English Reader — Class 9 (Second Language)', kn: 'ಇಂಗ್ಲಿಷ್ ರೀಡರ್ — 9ನೇ ತರಗತಿ (ದ್ವಿತೀಯ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c9_eng_1',
        number: 1,
        classLevel: 9,
        subjectKey: 'english_second',
        part: 'Prose & Poem 1',
        title: { en: 'The Enchanted Pool & Upagupta', kn: 'ದಿ ಎನ್‌ಚಾಂಟೆಡ್ ಪೂಲ್ ಮತ್ತು ಉಪಗುಪ್ತ' },
        focusTopic: {
          en: 'Yudhishthira’s wisdom and dharma in answering the Yaksha’s questions, and Rabindranath Tagore’s poem "Upagupta"',
          kn: 'ಯಕ್ಷನ ಪ್ರಶ್ನೆಗಳಿಗೆ ಯುಧಿಷ್ಠಿರನ ವಿವೇಕಯುತ ಉತ್ತರಗಳು ಮತ್ತು ರವೀಂದ್ರನಾಥ ಠಾಗೋರ್ ಅವರ "ಉಪಗುಪ್ತ" ಕವಿತೆ',
        },
        keyTerm1: {
          term: { en: 'Yaksha Prashna (Wisdom)', kn: 'ಯಕ್ಷಪ್ರಶ್ನೆ (ವಿವೇಕ)' },
          meaning: {
            en: 'Yudhishthira teaches that courage is man’s shield in danger and learning/character make a person noble.',
            kn: 'ಸಂಕಟದಲ್ಲಿ ಧೈರ್ಯವೇ ಮನುಷ್ಯನ ರಕ್ಷಾಕವಚ ಮತ್ತು ಸನ್ನಡತೆಯೇ ಶ್ರೇಷ್ಠತೆಯ ಅಳತೆಗೋಲು.',
          },
        },
        keyTerm2: {
          term: { en: 'Reported Speech & Question Tags', kn: 'ಪರೋಕ್ಷ ವಾಕ್ಯ ಮತ್ತು ಕ್ವೆಶ್ಚನ್ ಟ್ಯಾಗ್ಸ್' },
          meaning: {
            en: 'Grammar skills from Unit 1 including question tags ("He is wise, isn’t he?") and conditional clauses.',
            kn: 'ಘಟಕ 1ರ ಇಂಗ್ಲಿಷ್ ವ್ಯಾಕರಣ: Question Tags ಮತ್ತು Conditional Clauses.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Choosing fairness and patience over anger when solving disagreements among friends.',
          kn: 'ಸ್ನೇಹಿತರ ನಡುವಿನ ಭಿನ್ನಾಭಿಪ್ರಾಯಗಳನ್ನು ಕೋಪದ ಬದಲು ತಾಳ್ಮೆ ಮತ್ತು ನ್ಯಾಯದಿಂದ ಬಗೆಹರಿಸುವುದು.',
        },
        examFact: {
          en: 'Yudhishthira asked for Nakula’s life so that both Kunti and Madri would have one surviving son.',
          kn: 'ಕುಂತಿ ಮತ್ತು ಮಾದ್ರಿ ಇಬ್ಬರಿಗೂ ತಲಾ ಒಬ್ಬ ಮಗ ಬದುಕಿರಬೇಕೆಂದು ಯುಧಿಷ್ಠಿರನು ನಕುಲನನ್ನು ಬದುಕಿಸಲು ಕೇಳಿದನು.',
        },
      }),
      buildChapterData({
        id: 'c9_eng_2',
        number: 2,
        classLevel: 9,
        subjectKey: 'english_second',
        part: 'Prose & Poem 2',
        title: { en: 'The Three Questions & Gratefulness', kn: 'ದಿ ಥ್ರೀ ಕ್ವೆಶ್ಚನ್ಸ್ ಮತ್ತು ಗ್ರೇಟ್‌ಫುಲ್‌ನೆಸ್' },
        focusTopic: {
          en: 'Leo Tolstoy’s story on the most important time (Now), person (the one with you), and deed (doing good)',
          kn: 'ಲಿಯೋ ಟಾಲ್‌ಸ್ಟಾಯ್ ಅವರ ಮೂರು ಪ್ರಶ್ನೆಗಳು: ಅತ್ಯಂತ ಮಹತ್ವದ ಸಮಯ, ವ್ಯಕ್ತಿ ಮತ್ತು ಕಾರ್ಯ',
        },
        keyTerm1: {
          term: { en: 'The Three Answers', kn: 'ಮೂರು ಪ್ರಶ್ನೆಗಳ ಉತ್ತರ' },
          meaning: {
            en: 'The best time is NOW; the most necessary person is the one you are with; the best deed is to do good to them.',
            kn: 'ಅತ್ಯುತ್ತಮ ಸಮಯ ಈಗ; ಅತ್ಯಂತ ಮುಖ್ಯ ವ್ಯಕ್ತಿ ನಮ್ಮ ಜೊತೆಗಿರುವವರು; ಅತ್ಯುತ್ತಮ ಕಾರ್ಯ ಅವರಿಗೆ ಒಳ್ಳೆಯದನ್ನು ಮಾಡುವುದು.',
          },
        },
        keyTerm2: {
          term: { en: 'Degrees of Comparison', kn: 'ತುಲನಾತ್ಮಕ ರೂಪಗಳು' },
          meaning: {
            en: 'Positive, comparative, and superlative forms of adjectives (wise, wiser, wisest).',
            kn: 'ವಿಶೇಷಣಗಳ ಮೂರು ತುಲನಾತ್ಮಕ ರೂಪಗಳು (Positive, Comparative, Superlative).',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Focusing fully on today’s revision instead of worrying about yesterday or next month.',
          kn: 'ನಿನ್ನೆಯ ಚಿಂತೆ ಬಿಟ್ಟು ಇಂದಿನ ಅಧ್ಯಯನದ ಮೇಲೆ ಪೂರ್ಣ ಗಮನ ಹರಿಸುವುದು.',
        },
        examFact: {
          en: 'Extracts from "The Three Questions" are frequently tested for 3-mark reference-to-context answers.',
          kn: 'ಈ ಪಾಠದ ಸಂಭಾಷಣೆಗಳನ್ನು 3 ಅಂಕದ ಸಂದರ್ಭ ಸಹಿತ ಉತ್ತರಗಳಲ್ಲಿ ಕೇಳಲಾಗುತ್ತದೆ.',
        },
      }),
    ],
  },
  {
    key: 'hindi_third',
    classLevel: 9,
    title: { en: 'Third Language Hindi', kn: 'ತೃತೀಯ ಭಾಷೆ ಹಿಂದಿ (ಹಿಂದಿ ವಲ್ಲರಿ)' },
    textbookName: { en: 'Hindi Vallari — Class 9 (Third Language)', kn: 'ಹಿಂದಿ ವಲ್ಲರಿ — 9ನೇ ತರಗತಿ (ತೃತೀಯ ಭಾಷೆ)' },
    editionYear: '2024–25 KTBS Revised',
    officialUrl: 'https://textbooks.karnataka.gov.in/en',
    chapters: [
      buildChapterData({
        id: 'c9_hin_1',
        number: 1,
        classLevel: 9,
        subjectKey: 'hindi_third',
        part: 'पद्य (Poem 1)',
        title: { en: 'Jai Jai Bharat Mata (जय-जय भारत माता)', kn: 'ಜೈ ಜೈ ಭಾರತ್ ಮಾತಾ (जय-जय भारत माता)' },
        focusTopic: {
          en: 'Maithilisharan Gupt’s patriotic poem praising India’s Himalayan crown, rivers, unity, and heritage',
          kn: 'ಮೈಥಿಲಿಶರಣ ಗುಪ್ತ ವಿರಚಿತ ಭಾರತದ ಹಿಮಾಲಯ, ನದಿಗಳು, ಸಮೃದ್ಧಿ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಐಕ್ಯತೆಯನ್ನು ಸ್ತುತಿಸುವ ಕವಿತೆ',
        },
        keyTerm1: {
          term: { en: 'मैथिलीशरण गुप्त', kn: 'ಮೈಥಿಲಿಶರಣ ಗುಪ್ತ (ರಾಷ್ಟ್ರಕವಿ)' },
          meaning: {
            en: 'Renowned Rashtrakavi of Hindi literature celebrating Indian culture and freedom.',
            kn: 'ಭಾರತೀಯ ಸಂಸ್ಕೃತಿ ಮತ್ತು ದೇಶಭಕ್ತಿಯನ್ನು ಸಾರಿದ ಪ್ರಸಿದ್ಧ ಹಿಂದಿ ರಾಷ್ಟ್ರಕವಿ.',
          },
        },
        keyTerm2: {
          term: { en: 'तुकांत शब्द (Rhyming Words)', kn: 'ಪ್ರಾಸಪದಗಳು (तुकांत शब्द)' },
          meaning: {
            en: 'Pairs of rhyming Hindi words from the poem such as माता–नाता, लाल–भाल.',
            kn: 'ಕವಿತೆಯಲ್ಲಿ ಬರುವ ಪ್ರಾಸಬದ್ಧ ಹಿಂದಿ ಪದಗಳು (ಮಾತಾ-ನಾತಾ, ಲಾಲ್-ಭಾಲ್).',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Respecting national rivers, mountains, and cultural diversity across Indian states.',
          kn: 'ಭಾರತದ ನದಿಗಳು, ಪರ್ವತಗಳು ಮತ್ತು ವಿವಿಧತೆಯಲ್ಲಿ ಏಕತೆಯನ್ನು ಗೌರವಿಸುವುದು.',
        },
        examFact: {
          en: 'Practise writing the central summary (भावार्थ) of Jai Jai Bharat Mata in simple Hindi sentences.',
          kn: 'ಈ ಕವಿತೆಯ ಭಾವಾರ್ಥವನ್ನು ಸರಳ ಹಿಂದಿ ವಾಕ್ಯಗಳಲ್ಲಿ ಬರೆಯುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
        },
      }),
      buildChapterData({
        id: 'c9_hin_2',
        number: 2,
        classLevel: 9,
        subjectKey: 'hindi_third',
        part: 'गद्य (Prose 2)',
        title: { en: 'Gulab Singh (गुलाब सिंह)', kn: 'ಗುಲಾಬ್ ಸಿಂಗ್ (गुलाब सिंह)' },
        focusTopic: {
          en: 'Subhadra Kumari Chauhan’s inspiring story of young Gulab Singh’s bravery and devotion to the nation during the freedom struggle',
          kn: 'ಸುಭದ್ರಾ ಕುಮಾರಿ ಚೌಹಾಣ್ ವಿರಚಿತ ಬಾಲಕ ಗುಲಾಬ್ ಸಿಂಗ್‌ನ ಧೈರ್ಯ ಮತ್ತು ದೇಶಭಕ್ತಿಯ ಕಥೆ',
        },
        keyTerm1: {
          term: { en: 'देशभक्ति और साहस', kn: 'ದೇಶಭಕ್ತಿ ಮತ್ತು ಧೈರ್ಯ' },
          meaning: {
            en: 'Quiet courage shown by ordinary students and families during India’s freedom movement.',
            kn: 'ಸ್ವಾತಂತ್ರ್ಯ ಚಳುವಳಿಯಲ್ಲಿ ಸಾಮಾನ್ಯ ವಿದ್ಯಾರ್ಥಿಗಳು ತೋರಿದ ಅದಮ್ಯ ಧೈರ್ಯ.',
          },
        },
        keyTerm2: {
          term: { en: 'मुहावरे (Hindi Idioms)', kn: 'ನುಡಿಗಟ್ಟುಗಳು (मुहावरे)' },
          meaning: {
            en: 'Using idioms like फूला न समाना (to be overjoyed) in meaningful Hindi sentences.',
            kn: 'ಹಿಂದಿ ನುಡಿಗಟ್ಟುಗಳನ್ನು ಸ್ವಂತ ವಾಕ್ಯಗಳಲ್ಲಿ ಪ್ರಯೋಗಿಸುವುದು.',
          },
        },
        diagramType: 'grammar',
        everydayExample: {
          en: 'Helping classmates and standing up politely for what is right.',
          kn: 'ಸಹಪಾಠಿಗಳಿಗೆ ನೆರವಾಗುವುದು ಮತ್ತು ಸತ್ಯದ ಪರವಾಗಿ ನಿಲ್ಲುವುದು.',
        },
        examFact: {
          en: 'Learn the sentence-making exercises for Muhavare (वाक्य में प्रयोग) from this lesson.',
          kn: 'ಪಾಠದ ಕೊನೆಯಲ್ಲಿರುವ ಮುಹಾವರೆಗಳನ್ನು ವಾಕ್ಯದಲ್ಲಿ ಪ್ರಯೋಗಿಸುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
        },
      }),
    ],
  },
];
