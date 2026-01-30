/* global chrome */
import React, { useState } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  

  const openWebsite = () => {
    if (!url.trim()) {
      alert("Please enter a valid URL");
      return;
    }

    let finalUrl = url.trim();
    if (!finalUrl.startsWith("http://") && !finalUrl.startsWith("https://")) {
      finalUrl = "https://" + finalUrl;
    }

    // 🌟 CASE 1: Chrome Extension
    if (chrome?.tabs?.create) {
      chrome.storage.local.set({ openedByExtension: true });
      chrome.tabs.create({ url: finalUrl });
    } 
    // 🌟 CASE 2: React Website using npm start
    else {
      localStorage.setItem("openedFromReactApp", "true");
      window.open(finalUrl, "_blank");
    }
  };

  return (
    <div className="popup-wrapper">
      <div className="card">
        <h1 className="card-title">URL Launcher</h1>
        <p className="card-subtitle">Open any website instantly</p>

        <div className="input-container">
          <input
            type="text"
            className="input-box"
            placeholder="Enter URL..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        <button className="card-btn" onClick={openWebsite}>
          Open Website 🚀
        </button>
      </div>
    </div>
  );
}

export default App;
