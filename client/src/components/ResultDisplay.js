import React, { useState } from "react";

function ResultDisplay({ data }) {
  const [showJson, setShowJson] = useState(false);

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
  };

  return (
    <div className="result-container">
      {/* Header */}
      <div className="result-header">
        <h2>Analysis Result</h2>
        <button className="btn-copy" onClick={copyJson}>
          📋 Copy JSON
        </button>
      </div>

      {/* Tone & Confidence */}
      <div className="badges-row">
        <div className="badge-card">
          <div className="label">Management Tone</div>
          <div className={`value ${data.management_tone}`}>
            {toneIcon(data.management_tone)} {data.management_tone}
          </div>
        </div>
        <div className="badge-card">
          <div className="label">Confidence Level</div>
          <div className={`value ${data.confidence_level}`}>
            {confIcon(data.confidence_level)} {data.confidence_level}
          </div>
        </div>
      </div>

      {/* Key Positives */}
      <div className="section-card">
        <h3>
          <span style={{ color: "#34d399" }}>▲</span> Key Positives
        </h3>
        <ul>
          {data.key_positives.map((p, i) => (
            <li key={i} className="positive">
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* Key Concerns */}
      <div className="section-card">
        <h3>
          <span style={{ color: "#f87171" }}>▼</span> Key Concerns / Challenges
        </h3>
        <ul>
          {data.key_concerns.map((c, i) => (
            <li key={i} className="concern">
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Forward Guidance */}
      <div className="section-card">
        <h3>📈 Forward Guidance</h3>
        <div className="guidance-grid">
          <div className="guidance-item">
            <div className="g-label">Revenue Outlook</div>
            <div className="g-value">
              {data.forward_guidance.revenue_outlook}
            </div>
          </div>
          <div className="guidance-item">
            <div className="g-label">Margin Outlook</div>
            <div className="g-value">
              {data.forward_guidance.margin_outlook}
            </div>
          </div>
          <div className="guidance-item">
            <div className="g-label">Capex Outlook</div>
            <div className="g-value">
              {data.forward_guidance.capex_outlook}
            </div>
          </div>
        </div>
      </div>

      {/* Capacity Utilization */}
      <div className="section-card">
        <h3>🏭 Capacity Utilization Trends</h3>
        <div className="capacity-block">
          {data.capacity_utilization_trends}
        </div>
      </div>

      {/* Growth Initiatives */}
      <div className="section-card">
        <h3>
          <span style={{ color: "#60a5fa" }}>◆</span> Growth Initiatives
        </h3>
        <ul>
          {data.growth_initiatives.map((g, i) => (
            <li key={i} className="initiative">
              {g}
            </li>
          ))}
        </ul>
      </div>

      {/* Raw JSON toggle */}
      <div className="json-toggle">
        <button onClick={() => setShowJson(!showJson)}>
          {showJson ? "Hide" : "Show"} Raw JSON
        </button>
        {showJson && (
          <div className="json-block">
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

function toneIcon(tone) {
  const map = {
    optimistic: "😊",
    cautious: "🤔",
    neutral: "😐",
    pessimistic: "😟",
  };
  return map[tone] || "—";
}

function confIcon(level) {
  const map = { high: "🟢", medium: "🟡", low: "🔴" };
  return map[level] || "—";
}

export default ResultDisplay;
