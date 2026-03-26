from flask import Flask, request, jsonify
import PyPDF2
import spacy

app = Flask(__name__)
nlp = spacy.load("en_core_web_sm")

SKILLS_DB = [
    "python", "java", "react", "node", "mongodb",
    "machine learning", "deep learning", "flask", "express"
]

def extract_text(file_path):
    text = ""
    with open(file_path, "rb") as file:
        reader = PyPDF2.PdfReader(file)
        for page in reader.pages:
            text += page.extract_text()
    return text.lower()

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.json
    text = extract_text(data["filePath"])

    matched = [skill for skill in SKILLS_DB if skill in text]
    missing = list(set(SKILLS_DB) - set(matched))

    score = int((len(matched) / len(SKILLS_DB)) * 100)

    return jsonify({
        "score": score,
        "matched": matched,
        "missing": missing
    })

if __name__ == "__main__":
    app.run(port=8000)