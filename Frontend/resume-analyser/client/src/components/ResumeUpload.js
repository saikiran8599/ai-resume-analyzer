import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please upload a resume");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post("http://localhost:5000/upload", formData);
      setResult(res.data);
    } catch (error) {
      alert("Error analyzing resume");
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <br />
      <button onClick={handleUpload}>Analyze Resume</button>

      {result && (
        <div className="result">
          <div className="score">ATS Score: {result.score}%</div>

          <div className="skills">
            <h4>Matched Skills</h4>
            {result.matched.map((skill, index) => (
              <span key={index} className="tag">
                {skill}
              </span>
            ))}
          </div>

          <div className="skills">
            <h4>Missing Skills</h4>
            {result.missing.map((skill, index) => (
              <span key={index} className="tag missing">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ResumeUpload;