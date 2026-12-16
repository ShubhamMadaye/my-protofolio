'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, MessageSquare } from 'lucide-react';
import { personalBio } from '@/data/bio';
import { projectsData } from '@/data/projects';
import { certificationsData } from '@/data/certifications';

interface Message {
  sender: 'ai' | 'user';
  text: string;
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: `Hi! I'm Shubham's AI Assistant. Ask me anything about his projects, skills, education, certifications, or experience!`,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userQuery = input.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userQuery }]);
    setInput('');
    setIsTyping(true);

    // AI response generation based on comprehensive knowledge context
    setTimeout(() => {
      let reply = generateAiReply(userQuery);
      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
      setIsTyping(false);
    }, 500);
  };

  const generateAiReply = (query: string): string => {
    const q = query.toLowerCase();

    // CogniCompanion
    if (q.includes('cogni') || q.includes('medication') || q.includes('elderly')) {
      return `CogniCompanion (Implemented) is an integrated elderly medication adherence and safety platform built with Kotlin & Jetpack Compose, FastAPI, PostgreSQL + pgvector, and React + TypeScript. It includes a deterministic medication safety rule engine, adherence tracking, doctor connectivity, and WhatsApp integration.`;
    }

    // Customer Intelligence & Causal Decision Engine
    if (q.includes('causal') || q.includes('customer') || q.includes('shap')) {
      return `Customer Intelligence & Causal Decision Engine (Completed) is a data science & ML project using Python, Pandas, NumPy, Scikit-learn, SQL, and SHAP explainability for customer behaviour analysis, model comparisons, and causal decision analysis.`;
    }

    // AEGIS
    if (q.includes('aegis') || q.includes('agent')) {
      return `AEGIS (In Progress) is an AI agent orchestration system built with Python, FastAPI, and SQLite, exploring structured agent execution, request/response handling, and automated testing.`;
    }

    // Education & CGPA
    if (q.includes('cgpa') || q.includes('grade') || q.includes('college') || q.includes('university') || q.includes('education') || q.includes('degree')) {
      return `Shubham is pursuing his Bachelor of Engineering in Computer Engineering at the University of Mumbai (2023–2027) with a CGPA of 7.91.`;
    }

    // Certifications
    if (q.includes('certif') || q.includes('udemy') || q.includes('deloitte') || q.includes('forage') || q.includes('ijrar') || q.includes('iot cert')) {
      return `Shubham holds verified certifications including:\n• Deloitte Australia (Forage): Data Analytics Virtual Experience Program (2026)\n• Udemy: Complete Data Science Bootcamp 2026\n• IJRAR: UV Sterilization System using IoT (2025).`;
    }

    // Employee Sentiment Analysis
    if (q.includes('sentiment') || q.includes('nlp') || q.includes('vader')) {
      const p = projectsData.find(x => x.id === 'employee-sentiment-analysis');
      return `Shubham built '${p?.title}' using ${p?.techStack.join(', ')}. It processes workplace feedback text with NLTK and VADER, classifying sentiment with 94.2% accuracy!`;
    }

    // Certificate Verification System
    if (q.includes('certificate system') || q.includes('blockchain') || q.includes('ethereum') || q.includes('solidity') || q.includes('hardhat')) {
      const p = projectsData.find(x => x.id === 'certificate-verification-system');
      return `Shubham created '${p?.title}', a Web3 decentralized credential verification network using ${p?.techStack.join(', ')} that generates immutable SHA-256 hashes on Ethereum smart contracts.`;
    }

    // Rail Connect
    if (q.includes('rail') || q.includes('train') || q.includes('booking') || q.includes('prisma')) {
      const p = projectsData.find(x => x.id === 'rail-connect');
      return `'${p?.title}' is a full-stack railway reservation platform built with ${p?.techStack.join(', ')}. It features transactional seat allocation locks preventing double bookings.`;
    }

    // DataLens
    if (q.includes('datalens') || q.includes('chart') || q.includes('excel') || q.includes('analytics')) {
      const p = projectsData.find(x => x.id === 'datalens');
      return `'DataLens' is an in-browser business intelligence app using SheetJS Web Workers to parse Excel files (<300ms for 100k rows) into dynamic Chart.js visualizations.`;
    }

    // Airbnb Clone
    if (q.includes('airbnb') || q.includes('clone') || q.includes('map') || q.includes('listing')) {
      const p = projectsData.find(x => x.id === 'airbnb-clone');
      return `Shubham developed an 'Airbnb Clone' featuring Leaflet interactive map search, date-range booking validation, and property listing creation using Next.js and Prisma.`;
    }

    // Technical Skills
    if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('python') || q.includes('next.js') || q.includes('react')) {
      return `Shubham's core technical stack includes:\n• Languages: Python, TypeScript, JavaScript, Java, Solidity, SQL\n• Frameworks: Next.js 15, React 19, Node.js, Express, FastAPI, Tailwind CSS v4\n• AI/ML & Data: TensorFlow, Scikit-Learn, Pandas, NumPy, NLTK, VADER\n• DB & Tools: MongoDB, PostgreSQL, SQLite, Prisma ORM, Git, Vercel, Docker.`;
    }

    // Experience & Hackathons
    if (q.includes('experience') || q.includes('intern') || q.includes('hackathon') || q.includes('work')) {
      return `Shubham completed the Deloitte Data Analytics Experience Program, led hackathon teams prototyping AI solutions in 24-48h windows, and actively contributes to open-source software on GitHub.`;
    }

    // Resume
    if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
      return `You can preview and download Shubham's official resume directly at the /resume page!`;
    }

    // Contact details
    if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach') || q.includes('linkedin') || q.includes('github')) {
      return `You can reach Shubham via:\n• Email: ${personalBio.socials.email}\n• LinkedIn: ${personalBio.socials.linkedin}\n• GitHub: ${personalBio.socials.github}\n• Location: ${personalBio.socials.location}.`;
    }

    return `Shubham Madaye is an AI Engineer & Full Stack Developer (Computer Engineering student at University of Mumbai). Feel free to ask about his projects (Employee Sentiment Analysis, Certificate Verifier, Rail Connect, DataLens, Airbnb Clone), skills, CGPA (7.87), or certifications!`;
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-medium text-xs shadow-2xl shadow-indigo-500/30 border border-white/20 hover:scale-105 transition-all cursor-pointer group"
      >
        <Sparkles className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
        <span>Ask AI Assistant</span>
      </button>

      {/* Floating Drawer Window with data-lenis-prevent */}
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed bottom-20 right-6 z-50 w-full max-w-sm glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/15 flex flex-col h-[500px] animate-fadeIn"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-indigo-950/80 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-300 border border-cyan-400/30">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white">Shubham AI Assistant</h4>
                <span className="text-[10px] text-cyan-400 font-mono">Online • Powered by Portfolio Context</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Close Assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body with data-lenis-prevent for smooth wheel scroll */}
          <div
            data-lenis-prevent
            className="flex-1 p-4 overflow-y-auto scroll-smooth space-y-3 text-xs"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-full bg-indigo-600/30 flex items-center justify-center text-indigo-300 shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[85%] whitespace-pre-line ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-none shadow-md'
                      : 'bg-white/10 text-slate-200 border border-white/10 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs py-1">
                <Bot className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>AI is thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-slate-950/90 border-t border-white/10 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Shubham's skills, projects, or CGPA..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <button
              type="submit"
              className="p-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
