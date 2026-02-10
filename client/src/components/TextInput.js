import React, { useState } from "react";

const SAMPLE_TEXT = `The company reported record revenue of $2.4 billion for the quarter, representing 18% year-over-year growth. Management expressed strong confidence in the forward pipeline, noting robust demand across all segments. EBITDA margin expanded by 220 basis points to 24.5%, driven by cost optimization and operational efficiency improvements.

New orders grew 25% to $3.1 billion, the highest ever in the company's history. The order book now stands at $8.2 billion, providing strong revenue visibility for the next 12-18 months.

However, management noted some headwinds from raw material cost inflation, particularly in steel and copper. Supply chain disruptions in certain geographies also caused minor delays in project execution. Currency fluctuation in emerging markets remains a concern.

On guidance, the company expects revenue growth of 15-18% for FY2026 with EBITDA margins in the range of 23-25%. Capex for the year is planned at $500 million, primarily for capacity expansion in the renewable energy segment.

Capacity utilization improved to 82% from 76% in the prior quarter, with the new Gujarat plant ramping up ahead of schedule. The company expects to reach 90% utilization by Q4.

Key growth initiatives include: (1) a new joint venture with a European partner for green hydrogen technology, (2) expansion into the electric vehicle components market with a new dedicated facility, and (3) a digital transformation program to improve supply chain efficiency by 30%.`;

function TextInput({ onSubmit, loading }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) onSubmit(text.trim());
  };

  return (
    <div className="text-input-card">
      <label htmlFor="earnings-text">
        Paste earnings call summary or management commentary:
      </label>
      <form onSubmit={handleSubmit}>
        <textarea
          id="earnings-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the summarized earnings call or management commentary here…"
        />
        <div className="input-actions">
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <button
              type="submit"
              className="btn-analyze"
              disabled={loading || !text.trim()}
            >
              {loading ? "Analyzing…" : "🔍 Analyze"}
            </button>
            <button
              type="button"
              className="btn-clear"
              onClick={() => setText(SAMPLE_TEXT)}
            >
              Load Sample
            </button>
            {text && (
              <button
                type="button"
                className="btn-clear"
                onClick={() => setText("")}
              >
                Clear
              </button>
            )}
          </div>
          <span className="char-count">{text.length.toLocaleString()} chars</span>
        </div>
      </form>
    </div>
  );
}

export default TextInput;
