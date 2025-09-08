const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const shortid = require("shortid");
const path = require("path");

const app = express();
const PORT = 4500;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// JSON file to store URLs
const dbPath = path.join(__dirname, "urls.json");

// Helper to read and write URLs
const readDB = () => {
  if (!fs.existsSync(dbPath)) return {};
  const data = fs.readFileSync(dbPath);
  return JSON.parse(data);
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// API to shorten URL
app.post("/api/shorten", (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  const urls = readDB();
  const code = shortid.generate();
  const shortUrl = `http://localhost:${PORT}/${code}`;

  urls[code] = url;
  writeDB(urls);

  res.json({ shortUrl });
});

// Redirect to original URL
app.get("/:code", (req, res) => {
  const { code } = req.params;
  const urls = readDB();

  if (urls[code]) {
    return res.redirect(urls[code]);
  } else {
    return res.status(404).send("URL not found");
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
