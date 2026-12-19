/**
 * NCERT EXAM DESIGNER — Background Multi-AI Engine (Google AI Mode Priority #1)
 * Uses Google AI Mode silently in the background with adaptive Deep Thinking
 * to verify and refine both Questions and Answers, with optional smart routing
 * across Perplexity, OpenAI GPT, and Anthropic Claude (always subordinate to Google AI Mode).
 */
(function (global) {
  "use strict";

  const STORAGE_AI_CFG = "ncert_studio_gemini_cfg_v1";

  // Internal default engine identifiers (kept strictly out of visible UI labels)
  const INTERNAL_GOOGLE_ENGINE = "gemini-2.5-flash";
  const INTERNAL_OPENAI_ENGINE = "gpt-4o-mini";
  const INTERNAL_CLAUDE_ENGINE = "claude-3-5-sonnet-latest";
  const INTERNAL_PPLX_ENGINE = "sonar";

  const DEFAULT_CONFIG = {
    apiKey: "",         // Google AI Studio Key (Priority #1 — Google AI Mode)
    perplexityKey: "",  // Optional Perplexity AI Key
    openaiKey: "",      // Optional OpenAI GPT Key
    claudeKey: "",      // Optional Anthropic Claude Key
    routingMode: "google_priority", // "google_priority" | "smart_auto"
    useGemini: true     // Auto-run background Q & A verification/generation when key is configured
  };

  function getConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_AI_CFG) || "null");
      if (saved && typeof saved === "object") {
        return {
          apiKey: String(saved.apiKey || "").trim(),
          perplexityKey: String(saved.perplexityKey || "").trim(),
          openaiKey: String(saved.openaiKey || "").trim(),
          claudeKey: String(saved.claudeKey || "").trim(),
          routingMode: saved.routingMode === "smart_auto" ? "smart_auto" : "google_priority",
          useGemini: saved.useGemini === undefined ? Boolean(saved.apiKey) : Boolean(saved.useGemini)
        };
      }
    } catch (_) {}
    return Object.assign({}, DEFAULT_CONFIG);
  }

  function saveConfig(cfg) {
    const clean = {
      apiKey: String(cfg.apiKey || "").trim(),
      perplexityKey: String(cfg.perplexityKey || "").trim(),
      openaiKey: String(cfg.openaiKey || "").trim(),
      claudeKey: String(cfg.claudeKey || "").trim(),
      routingMode: cfg.routingMode === "smart_auto" ? "smart_auto" : "google_priority",
      useGemini: Boolean(cfg.useGemini)
    };
    try {
      localStorage.setItem(STORAGE_AI_CFG, JSON.stringify(clean));
    } catch (_) {}
    return clean;
  }

  function hasGoogleKey(cfg = getConfig()) {
    return String(cfg.apiKey || "").trim().length >= 16;
  }

  function hasAnySecondaryKey(cfg = getConfig()) {
    return (
      String(cfg.perplexityKey || "").trim().length >= 12 ||
      String(cfg.openaiKey || "").trim().length >= 16 ||
      String(cfg.claudeKey || "").trim().length >= 16
    );
  }

  function hasApiKey() {
    const cfg = getConfig();
    return hasGoogleKey(cfg) || hasAnySecondaryKey(cfg);
  }

  function getConfiguredProviders(cfg = getConfig()) {
    const list = [];
    if (hasGoogleKey(cfg)) list.push("Google AI Mode");
    if (String(cfg.perplexityKey || "").trim().length >= 12) list.push("Perplexity");
    if (String(cfg.openaiKey || "").trim().length >= 16) list.push("GPT");
    if (String(cfg.claudeKey || "").trim().length >= 16) list.push("Claude");
    return list;
  }

  function computeAdaptiveDepth(difficulty, varietyPlan) {
    const d = Number(difficulty) || 50;
    const hasHeavy = Array.isArray(varietyPlan) && varietyPlan.some(
      v => v && Number(v.count) > 0 && (v.type === "LA" || v.type === "CASE" || v.type === "AR")
    );
    if (d >= 70 || hasHeavy) return 8192;
    if (d >= 40) return 4096;
    return 1024;
  }

  function parseSafeJson(raw) {
    let cleaned = String(raw || "")
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace > 0 && lastBrace > firstBrace) {
      cleaned = cleaned.slice(firstBrace, lastBrace + 1);
    }
    return JSON.parse(cleaned);
  }

  /**
   * Smart AI Requirement Selector (strictly respects Google AI Mode as Priority #1).
   * Picks a complementary specialist when routingMode === "smart_auto" and secondary keys exist,
   * while Google AI Mode always remains the lead authority in any contrast or comparison.
   */
  function selectSmartPlan(book, varietyPlan, difficulty) {
    const cfg = getConfig();
    const googleReady = hasGoogleKey(cfg);
    const subj = String((book && book.subject) || "").toLowerCase();

    const availableSecondary = [];
    if (String(cfg.perplexityKey || "").length >= 12) availableSecondary.push("perplexity");
    if (String(cfg.openaiKey || "").length >= 16) availableSecondary.push("gpt");
    if (String(cfg.claudeKey || "").length >= 16) availableSecondary.push("claude");

    let specialist = null;
    if (cfg.routingMode === "smart_auto" && availableSecondary.length > 0) {
      const wantsCurrentFacts = /social|history|geography|pol|civics|economics|evs|environmental|general|gk/.test(subj);
      const wantsMathLogic = /math|physics|chem|account|computer|informatics|statistics|numerical/.test(subj) ||
        (Array.isArray(varietyPlan) && varietyPlan.some(v => v.count > 0 && v.type === "AR"));
      const wantsNuancedWriting = /english|hindi|sanskrit|biology|psychology|sociology/.test(subj) ||
        (Array.isArray(varietyPlan) && varietyPlan.some(v => v.count > 0 && (v.type === "LA" || v.type === "CASE")));

      if (wantsCurrentFacts && availableSecondary.includes("perplexity")) specialist = "perplexity";
      else if (wantsMathLogic && availableSecondary.includes("gpt")) specialist = "gpt";
      else if (wantsNuancedWriting && availableSecondary.includes("claude")) specialist = "claude";
      else specialist = availableSecondary[0];
    }

    // Priority rule: in ANY contrast or default, Google AI Mode is always Priority #1.
    if (googleReady) {
      return {
        primary: "google",
        specialist: specialist,
        priorityRule: "Google AI Mode (Priority #1)",
        thinkingDepth: computeAdaptiveDepth(difficulty, varietyPlan)
      };
    }

    if (specialist) {
      return {
        primary: specialist,
        specialist: null,
        priorityRule: `Smart Requirement (${formatProviderName(specialist)})`,
        thinkingDepth: computeAdaptiveDepth(difficulty, varietyPlan)
      };
    }

    if (availableSecondary.length > 0) {
      return {
        primary: availableSecondary[0],
        specialist: null,
        priorityRule: `Smart Requirement (${formatProviderName(availableSecondary[0])})`,
        thinkingDepth: computeAdaptiveDepth(difficulty, varietyPlan)
      };
    }

    return null;
  }

  function formatProviderName(code) {
    if (code === "google") return "Google AI Mode";
    if (code === "perplexity") return "Perplexity AI";
    if (code === "gpt") return "GPT AI";
    if (code === "claude") return "Claude AI";
    return "AI Engine";
  }

  // ---- Provider Adapters ----
  async function callGoogleAI({ promptText, expectJson = true, temperature = 0.3, thinkingDepth = 4096 }) {
    const cfg = getConfig();
    if (!hasGoogleKey(cfg)) throw new Error("NO_GOOGLE_KEY");

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(INTERNAL_GOOGLE_ENGINE)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
    const buildBody = (withThoughts) => {
      const genCfg = {
        temperature,
        thinkingConfig: withThoughts
          ? { thinkingBudget: thinkingDepth, includeThoughts: true }
          : { thinkingBudget: thinkingDepth }
      };
      if (expectJson) genCfg.responseMimeType = "application/json";
      return {
        contents: [{ role: "user", parts: [{ text: promptText }] }],
        generationConfig: genCfg
      };
    };

    let res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildBody(true))
    });

    if (res.status === 400) {
      res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildBody(false))
      });
    }

    if (!res.ok) {
      let msg = `Google AI Mode error (${res.status})`;
      try {
        const errJson = await res.json();
        if (errJson && errJson.error && errJson.error.message) msg = errJson.error.message;
      } catch (_) {}
      throw new Error(msg);
    }

    const data = await res.json();
    const parts = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
    const thoughts = parts.filter(p => p.thought && p.text).map(p => p.text).join("\n").trim();
    const outputText = parts.filter(p => !p.thought && p.text).map(p => p.text).join("\n").trim();

    return {
      provider: "Google AI Mode",
      thoughts,
      json: expectJson ? parseSafeJson(outputText) : null,
      text: outputText
    };
  }

  async function callOpenAI({ promptText, expectJson = true, temperature = 0.25 }) {
    const cfg = getConfig();
    if (!cfg.openaiKey) throw new Error("NO_OPENAI_KEY");
    const body = {
      model: INTERNAL_OPENAI_ENGINE,
      temperature,
      messages: [{ role: "user", content: promptText }]
    };
    if (expectJson) body.response_format = { type: "json_object" };

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cfg.openaiKey}`
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      let msg = `GPT error (${res.status})`;
      try { const j = await res.json(); if (j.error && j.error.message) msg = j.error.message; } catch (_) {}
      throw new Error(msg);
    }
    const data = await res.json();
    const outputText = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
    return {
      provider: "GPT AI",
      thoughts: "",
      json: expectJson ? parseSafeJson(outputText) : null,
      text: outputText
    };
  }

  async function callPerplexity({ promptText, expectJson = true, temperature = 0.25 }) {
    const cfg = getConfig();
    if (!cfg.perplexityKey) throw new Error("NO_PPLX_KEY");
    const res = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cfg.perplexityKey}`
      },
      body: JSON.stringify({
        model: INTERNAL_PPLX_ENGINE,
        temperature,
        messages: [
          { role: "system", content: expectJson ? "Return ONLY valid JSON without markdown commentary." : "You are an NCERT academic examiner." },
          { role: "user", content: promptText }
        ]
      })
    });
    if (!res.ok) {
      let msg = `Perplexity error (${res.status})`;
      try { const j = await res.json(); if (j.error && j.error.message) msg = j.error.message; } catch (_) {}
      throw new Error(msg);
    }
    const data = await res.json();
    const outputText = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
    return {
      provider: "Perplexity AI",
      thoughts: "",
      json: expectJson ? parseSafeJson(outputText) : null,
      text: outputText
    };
  }

  async function callClaude({ promptText, expectJson = true, temperature = 0.25 }) {
    const cfg = getConfig();
    if (!cfg.claudeKey) throw new Error("NO_CLAUDE_KEY");
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": cfg.claudeKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: INTERNAL_CLAUDE_ENGINE,
        max_tokens: 4096,
        temperature,
        messages: [{ role: "user", content: promptText }]
      })
    });
    if (!res.ok) {
      let msg = `Claude error (${res.status})`;
      try { const j = await res.json(); if (j.error && j.error.message) msg = j.error.message; } catch (_) {}
      throw new Error(msg);
    }
    const data = await res.json();
    const outputText = (data.content || []).filter(c => c.type === "text").map(c => c.text).join("\n");
    return {
      provider: "Claude AI",
      thoughts: "",
      json: expectJson ? parseSafeJson(outputText) : null,
      text: outputText
    };
  }

  async function dispatchProvider(providerCode, params) {
    if (providerCode === "google") return callGoogleAI(params);
    if (providerCode === "perplexity") return callPerplexity(params);
    if (providerCode === "gpt") return callOpenAI(params);
    if (providerCode === "claude") return callClaude(params);
    throw new Error("Unsupported AI provider");
  }

  async function testConnection() {
    const cfg = getConfig();
    const tested = [];
    const errors = [];

    if (hasGoogleKey(cfg)) {
      try {
        await callGoogleAI({
          promptText: 'Reply with JSON: {"ok": true}',
          expectJson: true,
          temperature: 0,
          thinkingDepth: 1024
        });
        tested.push("Google AI Mode (Priority #1)");
      } catch (e) {
        errors.push(`Google AI Mode: ${e.message}`);
      }
    }
    if (String(cfg.perplexityKey || "").length >= 12) {
      try {
        await callPerplexity({ promptText: 'Reply with JSON: {"ok": true}', expectJson: true, temperature: 0 });
        tested.push("Perplexity");
      } catch (e) {
        errors.push(`Perplexity: ${e.message}`);
      }
    }
    if (String(cfg.openaiKey || "").length >= 16) {
      try {
        await callOpenAI({ promptText: 'Reply with JSON: {"ok": true}', expectJson: true, temperature: 0 });
        tested.push("GPT");
      } catch (e) {
        errors.push(`GPT: ${e.message}`);
      }
    }
    if (String(cfg.claudeKey || "").length >= 16) {
      try {
        await callClaude({ promptText: 'Reply with JSON: {"ok": true}', expectJson: true, temperature: 0 });
        tested.push("Claude");
      } catch (e) {
        errors.push(`Claude: ${e.message}`);
      }
    }

    if (tested.length === 0) {
      throw new Error(errors.length > 0 ? errors.join(" | ") : "No valid AI key configured.");
    }
    return { tested, errors };
  }

  /**
   * Generates a complete custom-count NCERT exam paper in the background.
   * Priority #1: Google AI Mode governs final Question & Answer quality under any contrast.
   */
  async function generateAndVerifyExam({ book, chapters, difficulty, varietyPlan }) {
    const plan = selectSmartPlan(book, varietyPlan, difficulty);
    if (!plan) throw new Error("NO_API_KEY");

    const requestedLines = varietyPlan
      .filter(v => v.count > 0)
      .map(v => `- ${v.type} (${v.label}): exact count = ${v.count}, marks each = ${v.marks}`)
      .join("\n");

    const promptText = `You are a senior CBSE/NCERT examiner. Working silently in the background, design AND verify BOTH every question AND its complete marking-scheme answer with these strict requirements:
- Class: ${book.classLevel}
- NCERT Textbook: ${book.title} (${book.subject}, ${book.edition} edition)
- Selected Chapters: ${chapters.join(", ")}
- Target Difficulty Level: ${difficulty}% (10%=foundational recall, 50%=balanced standard, 80%+=HOTS/analytical, 100%=Olympiad mastery)
- Exact Question Counts and Marks Required:
${requestedLines}

Question variety specifications:
1. "MCQ": 4 crisp options ["A","B","C","D"] with 1 indisputable answer.
2. "TF": Clear factual statement; options = ["True", "False"]; verified answer = "True" or "False" with NCERT reasoning.
3. "FIB": Complete sentence containing "________"; options = null; exact verified missing phrase in answer.
4. "AR": Assertion (A) & Reason (R); options = ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, but R is false", "A is false, but R is true"].
5. "MATCH": Match the Following with "pairs" array of 4 items [{"left":"...","right":"..."}] and options = null; answer lists exact mapping.
6. "VSA", "SA", "LA", "CASE": Original NCERT-aligned questions calibrated to ${difficulty}%, options = null, complete step-wise verified answer key.

Return strict JSON:
{
  "thinkingSummary": "1-2 sentence audit note confirming both Question and Answer verification",
  "questions": [
    {
      "type": "MCQ|TF|FIB|AR|MATCH|VSA|SA|LA|CASE",
      "marks": 1,
      "diff": ${difficulty},
      "chapter": "Chapter name",
      "prompt": "Question text",
      "options": ["..."] or null,
      "pairs": [{"left":"...","right":"..."}] or null,
      "answer": "Fully verified step-wise answer / marking key",
      "verifyStatus": "verified",
      "verifyNote": "Verified both Question and Answer against NCERT Class ${book.classLevel}."
    }
  ]
}`;

    // Strict Google AI Mode priority: execute Google AI Mode if available; fallback to smart specialist only if Google key absent.
    let res;
    try {
      res = await dispatchProvider(plan.primary, {
        promptText,
        expectJson: true,
        temperature: 0.3,
        thinkingDepth: plan.thinkingDepth
      });
    } catch (primaryErr) {
      if (plan.specialist) {
        res = await dispatchProvider(plan.specialist, {
          promptText,
          expectJson: true,
          temperature: 0.3
        });
      } else {
        throw primaryErr;
      }
    }

    const list = (res.json && Array.isArray(res.json.questions)) ? res.json.questions : [];
    return {
      questions: list,
      providerLabel: plan.primary === "google" ? "Google AI Mode" : res.provider,
      thinkingSummary: (res.json && res.json.thinkingSummary) || "",
      thoughts: res.thoughts || ""
    };
  }

  /**
   * Verifies BOTH Question text/options AND Answer/Marking Key in background.
   * When routingMode === "smart_auto" and both Google + specialist exist,
   * specialist reviews nuances first and Google AI Mode resolves any contrast as Priority #1.
   */
  async function verifyQuestionsBatch({ book, difficulty, questions }) {
    const plan = selectSmartPlan(book, null, difficulty);
    if (!plan) throw new Error("NO_API_KEY");

    const CHUNK_SIZE = 15;
    const resultsMap = new Map();
    const thoughtLogs = [];

    for (let i = 0; i < questions.length; i += CHUNK_SIZE) {
      const slice = questions.slice(i, i + CHUNK_SIZE);
      const compactInput = slice.map(q => ({
        id: q.id,
        type: q.type,
        marks: q.marks,
        chapter: q.chapter,
        prompt: q.prompt,
        options: q.options || null,
        pairs: q.pairs || null,
        answer: q.answer || ""
      }));

      let specialistNotesBlock = "";
      if (plan.primary === "google" && plan.specialist) {
        try {
          const specPrompt = `Briefly review these NCERT Class ${book.classLevel} (${book.subject}) questions & answers and flag any factual or rubric issues in JSON {"notes":[{"id":"...","concern":"..."}]}. Questions: ${JSON.stringify(compactInput)}`;
          const specOut = await dispatchProvider(plan.specialist, { promptText: specPrompt, expectJson: true, temperature: 0.2 });
          if (specOut && specOut.json && Array.isArray(specOut.json.notes)) {
            specialistNotesBlock = `\nSecondary AI Review Notes (${formatProviderName(plan.specialist)} — Resolve any conflict strictly using Google AI Mode as Priority #1):\n${JSON.stringify(specOut.json.notes)}\n`;
          }
        } catch (_) {
          // Specialist advisory is optional; Google AI Mode proceeds directly.
        }
      }

      const promptText = `You are the authoritative NCERT Class ${book.classLevel} (${book.title} — ${book.subject}) Quality Auditor operating under Google AI Mode Priority.
Target Difficulty: ${difficulty}%.
Critically audit and verify BOTH:
1. QUESTION: Factual syllabus alignment, unambiguous phrasing, exact formatting/options for type.
2. ANSWER: Mathematical/factual accuracy of the answer key, completeness for marks allotted, and step-wise marking clarity.
${specialistNotesBlock}
Set status = "verified" if both Question and Answer are accurate, or status = "improved" if either Question or Answer was refined/corrected. Always return both questionNote and answerNote.

Questions JSON:
${JSON.stringify(compactInput)}

Return strict JSON:
{
  "auditSummary": "Brief summary confirming Question & Answer verification",
  "verifications": [
    {
      "id": "same id",
      "status": "verified|improved",
      "questionVerified": true,
      "answerVerified": true,
      "note": "Short verification summary for Q & A",
      "correctedPrompt": null or "improved question text",
      "correctedOptions": null or ["A","B","C","D"],
      "correctedAnswer": null or "verified/corrected complete answer & marking points"
    }
  ]
}`;

      const res = await dispatchProvider(plan.primary, {
        promptText,
        expectJson: true,
        temperature: 0.2,
        thinkingDepth: plan.thinkingDepth
      });

      if (res.thoughts) thoughtLogs.push(res.thoughts);
      const items = (res.json && Array.isArray(res.json.verifications)) ? res.json.verifications : [];
      items.forEach(item => {
        if (item && item.id) {
          item.verifiedBy = plan.primary === "google" ? "Google AI Mode" : res.provider;
          resultsMap.set(item.id, item);
        }
      });
    }

    return {
      resultsMap,
      providerLabel: plan.primary === "google" ? "Google AI Mode" : formatProviderName(plan.primary),
      thoughts: thoughtLogs.join("\n\n")
    };
  }

  global.GeminiService = {
    getConfig,
    saveConfig,
    hasApiKey,
    hasGoogleKey,
    getConfiguredProviders,
    testConnection,
    generateAndVerifyExam,
    verifyQuestionsBatch
  };
})(window);
