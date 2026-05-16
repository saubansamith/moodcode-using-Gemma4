# MoodCode AI 🤖✨

MoodCode AI is an intelligent coding assistant that doesn't just help you code—it understands how you feel. By selecting your current state (Frustrated, Confused, Sleepy, or Confident), the AI adjusts its personality, explanation style, and energy levels to match your needs.

![MoodCode AI Banner](https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80)

## 🚀 Features

- **Mood-Aware Responses**: Choose from 4 distinct AI personalities.
- **Burnout Risk Monitoring**: Analyzes your interactions to flag potential burnout.
- **Cyberpunk Aesthetics**: Premium obsidian-glass UI with fluid Framer Motion animations.
- **Local & Private**: Powered by **Ollama** and **Gemma 4**, keeping your code private on your machine.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), TypeScript, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, Axios.
- **AI Engine**: Ollama (Gemma 4:e2b).

## 📋 Prerequisites

1.  **Node.js**: [Download and install](https://nodejs.org/) (LTS recommended).
2.  **Ollama**: [Download and install](https://ollama.com/).
3.  **Gemma 4 Model**: Once Ollama is installed, run:
    ```bash
    ollama run gemma4:e2b
    ```

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/your-username/moodcode-ai.git
cd moodcode-ai
```

### 2. Automatic Startup (Windows)
Simply run the included batch file to install dependencies and start both servers:
```bash
./run_project.bat
```

### 3. Manual Startup

**Backend:**
```bash
cd server
npm install
npm start
```
*Runs on http://localhost:3001*

**Frontend:**
```bash
cd client
npm install
npm run dev
```
*Runs on http://localhost:3000*

## 🧠 Mood Profiles

- **😫 Frustrated**: AI becomes a calm, supportive mentor using simple analogies.
- **😵 Confused**: AI focuses on step-by-step breakdowns and visual descriptions.
- **😴 Sleepy**: AI provides short, punchy, and energetic answers to keep you awake.
- **😎 Confident**: AI acts as a high-level technical expert with concise optimizations.

## 📄 License

MIT License - feel free to use and modify for your own mood-aware projects!
