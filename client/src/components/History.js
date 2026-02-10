import React, { useEffect, useState } from "react";
import axios from "axios";
import ResultDisplay from "./ResultDisplay";

function History({ api }) {
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${api}/analyses`)
      .then((res) => setList(res.data))
      .catch(() => setList([]))
      .finally(() => setLoading(false));
  }, [api]);

  const loadDetail = async (id) => {
    try {
      const res = await axios.get(`${api}/analyses/${id}`);
      setSelected(res.data);
    } catch {
      setSelected(null);
    }
  };

  if (loading) {
    return (
      <div className="loader-wrapper">
        <div className="loader" />
        <span>Loading history…</span>
      </div>
    );
  }

  if (selected) {
    return (
      <div>
        <button
          className="btn-clear"
          style={{ marginBottom: "1rem" }}
          onClick={() => setSelected(null)}
        >
          ← Back to list
        </button>
        <ResultDisplay data={selected.result} />
      </div>
    );
  }

  if (list.length === 0) {
    return (
      <div className="history-empty">
        <p>No analyses saved yet.</p>
        <p style={{ fontSize: "0.8rem", marginTop: "0.5rem" }}>
          Analyses are saved to MongoDB automatically when you run them.
        </p>
      </div>
    );
  }

  return (
    <div className="history-list">
      {list.map((item) => (
        <div
          key={item._id}
          className="history-card"
          onClick={() => loadDetail(item._id)}
        >
          <div className="history-meta">
            <span className={`tone ${item.result?.management_tone}`}>
              {item.result?.management_tone || "N/A"}
            </span>
            <span className="date">
              {new Date(item.createdAt).toLocaleString()}
            </span>
          </div>
          <div style={{ fontSize: "0.8rem", color: "#8b8fa3" }}>
            Confidence: {item.result?.confidence_level || "N/A"} &bull;{" "}
            {item.result?.key_positives?.length || 0} positives &bull;{" "}
            {item.result?.key_concerns?.length || 0} concerns
          </div>
        </div>
      ))}
    </div>
  );
}

export default History;
