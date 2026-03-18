import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

const JIRA_URL = process.env.JIRA_URL;
const EMAIL = process.env.JIRA_EMAIL;
const TOKEN = process.env.JIRA_API_TOKEN;

const auth = {
  username: EMAIL,
  password: TOKEN,
};

// ✅ Health check (Render needs this)
app.get("/", (req, res) => {
  res.send("Jira MCP running 🚀");
});

// ✅ Get issue
app.post("/get_issue", async (req, res) => {
  const { key } = req.body;

  try {
    const response = await axios.get(
      `${JIRA_URL}/rest/api/3/issue/${key}`,
      { auth }
    );

    res.json({
      summary: response.data.fields.summary,
      status: response.data.fields.status.name,
    });
  } catch (err) {
    res.status(500).json({
      error: err.response?.data || err.message,
    });
  }
});

// ⚠️ IMPORTANT for Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});