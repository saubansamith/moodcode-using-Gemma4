import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Frown, Zap, Moon, Send, Bot, User, 
  Activity, ShieldAlert, Cpu, Sparkles 
} from 'lucide-react';

type Mood = 'frustrated' | 'confused' | 'sleepy' | 'confident';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

const moods = [
  { id: 'frustrated', label: 'Frustrated', color: '#f43f5e', emoji: '😫' },
  { id: 'confused', label: 'Confused', color: '#f59e0b', emoji: '😵' },
  { id: 'sleepy', label: 'Sleepy', color: '#8b5cf6', emoji: '😴' },
  { id: 'confident', label: 'Confident', color: '#10b981', emoji: '😎' },
];

export default function App() {
  const [currentMood, setCurrentMood] = useState<Mood>('confident');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState({ score: 92, risk: 'Low' });
  const chatEndRef = useRef<HTMLDivElement>(null);

  const activeMood = moods.find(m => m.id === currentMood)!;

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg, mood: currentMood }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'bot', content: data.response }]);
      setStats({ score: data.moodScore, risk: data.burnoutRisk });
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: 'Error: Could not reach the MoodCode server.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030508] text-slate-100 flex flex-col p-4 md:p-8 font-sans">
      <header className="max-w-5xl mx-auto w-full flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center"><Cpu size={22} className="text-white" /></div>
          <div><h1 className="text-xl font-black uppercase tracking-tight">MoodCode AI</h1></div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        <aside className="lg:col-span-4 space-y-6">
          <section className="glass-panel rounded-2xl p-6 relative overflow-hidden border border-white/10">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2"><Activity size={14} /> Mood State</h2>
            <div className="space-y-3">
              {moods.map((mood) => (
                <button key={mood.id} onClick={() => setCurrentMood(mood.id as Mood)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${currentMood === mood.id ? 'bg-white/5 border-white/20' : 'border-transparent'}`}
                  style={{ color: currentMood === mood.id ? mood.color : '#94a3b8' }}>
                  <div className="flex items-center gap-3"><span>{mood.emoji}</span><span className="text-sm font-bold uppercase">{mood.label}</span></div>
                </button>
              ))}
            </div>
          </section>
        </aside>

        <div className="lg:col-span-8 flex flex-col h-[600px]">
          <section className="glass-panel rounded-2xl flex-1 flex flex-col overflow-hidden border border-white/10">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-4 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-indigo-600' : 'bg-white/5'}`}>{msg.content}</div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            <div className="p-4 border-t border-white/5 flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask coding question..." className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none" />
              <button onClick={handleSend} className="p-3 rounded-xl bg-indigo-500 text-white"><Send size={18} /></button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
