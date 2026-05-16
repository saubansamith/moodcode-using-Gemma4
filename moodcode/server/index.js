const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const SYSTEM_PROMPTS = {
    frustrated: "You are a calm and supportive coding mentor. The user is frustrated, so explain things simply, slowly, and encourage them. Avoid overly technical jargon and use beginner-friendly analogies.",
    confused: "You are a patient coding tutor. The user is confused, so use clear analogies, step-by-step breakdowns, and visual descriptions to help them understand the concepts.",
    sleepy: "You are an energetic and concise coding assistant. The user is sleepy, so keep your answers short, punchy, and engaging to help them stay focused. Use bullet points and code snippets.",
    confident: "You are an advanced technical expert. The user is confident and likely experienced. Provide concise, high-level technical explanations, optimize code suggestions, and use professional terminology."
};

app.post('/api/chat', async (req, res) => {
    const { prompt, mood } = req.body;
    const systemPrompt = SYSTEM_PROMPTS[mood] || SYSTEM_PROMPTS.confident;
    const finalPrompt = `${systemPrompt}\n\nUser Question: ${prompt}\n\nResponse:`;

    try {
        const response = await axios.post('http://localhost:11434/api/generate', {
            model: 'gemma4:e2b',
            prompt: finalPrompt,
            stream: false
        });

        res.json({
            response: response.data.response,
            moodScore: Math.floor(Math.random() * 20) + 80,
            burnoutRisk: mood === 'frustrated' || mood === 'sleepy' ? 'Moderate' : 'Low'
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to connect to Ollama. Ensure it is running locally.' });
    }
});

app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
