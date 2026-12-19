/**
 * NCERT EXAM DESIGNER — Difficulty Calibration (10% to 100%, step 10) & Exam Engine
 */
(function (global) {
  "use strict";

  const DIFFICULTY_PROFILES = {
    10: {
      label: "Foundational",
      tier: "low",
      mix: { easy: 85, med: 15, hard: 0 },
      description: "10% Difficulty — Direct recall, basic vocabulary/symbol recognition, and simple single-step exercises."
    },
    20: {
      label: "Easy",
      tier: "low",
      mix: { easy: 70, med: 25, hard: 5 },
      description: "20% Difficulty — Textbook definitions, straightforward facts, and guided examples from NCERT exercises."
    },
    30: {
      label: "Elementary",
      tier: "low",
      mix: { easy: 55, med: 35, hard: 10 },
      description: "30% Difficulty — Core conceptual understanding with direct examples and low-complexity problems."
    },
    40: {
      label: "Moderate-Easy",
      tier: "mid",
      mix: { easy: 40, med: 45, hard: 15 },
      description: "40% Difficulty — Solid blend of NCERT fundamentals and routine textbook application questions."
    },
    50: {
      label: "Standard",
      tier: "mid",
      mix: { easy: 30, med: 50, hard: 20 },
      description: "50% Difficulty — Balanced NCERT/CBSE blueprint combining recall, conceptual clarity, and application."
    },
    60: {
      label: "Moderate-Hard",
      tier: "mid",
      mix: { easy: 20, med: 50, hard: 30 },
      description: "60% Difficulty — Multi-concept reasoning, structured comparisons, and intermediate analytical problems."
    },
    70: {
      label: "Challenging",
      tier: "high",
      mix: { easy: 15, med: 40, hard: 45 },
      description: "70% Difficulty — Competency-based questions, Assertion–Reasoning, and multi-step numerical/analytical items."
    },
    80: {
      label: "Advanced HOTS",
      tier: "high",
      mix: { easy: 10, med: 30, hard: 60 },
      description: "80% Difficulty — High-Order Thinking Skills (HOTS), case-study interpretation, and unfamiliar contexts."
    },
    90: {
      label: "Rigorous",
      tier: "max",
      mix: { easy: 5, med: 25, hard: 70 },
      description: "90% Difficulty — NCERT Exemplar & pre-competitive rigor with subtle edge cases and deep synthesis."
    },
    100: {
      label: "Mastery / Olympiad",
      tier: "max",
      mix: { easy: 0, med: 20, hard: 80 },
      description: "100% Difficulty — Peak analytical challenge featuring cross-chapter synthesis, proofs, and critical critique."
    }
  };

  function getDifficultyProfile(val) {
    const snapped = Math.min(100, Math.max(10, Math.round(Number(val) / 10) * 10 || 50));
    return Object.assign({ value: snapped }, DIFFICULTY_PROFILES[snapped]);
  }

  /**
   * Curated high-precision NCERT questions keyed by classBand + domain/subject.
   * Each entry includes difficulty rating (10–100), type, marks, prompt, options (for MCQ), answer.
   */
  const CURATED_BANK = [
    // Primary Math (Classes 1-5)
    {
      classRange: [1, 2], domain: "math", type: "MCQ", marks: 1, diff: 10,
      chapterHint: "Numbers",
      prompt: "Which number comes just after 9?",
      options: ["8", "10", "11", "7"],
      answer: "(B) 10"
    },
    {
      classRange: [1, 2], domain: "math", type: "VSA", marks: 2, diff: 30,
      chapterHint: "Addition",
      prompt: "Riya has 7 red marbles and 5 blue marbles. How many marbles does she have in total?",
      answer: "7 + 5 = 12 marbles."
    },
    {
      classRange: [3, 5], domain: "math", type: "MCQ", marks: 1, diff: 20,
      chapterHint: "Shapes",
      prompt: "How many corners (vertices) does a rectangle have?",
      options: ["3", "4", "5", "6"],
      answer: "(B) 4 corners"
    },
    {
      classRange: [3, 5], domain: "math", type: "SA", marks: 3, diff: 60,
      chapterHint: "Fractions",
      prompt: "A chocolate bar has 12 equal pieces. Aman eats 1/4 of the bar and Sara eats 1/3 of the bar. How many pieces are left?",
      answer: "Aman = 12 ÷ 4 = 3 pieces; Sara = 12 ÷ 3 = 4 pieces; Left = 12 − (3 + 4) = 5 pieces."
    },
    {
      classRange: [3, 5], domain: "math", type: "LA", marks: 4, diff: 90,
      chapterHint: "Area",
      prompt: "A rectangular school garden is 18 m long and 12 m wide. If a gardener puts a fence around it twice using wire, find the total length of wire required and the area of the garden.",
      answer: "Perimeter = 2 × (18 + 12) = 60 m; Twice fencing = 120 m; Area = 18 × 12 = 216 sq. m."
    },

    // Middle Math (Classes 6-8)
    {
      classRange: [6, 8], domain: "math", type: "MCQ", marks: 1, diff: 20,
      chapterHint: "Integers",
      prompt: "Which of the following integers is the smallest?",
      options: ["-1", "0", "-15", "-3"],
      answer: "(C) -15 (farther left on the number line)."
    },
    {
      classRange: [6, 8], domain: "math", type: "SA", marks: 3, diff: 50,
      chapterHint: "Equations",
      prompt: "The sum of three consecutive integers is 51. Find the integers by framing a linear equation.",
      answer: "Let integers be x, x+1, x+2. 3x + 3 = 51 => 3x = 48 => x = 16. Integers: 16, 17, 18."
    },
    {
      classRange: [6, 8], domain: "math", type: "CASE", marks: 4, diff: 80,
      chapterHint: "Mensuration",
      prompt: "Case Study: A community park is in the shape of a rectangle of length 40 m and breadth 25 m, with two mutually perpendicular crossroads of width 2 m running through the centre.\n(i) Find the area of both crossroads combined.\n(ii) Calculate the cost of gravelling the roads at ₹45 per sq. m.",
      answer: "(i) Area = (40×2) + (25×2) − (2×2) = 80 + 50 − 4 = 126 sq. m. (ii) Cost = 126 × 45 = ₹5,670."
    },

    // Secondary Math (Classes 9-10)
    {
      classRange: [9, 10], domain: "math", type: "MCQ", marks: 1, diff: 20,
      chapterHint: "Polynomials",
      prompt: "If α and β are the zeroes of the quadratic polynomial x² − 5x + 6, then what is the value of α + β?",
      options: ["-5", "5", "6", "-6"],
      answer: "(B) 5 (since sum of zeroes = −b/a = 5)."
    },
    {
      classRange: [9, 10], domain: "math", type: "MCQ", marks: 1, diff: 70,
      chapterHint: "Trigonometry",
      prompt: "Assertion (A): If sin θ = cos θ for an acute angle θ, then tan θ = 1.\nReason (R): For θ = 45°, sin 45° = cos 45° = 1/√2.",
      options: [
        "Both A and R are true, and R is the correct explanation of A",
        "Both A and R are true, but R is NOT the correct explanation of A",
        "A is true but R is false",
        "A is false but R is true"
      ],
      answer: "(A) Both A and R are true, and R correctly explains A."
    },
    {
      classRange: [9, 10], domain: "math", type: "SA", marks: 3, diff: 50,
      chapterHint: "Arithmetic Progressions",
      prompt: "How many two-digit numbers are divisible by 3?",
      answer: "AP: 12, 15, ..., 99. a = 12, d = 3, an = 99 => 12 + (n−1)3 = 99 => n = 30 numbers."
    },
    {
      classRange: [9, 10], domain: "math", type: "LA", marks: 5, diff: 90,
      chapterHint: "Quadratic Equations",
      prompt: "A motor boat whose speed is 18 km/h in still water takes 1 hour more to go 24 km upstream than to return downstream to the same spot. Find the speed of the stream.",
      answer: "Let stream speed = x km/h. 24/(18−x) − 24/(18+x) = 1 => x² + 48x − 324 = 0 => (x+54)(x−6)=0 => x = 6 km/h."
    },
    {
      classRange: [9, 10], domain: "math", type: "CASE", marks: 4, diff: 80,
      chapterHint: "Applications of Trigonometry",
      prompt: "Case Study: A lighthouse 75 m high stands vertically on the seashore. From its top, the angles of depression of two ships approaching directly in the same line are 30° and 45°.\n(i) Draw a labelled schematic diagram.\n(ii) Find the exact distance between the two ships (leave answer in surd form or use √3 = 1.732).",
      answer: "Near ship distance = 75 cot 45° = 75 m; Far ship = 75 cot 30° = 75√3 m. Distance between ships = 75(√3 − 1) ≈ 54.9 m."
    },

    // Senior Secondary Math (Classes 11-12)
    {
      classRange: [11, 12], domain: "math", type: "MCQ", marks: 1, diff: 30,
      chapterHint: "Matrices",
      prompt: "If A is a square matrix of order 3 and |A| = 5, then what is the value of |2A|?",
      options: ["10", "15", "40", "25"],
      answer: "(C) 40 (using |kA| = kⁿ |A| = 2³ × 5 = 40)."
    },
    {
      classRange: [11, 12], domain: "math", type: "LA", marks: 5, diff: 90,
      chapterHint: "Integrals",
      prompt: "Evaluate the definite integral: ∫₀^(π/2) [√(sin x) / (√(sin x) + √(cos x))] dx using properties of definite integrals.",
      answer: "Using Property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx, 2I = ∫₀^(π/2) 1 dx = π/2, hence I = π/4."
    },

    // Middle & Secondary Science (Classes 6-10)
    {
      classRange: [6, 8], domain: "science", type: "MCQ", marks: 1, diff: 10,
      chapterHint: "Food",
      prompt: "Which nutrient is primarily responsible for body building and tissue repair?",
      options: ["Carbohydrates", "Proteins", "Fats", "Roughage"],
      answer: "(B) Proteins"
    },
    {
      classRange: [6, 8], domain: "science", type: "SA", marks: 3, diff: 50,
      chapterHint: "Changes",
      prompt: "Distinguish between physical changes and chemical changes with two everyday examples for each.",
      answer: "Physical: no new substance formed, usually reversible (melting ice, tearing paper). Chemical: new substance formed, usually irreversible (rusting iron, burning wood)."
    },
    {
      classRange: [9, 10], domain: "science", type: "MCQ", marks: 1, diff: 30,
      chapterHint: "Chemical Reactions",
      prompt: "In the reaction Fe₂O₃ + 2Al → Al₂O₃ + 2Fe, which substance acts as the reducing agent?",
      options: ["Fe₂O₃", "Al", "Al₂O₃", "Fe"],
      answer: "(B) Al (Aluminium gets oxidised to Al₂O₃, reducing Fe₂O₃)."
    },
    {
      classRange: [9, 10], domain: "science", type: "SA", marks: 3, diff: 60,
      chapterHint: "Electricity",
      prompt: "Three resistors of resistances 2 Ω, 3 Ω, and 6 Ω are connected to give a total equivalent resistance of (a) 4 Ω and (b) 1 Ω. Show the circuit combinations with calculations.",
      answer: "(a) Connect 3 Ω and 6 Ω in parallel (Rₚ = 2 Ω), then in series with 2 Ω => 4 Ω. (b) Connect all three in parallel => 1/R = 1/2 + 1/3 + 1/6 = 1 => R = 1 Ω."
    },
    {
      classRange: [9, 10], domain: "science", type: "LA", marks: 5, diff: 80,
      chapterHint: "Light",
      prompt: "A concave mirror produces three times magnified real image of an object placed at 10 cm in front of it. Find the position of the image, focal length of the mirror, and draw a neat ray diagram showing image formation.",
      answer: "u = −10 cm, m = −3 => −v/u = −3 => v = −30 cm (30 cm in front of mirror). 1/f = 1/v + 1/u = −1/30 − 1/10 = −4/30 => f = −7.5 cm."
    },

    // Senior Secondary Physics / Chemistry / Biology (Classes 11-12)
    {
      classRange: [11, 12], domain: "science", type: "MCQ", marks: 1, diff: 40,
      chapterHint: "Electrostatics",
      prompt: "Two point charges +q and −q are placed at distance 2a apart. What is the electric potential at the midpoint of the line joining them?",
      options: ["kq/a", "2kq/a", "Zero", "−kq/a"],
      answer: "(C) Zero (V = kq/a + k(−q)/a = 0)."
    },
    {
      classRange: [11, 12], domain: "science", type: "LA", marks: 5, diff: 90,
      chapterHint: "Optics",
      prompt: "Derive the Lens Maker's Formula for a thin double convex lens of refractive index n₂ kept in a medium of refractive index n₁, stating all sign conventions and assumptions used.",
      answer: "1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂), derived by applying spherical surface refraction formula sequentially at first and second refracting surfaces."
    },

    // Social Science & Humanities (Classes 6-12)
    {
      classRange: [6, 10], domain: "social", type: "MCQ", marks: 1, diff: 20,
      chapterHint: "Democracy",
      prompt: "Which body conducts free and fair elections to Parliament and State Legislatures in India?",
      options: ["Supreme Court", "Election Commission of India", "NITI Aayog", "Finance Commission"],
      answer: "(B) Election Commission of India"
    },
    {
      classRange: [9, 10], domain: "social", type: "SA", marks: 3, diff: 60,
      chapterHint: "Nationalism",
      prompt: "Explain three ways in which the Non-Cooperation Movement unfolded in towns and cities across India.",
      answer: "1. Students left government-controlled schools/colleges. 2. Lawyers gave up legal practices and teachers resigned. 3. Boycott of foreign cloth, picketing of liquor shops, and Council elections boycotted in most provinces."
    },
    {
      classRange: [11, 12], domain: "social", type: "LA", marks: 5, diff: 80,
      chapterHint: "Constitution",
      prompt: "Evaluate the salient features of the Objective Resolution moved by Jawaharlal Nehru in the Constituent Assembly and explain how its ideals are reflected in the Preamble.",
      answer: "Proclaimed India as an Independent Sovereign Republic; guaranteed social, economic, and political justice, equality of status/opportunity, and fundamental freedoms; safeguarded minorities—directly shaping the Preamble."
    },

    // Commerce & Economics (Classes 9-12)
    {
      classRange: [11, 12], domain: "commerce", type: "MCQ", marks: 1, diff: 30,
      chapterHint: "Accounting",
      prompt: "Which accounting principle requires that anticipated losses should be recorded in books, whereas unrealised gains should be ignored?",
      options: ["Money Measurement", "Conservatism (Prudence)", "Going Concern", "Dual Aspect"],
      answer: "(B) Conservatism (Prudence) Principle."
    },
    {
      classRange: [11, 12], domain: "commerce", type: "SA", marks: 3, diff: 70,
      chapterHint: "Macroeconomics",
      prompt: "Explain the 'Lender of Last Resort' and 'Banker to the Government' functions of the Central Bank (RBI).",
      answer: "Lender of Last Resort: provides liquidity to commercial banks facing temporary cash shortages against approved securities. Banker to Govt: manages public debt, accepts receipts, makes payments, and advises on monetary policy."
    },

    // Computer Science / IP (Classes 11-12)
    {
      classRange: [11, 12], domain: "cs", type: "MCQ", marks: 1, diff: 40,
      chapterHint: "Python",
      prompt: "What will be the output of the Python expression: [x**2 for x in range(1, 5) if x % 2 == 0]?",
      options: ["[1, 4, 9, 16]", "[4, 16]", "[2, 4]", "[1, 9]"],
      answer: "(B) [4, 16]"
    },
    {
      classRange: [11, 12], domain: "cs", type: "SA", marks: 3, diff: 70,
      chapterHint: "SQL",
      prompt: "Write SQL queries for a table STUDENT(RollNo, Name, Stream, Marks) to: (a) display students scoring above 85 in descending order of Marks, and (b) count students in each Stream.",
      answer: "(a) SELECT * FROM STUDENT WHERE Marks > 85 ORDER BY Marks DESC;\n(b) SELECT Stream, COUNT(*) FROM STUDENT GROUP BY Stream;"
    },

    // Languages (English & Hindi Classes 1-12)
    {
      classRange: [1, 5], domain: "language", type: "MCQ", marks: 1, diff: 10,
      chapterHint: "Grammar",
      prompt: "Choose the correct plural form of the word 'child':",
      options: ["childs", "childes", "children", "childrens"],
      answer: "(C) children"
    },
    {
      classRange: [6, 12], domain: "language", type: "SA", marks: 3, diff: 60,
      chapterHint: "Literature",
      prompt: "Bring out the central theme and character transformation portrayed in the prescribed lesson, supporting your answer with two textual references.",
      answer: "Award 1 mark for central theme, 1 mark for character arc analysis, and 1 mark for two accurate textual citations."
    },
    {
      classRange: [12, 12], domain: "language", type: "MCQ", marks: 1, diff: 50,
      chapterHint: "The Last Lesson",
      prompt: "In Alphonse Daudet's 'The Last Lesson', what did M. Hamel write on the blackboard at the very end of the class?",
      options: ["Long Live Prussia", "Vive La France!", "School Is Dismissed", "Save Our Language"],
      answer: "(B) Vive La France!"
    },
    {
      classRange: [12, 12], domain: "language", type: "LA", marks: 5, diff: 90,
      chapterHint: "The Last Lesson",
      prompt: "Comment on the irony behind Franz's sudden realization of the value of his mother tongue in 'The Last Lesson'. How does linguistic chauvinism impact cultural identity?",
      answer: "People postpone learning their language thinking there is plenty of time until external conquest strips the right away; M. Hamel notes language is the key to freedom for enslaved people."
    },
    {
      classRange: [12, 12], domain: "language", type: "MCQ", marks: 1, diff: 80,
      chapterHint: "Lost Spring",
      prompt: "Why does Anees Jung describe the dreams of Saheb and Mukesh as a 'mirage' amidst the streets of Seemapuri and Firozabad?",
      options: [
        "Both boys refuse to attend school despite free admission",
        "Generational poverty and exploitative middlemen trap their aspirations",
        "They intend to emigrate abroad immediately",
        "Their families run thriving local enterprises"
      ],
      answer: "(B) Generational poverty and exploitative middlemen trap their aspirations — Solution: 'Mirage' highlights an illusion of hope; despite wanting dignity and self-employment (Mukesh wanting to become a motor mechanic), systemic debt and poverty block upward mobility."
    },
    // Class 10 & 12 Board-Aligned Competency, Numerical & Case-Based Questions with Step-by-Step Solutions
    {
      classRange: [10, 10], domain: "math", type: "CASE", marks: 4, diff: 70,
      chapterHint: "Coordinate",
      prompt: "Case Study (Board Pattern): A town plans a triangular park with vertices P(2, 3), Q(6, 3), and R(6, 7) mapped on a coordinate grid (1 unit = 10 m).\n(i) Find the length of boundary PQ and QR.\n(ii) Find the coordinates of the midpoint of hypotenuse PR for installing a fountain.\n(iii) Calculate the perimeter ΔPQR.",
      answer: "Detailed Solution: (i) PQ = √[(6−2)² + (3−3)²] = 4 units (40 m); QR = √[(6−6)² + (7−3)²] = 4 units (40 m). (ii) Midpoint of PR = ((2+6)/2, (3+7)/2) = (4, 5). (iii) PR = √(4² + 4²) = 4√2 units; Perimeter = (8 + 4√2) units."
    },
    {
      classRange: [10, 10], domain: "math", type: "AR", marks: 1, diff: 60,
      chapterHint: "Quadratic",
      prompt: "Assertion (A): The quadratic equation 3x² − 6x + 3 = 0 has two equal real roots.\nReason (R): A quadratic equation ax² + bx + c = 0 has real and equal roots when its discriminant D = b² − 4ac = 0.",
      options: [
        "Both A and R are true, and R is the correct explanation of A",
        "Both A and R are true, but R is NOT the correct explanation of A",
        "A is true, but R is false",
        "A is false, but R is true"
      ],
      answer: "(A) — Step Solution: Here a=3, b=−6, c=3. D = (−6)² − 4(3)(3) = 36 − 36 = 0. Since D = 0, both roots are real and equal (x = 1, 1)."
    },
    {
      classRange: [10, 10], domain: "science", type: "CASE", marks: 4, diff: 70,
      chapterHint: "Carbon",
      prompt: "Case Study (Board Competency): An organic compound X (C₂H₄O₂) reacts with ethanol in the presence of concentrated H₂SO₄ to form a sweet-smelling ester Y. X also reacts briskly with NaHCO₃ releasing gas Z that turns lime water milky.\n(i) Identify X, Y, and gas Z with IUPAC names.\n(ii) Write the balanced chemical equations for both reactions.",
      answer: "Detailed Solution: (i) X = Ethanoic acid (CH₃COOH); Y = Ethyl ethanoate (CH₃COOC₂H₅); Gas Z = Carbon dioxide (CO₂). (ii) CH₃COOH + C₂H₅OH —(Conc. H₂SO₄)→ CH₃COOC₂H₅ + H₂O; CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑."
    },
    {
      classRange: [10, 10], domain: "science", type: "TF", marks: 1, diff: 40,
      chapterHint: "Acids",
      prompt: "State True or False: Dry HCl gas changes the colour of dry blue litmus paper to red.",
      options: ["True", "False"],
      answer: "False — Detailed Reason: Hydrogen ions (H⁺ / H₃O⁺) are produced only in the presence of aqueous water. Dry HCl gas does not dissociate into H⁺ ions, so dry blue litmus remains unchanged."
    },
    {
      classRange: [12, 12], domain: "science", type: "CASE", marks: 4, diff: 80,
      chapterHint: "Current",
      prompt: "Case Study (Board Pattern): Two cells of EMFs 4 V and 2 V having internal resistances 1 Ω and 2 Ω respectively are connected in parallel to an external resistor R = 4 Ω with same polarity.\n(i) Find the equivalent EMF and equivalent internal resistance of the cell combination.\n(ii) Calculate the total current flowing through the 4 Ω resistor.",
      answer: "Detailed Solution: (i) E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂) = (4×2 + 2×1)/(1+2) = 10/3 V ≈ 3.33 V; r_eq = (r₁r₂)/(r₁+r₂) = 2/3 Ω. (ii) Current I = E_eq / (R + r_eq) = (10/3) / (4 + 2/3) = 10/14 = 5/7 A ≈ 0.714 A."
    },
    {
      classRange: [12, 12], domain: "science", type: "SA", marks: 3, diff: 60,
      chapterHint: "Electrochemistry",
      prompt: "State Kohlrausch's Law of Independent Migration of Ions. Calculate Λ°m for CH₃COOH given Λ°m(HCl) = 426, Λ°m(NaCl) = 126, and Λ°m(CH₃COONa) = 91 S cm² mol⁻¹.",
      answer: "Law: At infinite dilution, limiting molar conductivity is the sum of individual ionic contributions (λ°₊ + λ°₋). Calculation: Λ°m(CH₃COOH) = Λ°m(CH₃COONa) + Λ°m(HCl) − Λ°m(NaCl) = 91 + 426 − 126 = 391 S cm² mol⁻¹."
    },
    {
      classRange: [12, 12], domain: "math", type: "SA", marks: 3, diff: 70,
      chapterHint: "Probability",
      prompt: "Two cards are drawn successively without replacement from a standard pack of 52 cards. Find the probability that both cards drawn are Kings.",
      answer: "Step Solution: P(First King) = 4/52 = 1/13. Without replacement, remaining Kings = 3 in 51 cards. P(Second King | First King) = 3/51 = 1/17. Combined probability = (1/13) × (1/17) = 1/221."
    },
    {
      classRange: [12, 12], domain: "commerce", type: "CASE", marks: 4, diff: 70,
      chapterHint: "Share",
      prompt: "Case Study (Board Pattern): Alpha Ltd. issued 10,000 equity shares of ₹10 each at ₹2 premium payable ₹4 on application, ₹5 on allotment (including premium), and ₹3 on first & final call. Applications were received for 12,000 shares and excess was refunded. One holder holding 200 shares failed to pay the final call and his shares were forfeited.\n(i) Pass journal entry for forfeiture.\n(ii) Compute the Share Forfeiture credit balance.",
      answer: "Detailed Solution: (i) Share Capital A/c Dr. ₹2,000 (200×10) To Share Final Call A/c ₹600 (200×3) To Share Forfeiture A/c ₹1,400 (200×7 paid excl. premium already received). (ii) Share Forfeiture Balance = ₹1,400."
    }
  ];

  const VARIETY_META = [
    { type: "MCQ", label: "Multiple Choice (MCQ)", short: "MCQ", defaultMarks: 1, sectionName: "Multiple Choice Questions" },
    { type: "TF", label: "True / False", short: "T/F", defaultMarks: 1, sectionName: "True or False" },
    { type: "FIB", label: "Fill in the Blanks", short: "Fill Blanks", defaultMarks: 1, sectionName: "Fill in the Blanks" },
    { type: "AR", label: "Assertion & Reason", short: "A & R", defaultMarks: 1, sectionName: "Assertion–Reason Questions" },
    { type: "MATCH", label: "Match the Following", short: "Match", defaultMarks: 4, sectionName: "Match the Following" },
    { type: "VSA", label: "Very Short Answer", short: "VSA", defaultMarks: 2, sectionName: "Very Short Answer Questions" },
    { type: "SA", label: "Short Answer", short: "Short", defaultMarks: 3, sectionName: "Short Answer Questions" },
    { type: "LA", label: "Long Answer", short: "Long", defaultMarks: 5, sectionName: "Long Answer Questions" },
    { type: "CASE", label: "Case-Based / HOTS", short: "Case", defaultMarks: 4, sectionName: "Case-Based / Source Analysis" }
  ];

  const PRESET_BLUEPRINTS = {
    balanced: {
      MCQ: { count: 47, marks: 1 },
      TF: { count: 10, marks: 1 },
      FIB: { count: 10, marks: 1 },
      AR: { count: 4, marks: 1 },
      MATCH: { count: 1, marks: 3 },
      VSA: { count: 3, marks: 2 },
      SA: { count: 2, marks: 3 },
      LA: { count: 2, marks: 5 },
      CASE: { count: 1, marks: 4 }
    },
    all_variety: {
      MCQ: { count: 5, marks: 1 },
      TF: { count: 5, marks: 1 },
      FIB: { count: 5, marks: 1 },
      AR: { count: 3, marks: 1 },
      MATCH: { count: 2, marks: 4 },
      VSA: { count: 4, marks: 2 },
      SA: { count: 4, marks: 3 },
      LA: { count: 2, marks: 5 },
      CASE: { count: 2, marks: 4 }
    },
    objective: {
      MCQ: { count: 15, marks: 1 },
      TF: { count: 10, marks: 1 },
      FIB: { count: 10, marks: 1 },
      AR: { count: 5, marks: 1 },
      MATCH: { count: 2, marks: 4 },
      VSA: { count: 0, marks: 2 },
      SA: { count: 0, marks: 3 },
      LA: { count: 0, marks: 5 },
      CASE: { count: 0, marks: 4 }
    },
    descriptive: {
      MCQ: { count: 0, marks: 1 },
      TF: { count: 0, marks: 1 },
      FIB: { count: 0, marks: 1 },
      AR: { count: 0, marks: 1 },
      MATCH: { count: 0, marks: 4 },
      VSA: { count: 5, marks: 2 },
      SA: { count: 6, marks: 3 },
      LA: { count: 5, marks: 5 },
      CASE: { count: 2, marks: 4 }
    },
    quick: {
      MCQ: { count: 5, marks: 1 },
      TF: { count: 3, marks: 1 },
      FIB: { count: 2, marks: 1 },
      AR: { count: 2, marks: 1 },
      MATCH: { count: 0, marks: 4 },
      VSA: { count: 2, marks: 2 },
      SA: { count: 1, marks: 4 },
      LA: { count: 0, marks: 5 },
      CASE: { count: 0, marks: 4 }
    }
  };

  function getPresetBlueprint(presetKey) {
    const src = PRESET_BLUEPRINTS[presetKey] || PRESET_BLUEPRINTS.balanced;
    const copy = {};
    VARIETY_META.forEach(v => {
      const entry = src[v.type] || { count: 0, marks: v.defaultMarks };
      copy[v.type] = { count: Number(entry.count) || 0, marks: Number(entry.marks) || v.defaultMarks };
    });
    return copy;
  }

  function assignSectionsDynamically(questions) {
    const orderMap = {};
    VARIETY_META.forEach((v, idx) => { orderMap[v.type] = idx; });

    questions.sort((a, b) => (orderMap[a.type] ?? 99) - (orderMap[b.type] ?? 99));

    const activeTypes = [];
    questions.forEach(q => {
      if (!activeTypes.includes(q.type)) activeTypes.push(q.type);
    });

    const letters = "ABCDEFGHIJKLM";
    const sectionTitles = {};
    activeTypes.forEach((type, i) => {
      const meta = VARIETY_META.find(m => m.type === type);
      sectionTitles[type] = `Section ${letters[i] || i + 1} — ${meta ? meta.sectionName : type}`;
    });

    questions.forEach(q => {
      q.section = sectionTitles[q.type] || "Section A — Questions";
    });
    return questions;
  }

  function buildSlotsFromVariety(varietyCounts) {
    const slots = [];
    VARIETY_META.forEach(v => {
      const item = varietyCounts[v.type] || { count: 0, marks: v.defaultMarks };
      const cnt = Math.max(0, Math.min(50, Number(item.count) || 0));
      const mrk = Math.max(1, Math.min(20, Number(item.marks) || v.defaultMarks));
      for (let i = 0; i < cnt; i++) {
        slots.push({ type: v.type, marks: mrk, section: v.sectionName });
      }
    });
    return slots;
  }

  /**
   * Computes slot-by-slot difficulty targets clustered around the examiner's 10%–100% cursor
   * and interleaved evenly across all sections.
   */
  function assignSlotDifficulties(slotCount, targetDiff) {
    const profile = getDifficultyProfile(targetDiff);
    const lowStep = Math.max(10, targetDiff - 20);
    const midStep = Math.max(10, targetDiff - 10);
    const highStep = Math.min(100, targetDiff + 10);

    const pool = [];
    for (let i = 0; i < slotCount; i++) {
      const r = (i * 100) / Math.max(1, slotCount);
      if (targetDiff <= 20) {
        pool.push(r < 75 ? targetDiff : Math.min(30, targetDiff + 10));
      } else if (targetDiff >= 90) {
        pool.push(r < 75 ? targetDiff : (targetDiff === 100 ? 80 : 80));
      } else if (r < profile.mix.easy * 0.6) {
        pool.push(lowStep);
      } else if (r < profile.mix.easy * 0.6 + profile.mix.hard * 0.45) {
        pool.push(highStep);
      } else if (r > 85) {
        pool.push(midStep);
      } else {
        pool.push(targetDiff);
      }
    }

    // Interleave across sections so Section A through E each reflect the selected difficulty
    const interleaved = new Array(slotCount);
    const stride = slotCount > 3 ? 3 : 1;
    let cursor = 0;
    for (let i = 0; i < slotCount; i++) {
      while (interleaved[cursor] !== undefined) {
        cursor = (cursor + 1) % slotCount;
      }
      interleaved[cursor] = pool[i];
      cursor = (cursor + stride) % slotCount;
    }
    return interleaved;
  }

  function getBoardPrefix(cls) {
    if (cls !== 10 && cls !== 12) return "";
    return `[CBSE Class ${cls} Competency] `;
  }

  // ---------- Parametric Mathematics Numerical Engine (Classes 1–12) ----------

  function mathHash(str) {
    let h = 2166136261;
    const s = String(str || "");
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function fmtFrac(num, den) {
    if (den === 0) return "0";
    if (den < 0) {
      num = -num;
      den = -den;
    }
    const g = gcd(num, den);
    const n = num / g;
    const d = den / g;
    return d === 1 ? String(n) : `${n}/${d}`;
  }

  function fmtSignedTerm(coeff, variable, isFirst) {
    if (coeff === 0) return "";
    const absC = Math.abs(coeff);
    const coeffStr = variable && absC === 1 ? "" : String(absC);
    const core = `${coeffStr}${variable || ""}`;
    if (isFirst) return coeff < 0 ? `-${core}` : core;
    return coeff < 0 ? ` - ${core}` : ` + ${core}`;
  }

  function formatQuadratic(a, b, c) {
    let s = "";
    const append = (coeff, v) => {
      if (coeff === 0) return;
      s += fmtSignedTerm(coeff, v, s.length === 0);
    };
    append(a, "x²");
    append(b, "x");
    append(c, "");
    return s || "0";
  }

  function uniqueDistractors(correctStr, rawCandidates, fallbackStep) {
    const cleanCorrect = String(correctStr).trim();
    const seen = new Set([cleanCorrect]);
    const out = [];
    for (const cand of rawCandidates) {
      const s = String(cand).trim();
      if (s && !seen.has(s)) {
        seen.add(s);
        out.push(s);
        if (out.length === 3) return out;
      }
    }

    // Parse clean unit-suffixed numbers (e.g. "24 cm²", "₹180", "5/12") so fallbacks match format
    const fracMatch = cleanCorrect.match(/^(-?\d+)\/(\d+)(.*)$/);
    const numMatch = cleanCorrect.match(/^([₹\-]?\s*)(-?\d+(?:\.\d+)?)(.*)$/);
    let step = 1;
    while (out.length < 3 && step < 40) {
      const sign = step % 2 === 1 ? 1 : -1;
      const offset = Math.ceil(step / 2) * (fallbackStep || 2);
      let cand = "";
      if (fracMatch) {
        const n = Number(fracMatch[1]) + sign * Math.ceil(step / 2);
        const d = Number(fracMatch[2]);
        const f = fmtFrac(n === 0 ? d + 1 : n, d);
        cand = `${f}${fracMatch[3]}`;
      } else if (numMatch) {
        const prefix = cleanCorrect.startsWith("₹") ? "₹" : "";
        const base = Number(cleanCorrect.replace(/^₹/, "").match(/^-?\d+(?:\.\d+)?/)?.[0] || 0);
        const val = Math.round((base + sign * offset) * 100) / 100;
        const unit = cleanCorrect.replace(/^₹?\s*-?\d+(?:\.\d+)?/, "");
        cand = `${prefix}${val}${unit}`;
      } else {
        cand = `${cleanCorrect} (Alt ${step})`;
      }
      if (!seen.has(cand)) {
        seen.add(cand);
        out.push(cand);
      }
      step += 1;
    }
    return out;
  }

  /**
   * Returns an array of mathematical problem-family generators for the given class band.
   * Each generator receives (seedVariant, slotDiff, chapter) and returns:
   * { tags, expr, prompt, answer, wrongCandidates, wrongVal, solution, subParts? }
   */
  function getMathFamilies(cls) {
    if (cls <= 2) {
      return [
        {
          tags: ["add", "sum", "number", "count"],
          build(v, diff) {
            const cap = cls === 1 ? 19 : 75;
            const a = (cls === 1 ? 8 : 18) + (v % cap);
            const b = (cls === 1 ? 4 : 14) + ((v * 5 + 3) % (cls === 1 ? 15 : 48));
            const ans = a + b;
            return {
              expr: `${a} + ${b}`,
              prompt: `Find the sum: ${a} + ${b}.`,
              answer: String(ans),
              wrongCandidates: [ans + 2, ans - 2, ans + 10, Math.abs(a - b)],
              wrongVal: String(ans + 10),
              solution: `Add ones and tens place carefully: ${a} + ${b} = ${ans}.`
            };
          }
        },
        {
          tags: ["subtract", "take away", "less", "left"],
          build(v) {
            const given = (cls === 1 ? 5 : 16) + ((v * 3) % (cls === 1 ? 12 : 34));
            const extra = (cls === 1 ? 6 : 19) + ((v * 7) % (cls === 1 ? 18 : 50));
            const total = given + extra;
            const ans = extra;
            return {
              expr: `${total} - ${given}`,
              prompt: `A basket has ${total} apples. ${given} apples are distributed. How many apples remain?`,
              answer: String(ans),
              wrongCandidates: [ans + 4, Math.max(1, ans - 3), total + given, ans + 10],
              wrongVal: String(ans + 4),
              solution: `Remaining apples = ${total} - ${given} = ${ans}.`
            };
          }
        },
        {
          tags: ["place", "tens", "ones", "digit", "expand"],
          build(v) {
            const h = cls === 1 ? 0 : 1 + (v % 8);
            const t = 2 + ((v * 3) % 7);
            const o = 1 + ((v * 7) % 8);
            const num = h * 100 + t * 10 + o;
            const ans = t * 10;
            return {
              expr: `Place value of ${t} in ${num}`,
              prompt: `Write the place value of digit ${t} in the number ${num}.`,
              answer: String(ans),
              wrongCandidates: [t, t * 100, o, ans + 10],
              wrongVal: String(t * 100),
              solution: `Digit ${t} stands in the tens column, so its place value is ${t} × 10 = ${ans}.`
            };
          }
        },
        {
          tags: ["group", "multiply", "times", "equal"],
          build(v) {
            const groups = 2 + (v % 7);
            const each = 2 + ((v * 5 + 1) % 8);
            const ans = groups * each;
            return {
              expr: `${groups} × ${each}`,
              prompt: `There are ${groups} trays and each tray holds ${each} laddoos. Find the total number of laddoos.`,
              answer: String(ans),
              wrongCandidates: [groups + each, ans + each, Math.max(2, ans - groups), ans + 4],
              wrongVal: String(groups + each),
              solution: `Total = ${groups} × ${each} = ${ans} laddoos.`
            };
          }
        },
        {
          tags: ["money", "rupee", "coin", "pattern", "skip"],
          build(v) {
            const n10 = 1 + (v % 5);
            const n5 = 1 + ((v * 3) % 6);
            const ans = n10 * 10 + n5 * 5;
            return {
              expr: `Value of ${n10}×₹10 + ${n5}×₹5`,
              prompt: `Riya has ${n10} coins of ₹10 and ${n5} coins of ₹5. Find the total money with her.`,
              answer: `₹${ans}`,
              wrongCandidates: [`₹${ans + 10}`, `₹${ans - 5}`, `₹${(n10 + n5) * 10}`, `₹${ans + 15}`],
              wrongVal: `₹${ans + 10}`,
              solution: `Total amount = (${n10} × ₹10) + (${n5} × ₹5) = ₹${n10 * 10} + ₹${n5 * 5} = ₹${ans}.`
            };
          }
        }
      ];
    }

    if (cls <= 5) {
      return [
        {
          tags: ["multiply", "product", "box", "row", "dozen"],
          build(v, diff) {
            const a = (diff > 50 ? 24 : 13) + (v % 37);
            const b = 12 + ((v * 5) % 24);
            const ans = a * b;
            return {
              expr: `${a} × ${b}`,
              prompt: `Calculate the product of ${a} and ${b}. (Hint: ${a} boxes each containing ${b} pencils).`,
              answer: String(ans),
              wrongCandidates: [ans + a, ans - b, ans + 100, (a + 1) * b],
              wrongVal: String(ans + a),
              solution: `${a} × ${b} = ${a} × (${Math.floor(b / 10) * 10} + ${b % 10}) = ${ans}.`
            };
          }
        },
        {
          tags: ["divide", "quotient", "remainder", "share", "equal"],
          build(v) {
            const div = 7 + (v % 11);
            const q = 14 + ((v * 3) % 35);
            const r = 1 + (v % (div - 1));
            const dividend = div * q + r;
            const askRem = v % 2 === 1;
            const ans = askRem ? r : q;
            return {
              expr: askRem ? `Remainder: ${dividend} ÷ ${div}` : `Quotient: ${dividend} ÷ ${div}`,
              prompt: `Divide ${dividend} by ${div} and find the ${askRem ? "remainder" : "quotient"}.`,
              answer: String(ans),
              wrongCandidates: askRem ? [r + 1, div - r, 0, q] : [q + 1, q - 1, q + 2, r],
              wrongVal: String(ans + 2),
              solution: `Using Division Algorithm: ${dividend} = ${div} × ${q} + ${r}. Hence Quotient = ${q}, Remainder = ${r}.`
            };
          }
        },
        {
          tags: ["area", "perimeter", "length", "breadth", "field", "fence", "square"],
          build(v) {
            const l = 12 + (v % 22);
            const b = 5 + ((v * 3) % 14);
            const isArea = v % 2 === 0;
            const ans = isArea ? l * b : 2 * (l + b);
            const unit = isArea ? "cm²" : "cm";
            return {
              expr: `${isArea ? "Area" : "Perimeter"} of ${l}cm × ${b}cm`,
              prompt: `Find the ${isArea ? "area" : "perimeter"} of a rectangular card of length ${l} cm and breadth ${b} cm.`,
              answer: `${ans} ${unit}`,
              wrongCandidates: [`${isArea ? 2 * (l + b) : l * b} ${unit}`, `${ans + 12} ${unit}`, `${Math.max(4, ans - 8)} ${unit}`, `${ans + l} ${unit}`],
              wrongVal: `${ans + 10} ${unit}`,
              solution: isArea
                ? `Area = Length × Breadth = ${l} × ${b} = ${ans} cm².`
                : `Perimeter = 2 × (Length + Breadth) = 2 × (${l} + ${b}) = 2 × ${l + b} = ${ans} cm.`
            };
          }
        },
        {
          tags: ["fraction", "part", "whole", "half", "quarter"],
          build(v) {
            const den = [6, 8, 9, 10, 12, 15][v % 6];
            const k = 2 + (v % (den - 2));
            const mult = 4 + ((v * 5) % 11);
            const whole = den * mult;
            const ans = k * mult;
            return {
              expr: `${k}/${den} of ${whole}`,
              prompt: `Find the value of ${k}/${den} of ${whole}.`,
              answer: String(ans),
              wrongCandidates: [ans + mult, Math.max(1, ans - mult), whole / den, ans + k],
              wrongVal: String(ans + mult),
              solution: `(${k}/${den}) × ${whole} = ${k} × (${whole} ÷ ${den}) = ${k} × ${mult} = ${ans}.`
            };
          }
        },
        {
          tags: ["time", "clock", "hour", "minute", "weight", "kg", "gram", "metre"],
          build(v) {
            const hrs = 2 + (v % 6);
            const mins = [15, 20, 25, 35, 45, 50][v % 6];
            const ans = hrs * 60 + mins;
            return {
              expr: `Convert ${hrs}h ${mins}m to mins`,
              prompt: `Convert ${hrs} hours ${mins} minutes completely into minutes.`,
              answer: `${ans} minutes`,
              wrongCandidates: [`${ans + 40} minutes`, `${ans - 20} minutes`, `${hrs * 100 + mins} minutes`, `${ans + 60} minutes`],
              wrongVal: `${hrs * 100 + mins} minutes`,
              solution: `1 hour = 60 minutes. Total = (${hrs} × 60) + ${mins} = ${hrs * 60} + ${mins} = ${ans} minutes.`
            };
          }
        },
        {
          tags: ["multiple", "factor", "hcf", "lcm", "cost", "money"],
          build(v) {
            const rate = 14 + (v % 19);
            const qty1 = 4 + (v % 5);
            const qty2 = 6 + ((v * 3) % 7);
            const total1 = rate * qty1;
            const ans = rate * qty2;
            return {
              expr: `${qty1} pens = ₹${total1}, find ${qty2}`,
              prompt: `If the cost of ${qty1} identical notebooks is ₹${total1}, calculate the cost of ${qty2} such notebooks.`,
              answer: `₹${ans}`,
              wrongCandidates: [`₹${ans + rate}`, `₹${Math.max(10, ans - rate)}`, `₹${total1 + qty2}`, `₹${ans + 20}`],
              wrongVal: `₹${ans + rate}`,
              solution: `Cost of 1 notebook = ₹${total1} ÷ ${qty1} = ₹${rate}. Cost of ${qty2} notebooks = ${qty2} × ₹${rate} = ₹${ans}.`
            };
          }
        }
      ];
    }

    if (cls <= 8) {
      return [
        {
          tags: ["integer", "negative", "whole", "rational"],
          build(v) {
            const a = -(2 + (v % 7));
            const b = 3 + ((v * 3) % 8);
            const c = 2 + ((v + 2) % 6);
            const d = -(4 + (v % 5));
            const ans = a * b - c * d;
            return {
              expr: `(${a})×${b} - ${c}×(${d})`,
              prompt: `Evaluate: (${a}) × ${b} - ${c} × (${d}).`,
              answer: String(ans),
              wrongCandidates: [a * b + c * d, -ans, ans + 6, ans - 8],
              wrongVal: String(a * b + c * d),
              solution: `(${a} × ${b}) = ${a * b}, and ${c} × (${d}) = ${c * d}. Thus ${a * b} - (${c * d}) = ${ans}.`
            };
          }
        },
        {
          tags: ["linear", "equation", "solve", "variable", "algebra"],
          build(v) {
            const a = 2 + (v % 6);
            const x = 3 + ((v * 3 + 1) % 9);
            const b = 4 + ((v * 5) % 15);
            const c = a * x + b;
            return {
              expr: `x where ${a}x + ${b} = ${c}`,
              prompt: `Solve the linear equation for x: ${a}x + ${b} = ${c}.`,
              answer: String(x),
              wrongCandidates: [x + 2, Math.max(1, x - 2), x + a, Math.round((c + b) / a)],
              wrongVal: String(x + 2),
              solution: `${a}x = ${c} - ${b} = ${c - b} => x = ${c - b} ÷ ${a} = ${x}.`
            };
          }
        },
        {
          tags: ["profit", "loss", "percent", "ratio", "interest", "discount", "comparing"],
          build(v) {
            const base = (2 + (v % 8)) * 100;
            const rate = [10, 15, 20, 25][v % 4];
            const isSI = v % 2 === 1;
            if (isSI) {
              const t = 2 + (v % 3);
              const ans = (base * rate * t) / 100;
              return {
                expr: `SI on ₹${base} at ${rate}% for ${t}y`,
                prompt: `Calculate the Simple Interest on ₹${base} at ${rate}% per annum for ${t} years.`,
                answer: `₹${ans}`,
                wrongCandidates: [`₹${ans + 50}`, `₹${Math.round(ans / t)}`, `₹${base + ans}`, `₹${ans - 40}`],
                wrongVal: `₹${ans + 100}`,
                solution: `SI = (P × R × T) / 100 = (${base} × ${rate} × ${t}) / 100 = ₹${ans}.`
              };
            }
            const sp = base + (base * rate) / 100;
            return {
              expr: `SP when CP=₹${base}, Gain=${rate}%`,
              prompt: `An article bought for ₹${base} is sold at a profit of ${rate}%. Find its Selling Price (SP).`,
              answer: `₹${sp}`,
              wrongCandidates: [`₹${base - (base * rate) / 100}`, `₹${sp + 40}`, `₹${base + rate}`, `₹${sp + 100}`],
              wrongVal: `₹${base - (base * rate) / 100}`,
              solution: `Profit = ${rate}% of ₹${base} = ₹${(base * rate) / 100}. Selling Price = ₹${base} + ₹${(base * rate) / 100} = ₹${sp}.`
            };
          }
        },
        {
          tags: ["triangle", "angle", "parallel", "line", "polygon", "quadrilateral"],
          build(v) {
            const a1 = 42 + ((v * 5) % 45);
            const a2 = 38 + ((v * 7) % 40);
            const ans = 180 - (a1 + a2);
            return {
              expr: `Third angle of Δ(${a1}°, ${a2}°)`,
              prompt: `Two angles of a triangle measure ${a1}° and ${a2}°. Find the measure of the third angle.`,
              answer: `${ans}°`,
              wrongCandidates: [`${ans + 12}°`, `${Math.max(10, 90 - Math.min(a1, a2))}°`, `${360 - (a1 + a2)}°`, `${a1 + a2}°`],
              wrongVal: `${ans + 10}°`,
              solution: `By Angle Sum Property of a triangle: ${a1}° + ${a2}° + x = 180° => x = 180° - ${a1 + a2}° = ${ans}°.`,
              wrongOffsetNote: true
            };
          }
        },
        {
          tags: ["pythagoras", "hypotenuse", "right", "square", "root"],
          build(v) {
            const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
            const scale = 1 + (v % 3);
            const tr = triples[v % triples.length];
            const a = tr[0] * scale;
            const b = tr[1] * scale;
            const c = tr[2] * scale;
            return {
              expr: `Hypotenuse for legs ${a}cm, ${b}cm`,
              prompt: `The two legs of a right-angled triangle measure ${a} cm and ${b} cm. Find the length of its hypotenuse.`,
              answer: `${c} cm`,
              wrongCandidates: [`${a + b} cm`, `${c + 2} cm`, `${Math.max(2, b - a)} cm`, `${c - 1} cm`],
              wrongVal: `${a + b} cm`,
              solution: `By Pythagoras Theorem: h = √(${a}² + ${b}²) = √(${a * a} + ${b * b}) = √${c * c} = ${c} cm.`
            };
          }
        },
        {
          tags: ["exponent", "power", "cube", "square"],
          build(v) {
            const base = [2, 3, 5][v % 3];
            const m = 4 + (v % 5);
            const n = 3 + ((v + 1) % 4);
            const p = m + n - (2 + (v % 3));
            const expAns = m + n - p;
            const ans = Math.pow(base, expAns);
            return {
              expr: `${base}^${m} × ${base}^${n} ÷ ${base}^${p}`,
              prompt: `Simplify using laws of exponents: (${base}^${m} × ${base}^${n}) ÷ ${base}^${p}.`,
              answer: String(ans),
              wrongCandidates: [ans * base, Math.round(ans / base) || 1, Math.pow(base, expAns + 2), base * expAns],
              wrongVal: String(base * expAns),
              solution: `${base}^(${m} + ${n} - ${p}) = ${base}^${expAns} = ${ans}.`
            };
          }
        },
        {
          tags: ["mensuration", "surface", "volume", "cuboid", "cube", "cylinder"],
          build(v) {
            const l = 5 + (v % 8);
            const b = 4 + ((v * 3) % 6);
            const h = 3 + ((v + 2) % 5);
            const isVol = v % 2 === 0;
            const ans = isVol ? l * b * h : 2 * (l * b + b * h + h * l);
            const unit = isVol ? "cm³" : "cm²";
            return {
              expr: `Cuboid ${isVol ? "Volume" : "TSA"} (${l}×${b}×${h})`,
              prompt: `Find the ${isVol ? "volume" : "total surface area"} of a cuboid of dimensions ${l} cm × ${b} cm × ${h} cm.`,
              answer: `${ans} ${unit}`,
              wrongCandidates: [`${ans + 24} ${unit}`, `${l * b * (isVol ? 2 : h)} ${unit}`, `${Math.max(10, ans - 16)} ${unit}`, `${2 * (l + b + h)} ${unit}`],
              wrongVal: `${ans + 24} ${unit}`,
              solution: isVol
                ? `Volume = l × b × h = ${l} × ${b} × ${h} = ${ans} cm³.`
                : `TSA = 2(lb + bh + hl) = 2(${l * b} + ${b * h} + ${h * l}) = 2 × ${l * b + b * h + h * l} = ${ans} cm².`
            };
          }
        },
        {
          tags: ["identity", "factor", "algebraic", "expression"],
          build(v) {
            const a = 92 + (v % 7);
            const b = 81 + ((v * 3) % 9);
            const ans = (a - b) * (a + b);
            return {
              expr: `${a}² - ${b}²`,
              prompt: `Using the algebraic identity a² - b² = (a - b)(a + b), evaluate ${a}² - ${b}².`,
              answer: String(ans),
              wrongCandidates: [ans + 20, Math.abs(ans - 40), (a - b) * (a - b), a * a + b * b],
              wrongVal: String(ans + 20),
              solution: `${a}² - ${b}² = (${a} - ${b})(${a} + ${b}) = ${a - b} × ${a + b} = ${ans}.`
            };
          }
        }
      ];
    }

    if (cls <= 10) {
      return [
        {
          tags: ["real", "number", "hcf", "lcm", "euclid"],
          build(v) {
            const g = [6, 8, 9, 12, 15, 18][v % 6];
            const m1 = 2 + (v % 5);
            const m2 = m1 + (m1 % 2 === 0 ? 1 : 2); // coprime or odd pair; force coprime check
            const a = g * m1;
            const b = g * m2;
            const hcf = gcd(a, b);
            const lcm = (a * b) / hcf;
            return {
              expr: `LCM(${a}, ${b}) if HCF=${hcf}`,
              prompt: `Given that HCF(${a}, ${b}) = ${hcf}, find LCM(${a}, ${b}).`,
              answer: String(lcm),
              wrongCandidates: [lcm + hcf, a * b, Math.round(lcm / 2), lcm + g],
              wrongVal: String(a * b),
              solution: `Using HCF(a, b) × LCM(a, b) = a × b: LCM(${a}, ${b}) = (${a} × ${b}) / ${hcf} = ${lcm}.`
            };
          }
        },
        {
          tags: ["polynomial", "zero", "quadratic", "factor", "remainder"],
          build(v) {
            const r1 = 1 + (v % 9);
            const r2 = -(1 + (Math.floor(v / 3) % 8));
            const sum = r1 + r2;
            const prod = r1 * r2;
            const b = -sum;
            const c = prod;
            const exprStr = formatQuadratic(1, b, c);
            const mode = v % 2;
            if (mode === 0) {
              const ans = r1 * r1 + r2 * r2;
              return {
                expr: `α² + β² for ${exprStr}`,
                prompt: `If α and β are the zeroes of the quadratic polynomial p(x) = ${exprStr}, find the value of α² + β².`,
                answer: String(ans),
                wrongCandidates: [sum * sum, ans + 4, Math.max(1, ans - 2), prod * prod],
                wrongVal: String(sum * sum),
                solution: `α + β = ${sum} and αβ = ${prod}. Hence α² + β² = (α + β)² - 2αβ = (${sum})² - 2(${prod}) = ${sum * sum} - (${2 * prod}) = ${ans}.`
              };
            }
            const D = b * b - 4 * c;
            return {
              expr: `Discriminant of ${exprStr}=0`,
              prompt: `Find the discriminant D of the quadratic equation ${exprStr} = 0.`,
              answer: String(D),
              wrongCandidates: [D + 8, Math.abs(b * b + 4 * c), Math.max(0, D - 4), -D],
              wrongVal: String(D + 8),
              solution: `Comparing with ax² + bx + c = 0: a = 1, b = ${b}, c = ${c}. D = b² - 4ac = (${b})² - 4(1)(${c}) = ${D}.`
            };
          }
        },
        {
          tags: ["linear", "pair", "equation", "two variable", "solution"],
          build(v) {
            const x0 = 2 + (v % 5);
            const y0 = 1 + ((v * 3 + 1) % 4);
            const a1 = 2 + (v % 3);
            const b1 = 1 + ((v + 1) % 3);
            const a2 = 1 + ((v + 2) % 3);
            const b2 = -(1 + (v % 2));
            const c1 = a1 * x0 + b1 * y0;
            const c2 = a2 * x0 + b2 * y0;
            const eq2Sign = b2 < 0 ? "-" : "+";
            const ans = x0 + y0;
            return {
              expr: `(x+y) for ${a1}x+${b1}y=${c1}, ${a2}x${eq2Sign}${Math.abs(b2)}y=${c2}`,
              prompt: `Solve the pair of linear equations ${a1}x + ${b1}y = ${c1} and ${a2}x ${eq2Sign} ${Math.abs(b2)}y = ${c2}, and find the value of (x + y).`,
              answer: String(ans),
              wrongCandidates: [ans + 2, x0 * y0, Math.max(1, ans - 2), x0 - y0],
              wrongVal: String(ans + 2),
              solution: `By elimination method, x = ${x0} and y = ${y0}. Substituting confirms both equations. Therefore x + y = ${x0} + ${y0} = ${ans}.`
            };
          }
        },
        {
          tags: ["arithmetic", "progression", "ap", "term", "series", "sum"],
          build(v) {
            const a = 3 + (v % 11);
            const d = 2 + ((v * 3) % 7);
            const n = 8 + (v % 13);
            const askSum = v % 2 === 1;
            if (askSum) {
              const sN = (n * (2 * a + (n - 1) * d)) / 2;
              return {
                expr: `S_${n} for AP a=${a}, d=${d}`,
                prompt: `Find the sum of the first ${n} terms of the Arithmetic Progression: ${a}, ${a + d}, ${a + 2 * d}, ...`,
                answer: String(sN),
                wrongCandidates: [sN + n, sN - d, a + (n - 1) * d, sN + 2 * a],
                wrongVal: String(sN + n),
                solution: `Here a = ${a}, d = ${d}, n = ${n}. Sₙ = (n/2)[2a + (n - 1)d] = (${n}/2)[${2 * a} + ${(n - 1) * d}] = ${sN}.`
              };
            }
            const aN = a + (n - 1) * d;
            return {
              expr: `T_${n} of AP ${a}, ${a + d}, ...`,
              prompt: `Find the ${n}th term of the Arithmetic Progression: ${a}, ${a + d}, ${a + 2 * d}, ...`,
              answer: String(aN),
              wrongCandidates: [aN + d, aN - d, a + n * d, aN + a],
              wrongVal: String(a + n * d),
              solution: `First term a = ${a}, common difference d = ${d}. a_${n} = a + (${n} - 1)d = ${a} + ${n - 1} × ${d} = ${aN}.`
            };
          }
        },
        {
          tags: ["coordinate", "distance", "midpoint", "section", "point"],
          build(v) {
            const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]];
            const tr = triples[v % triples.length];
            const x1 = -3 + (v % 7);
            const y1 = -2 + ((v * 3) % 6);
            const x2 = x1 + tr[0];
            const y2 = y1 + tr[1];
            const dist = tr[2];
            return {
              expr: `Dist A(${x1},${y1}) to B(${x2},${y2})`,
              prompt: `Find the exact distance between the points A(${x1}, ${y1}) and B(${x2}, ${y2}).`,
              answer: `${dist} units`,
              wrongCandidates: [`${dist + 2} units`, `${tr[0] + tr[1]} units`, `${dist - 1} units`, `${dist * 2} units`],
              wrongVal: `${tr[0] + tr[1]} units`,
              solution: `Distance = √[(${x2} - (${x1}))² + (${y2} - (${y1}))²] = √(${tr[0]}² + ${tr[1]}²) = √${dist * dist} = ${dist} units.`
            };
          }
        },
        {
          tags: ["circle", "tangent", "triangle", "similar", "bpt", "chord", "sector"],
          build(v) {
            const triples = [[5, 12, 13], [8, 15, 17], [7, 24, 25], [3, 4, 5]];
            const tr = triples[v % triples.length];
            const scale = 1 + (Math.floor(v / triples.length) % 4);
            const r = tr[0] * scale;
            const tangent = tr[1] * scale;
            const op = tr[2] * scale;
            return {
              expr: `Tangent PT (OP=${op}cm, r=${r}cm)`,
              prompt: `From an external point P at distance ${op} cm from centre O of a circle of radius ${r} cm, tangent PT is drawn. Find length PT.`,
              answer: `${tangent} cm`,
              wrongCandidates: [`${op - r} cm`, `${tangent + 2} cm`, `${op + r} cm`, `${r + 1} cm`],
              wrongVal: `${tangent + 2} cm`,
              solution: `Since OT ⊥ PT, by Pythagoras theorem PT = √(OP² - OT²) = √(${op}² - ${r}²) = √${tangent * tangent} = ${tangent} cm.`
            };
          }
        },
        {
          tags: ["trig", "sin", "cos", "tan", "height", "distance", "elevation", "angle"],
          build(v) {
            const a = 1 + (v % 8);
            const b = 1 + (Math.floor(v / 3) % 7);
            const c = 1 + ((v * 5 + 2) % 9);
            const mode = v % 3;
            if (mode === 0) {
              const ans = a + b + c;
              return {
                expr: `${4 * a}sin²30° + ${4 * b}cos²60° + ${c}tan²45°`,
                prompt: `Evaluate the trigonometric expression: ${4 * a} sin²30° + ${4 * b} cos²60° + ${c} tan²45°.`,
                answer: String(ans),
                wrongCandidates: [ans + 2, 2 * a + 2 * b + c, ans - 1, 4 * (a + b) + c],
                wrongVal: String(2 * a + 2 * b + c),
                solution: `sin30° = 1/2, cos60° = 1/2, tan45° = 1. Expression = ${4 * a}(1/4) + ${4 * b}(1/4) + ${c}(1) = ${a} + ${b} + ${c} = ${ans}.`
              };
            }
            if (mode === 1) {
              const ans = a + 4 * b;
              return {
                expr: `${4 * a}sin30°cos60° + ${b}sec²60°`,
                prompt: `Find the exact value of: ${4 * a} sin 30° cos 60° + ${b} sec²60°.`,
                answer: String(ans),
                wrongCandidates: [ans + 3, 2 * a + 2 * b, Math.max(2, ans - 2), a + 2 * b],
                wrongVal: String(a + 2 * b),
                solution: `sin30° = 1/2, cos60° = 1/2, sec60° = 2. Value = ${4 * a}(1/2)(1/2) + ${b}(4) = ${a} + ${4 * b} = ${ans}.`
              };
            }
            const base = 18 + (v % 27);
            return {
              expr: `Tower height (shadow=${base}m, θ=45°)`,
              prompt: `From a point ${base} m away from the foot of a vertical tower on level ground, the angle of elevation of its top is 45°. Find the height of the tower.`,
              answer: `${base} m`,
              wrongCandidates: [`${base * 2} m`, `${Math.round(base / 2)} m`, `${base + 10} m`, `${base - 4} m`],
              wrongVal: `${base * 2} m`,
              solution: `tan 45° = Height / ${base} => 1 = Height / ${base} => Height = ${base} m.`
            };
          }
        },
        {
          tags: ["surface", "volume", "cylinder", "cone", "sphere", "area", "circle"],
          build(v) {
            const k = 1 + (v % 6);
            const r = 7 * k;
            const h = 4 + (Math.floor(v / 2) % 13);
            const mode = v % 3;
            if (mode === 0) {
              const csa = 2 * 22 * k * h;
              return {
                expr: `Cylinder CSA (r=${r}cm, h=${h}cm)`,
                prompt: `Find the Curved Surface Area (CSA) of a right circular cylinder of radius ${r} cm and height ${h} cm. (Use π = 22/7).`,
                answer: `${csa} cm²`,
                wrongCandidates: [`${csa + 44} cm²`, `${Math.round(csa / 2)} cm²`, `${csa + 154} cm²`, `${22 * k * r} cm²`],
                wrongVal: `${csa + 44} cm²`,
                solution: `CSA = 2πrh = 2 × (22/7) × ${r} × ${h} = 44 × ${k * h} = ${csa} cm².`
              };
            }
            if (mode === 1) {
              const m = 2 + (v % 4);
              const ch = 3 * m;
              const vol = 22 * k * r * m;
              return {
                expr: `Cone Vol (r=${r}cm, h=${ch}cm)`,
                prompt: `Calculate the volume of a right circular cone of radius ${r} cm and height ${ch} cm. (Take π = 22/7).`,
                answer: `${vol} cm³`,
                wrongCandidates: [`${vol * 3} cm³`, `${vol + 154} cm³`, `${Math.max(100, vol - 154)} cm³`, `${22 * k * ch} cm³`],
                wrongVal: `${vol * 3} cm³`,
                solution: `Volume = (1/3)πr²h = (1/3) × (22/7) × ${r} × ${r} × ${ch} = ${vol} cm³.`
              };
            }
            const sa = 4 * 22 * k * r;
            return {
              expr: `Sphere SA (r=${r}cm)`,
              prompt: `Find the total surface area of a solid sphere of radius ${r} cm. (Take π = 22/7).`,
              answer: `${sa} cm²`,
              wrongCandidates: [`${sa / 2} cm²`, `${sa + 154} cm²`, `${Math.round((sa * 3) / 4)} cm²`, `${sa + 88} cm²`],
              wrongVal: `${sa / 2} cm²`,
              solution: `Surface Area = 4πr² = 4 × (22/7) × ${r} × ${r} = ${sa} cm².`
            };
          }
        },
        {
          tags: ["stat", "mean", "median", "mode", "data"],
          build(v) {
            const mean = 20 + (v % 25);
            const modeVal = mean + 3 * (1 + (v % 4));
            const median = (modeVal + 2 * mean) / 3;
            return {
              expr: `Median (Mode=${modeVal}, Mean=${mean})`,
              prompt: `In a moderately skewed distribution, the Mode is ${modeVal} and the Mean is ${mean}. Find the Median using the empirical formula.`,
              answer: String(median),
              wrongCandidates: [median + 3, median - 2, Math.round((modeVal + mean) / 2), mean],
              wrongVal: String(Math.round((modeVal + mean) / 2)),
              solution: `Empirical formula: 3 Median = Mode + 2 Mean = ${modeVal} + 2(${mean}) = ${modeVal + 2 * mean}. Hence Median = ${modeVal + 2 * mean} ÷ 3 = ${median}.`
            };
          }
        },
        {
          tags: ["probab", "card", "dice", "ball", "bag"],
          build(v) {
            const r = 2 + (v % 7);
            const b = 3 + (Math.floor(v / 2) % 8);
            const g = 1 + (Math.floor(v / 5) % 6);
            const tot = r + b + g;
            const notBlue = r + g;
            const askNotBlue = v % 2 === 1;
            const fav = askNotBlue ? notBlue : r;
            const ans = fmtFrac(fav, tot);
            return {
              expr: askNotBlue ? `P(not blue) bag(${r}R,${b}B,${g}G)` : `P(red) bag(${r}R,${b}B,${g}G)`,
              prompt: `A bag contains ${r} red, ${b} blue, and ${g} green balls. One ball is drawn at random. Find the probability of getting a ${askNotBlue ? "non-blue ball" : "red ball"}.`,
              answer: ans,
              wrongCandidates: [fmtFrac(tot - fav, tot), fmtFrac(b, tot), fmtFrac(fav + 1, tot + 1), fmtFrac(fav, tot + 2)],
              wrongVal: fmtFrac(tot - fav, tot),
              solution: `Total outcomes = ${r} + ${b} + ${g} = ${tot}. Favourable outcomes = ${fav}. Required probability = ${fav}/${tot} = ${ans}.`
            };
          }
        }
      ];
    }

    // Classes 11–12 Senior Secondary Mathematics
    return [
      {
        tags: ["set", "relation", "function", "union", "intersection"],
        build(v) {
          const nA = 18 + (v % 15);
          const nB = 14 + ((v * 3) % 12);
          const inter = 4 + (v % 7);
          const union = nA + nB - inter;
          return {
            expr: `n(A∪B) if n(A)=${nA},n(B)=${nB},n(A∩B)=${inter}`,
            prompt: `If n(A) = ${nA}, n(B) = ${nB} and n(A ∩ B) = ${inter}, find n(A ∪ B).`,
            answer: String(union),
            wrongCandidates: [nA + nB, union - inter, nA + nB + inter, union + 4],
            wrongVal: String(nA + nB),
            solution: `n(A ∪ B) = n(A) + n(B) - n(A ∩ B) = ${nA} + ${nB} - ${inter} = ${union}.`
          };
        }
      },
      {
        tags: ["complex", "modulus", "iota", "conjugate", "quadratic"],
        build(v) {
          const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
          const scale = 1 + (v % 2);
          const tr = triples[v % triples.length];
          const a = tr[0] * scale;
          const b = tr[1] * scale;
          const mod = tr[2] * scale;
          return {
            expr: `|${a} + ${b}i|`,
            prompt: `Find the modulus |z| of the complex number z = ${a} + ${b}i.`,
            answer: String(mod),
            wrongCandidates: [a + b, mod * mod, b - a, mod + 2],
            wrongVal: String(a + b),
            solution: `|z| = √(${a}² + ${b}²) = √(${a * a} + ${b * b}) = √${mod * mod} = ${mod}.`
          };
        }
      },
      {
        tags: ["permut", "combin", "binomial", "series", "gp"],
        build(v) {
          const n = 6 + (v % 6);
          const r = 2 + (v % 3);
          const fact = (k) => { let f = 1; for (let i = 2; i <= k; i += 1) f *= i; return f; };
          const nCr = Math.round(fact(n) / (fact(r) * fact(n - r)));
          const nPr = Math.round(fact(n) / fact(n - r));
          const askComb = v % 2 === 0;
          const ans = askComb ? nCr : nPr;
          return {
            expr: `${n}${askComb ? "C" : "P"}${r}`,
            prompt: `Evaluate the ${askComb ? "combination" : "permutation"} value ${n}${askComb ? "C" : "P"}${r}.`,
            answer: String(ans),
            wrongCandidates: [askComb ? nPr : nCr, ans + r, Math.max(2, ans - n), ans * 2],
            wrongVal: String(askComb ? nPr : nCr),
            solution: askComb
              ? `${n}C${r} = ${n}! / (${r}! × ${n - r}!) = ${ans}.`
              : `${n}P${r} = ${n}! / ${n - r}! = ${ans}.`
          };
        }
      },
      {
        tags: ["matrix", "matrices", "determinant", "inverse", "adjoint"],
        build(v) {
          const a = 2 + (v % 6);
          const b = 1 + ((v * 3) % 5);
          const c = 1 + ((v + 2) % 4);
          const d = 3 + ((v * 5) % 7);
          const det = a * d - b * c;
          const mode = v % 2;
          if (mode === 0) {
            return {
              expr: `det([[${a},${b}],[${c},${d}]])`,
              prompt: `Evaluate the determinant of the 2×2 matrix A = [[${a}, ${b}], [${c}, ${d}]].`,
              answer: String(det),
              wrongCandidates: [a * d + b * c, b * c - a * d, det + 4, det - 3],
              wrongVal: String(a * d + b * c),
              solution: `|A| = (${a} × ${d}) - (${b} × ${c}) = ${a * d} - ${b * c} = ${det}.`
            };
          }
          const k = 2 + (v % 3);
          const valP = 3 + (v % 6);
          const ans = Math.pow(k, 3) * valP;
          return {
            expr: `|${k}P| if P is 3×3 & |P|=${valP}`,
            prompt: `If P is a square matrix of order 3×3 such that |P| = ${valP}, find the value of |${k}P|.`,
            answer: String(ans),
            wrongCandidates: [k * valP, Math.pow(k, 2) * valP, ans + k, valP + 3],
            wrongVal: String(k * valP),
            solution: `For an n×n matrix P, |kP| = kⁿ|P|. Here n = 3, so |${k}P| = ${k}³ × ${valP} = ${Math.pow(k, 3)} × ${valP} = ${ans}.`
          };
        }
      },
      {
        tags: ["deriv", "differenti", "limit", "contin", "tangent", "normal", "maxima", "minima"],
        build(v) {
          const a = 1 + (v % 4);
          const b = 2 + ((v * 3) % 5);
          const c = 1 + ((v + 1) % 6);
          const d = 3 + (v % 9);
          const x0 = 1 + (v % 3);
          const deriv = 3 * a * x0 * x0 + 2 * b * x0 + c;
          return {
            expr: `f'(${x0}) for f(x)=${a}x³+${b}x²+${c}x+${d}`,
            prompt: `Find the derivative f'(${x0}) (slope of tangent at x = ${x0}) for the function f(x) = ${a}x³ + ${b}x² + ${c}x + ${d}.`,
            answer: String(deriv),
            wrongCandidates: [a * x0 * x0 * x0 + b * x0 * x0 + c * x0, deriv + 4, 6 * a * x0 + 2 * b, Math.max(2, deriv - b)],
            wrongVal: String(6 * a * x0 + 2 * b),
            solution: `f'(x) = ${3 * a}x² + ${2 * b}x + ${c}. Substituting x = ${x0}: f'(${x0}) = ${3 * a}(${x0 * x0}) + ${2 * b}(${x0}) + ${c} = ${deriv}.`
          };
        }
      },
      {
        tags: ["integr", "area", "definite", "indefinite", "calculus"],
        build(v) {
          const a = 1 + (v % 4);
          const k = 1 + ((v * 3) % 5);
          const m = 2 + (v % 4);
          const up = 1 + (v % 3);
          const ans = a * up * up * up + k * up * up + m * up;
          return {
            expr: `∫₀^${up} (${3 * a}x² + ${2 * k}x + ${m}) dx`,
            prompt: `Evaluate the definite integral: ∫₀^${up} (${3 * a}x² + ${2 * k}x + ${m}) dx.`,
            answer: String(ans),
            wrongCandidates: [ans + m, 3 * a * up * up + 2 * k * up + m, Math.max(2, ans - k * up), ans * 2],
            wrongVal: String(3 * a * up * up + 2 * k * up + m),
            solution: `Antiderivative F(x) = ${a === 1 ? "" : a}x³ + ${k === 1 ? "" : k}x² + ${m}x. Evaluating [F(${up}) - F(0)] = ${a}(${up}³) + ${k}(${up}²) + ${m}(${up}) = ${ans}.`
          };
        }
      },
      {
        tags: ["ode", "differential", "equation", "order", "degree"],
        build(v) {
          const a = 1 + (v % 5);
          const x0 = 1 + (v % 3);
          const y0 = 2 + ((v * 3) % 7);
          const x1 = x0 + 2;
          const C = y0 - a * x0 * x0;
          const y1 = a * x1 * x1 + C;
          return {
            expr: `y(${x1}) for dy/dx=${2 * a}x, y(${x0})=${y0}`,
            prompt: `Find y(${x1}) for the differential equation dy/dx = ${2 * a}x satisfying the initial condition y(${x0}) = ${y0}.`,
            answer: String(y1),
            wrongCandidates: [a * x1 * x1, y1 + 4, Math.max(1, y1 - 2), 2 * a * x1],
            wrongVal: String(a * x1 * x1),
            solution: `Integrating gives y = ${a === 1 ? "" : a}x² + C. Using y(${x0}) = ${y0}: C = ${y0} - ${a * x0 * x0} = ${C}. Thus y(${x1}) = ${a}(${x1}²) + (${C}) = ${y1}.`
          };
        }
      },
      {
        tags: ["vector", "3d", "plane", "line", "dot", "cross", "magnitude", "projection"],
        build(v) {
          if (v % 2 === 0) {
            const quads = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [3, 4, 12, 13]];
            const q = quads[v % quads.length];
            return {
              expr: `|${q[0]}î + ${q[1]}ĵ + ${q[2]}k̂|`,
              prompt: `Find the magnitude of the vector a⃗ = ${q[0]}î + ${q[1]}ĵ + ${q[2]}k̂.`,
              answer: String(q[3]),
              wrongCandidates: [q[0] + q[1] + q[2], q[3] * q[3], q[3] + 2, q[2]],
              wrongVal: String(q[0] + q[1] + q[2]),
              solution: `|a⃗| = √(${q[0]}² + ${q[1]}² + ${q[2]}²) = √(${q[0] * q[0] + q[1] * q[1] + q[2] * q[2]}) = ${q[3]}.`
            };
          }
          const m = 2 + (v % 6);
          const s = 1 + ((v * 3) % 4);
          const c = 2 * s;
          const lam = m - s;
          return {
            expr: `λ for (2î+${m}ĵ+k̂) ⊥ (λî-2ĵ+${c}k̂)`,
            prompt: `Find the value of scalar λ if the vectors a⃗ = 2î + ${m}ĵ + k̂ and b⃗ = λî - 2ĵ + ${c}k̂ are perpendicular.`,
            answer: String(lam),
            wrongCandidates: [lam + 2, -lam || m, lam + s, m + s],
            wrongVal: String(m + s),
            solution: `For orthogonal vectors, a⃗·b⃗ = 0 => 2λ + (${m})(-2) + 1(${c}) = 0 => 2λ = ${2 * m - c} => λ = ${lam}.`
          };
        }
      },
      {
        tags: ["probab", "bayes", "condition", "linear program", "lpp", "conic", "circle"],
        build(v) {
          const b = [4, 5, 6, 8][v % 4];
          const inter = 1 + (v % (b - 1));
          const ans = fmtFrac(inter, b);
          const pB = fmtFrac(b, 10);
          const pInt = fmtFrac(inter, 10);
          return {
            expr: `P(A|B) when P(A∩B)=${pInt}, P(B)=${pB}`,
            prompt: `If P(A ∩ B) = ${pInt} and P(B) = ${pB}, compute the conditional probability P(A | B).`,
            answer: ans,
            wrongCandidates: [fmtFrac(inter + 1, b + 1), fmtFrac(b - inter, b), fmtFrac(inter, 10), fmtFrac(b, 10)],
            wrongVal: fmtFrac(b - inter, b),
            solution: `P(A | B) = P(A ∩ B) / P(B) = (${inter}/10) / (${b}/10) = ${inter}/${b} = ${ans}.`
          };
        }
      }
    ];
  }

  function orderMathFamilies(families, chapter, indexSeed) {
    const ch = String(chapter || "").toLowerCase();
    const scored = families.map((fam, idx) => {
      let score = 0;
      for (const t of fam.tags) {
        if (ch.includes(t)) score += 2;
      }
      return { fam, idx, score };
    });
    const matched = scored.filter((x) => x.score > 0).map((x) => x.fam);
    const others = scored.filter((x) => x.score === 0).map((x) => x.fam);
    const ordered = matched.length > 0 ? [...matched, ...others] : families;
    return ordered[indexSeed % ordered.length];
  }

  function buildMathCaseScenario(cls, chapter, indexSeed, slotDiff) {
    const ch = chapter || "NCERT Mathematics";
    const v = indexSeed + slotDiff + (mathHash(ch) % 23);

    if (cls <= 5) {
      const ratePen = 12 + (v % 9);
      const rateBook = 35 + ((v * 3) % 25);
      const pens = 3 + (v % 5);
      const books = 2 + ((v + 1) % 4);
      const c1 = pens * ratePen;
      const c2 = books * rateBook;
      const total = c1 + c2;
      const paid = Math.ceil((total + 25) / 100) * 100;
      const change = paid - total;
      return {
        prompt: `Case Study (${ch}): During a school stationery drive, a packet of 1 pen costs ₹${ratePen} and 1 workbook costs ₹${rateBook}. A teacher buys ${pens} pens and ${books} workbooks, and hands over a ₹${paid} note.\n(i) Calculate the total cost of ${pens} pens.\n(ii) Find the total bill for pens and workbooks combined.\n(iii) How much balance amount will the shopkeeper return?`,
        answer: `(i) ₹${c1} (${pens} × ₹${ratePen}); (ii) ₹${total} (₹${c1} + ${books} × ₹${rateBook} = ₹${c1} + ₹${c2}); (iii) ₹${change} (₹${paid} - ₹${total}).`
      };
    }

    if (cls <= 8) {
      if (v % 2 === 1) {
        const P = (4 + (v % 6)) * 500;
        const R = [6, 8, 10, 12][v % 4];
        const T = 2 + (v % 3);
        const si = (P * R * T) / 100;
        const amt = P + si;
        const discPrice = Math.round(amt * 0.9);
        return {
          prompt: `Case Study (${ch}): A school science club deposits ₹${P} in a bank account earning ${R}% per annum simple interest for ${T} years.\n(i) Calculate the Simple Interest earned after ${T} years.\n(ii) Find the total amount available in the account after ${T} years.\n(iii) If equipment priced at the total amount receives a 10% educational discount, find the net payable amount.`,
          answer: `(i) ₹${si} ((${P}×${R}×${T})/100); (ii) ₹${amt} (₹${P} + ₹${si}); (iii) ₹${discPrice} (90% of ₹${amt}).`
        };
      }
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
      const tr = triples[v % triples.length];
      const l = tr[0] * (2 + (v % 3));
      const b = tr[1] * (2 + (v % 3));
      const diag = tr[2] * (2 + (v % 3));
      const perim = 2 * (l + b);
      const area = l * b;
      const rate = 20 + (v % 15);
      return {
        prompt: `Case Study (${ch}): A school rectangular sports court has length ${l} m and breadth ${b} m. A fence is planned along its boundary at ₹${rate} per metre.\n(i) Find the area of the rectangular court.\n(ii) Calculate the total cost of fencing the boundary once.\n(iii) Find the length of the diagonal walking path across the court.`,
        answer: `(i) ${area} m² (${l} × ${b}); (ii) ₹${perim * rate} (Perimeter = ${perim} m × ₹${rate}); (iii) ${diag} m (√(${l}² + ${b}²)).`
      };
    }

    if (cls <= 10) {
      const scenario = v % 3;
      if (scenario === 0) {
        const a = 40 + (v % 6) * 10;
        const d = 15 + (v % 4) * 5;
        const dayN = 8 + (v % 5);
        const termN = a + (dayN - 1) * d;
        const sumN = (dayN * (2 * a + (dayN - 1) * d)) / 2;
        return {
          prompt: `Case Study (${ch}): A student begins daily math practice solving ${a} problems in Week 1 and increases the weekly count uniformly by ${d} problems each week.\n(i) How many problems are solved in Week ${dayN}?\n(ii) Calculate the total cumulative problems solved after ${dayN} weeks.\n(iii) After how many weeks is the weekly count ${a + 6 * d}?`,
          answer: `(i) a_${dayN} = ${a} + ${dayN - 1}(${d}) = ${termN} problems; (ii) S_${dayN} = (${dayN}/2)[${2 * a} + ${(dayN - 1) * d}] = ${sumN} problems; (iii) n = 7th week (since a + 6d = ${a + 6 * d}).`
        };
      }
      if (scenario === 1) {
        const r = 7 * (1 + (v % 2));
        const h = 10 + (v % 6) * 2;
        const csa = (2 * 22 * (r / 7) * h);
        const vol = (22 * (r / 7) * r * h);
        return {
          prompt: `Case Study (${ch}): A cylindrical water tank at school has base radius ${r} cm and height ${h} cm (Take π = 22/7).\n(i) Calculate the curved surface area of the tank.\n(ii) Find the volume of water it can hold in cm³.\n(iii) What is the radius if the area of its circular lid is doubled in cm²?`,
          answer: `(i) CSA = 2πrh = ${csa} cm²; (ii) Volume = πr²h = ${vol} cm³; (iii) Area of 1 lid = ${22 * (r / 7) * r} cm², doubled area = ${2 * 22 * (r / 7) * r} cm², so r_new = ${r}√2 cm.`
        };
      }
      const x0 = 4 + (v % 5);
      const y0 = 2 + (v % 4);
      const p1 = 2 * x0 + 3 * y0;
      const p2 = 3 * x0 + 2 * y0;
      return {
        prompt: `Case Study (${ch}): Two coaching centres charge monthly fees where 2 Maths + 3 Science modules cost ₹${p1}00, while 3 Maths + 2 Science modules cost ₹${p2}00.\n(i) Find the cost of 1 Maths module (in hundreds of ₹).\n(ii) Find the cost of 1 Science module (in hundreds of ₹).\n(iii) Calculate the combined cost of 4 Maths and 1 Science module.`,
        answer: `(i) Solving 2x + 3y = ${p1} and 3x + 2y = ${p2} gives Maths module x = ₹${x0}00; (ii) Science module y = ₹${y0}00; (iii) 4(${x0}00) + ${y0}00 = ₹${4 * x0 + y0}00.`
      };
    }

    // Classes 11–12 Case Study
    if (v % 3 === 1) {
      const a11 = 3 + (v % 5);
      const a12 = 1 + (v % 4);
      const a21 = 2 + ((v * 3) % 4);
      const a22 = 4 + (v % 6);
      const detA = a11 * a22 - a12 * a21;
      const x1 = 2 + (v % 3);
      const x2 = 1 + ((v + 1) % 4);
      const b1 = a11 * x1 + a12 * x2;
      const b2 = a21 * x1 + a22 * x2;
      return {
        prompt: `Case Study (${ch}): A factory tracks two unit costs x and y via matrix A = [[${a11}, ${a12}], [${a21}, ${a22}]] solving ${a11}x + ${a12}y = ${b1} and ${a21}x + ${a22}y = ${b2}.\n(i) Evaluate the determinant |A|.\n(ii) Find the value of |2A| for this 2×2 matrix.\n(iii) Solve for the unit cost sum (x + y).`,
        answer: `(i) |A| = (${a11}×${a22}) - (${a12}×${a21}) = ${detA}; (ii) |2A| = 2²|A| = 4 × (${detA}) = ${4 * detA}; (iii) x = ${x1}, y = ${x2} => x + y = ${x1 + x2}.`
      };
    }
    const a = 2 + (v % 3);
    const b = 1 + (v % 4);
    const t0 = 2 + (v % 3);
    const rate = 2 * a * t0 + b;
    const valAtT = a * t0 * t0 + b * t0;
    const integral0to2 = a * 8 + b * 2;
    return {
      prompt: `Case Study (${ch}): A particle moves along a straight track so that its displacement in metres at time t seconds is given by s(t) = ${a}t² + ${b}t.\n(i) Compute the displacement at t = ${t0} seconds.\n(ii) Find the instantaneous velocity v(t) = ds/dt at t = ${t0} s.\n(iii) Evaluate the definite integral ∫₀² (${3 * a}t² + ${b}) dt.`,
      answer: `(i) s(${t0}) = ${a}(${t0 * t0}) + ${b}(${t0}) = ${valAtT} m; (ii) v(t) = ${2 * a}t + ${b} => v(${t0}) = ${rate} m/s; (iii) [${a}t³ + ${b}t]₀² = ${integral0to2}.`
    };
  }

  /**
   * Builds a strictly numerical, uniquely parameterized Mathematics question
   * for any class (1–12) and any of the 9 CBSE question types.
   */
  function buildMathNumerical({ book, chapter, slot, slotDiff, indexSeed }) {
    const cls = book.classLevel;
    const families = getMathFamilies(cls);
    const chSeed = mathHash(chapter);
    const fam = orderMathFamilies(families, chapter, indexSeed + Math.floor(slotDiff / 20));
    const variant = indexSeed * 13 + Math.floor(slotDiff / 10) * 5 + (chSeed % 29);
    const problem = fam.build(variant, slotDiff);

    let prompt = "";
    let options = null;
    let pairs = null;
    let answer = "";

    if (slot.type === "MCQ") {
      prompt = problem.prompt;
      const distractors = uniqueDistractors(problem.answer, problem.wrongCandidates, 2);
      const rotated = rotateMcqOptions(problem.answer, distractors, indexSeed + variant);
      options = rotated.options;
      answer = `${rotated.answer} — ${problem.solution}`;
    } else if (slot.type === "TF") {
      const isTrue = (indexSeed + Math.floor(slotDiff / 10)) % 2 === 0;
      const shownVal = isTrue ? problem.answer : (problem.wrongVal || uniqueDistractors(problem.answer, problem.wrongCandidates, 3)[0]);
      prompt = `State True or False: ${problem.expr} equals ${shownVal}.`;
      answer = isTrue
        ? `True — ${problem.solution}`
        : `False — Exact value is ${problem.answer}. ${problem.solution}`;
    } else if (slot.type === "FIB") {
      prompt = `Fill in the blank with the exact numerical value: ${problem.expr} = ________.`;
      answer = `${problem.answer} — ${problem.solution}`;
    } else if (slot.type === "AR") {
      const arMode = (indexSeed + slotDiff) % 3;
      const secondary = orderMathFamilies(families, chapter, indexSeed + 2).build(variant + 7, slotDiff);
      if (arMode === 0) {
        prompt = `Assertion (A): ${problem.expr} = ${problem.answer}.\nReason (R): ${problem.solution}`;
        answer = "(A) Both A and R are true, and R is the correct explanation of A.";
      } else if (arMode === 1) {
        prompt = `Assertion (A): ${problem.expr} = ${problem.answer}.\nReason (R): ${secondary.expr} evaluates to ${secondary.answer}.`;
        answer = "(B) Both A and R are true, but R is NOT the correct explanation of A.";
      } else {
        const fake = problem.wrongVal || uniqueDistractors(problem.answer, problem.wrongCandidates, 4)[0];
        prompt = `Assertion (A): ${problem.expr} = ${fake}.\nReason (R): ${problem.solution}`;
        answer = `(D) A is false (exact value is ${problem.answer}), but R is true.`;
      }
    } else if (slot.type === "MATCH") {
      const usedAnswers = new Set();
      const rowPairs = [];
      for (let k = 0; k < 12 && rowPairs.length < 4; k += 1) {
        const f = families[(indexSeed + k) % families.length];
        const p = f.build(variant + k * 5 + 1, slotDiff);
        if (!usedAnswers.has(p.answer)) {
          usedAnswers.add(p.answer);
          rowPairs.push({ left: p.expr, right: p.answer });
        }
      }
      prompt = `Match each mathematical expression in Column A with its exact numerical value in Column B:`;
      pairs = rowPairs;
      answer = rowPairs.map((rp, idx) => `${idx + 1} → ${rp.right}`).join(" | ");
    } else if (slot.type === "CASE") {
      const cCase = buildMathCaseScenario(cls, chapter, indexSeed, slotDiff);
      prompt = cCase.prompt;
      answer = cCase.answer;
    } else if (slot.type === "LA") {
      // Multi-part 5-mark Long Answer numerical problem with complete solved workings
      const partB = orderMathFamilies(families, chapter, indexSeed + 5).build(variant + 11, slotDiff);
      prompt = `(a) ${problem.prompt}\n(b) ${partB.prompt} Show complete step-by-step calculation for both parts.`;
      answer = `(a) ${problem.answer} — ${problem.solution}\n(b) ${partB.answer} — ${partB.solution}`;
    } else {
      // VSA (1-2m), SA (3m): concrete numerical problems with full step markings
      prompt = problem.prompt;
      answer = `${problem.answer}. Working: ${problem.solution} (Marks: Formula/Setup 1m · Accurate Calculation · Final Value ${problem.answer}).`;
    }

    if ((cls === 10 || cls === 12) && (slot.type === "VSA" || slot.type === "SA" || slot.type === "LA" || slot.type === "CASE")) {
      const bPrefix = getBoardPrefix(cls);
      if (bPrefix && !prompt.startsWith("[")) {
        prompt = bPrefix + prompt;
      }
    }

    return {
      section: slot.section,
      type: slot.type,
      marks: slot.marks,
      diff: slotDiff,
      chapter: chapter,
      prompt,
      options,
      pairs,
      answer,
      locked: false
    };
  }

  /**
   * Synthesizes a chapter-specific, grade-appropriate, difficulty-calibrated NCERT question
   * aligned with CBSE syllabus standards and 10%–100% difficulty level.
   */
  function synthesizeQuestion({ book, chapter, slot, slotDiff, indexSeed }) {
    const cls = book.classLevel;
    const dom = book.domain;
    const isHindiBook = book.subject.toLowerCase().includes("hindi");
    const isSanskrit = book.subject.toLowerCase().includes("sanskrit");

    // Helper for difficulty-adjusted cognitive verbs
    const tier = slotDiff <= 30 ? "low" : slotDiff <= 60 ? "mid" : slotDiff <= 80 ? "high" : "max";

    // Language-specific prompts if Hindi/Sanskrit textbook
    if (isHindiBook) {
      return buildHindiQuestion({ book, chapter, slot, slotDiff, tier, indexSeed });
    }
    if (isSanskrit) {
      return buildSanskritQuestion({ book, chapter, slot, slotDiff, tier, indexSeed });
    }

    // Mathematics (Classes 1–12): strictly unique, concrete solved numericals across all 9 question types
    if (dom === "math") {
      return buildMathNumerical({ book, chapter, slot, slotDiff, indexSeed });
    }

    let built = null;
    if (slot.type === "MCQ") {
      built = buildMCQ({ book, chapter, slot, slotDiff, tier, dom, cls, indexSeed });
    } else if (slot.type === "TF") {
      built = buildTrueFalse({ book, chapter, slot, slotDiff, tier, dom, cls, indexSeed });
    } else if (slot.type === "FIB") {
      built = buildFillBlank({ book, chapter, slot, slotDiff, tier, dom, cls, indexSeed });
    } else if (slot.type === "AR") {
      built = buildAssertionReason({ book, chapter, slot, slotDiff, dom, indexSeed });
    } else if (slot.type === "MATCH") {
      built = buildMatchFollowing({ book, chapter, slot, slotDiff, dom, cls });
    } else if (slot.type === "CASE") {
      built = buildCaseStudy({ book, chapter, slot, slotDiff, tier, dom, cls });
    } else {
      // VSA, SA, LA stems tailored by domain, class level, and difficulty tier
      const stems = getDomainStems(dom, cls, slot.type, tier, chapter, book.subject);
      const picked = stems[indexSeed % stems.length];
      built = {
        section: slot.section,
        type: slot.type,
        marks: slot.marks,
        diff: slotDiff,
        chapter: chapter,
        prompt: picked.prompt,
        options: null,
        pairs: null,
        answer: `${picked.answer} (Step Marking Scheme: Definition/Formula 1m · Core Reasoning/Working · Final Conclusion).`,
        locked: false
      };
    }

    // Tag Class 10 & 12 subjective/case items cleanly with CBSE Board pattern
    if ((cls === 10 || cls === 12) && built && (slot.type === "SA" || slot.type === "LA" || slot.type === "CASE" || slot.type === "VSA")) {
      const bPrefix = getBoardPrefix(cls);
      if (bPrefix && !built.prompt.startsWith("[")) {
        built.prompt = bPrefix + built.prompt;
      }
    }
    return built;
  }

  function buildTrueFalse({ book, chapter, slot, slotDiff, tier, dom, cls, indexSeed }) {
    const isFalseItem = indexSeed % 2 === 1;
    const stmtByDom = {
      math: isFalseItem
        ? `State True or False: In "${chapter}" (Class ${cls} Mathematics), the key relation remains valid even when division by zero or invalid domain limits occur.`
        : `State True or False: Standard properties and identities taught in "${chapter}" (${book.subject}) hold under defined domain conditions.`,
      science: isFalseItem
        ? `State True or False: According to "${chapter}" (${book.subject}), observed experimental outcomes stay identical even when primary controlling factors are reversed.`
        : `State True or False: The scientific law and observable properties studied in "${chapter}" apply consistently under standard NCERT experimental conditions.`,
      language: isFalseItem
        ? `State True or False: In "${chapter}" (${book.title}), the central conflict resolves without any change in character perspective or realisation.`
        : `State True or False: The narrative and central theme in "${chapter}" reflect human values and character insight emphasized in NCERT.`,
      social: isFalseItem
        ? `State True or False: Developments discussed in "${chapter}" (${book.subject}) occurred independently of social, economic, or civic institutions.`
        : `State True or False: Institutional, geographical, or historical factors studied in "${chapter}" directly shaped the chapter's key outcomes.`
    };
    const prompt = stmtByDom[dom] || stmtByDom.social;
    const ans = isFalseItem
      ? `False — Check exact NCERT conditions/details from "${chapter}".`
      : `True — Directly aligns with NCERT concepts in "${chapter}".`;
    return {
      section: slot.section,
      type: "TF",
      marks: slot.marks,
      diff: slotDiff,
      chapter,
      prompt,
      options: ["True", "False"],
      pairs: null,
      answer: ans,
      locked: false,
      verifyStatus: "unverified",
      verifyNote: ""
    };
  }

  function buildFillBlank({ book, chapter, slot, slotDiff, tier, dom, cls, indexSeed }) {
    const templates = {
      math: [
        `In "${chapter}" (Class ${cls} Maths), the standard relation connecting primary quantities is governed by ________.`,
        `When verifying boundary values in "${chapter}", the coefficient/parameter must satisfy ________.`
      ],
      science: [
        `In "${chapter}" (${book.subject}), the measurable physical/biological quantity that governs the core phenomenon is ________.`,
        `According to NCERT Class ${cls} "${chapter}", changing the primary variable produces a corresponding change in ________.`
      ],
      language: [
        `In the lesson "${chapter}" (${book.title}), the central theme highlights the importance of ________.`,
        `The turning point in "${chapter}" reveals the protagonist's realisation regarding ________.`
      ],
      social: [
        `In "${chapter}" (${book.subject}), the major factor responsible for transforming society/institutions was ________.`,
        `According to Class ${cls} NCERT "${chapter}", the key feature that distinguishes this topic is ________.`
      ]
    };
    const list = templates[dom] || templates.social;
    return {
      section: slot.section,
      type: "FIB",
      marks: slot.marks,
      diff: slotDiff,
      chapter,
      prompt: list[indexSeed % list.length],
      options: null,
      pairs: null,
      answer: `Key NCERT term/concept from "${chapter}" per textbook definition.`,
      locked: false,
      verifyStatus: "unverified",
      verifyNote: ""
    };
  }

  function buildAssertionReason({ book, chapter, slot, slotDiff, dom, indexSeed }) {
    const arFocus = dom === "math"
      ? `the key theorem/identity derived in "${chapter}" remains valid under specified constraints`
      : dom === "science"
        ? `observed outcomes in "${chapter}" depend directly on the governing scientific principle`
        : dom === "language"
          ? `the central conflict in "${chapter}" highlights the author's core message`
          : `key factors examined in "${chapter}" directly influenced subsequent outcomes`;
    const isC = indexSeed % 4 === 2;
    const reason = isC
      ? `Reason (R): Standard NCERT boundary conditions are always violated in every textbook problem.`
      : `Reason (R): Textual evidence and standard NCERT principles substantiate this relationship.`;
    return {
      section: slot.section,
      type: "AR",
      marks: slot.marks,
      diff: slotDiff,
      chapter,
      prompt: `Assertion (A): In "${chapter}" (${book.subject}), ${arFocus}.\n${reason}`,
      options: [
        "Both A and R are true, and R is the correct explanation of A",
        "Both A and R are true, but R is not the correct explanation of A",
        "A is true, but R is false",
        "A is false, but R is true"
      ],
      pairs: null,
      answer: isC
        ? "(C) A is true, but R is false."
        : "(A) Both A and R are true, and R correctly explains A.",
      locked: false,
      verifyStatus: "unverified",
      verifyNote: ""
    };
  }

  function buildMatchFollowing({ book, chapter, slot, slotDiff, dom, cls }) {
    const pairsByDom = {
      math: [
        { left: `Core Term (${chapter})`, right: "NCERT standard definition" },
        { left: "Governing Formula / Theorem", right: "Applicable domain rule" },
        { left: "Unit / Dimension Check", right: "Verification step" },
        { left: "Boundary Condition", right: "Limiting case constraint" }
      ],
      science: [
        { left: `Primary Law (${chapter})`, right: "Fundamental governing relation" },
        { left: "Controlled Variable", right: "Experimental baseline" },
        { left: "Observed Effect", right: "Measured output" },
        { left: "Real-Life Application", right: "Everyday scientific use" }
      ],
      language: [
        { left: `Protagonist / Poet (${chapter})`, right: "Central voice of the text" },
        { left: "Setting / Context", right: "Background shaping events" },
        { left: "Turning Point", right: "Moment of realisation" },
        { left: "Literary Theme", right: "Core message to reader" }
      ]
    };
    const pairs = pairsByDom[dom] || [
      { left: `Key Concept (${chapter})`, right: "Core NCERT idea" },
      { left: "Historical / Civic Cause", right: "Driving structural factor" },
      { left: "Institutional Role", right: "Governance & community impact" },
      { left: "Outcome / Significance", right: `Long-term takeaway (Class ${cls})` }
    ];
    return {
      section: slot.section,
      type: "MATCH",
      marks: slot.marks,
      diff: slotDiff,
      chapter,
      prompt: `Match Column A with the corresponding entries in Column B based on "${chapter}" (${book.subject}):`,
      options: null,
      pairs,
      answer: "1 → (c), 2 → (a), 3 → (d), 4 → (b) (verify shuffled column order on printed key).",
      locked: false,
      verifyStatus: "unverified",
      verifyNote: ""
    };
  }

  function rotateMcqOptions(correctText, distractors, seed) {
    const labels = ["A", "B", "C", "D"];
    const pos = seed % 4;
    const opts = distractors.slice(0, 3);
    opts.splice(pos, 0, correctText);
    return {
      options: opts,
      answer: `(${labels[pos]}) ${correctText}`
    };
  }

  function buildMCQ({ book, chapter, slot, slotDiff, tier, dom, cls, indexSeed }) {
    // At high difficulty (>=70%), include Assertion-Reason & Analytical MCQs on alternating items
    if (slotDiff >= 70 && indexSeed % 2 === 1 && cls >= 6) {
      const arFocus = dom === "math"
        ? `the key relation derived in "${chapter}" remains valid under specified constraints`
        : dom === "science"
          ? `observed experimental outcomes in "${chapter}" depend directly on the governing law`
          : dom === "language"
            ? `the central conflict in "${chapter}" deepens the reader's insight into human values`
            : `events and concepts in "${chapter}" directly shaped the chapter's main outcome`;
      return {
        section: slot.section,
        type: "MCQ",
        marks: slot.marks,
        diff: slotDiff,
        chapter: chapter,
        prompt: `Assertion (A): In "${chapter}" (${book.subject}), ${arFocus}.\nReason (R): Textual evidence and NCERT principles substantiate this relationship.`,
        options: [
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false",
          "A is false, but R is true"
        ],
        answer: "(A) Both A and R are true, and R correctly explains A.",
        locked: false
      };
    }

    const domainMcqs = {
      language: {
        low: {
          prompt: `Which statement best captures the core theme of "${chapter}" (${book.title})?`,
          correct: `The central message and character insight presented in "${chapter}"`,
          wrong: [`An unrelated historical timeline`, `A purely scientific formula`, `An unmentioned sub-plot`]
        },
        mid: {
          prompt: `What motivates the key turning point in "${chapter}" (${book.subject}, Class ${cls})?`,
          correct: `A pivotal realisation or conflict revealed through the narrative of "${chapter}"`,
          wrong: [`Purely accidental weather changes`, `A rule borrowed from an unrelated textbook`, `Complete absence of character agency`]
        },
        high: {
          prompt: `Which literary/critical inference is best supported by "${chapter}" at ${slotDiff}% analytical depth?`,
          correct: `Tone, symbolism, and dialogue work together in "${chapter}" to convey deeper meaning`,
          wrong: [`The author uses literal statements with zero figurative intent`, `All characters remain static throughout`, `Historical context has no bearing on the text`]
        }
      },
      math: {
        low: {
          prompt: `Which foundational concept forms the starting point of "${chapter}" (Class ${cls} Maths)?`,
          correct: `Standard NCERT definition and notation introduced in "${chapter}"`,
          wrong: [`Division by zero`, `Arbitrary non-standard approximation`, `Unrelated statistical variance`]
        },
        mid: {
          prompt: `When solving standard exercises in "${chapter}", which condition must be verified first?`,
          correct: `Domain restrictions, sign conventions, and applicable identity in "${chapter}"`,
          wrong: [`Ignoring coefficients and signs`, `Substituting random values without checking`, `Dropping dimensional units`]
        },
        high: {
          prompt: `For an HOTS extension of "${chapter}" (${slotDiff}% difficulty), when does a degenerate or boundary case arise?`,
          correct: `When critical parameters reach limiting values specified in "${chapter}" theorems`,
          wrong: [`Always for every positive integer`, `Never under real number solutions`, `Only when equations are linearised arbitrarily`]
        }
      },
      science: {
        low: {
          prompt: `Identify the primary phenomenon or process explained in "${chapter}" (Class ${cls} ${book.subject}):`,
          correct: `Fundamental principle and observable property covered in "${chapter}"`,
          wrong: [`Perpetual motion violating conservation laws`, `Unverified folklore`, `Purely fictional mechanism`]
        },
        mid: {
          prompt: `In an experiment based on "${chapter}", what happens when the primary controlling factor is altered?`,
          correct: `The measured response shifts predictably according to the NCERT law in "${chapter}"`,
          wrong: [`Results become completely independent of setup`, `Conservation laws cease to hold`, `Measurement units change randomly`]
        },
        high: {
          prompt: `An analytical perturbation is introduced to a system from "${chapter}" (${slotDiff}% depth). Which deduction is valid?`,
          correct: `Net behaviour follows the coupled relationship between variables in "${chapter}"`,
          wrong: [`Secondary variables override fundamental laws completely`, `Equilibrium reverses spontaneously without input`, `System energy increases without external work`]
        }
      },
      social: {
        low: {
          prompt: `Which core idea is highlighted in "${chapter}" (Class ${cls} ${book.subject})?`,
          correct: `Primary historical, geographical, or civic development in "${chapter}"`,
          wrong: [`An unrelated modern software protocol`, `A purely chemical reaction`, `An imaginary continent`]
        },
        mid: {
          prompt: `Which factor contributed most directly to the developments examined in "${chapter}"?`,
          correct: `The socio-economic and institutional conditions detailed in "${chapter}"`,
          wrong: [`Complete isolation from governance and society`, `Random chance with no structural cause`, `Absence of human or resource interaction`]
        },
        high: {
          prompt: `Evaluating "${chapter}" critically (${slotDiff}% level), which long-term consequence stands out?`,
          correct: `Structural shifts in institutions, livelihoods, or policy rooted in "${chapter}"`,
          wrong: [`Zero continuity with later developments`, `Uniform identical outcomes across every region`, `Complete irrelevance to democratic or economic systems`]
        }
      }
    };

    const set = domainMcqs[dom] || domainMcqs.social;
    const item = tier === "low" ? set.low : tier === "mid" ? set.mid : set.high;
    const rotated = rotateMcqOptions(item.correct, item.wrong, indexSeed);

    return {
      section: slot.section,
      type: "MCQ",
      marks: slot.marks,
      diff: slotDiff,
      chapter: chapter,
      prompt: item.prompt,
      options: rotated.options,
      answer: rotated.answer,
      locked: false
    };
  }

  function buildCaseStudy({ book, chapter, slot, slotDiff, tier, dom, cls }) {
    const contextMap = {
      math: `A real-world mathematical model inspired by "${chapter}" is constructed during a Class ${cls} school project. Students collect two sets of measurements and verify relationships using standard NCERT formulas.`,
      science: `During a laboratory investigation on "${chapter}", a Class ${cls} student records observations under controlled conditions and notes how changing a primary variable alters the experimental outcome.`,
      commerce: `An Indian enterprise analyses quarterly records using principles from "${chapter}" to optimise decisions while staying compliant with regulatory standards.`,
      cs: `A software module based on "${chapter}" processes structured student records and validates edge-case inputs before storing output.`,
      social: `Read the following excerpt relating to "${chapter}" (Class ${cls} ${book.subject}): Historical and institutional evidence highlights how policy decisions, geography, and civic participation shaped societal outcomes.`,
      language: `Read a selected extract connected to the themes of "${chapter}" (${book.title}). Pay close attention to tone, imagery, and character motivation.`,
      arts: `Observe the stylistic composition and cultural heritage discussed in "${chapter}" (${book.title}).`
    };

    const subQ = slotDiff >= 80
      ? `(i) Identify the underlying principle from "${chapter}". (1m)\n(ii) Analyse how a limiting/edge-case perturbation alters the result. (1m)\n(iii) Justify an optimal solution or critique with clear reasoning. (2m)`
      : `(i) State the core concept from "${chapter}" illustrated here. (1m)\n(ii) Explain one direct application based on the passage. (1m)\n(iii) Solve or interpret the concluding question using NCERT concepts. (2m)`;

    return {
      section: slot.section,
      type: "CASE",
      marks: slot.marks,
      diff: slotDiff,
      chapter: chapter,
      prompt: `Case-Based / Source Question (${chapter}):\n${contextMap[dom] || contextMap.social}\n${subQ}`,
      options: null,
      answer: `Marking Scheme (${slot.marks}m): 1m for accurate identification from "${chapter}", 1m for correct intermediate analysis, 2m for complete justified conclusion.`,
      locked: false
    };
  }

  function getDomainStems(dom, cls, type, tier, chapter, subject) {
    const isYoung = cls <= 5;
    if (dom === "math") {
      if (isYoung) {
        return {
          low: [
            { prompt: `Write and solve two simple number examples based on "${chapter}".`, answer: `Award full marks for accurate basic computation and clear steps.` }
          ],
          mid: [
            { prompt: `Solve a word problem based on "${chapter}": Frame a real-life situation with numbers and show step-by-step calculation.`, answer: `1m for correct equation/statement, remaining marks for accurate final answer with units.` }
          ],
          high: [
            { prompt: `Puzzle Challenge (${chapter}): Find the missing value/pattern using two different steps and explain how you checked your answer.`, answer: `Award marks for logical breakdown, exact arithmetic, and verification step.` }
          ],
          max: [
            { prompt: `Mastery Problem (${chapter}): Solve a multi-step story problem involving comparison and verify whether an alternate method gives the same result.`, answer: `Full marks for multi-step reasoning, clear explanation, and accurate verification.` }
          ]
        }[tier];
      }
      return {
        low: [
          { prompt: `State the primary definition / formula studied in "${chapter}" and illustrate it with one direct numerical example.`, answer: `1m for exact formula/definition, remaining marks for correct solved example.` }
        ],
        mid: [
          { prompt: `Using standard NCERT methods from "${chapter}", solve a structured problem showing all intermediate steps and units clearly.`, answer: `Step marking: Given & Formula (1m), Substitution & Simplification (1m), Final Result (1–2m).` }
        ],
        high: [
          { prompt: `Prove or verify a key property from "${chapter}" and apply it to find unknown parameters under given boundary conditions.`, answer: `Award marks for logical proof structure, algebraic precision, and boundary condition check.` }
        ],
        max: [
          { prompt: `Exemplar / Olympiad Synthesis (${chapter}): Derive the general result for the problem condition in "${chapter}" and analyse all limiting cases where the solution breaks down or becomes unique.`, answer: `Rigorous step-by-step derivation, case analysis (unique/infinite/no solution), and final conclusion.` }
        ]
      }[tier];
    }

    if (dom === "science") {
      return {
        low: [
          { prompt: `Define the key scientific term introduced in "${chapter}" and give two everyday examples.`, answer: `Clear NCERT definition + 2 valid examples.` }
        ],
        mid: [
          { prompt: `Explain the working principle or process covered in "${chapter}" with a neat labelled diagram / flow steps.`, answer: `Accurate scientific explanation + properly labelled diagram/steps.` }
        ],
        high: [
          { prompt: `Compare two contrasting phenomena from "${chapter}" and predict what happens if one controlling variable is doubled or removed.`, answer: `Tabular comparison + cause-and-effect prediction backed by NCERT scientific law.` }
        ],
        max: [
          { prompt: `Design a controlled experiment / mathematical derivation based on "${chapter}". Identify potential sources of error and prove the governing relationship rigorously.`, answer: `Complete experimental design / derivation, error analysis, and rigorous physical/chemical/biological justification.` }
        ]
      }[tier];
    }

    if (dom === "commerce") {
      return {
        low: [
          { prompt: `State the meaning and two features of the core concept in "${chapter}" (${subject}).`, answer: `Accurate NCERT meaning + 2 distinct points.` }
        ],
        mid: [
          { prompt: `Explain three practical implications or procedural steps discussed in "${chapter}" using an Indian business/economic illustration.`, answer: `3 well-explained points with relevant illustration.` }
        ],
        high: [
          { prompt: `Analyse a business/economic scenario from "${chapter}": Distinguish between the two competing approaches and recommend the sounder option with reasons.`, answer: `Analytical distinction + justified recommendation matching NCERT framework.` }
        ],
        max: [
          { prompt: `Evaluate critically how policy or structural shifts impact stakeholders in "${chapter}", supporting your analysis with quantitative/accounting logic.`, answer: `Comprehensive multi-dimensional evaluation with exact accounting/economic reasoning.` }
        ]
      }[tier];
    }

    if (dom === "cs") {
      return {
        low: [
          { prompt: `Define the fundamental concept/syntax introduced in "${chapter}" with a short valid code snippet.`, answer: `Accurate syntax definition + clean working snippet.` }
        ],
        mid: [
          { prompt: `Trace the execution of a short program/query from "${chapter}", write its exact output, and explain each step.`, answer: `Correct dry-run table + exact output.` }
        ],
        high: [
          { prompt: `Write an efficient Python function / SQL query based on "${chapter}" that handles boundary inputs cleanly and avoids runtime errors.`, answer: `Correct modular code/query + edge-case handling.` }
        ],
        max: [
          { prompt: `Debug, optimise, and analyse the time/space complexity of an algorithm or database schema from "${chapter}" for large-scale inputs.`, answer: `Bug identification, optimised implementation, and complexity/normalisation justification.` }
        ]
      }[tier];
    }

    if (dom === "language") {
      return {
        low: [
          { prompt: `Answer briefly in ${isYoung ? "2–3 simple sentences" : "30–40 words"}: Describe the main incident or message of "${chapter}".`, answer: `Direct textual accuracy, clear expression, and grammatical correctness.` }
        ],
        mid: [
          { prompt: `Explain the character traits or poetic imagery presented in "${chapter}" with suitable references from the text.`, answer: `Well-structured explanation citing two clear details from "${chapter}".` }
        ],
        high: [
          { prompt: `Critically examine the turning point or deeper symbolism in "${chapter}" and relate it to the author's broader purpose.`, answer: `Interpretive depth, textual evidence, and coherent critical argument.` }
        ],
        max: [
          { prompt: `Comparative & Evaluative Response (${chapter}): Contrast the protagonist's dilemma or tone in "${chapter}" with another contemporary piece, justifying your viewpoint persuasively.`, answer: `High-level literary synthesis, nuanced vocabulary, and substantiated textual comparison.` }
        ]
      }[tier];
    }

    // Social Science / Humanities / Arts default
    return {
      low: [
        { prompt: `State two key facts or definitions from "${chapter}" (${subject}).`, answer: `Two accurate NCERT facts clearly stated.` }
      ],
      mid: [
        { prompt: `Explain three major causes, features, or outcomes highlighted in "${chapter}".`, answer: `Three structured points aligned with NCERT textbook.` }
      ],
      high: [
        { prompt: `Analyse the interplay between institutions, society, or geography in "${chapter}" using specific historical/contemporary evidence.`, answer: `Cause-and-effect analysis backed by accurate NCERT evidence.` }
      ],
      max: [
        { prompt: `Critically evaluate the long-term legacy and competing interpretations of "${chapter}", presenting a balanced, evidence-based argument.`, answer: `Multi-perspective evaluation, historiography/policy evidence, and coherent conclusion.` }
      ]
    }[tier];
  }

  function buildHindiQuestion({ book, chapter, slot, slotDiff, tier, indexSeed }) {
    if (slot.type === "MCQ") {
      return {
        section: slot.section,
        type: "MCQ",
        marks: slot.marks,
        diff: slotDiff,
        chapter: chapter,
        prompt: `पाठ "${chapter}" (${book.title}) के आधार पर सही विकल्प चुनिए (कठिनाई स्तर: ${slotDiff}%):`,
        options: [
          `"${chapter}" का मुख्य भाव और सटीक संदर्भ`,
          `पाठ से असंबद्ध कथन`,
          `व्याकरण की दृष्टि से अशुद्ध विकल्प`,
          `इनमें से कोई नहीं`
        ],
        answer: `(क) "${chapter}" का मुख्य भाव और सटीक संदर्भ।`,
        locked: false
      };
    }

    const hindiStems = {
      low: `पाठ "${chapter}" के आधार पर मुख्य पात्र या विषय का संक्षिप्त परिचय अपने शब्दों में लिखिए।`,
      mid: `"${chapter}" पाठ में निहित मुख्य संदेश को दो उपयुक्त उदाहरणों द्वारा स्पष्ट कीजिए।`,
      high: `"${chapter}" के भाव-सौंदर्य एवं भाषा-शैली का विश्लेषणात्मक वर्णन करते हुए पाठ की प्रासंगिकता सिद्ध कीजिए।`,
      max: `गहन समीक्षा (${chapter}): पाठ की मूल संवेदना, प्रतीकात्मकता और सामाजिक दृष्टिकोण का आलोचनात्मक मूल्यांकन कीजिए।`
    };

    return {
      section: slot.section,
      type: slot.type,
      marks: slot.marks,
      diff: slotDiff,
      chapter: chapter,
      prompt: hindiStems[tier] || hindiStems.mid,
      options: null,
      answer: `अंक-योजना (${slot.marks} अंक): पाठ "${chapter}" से सटीक संदर्भ, शुद्ध भाषा एवं तार्किक प्रस्तुति।`,
      locked: false
    };
  }

  function buildSanskritQuestion({ book, chapter, slot, slotDiff, tier }) {
    if (slot.type === "MCQ") {
      return {
        section: slot.section,
        type: "MCQ",
        marks: slot.marks,
        diff: slotDiff,
        chapter: chapter,
        prompt: `"${chapter}" (${book.title}) इति पाठम् आधृत्य समुचितं विकल्पं चिनुत (स्तरः ${slotDiff}%):`,
        options: [
          `"${chapter}" पाठस्य मूलभावः / शुद्धपदम्`,
          `असम्बद्धं वाक्यम्`,
          `अशुद्धं रूपम्`,
          `किमपि न`
        ],
        answer: `(क) "${chapter}" पाठस्य मूलभावः / शुद्धपदम्।`,
        locked: false
      };
    }

    const sktPrompt = tier === "low"
      ? `"${chapter}" इति पाठात् एकं श्लोकं वा मुख्यवाक्यं लिखत तस्य सरलार्थं च स्पष्टयत।`
      : tier === "mid"
        ? `"${chapter}" पाठस्य सारांशं पञ्चसु संस्कृतवाक्येषु / सरलभाषायां लिखत।`
        : `"${chapter}" पाठस्य भावार्थं व्याकरणगतवैशिष्ट्यं (सन्धि-समास-प्रत्ययान्) च सोदाहरणं विवेचयत।`;

    return {
      section: slot.section,
      type: slot.type,
      marks: slot.marks,
      diff: slotDiff,
      chapter: chapter,
      prompt: sktPrompt,
      options: null,
      answer: `मूल्याङ्कन-बिन्दवः (${slot.marks} अङ्काः): शुद्धसंस्कृतप्रयोगः, पाठसन्दर्भः, व्याकरणशुद्धता च।`,
      locked: false
    };
  }

  /**
   * Main Exam Paper Generation Function (Supports Custom Variety Counts + All 9 Varieties)
   */
  function generateExamPaper({
    book,
    selectedChapters,
    difficulty,
    varietyCounts,
    existingQuestions
  }) {
    const chapters = selectedChapters && selectedChapters.length > 0
      ? selectedChapters
      : book.chapters.slice(0, Math.min(5, book.chapters.length));

    const slots = buildSlotsFromVariety(varietyCounts || getPresetBlueprint("balanced"));
    const lockedQuestions = (existingQuestions || []).filter(q => q.locked);

    // Deduct locked question counts per type so total matches teacher's requested counts
    const lockedCountByType = {};
    lockedQuestions.forEach(lq => {
      lockedCountByType[lq.type] = (lockedCountByType[lq.type] || 0) + 1;
    });

    const activeSlots = [];
    const seenByType = {};
    slots.forEach(s => {
      seenByType[s.type] = (seenByType[s.type] || 0) + 1;
      if (seenByType[s.type] > (lockedCountByType[s.type] || 0)) {
        activeSlots.push(s);
      }
    });

    const slotDiffs = assignSlotDifficulties(activeSlots.length, difficulty);

    const matchingCurated = CURATED_BANK.filter(item => {
      const inClass = book.classLevel >= item.classRange[0] && book.classLevel <= item.classRange[1];
      const sameDomain = item.domain === book.domain;
      return inClass && sameDomain;
    });

    const usedCuratedIndices = new Set();
    const generated = [];

    activeSlots.forEach((slot, idx) => {
      const targetSlotDiff = slotDiffs[idx];
      const chapter = chapters[idx % chapters.length];

      let bankIdx = -1;
      let matchedChapterName = null;
      for (let c = 0; c < matchingCurated.length; c++) {
        if (usedCuratedIndices.has(c)) continue;
        const cand = matchingCurated[c];
        const diffMatch = Math.abs(cand.diff - targetSlotDiff) <= 20;
        const typeMatch = cand.type === slot.type;
        const foundChap = chapters.find(ch => ch.toLowerCase().includes(cand.chapterHint.toLowerCase()));
        if (typeMatch && diffMatch && foundChap) {
          bankIdx = c;
          matchedChapterName = foundChap;
          break;
        }
      }
      if (bankIdx === -1) {
        const genericHints = new Set(["literature", "grammar"]);
        for (let c = 0; c < matchingCurated.length; c++) {
          if (usedCuratedIndices.has(c)) continue;
          const cand = matchingCurated[c];
          if (cand.type === slot.type && Math.abs(cand.diff - targetSlotDiff) <= 20 && genericHints.has(cand.chapterHint.toLowerCase())) {
            bankIdx = c;
            matchedChapterName = chapter;
            break;
          }
        }
      }

      if (bankIdx !== -1) {
        usedCuratedIndices.add(bankIdx);
        const picked = matchingCurated[bankIdx];
        generated.push({
          id: "q_" + Date.now() + "_" + idx + "_" + Math.random().toString(36).slice(2, 6),
          section: slot.section,
          type: slot.type,
          marks: slot.marks,
          diff: picked.diff,
          chapter: matchedChapterName || chapter,
          prompt: picked.prompt,
          options: picked.options ? picked.options.slice() : null,
          pairs: null,
          answer: picked.answer,
          locked: false,
          verifyStatus: "unverified",
          verifyNote: ""
        });
      } else {
        const synth = synthesizeQuestion({
          book,
          chapter,
          slot,
          slotDiff: targetSlotDiff,
          indexSeed: idx
        });
        synth.id = "q_" + Date.now() + "_" + idx + "_" + Math.random().toString(36).slice(2, 6);
        generated.push(synth);
      }
    });

    const combined = lockedQuestions.concat(generated);
    return assignSectionsDynamically(combined);
  }

  /**
   * Generates a single replacement question at current difficulty
   */
  function regenerateSingleQuestion(book, oldQuestion, targetDifficulty) {
    const synth = synthesizeQuestion({
      book,
      chapter: oldQuestion.chapter || book.chapters[0],
      slot: { section: oldQuestion.section, type: oldQuestion.type, marks: oldQuestion.marks },
      slotDiff: targetDifficulty,
      indexSeed: Math.floor(Math.random() * 100)
    });
    synth.id = oldQuestion.id;
    synth.locked = oldQuestion.locked;
    return synth;
  }

  global.ExamEngine = {
    DIFFICULTY_PROFILES,
    VARIETY_META,
    PRESET_BLUEPRINTS,
    getPresetBlueprint,
    assignSectionsDynamically,
    getDifficultyProfile,
    generateExamPaper,
    regenerateSingleQuestion
  };
})(window);
