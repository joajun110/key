// index.js
const express = require("express");
const app = express();
app.use(express.json());

const VALID_KEYS = new Set(["poopping123456"]);

app.post("/api/verify", (req, res) => {
  const key = String((req.body && req.body.key) || "").trim();
  if (!VALID_KEYS.has(key)) return res.json({ valid: false, reason: "유효하지 않은 키" });
  return res.json({ valid: true });
});

app.listen(process.env.PORT || 3000);