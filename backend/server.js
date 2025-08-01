const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fetch = require('node-fetch');

const app = express();
const PORT = 5000;

// Replace with your actual Gemini API key
const GEMINI_API_KEY = 'AIzaSyB54mQSSN5_6hGIIscy_WvOXF2EJ3o8LjI';

app.use(cors());
app.use(bodyParser.json());

app.post('/ask-gemini', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: userMessage }]
          }
        ]
      })
    });

    const data = await response.json();

    const result = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    res.json({ reply: result || '⚠️ Gemini returned no response.' });
  } catch (error) {
    console.error('Gemini server error:', error);
    res.status(500).json({ reply: '❌ Server error while contacting Gemini.' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Gemini backend server is running at http://localhost:${PORT}`);
});
