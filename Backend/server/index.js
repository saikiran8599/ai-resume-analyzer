const express = require("express");
const multer = require("multer");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

const app = express();   // ✅ THIS WAS MISSING
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    const fullPath = path.resolve(req.file.path);

    const response = await axios.post("http://localhost:8000/analyze", {
      filePath: fullPath,
    });

    res.json(response.data);
  } catch (error) {
    console.error("ERROR:", error.message);
    res.status(500).json({ error: "Error processing resume" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});