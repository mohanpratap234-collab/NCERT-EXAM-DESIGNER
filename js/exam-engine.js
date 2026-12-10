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
      answer: "(B) Generational poverty and exploitative middlemen trap their aspirations."
    }
  ];

  /**
   * Generates a blueprint of sections & slots so total marks match the examiner's exact setting.
   */
  function buildBlueprint(totalMarks, format, classLevel) {
    const isPrimary = classLevel <= 5;
    if (format === "objective") {
      const mcqCount = Math.round(totalMarks * 0.7);
      const vsaMarks = totalMarks - mcqCount;
      const vsaCount = Math.floor(vsaMarks / 2);
      const rem = vsaMarks - vsaCount * 2;
      const slots = [];
      for (let i = 0; i < mcqCount; i++) slots.push({ section: "Section A — Multiple Choice & Objective", type: "MCQ", marks: 1 });
      for (let i = 0; i < vsaCount; i++) slots.push({ section: "Section B — Short Conceptual Checks", type: "VSA", marks: 2 });
      if (rem > 0) slots.push({ section: "Section B — Short Conceptual Checks", type: "MCQ", marks: rem });
      return slots;
    }

    if (format === "descriptive") {
      const slots = [];
      const saCount = Math.max(2, Math.round((totalMarks * 0.4) / 3));
      let used = saCount * 3;
      const laMarks = Math.max(0, totalMarks - used);
      const laVal = isPrimary ? 4 : 5;
      const laCount = Math.floor(laMarks / laVal);
      used += laCount * laVal;
      const rem = totalMarks - used;
      for (let i = 0; i < saCount; i++) slots.push({ section: "Section A — Short Answer Questions", type: "SA", marks: 3 });
      for (let i = 0; i < laCount; i++) slots.push({ section: "Section B — Long Answer & Analytical", type: "LA", marks: laVal });
      if (rem > 0) slots.push({ section: "Section A — Short Answer Questions", type: rem === 1 ? "MCQ" : "VSA", marks: rem });
      return slots;
    }

    if (format === "competency") {
      const caseVal = 4;
      const caseCount = Math.max(1, Math.floor((totalMarks * 0.4) / caseVal));
      let used = caseCount * caseVal;
      const mcqCount = Math.max(2, Math.floor((totalMarks - used) * 0.4));
      used += mcqCount;
      const saMarks = totalMarks - used;
      const saCount = Math.floor(saMarks / 3);
      used += saCount * 3;
      const rem = totalMarks - used;
      const slots = [];
      for (let i = 0; i < mcqCount; i++) slots.push({ section: "Section A — Competency MCQs & Assertion-Reason", type: "MCQ", marks: 1 });
      for (let i = 0; i < saCount; i++) slots.push({ section: "Section B — Reasoning & Application", type: "SA", marks: 3 });
      for (let i = 0; i < caseCount; i++) slots.push({ section: "Section C — Case-Based & Source Analysis", type: "CASE", marks: caseVal });
      if (rem > 0) slots.push({ section: "Section B — Reasoning & Application", type: rem === 1 ? "MCQ" : "VSA", marks: rem });
      return slots;
    }

    // Default: "balanced" (CBSE Standard Blueprint)
    const blueprints = {
      20: [
        { type: "MCQ", count: 5, marks: 1, section: "Section A — Objective Questions" },
        { type: "VSA", count: 3, marks: 2, section: "Section B — Very Short Answer" },
        { type: "SA", count: 3, marks: 3, section: "Section C — Short Answer" }
      ],
      40: [
        { type: "MCQ", count: 10, marks: 1, section: "Section A — Objective & Assertion-Reason" },
        { type: "VSA", count: 4, marks: 2, section: "Section B — Very Short Answer" },
        { type: "SA", count: 4, marks: 3, section: "Section C — Short Answer" },
        { type: "LA", count: 2, marks: 5, section: "Section D — Long Answer" }
      ],
      50: [
        { type: "MCQ", count: 12, marks: 1, section: "Section A — Objective & Assertion-Reason" },
        { type: "VSA", count: 5, marks: 2, section: "Section B — Very Short Answer" },
        { type: "SA", count: 4, marks: 3, section: "Section C — Short Answer" },
        { type: "LA", count: 2, marks: 5, section: "Section D — Long Answer" },
        { type: "CASE", count: 1, marks: 6, section: "Section E — Case-Based / HOTS" }
      ],
      80: [
        { type: "MCQ", count: 20, marks: 1, section: "Section A — Multiple Choice & Assertion-Reason" },
        { type: "VSA", count: 5, marks: 2, section: "Section B — Very Short Answer" },
        { type: "SA", count: 6, marks: 3, section: "Section C — Short Answer" },
        { type: "LA", count: 4, marks: 5, section: "Section D — Long Answer" },
        { type: "CASE", count: 3, marks: 4, section: "Section E — Case-Based / Source-Based" }
      ],
      100: [
        { type: "MCQ", count: 20, marks: 1, section: "Section A — Multiple Choice & Objective" },
        { type: "VSA", count: 7, marks: 2, section: "Section B — Very Short Answer" },
        { type: "SA", count: 8, marks: 3, section: "Section C — Short Answer" },
        { type: "LA", count: 6, marks: 5, section: "Section D — Long Answer" },
        { type: "CASE", count: 3, marks: 4, section: "Section E — Case-Based / HOTS" }
      ]
    };

    const selectedPlan = blueprints[totalMarks] || blueprints[80];
    const slots = [];
    selectedPlan.forEach(group => {
      for (let i = 0; i < group.count; i++) {
        slots.push({ section: group.section, type: group.type, marks: group.marks });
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

  /**
   * Synthesizes a chapter-specific, grade-appropriate, difficulty-calibrated NCERT question
   * tailored to the textbook domain and chosen 10%–100% difficulty level.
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

    if (slot.type === "MCQ") {
      return buildMCQ({ book, chapter, slot, slotDiff, tier, dom, cls, indexSeed });
    }

    if (slot.type === "CASE") {
      return buildCaseStudy({ book, chapter, slot, slotDiff, tier, dom, cls });
    }

    // VSA, SA, LA stems tailored by domain, class level, and difficulty tier
    const stems = getDomainStems(dom, cls, slot.type, tier, chapter, book.subject);
    const picked = stems[indexSeed % stems.length];

    return {
      section: slot.section,
      type: slot.type,
      marks: slot.marks,
      diff: slotDiff,
      chapter: chapter,
      prompt: picked.prompt,
      options: null,
      answer: picked.answer,
      locked: false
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
   * Main Exam Paper Generation Function
   */
  function generateExamPaper({
    book,
    selectedChapters,
    difficulty,
    totalMarks,
    format,
    existingQuestions
  }) {
    const chapters = selectedChapters && selectedChapters.length > 0
      ? selectedChapters
      : book.chapters.slice(0, Math.min(5, book.chapters.length));

    const slots = buildBlueprint(Number(totalMarks), format, book.classLevel);

    // Keep locked custom/edited questions
    const lockedQuestions = (existingQuestions || []).filter(q => q.locked);
    const lockedMarks = lockedQuestions.reduce((sum, q) => sum + Number(q.marks || 0), 0);

    // Trim slots so total marks stays close to requested totalMarks when locked questions exist
    const remainingTargetMarks = Math.max(0, Number(totalMarks) - lockedMarks);
    const activeSlots = [];
    let accumulated = 0;
    for (const s of slots) {
      if (accumulated + s.marks <= remainingTargetMarks || lockedQuestions.length === 0) {
        activeSlots.push(s);
        accumulated += s.marks;
      }
    }

    const slotDiffs = assignSlotDifficulties(activeSlots.length, difficulty);

    // Find matching curated questions from bank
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

      // Check if curated question matches type & difficulty within ±20% and matches selected chapters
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
      // Fallback only for broad/generic chapter hints matching the slot chapter or domain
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
          answer: picked.answer,
          locked: false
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
    // Order sections cleanly A -> B -> C -> D -> E
    const sectionOrder = s => {
      if (s.includes("Section A")) return 1;
      if (s.includes("Section B")) return 2;
      if (s.includes("Section C")) return 3;
      if (s.includes("Section D")) return 4;
      if (s.includes("Section E")) return 5;
      return 6;
    };
    combined.sort((a, b) => sectionOrder(a.section) - sectionOrder(b.section));
    return combined;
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
    getDifficultyProfile,
    generateExamPaper,
    regenerateSingleQuestion
  };
})(window);
