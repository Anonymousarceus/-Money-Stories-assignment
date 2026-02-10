import React, { useState } from "react";
import axios from "axios";
import TextInput from "./components/TextInput";
import ResultDisplay from "./components/ResultDisplay";
import History from "./components/History";
import "./App.css";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("analyze"); // analyze | history

  const handleAnalyze = async (text) => {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await axios.post(`${API}/analyze`, { text });
      setResult(res.data.result);
    } catch (err) {
      setError(
        err.response?.data?.error || "Analysis failed. Is the server running?"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">📊</span>
            <h1>Financial Research Analysis Tool</h1>
          </div>
          <p className="subtitle">
            Structured extraction from earnings calls &amp; management commentary
          </p>
        </div>
      </header>

      <nav className="tabs">
        <button
          className={`tab ${activeTab === "analyze" ? "active" : ""}`}
          onClick={() => setActiveTab("analyze")}
        >
          Analyze
        </button>
        <button
          className={`tab ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          History
        </button>
      </nav>

      <main className="main">
        {activeTab === "analyze" ? (
          <>
            <TextInput onSubmit={handleAnalyze} loading={loading} />
            {error && <div className="error-banner">{error}</div>}
            {loading && (
              <div className="loader-wrapper">
                <div className="loader" />
                <span>Analyzing…</span>
              </div>
            )}
            {result && <ResultDisplay data={result} />}
          </>
        ) : (
          <History api={API} />
        )}
      </main>

      <footer className="app-footer">
        <p>Financial Research Tool &bull; MERN Stack &bull; Rule-Based NLP Engine</p>
      </footer>
    </div>
  );
}

export default App;
