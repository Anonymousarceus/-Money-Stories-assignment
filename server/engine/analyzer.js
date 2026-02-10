/**
 * Financial Research Analysis Engine
 * -----------------------------------
 * Pure rule-based NLP extraction — uses ONLY the text provided.
 * No external knowledge, no LLM calls.
 */

// ─── keyword / phrase dictionaries ──────────────────────────────────────────

const POSITIVE_SIGNALS = [
  "record revenue",
  "strong growth",
  "exceeded expectations",
  "beat estimates",
  "highest ever",
  "all-time high",
  "robust demand",
  "strong order book",
  "strong pipeline",
  "healthy demand",
  "margin expansion",
  "margin improvement",
  "improved profitability",
  "debt reduction",
  "deleveraging",
  "cash generation",
  "market share gain",
  "new order",
  "new orders",
  "new wins",
  "new win",
  "repeat orders",
  "customer additions",
  "geographical expansion",
  "cost optimization",
  "cost savings",
  "operational efficiency",
  "strong execution",
  "ahead of schedule",
  "capacity expansion",
  "ramp-up",
  "ramp up",
  "commissioned",
  "commissioning",
  "on track",
  "double digit growth",
  "double-digit growth",
  "outperformed",
  "positive outlook",
  "encouraging",
  "well positioned",
  "well-positioned",
  "upbeat",
  "optimistic",
  "strong momentum",
  "tailwind",
  "tailwinds",
  "dividend increase",
  "shareholder returns",
  "buyback",
  "repurchase",
  "upgrade",
  "upgraded",
];

const CONCERN_SIGNALS = [
  "headwind",
  "headwinds",
  "slowdown",
  "decline",
  "declined",
  "weak demand",
  "soft demand",
  "muted demand",
  "pricing pressure",
  "margin pressure",
  "margin compression",
  "cost inflation",
  "raw material",
  "input cost",
  "supply chain",
  "supply-chain",
  "geopolitical",
  "regulatory risk",
  "uncertainty",
  "cautious",
  "challenging environment",
  "competitive intensity",
  "forex impact",
  "currency fluctuation",
  "currency headwind",
  "debt increase",
  "leverage",
  "attrition",
  "employee turnover",
  "delayed",
  "delay",
  "delays",
  "postponed",
  "lower guidance",
  "risk",
  "risks",
  "downside",
  "missed estimates",
  "below expectations",
  "below expectation",
  "underperformance",
  "subdued",
  "contraction",
  "recession",
  "inflationary",
  "inflation",
  "restructuring",
  "impairment",
  "write-off",
  "write-down",
  "loss",
  "losses",
  "inventory build-up",
  "overcapacity",
];

const OPTIMISTIC_WORDS = [
  "strong",
  "robust",
  "confident",
  "encouraged",
  "exciting",
  "record",
  "outperform",
  "growth",
  "momentum",
  "optimistic",
  "well-positioned",
  "well positioned",
  "positive",
  "upbeat",
  "resilient",
  "accelerat",
  "best-ever",
  "best ever",
  "exceeded",
  "favorable",
  "favourable",
  "bullish",
  "opportunity",
  "opportunities",
  "tremendous",
  "impressive",
  "excellent",
  "outstanding",
  "solid",
  "healthy",
];

const CAUTIOUS_WORDS = [
  "cautious",
  "cautiously",
  "moderate",
  "uncertain",
  "uncertainty",
  "watchful",
  "prudent",
  "conservative",
  "measured",
  "guarded",
  "tempered",
  "mixed",
  "volatile",
  "volatility",
  "vigilant",
];

const PESSIMISTIC_WORDS = [
  "pessimistic",
  "bleak",
  "deteriorat",
  "weak",
  "significant decline",
  "downturn",
  "severe",
  "disappointing",
  "negative outlook",
  "loss",
  "contraction",
  "recession",
];

const REVENUE_KEYWORDS = [
  "revenue guidance",
  "revenue outlook",
  "revenue growth",
  "topline",
  "top-line",
  "top line",
  "sales guidance",
  "sales outlook",
  "revenue target",
  "revenue expectation",
  "revenue forecast",
  "order book",
  "order backlog",
  "revenue visibility",
  "revenue run-rate",
  "guidance of",
  "guided revenue",
];

const MARGIN_KEYWORDS = [
  "margin guidance",
  "margin outlook",
  "ebitda margin",
  "operating margin",
  "gross margin",
  "net margin",
  "margin expansion",
  "margin improvement",
  "margin target",
  "margin expectation",
  "profitability outlook",
  "margin compress",
  "margin pressure",
  "margin trajectory",
];

const CAPEX_KEYWORDS = [
  "capex",
  "capital expenditure",
  "cap-ex",
  "investment plan",
  "investment outlook",
  "capital allocation",
  "spending plan",
  "capex guidance",
  "capex outlook",
  "planned investment",
  "greenfield",
  "brownfield",
  "expansion capex",
  "maintenance capex",
];

const CAPACITY_KEYWORDS = [
  "capacity utilization",
  "capacity utilisation",
  "utilization rate",
  "utilisation rate",
  "plant utilization",
  "plant utilisation",
  "run-rate",
  "run rate",
  "operating rate",
  "capacity ramp",
  "ramp-up",
  "ramp up",
  "production rate",
  "production capacity",
  "installed capacity",
  "peak capacity",
  "nameplate capacity",
  "throughput",
  "operating at",
  "running at",
  "capacity addition",
  "capacity expansion",
];

const INITIATIVE_KEYWORDS = [
  "new product",
  "new products",
  "product launch",
  "new segment",
  "new market",
  "new geography",
  "joint venture",
  "jv",
  "partnership",
  "strategic alliance",
  "acquisition",
  "merger",
  "m&a",
  "diversification",
  "new plant",
  "new facility",
  "r&d",
  "research and development",
  "innovation",
  "digital transformation",
  "technology investment",
  "esg",
  "sustainability",
  "ev",
  "electric vehicle",
  "renewable",
  "green energy",
  "expansion into",
  "entering",
  "foray",
  "new vertical",
  "new initiative",
  "new venture",
  "new business",
  "strategic move",
  "pilot project",
  "greenfield project",
  "brownfield expansion",
  "backward integration",
  "forward integration",
  "value-added",
  "export market",
  "international expansion",
];

// ─── helpers ────────────────────────────────────────────────────────────────

/** Split text into sentences. */
function sentenceize(text) {
  return text
    .replace(/\n+/g, ". ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Check if a sentence mentions any keyword from a list (case-insensitive). */
function matchesAny(sentence, keywords) {
  const lower = sentence.toLowerCase();
  return keywords.some((kw) => lower.includes(kw.toLowerCase()));
}

/** Count how many keywords from a list appear in text. */
function countMatches(text, keywords) {
  const lower = text.toLowerCase();
  return keywords.reduce(
    (n, kw) => n + (lower.includes(kw.toLowerCase()) ? 1 : 0),
    0
  );
}

/** Extract sentences matching a keyword list and return distinct, trimmed. */
function extractSentences(sentences, keywords, max = 5) {
  const hits = sentences.filter((s) => matchesAny(s, keywords));
  // De-duplicate and cap
  const unique = [...new Set(hits.map((s) => s.replace(/\s+/g, " ").trim()))];
  return unique.slice(0, max);
}

/** Clean/shorten a sentence for output. */
function clean(s) {
  return s.replace(/^\W+/, "").replace(/\s+/g, " ").trim();
}

// ─── main analysis function ─────────────────────────────────────────────────

function analyzeText(text) {
  if (!text || typeof text !== "string" || text.trim().length === 0) {
    return null;
  }

  const sentences = sentenceize(text);
  const lowerText = text.toLowerCase();

  // ---- Management tone ----
  const optScore = countMatches(lowerText, OPTIMISTIC_WORDS);
  const cauScore = countMatches(lowerText, CAUTIOUS_WORDS);
  const pesScore = countMatches(lowerText, PESSIMISTIC_WORDS);
  const total = optScore + cauScore + pesScore || 1;

  let management_tone;
  if (pesScore / total > 0.4) management_tone = "pessimistic";
  else if (cauScore / total > 0.35) management_tone = "cautious";
  else if (optScore / total > 0.35) management_tone = "optimistic";
  else management_tone = "neutral";

  // ---- Confidence level ----
  const guidancePresent =
    countMatches(lowerText, REVENUE_KEYWORDS) +
    countMatches(lowerText, MARGIN_KEYWORDS) +
    countMatches(lowerText, CAPEX_KEYWORDS);
  const uncertaintyCount = countMatches(lowerText, CAUTIOUS_WORDS);
  let confidence_level;
  if (guidancePresent >= 4 && uncertaintyCount <= 2) confidence_level = "high";
  else if (guidancePresent >= 2 || uncertaintyCount <= 3)
    confidence_level = "medium";
  else confidence_level = "low";

  // ---- Key positives ----
  const positiveSentences = extractSentences(sentences, POSITIVE_SIGNALS, 5);
  const key_positives =
    positiveSentences.length > 0
      ? positiveSentences.map(clean)
      : ["Not mentioned in the document"];

  // ---- Key concerns ----
  const concernSentences = extractSentences(sentences, CONCERN_SIGNALS, 5);
  const key_concerns =
    concernSentences.length > 0
      ? concernSentences.map(clean)
      : ["Not mentioned in the document"];

  // ---- Forward guidance ----
  const revSentences = extractSentences(sentences, REVENUE_KEYWORDS, 3);
  const revenue_outlook =
    revSentences.length > 0
      ? revSentences.map(clean).join(". ")
      : "Not mentioned in the document";

  const marginSentences = extractSentences(sentences, MARGIN_KEYWORDS, 3);
  const margin_outlook =
    marginSentences.length > 0
      ? marginSentences.map(clean).join(". ")
      : "Not mentioned in the document";

  const capexSentences = extractSentences(sentences, CAPEX_KEYWORDS, 3);
  const capex_outlook =
    capexSentences.length > 0
      ? capexSentences.map(clean).join(". ")
      : "Not mentioned in the document";

  // ---- Capacity utilization ----
  const capSentences = extractSentences(sentences, CAPACITY_KEYWORDS, 3);
  const capacity_utilization_trends =
    capSentences.length > 0
      ? capSentences.map(clean).join(". ")
      : "Not mentioned in the document";

  // ---- Growth initiatives ----
  const initSentences = extractSentences(sentences, INITIATIVE_KEYWORDS, 3);
  const growth_initiatives =
    initSentences.length > 0
      ? initSentences.map(clean)
      : ["Not mentioned in the document"];

  return {
    management_tone,
    confidence_level,
    key_positives,
    key_concerns,
    forward_guidance: {
      revenue_outlook,
      margin_outlook,
      capex_outlook,
    },
    capacity_utilization_trends,
    growth_initiatives,
  };
}

module.exports = { analyzeText };
