import React, { useState } from "react";
import "./App.css";
import { GoogleGenAI } from '@google/genai';
const App = () => {
  const apiKey = import.meta.env.VITE_API_KEY;
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const ai = new GoogleGenAI({ apiKey: apiKey });
  const generateSummary = async () => {
    if (!notes.trim()) return;
   setLoading(true);
    setSummary("");
    const finalPrompt = `Summarize the following study notes clearly. Use structured formatting like bold text or bullet points where appropriate:\n\n${notes}`;
    try {
         const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: finalPrompt,
        });
    setSummary(response.text);
    } catch (error) {
      console.error("Gemini API Error:", error);
      setSummary("Failed to generate summary. Please check your console or API key.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="container">
      <h1>AI Notes Summarizer</h1>
      <label>Enter your Notes</label>
      <textarea
        placeholder="Paste your notes here"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows="8"
              />  
      <div>
        {loading ? (
          <p>Generating....</p>
        ) : (
          <button onClick={generateSummary} disabled={!notes.trim()}>
            Generate Summary
          </button>
        )}
      </div>
      <div id="summary">
        <h2>Summary</h2>
        <p>
          {summary || "Your Summary will appear here."}
        </p>
      </div>
    </div>
  );
};

export default App;
