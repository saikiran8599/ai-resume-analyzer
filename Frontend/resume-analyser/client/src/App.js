import React from "react";
import ResumeUpload from "./components/ResumeUpload";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="card">
        <h1>AI Resume Analyzer</h1>
        <ResumeUpload />
      </div>
    </div>
  );
}

export default App;