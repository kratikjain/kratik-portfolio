"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hey there! 👋 I'm Kratik's AI assistant. Ask me about his skills, projects, experience, certifications, or education!",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const suggestedQuestions = [
    "What are your skills?",
    "Tell me about your experience",
    "What projects have you built?",
  ];

  const botResponses: { [key: string]: string } = {
    skills:
      "Kratik specializes in **\\.NET Core**, **React.js**, and **DBMS**. He has 2+ years of experience working with both frontend and backend technologies, and is also skilled in Python for data analytics and AI. 🚀",
    projects:
      "Kratik has built an **Enterprise POS Application** (Restaurant Management System) and a **Full-Stack Expense Tracker** using React.js, ASP.NET MVC, and SQL Server. Both demonstrate his full-stack capabilities! 💻",
    experience:
      "Kratik is currently a **Junior Software Developer** at Elixir Technologies (since Oct 2025). Previously, he was an SDE at E Connect Solutions (7 months) and an AI Intern at Edunet Foundation. 📊",
    contact:
      "You can reach Kratik at **kratikjain1203@gmail.com** or via LinkedIn. He's based in Udaipur, Rajasthan, India 📍",
    certifications:
      "Kratik has **5 certifications** including IBM Data Analytics, Tata Data Visualisation, Accenture Software Engineering, C++ Essentials, and Complete SQL Bootcamp! 🏆",
    education:
      "Kratik is studying at **Geetanjali Institute of Technical Studies**, Udaipur (2023-2025), while gaining real-world industry experience. 🎓",
    hello:
      "Hello! 👋 I'm happy to help! You can ask me about Kratik's **skills**, **projects**, **experience**, **certifications**, **education**, or how to **contact** him.",
    default:
      "I can help you learn about Kratik's skills, projects, experience, certifications, education, or contact info. Try asking about any of these! ✨",
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    const keywords: [string[], string][] = [
      [["skill", "technology", "tech", "stack"], "skills"],
      [["project", "work", "portfolio", "built", "build"], "projects"],
      [["experience", "job", "career", "company"], "experience"],
      [["contact", "email", "reach", "linkedin", "hire"], "contact"],
      [["certification", "certificate", "achievement", "cert"], "certifications"],
      [["education", "student", "college", "institute", "study"], "education"],
      [["hello", "hi", "hey", "hola", "greetings"], "hello"],
    ];

    for (const [words, key] of keywords) {
      if (words.some((w) => lowerMessage.includes(w))) {
        return botResponses[key];
      }
    }
    return botResponses.default;
  };

  const handleSend = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: getBotResponse(messageText),
        sender: "bot",
        timestamp: new Date(),
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, botMessage]);
    }, 800 + Math.random() * 400);
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 w-[380px] h-[520px] glass-panel rounded-2xl z-50 flex flex-col overflow-hidden shadow-2xl shadow-black/50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">AI Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <p className="text-[10px] text-blue-100">Online</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X size={14} className="text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950/50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex gap-2.5 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.sender === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={14} className="text-blue-400" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 ${message.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-md"
                        : "bg-white/5 text-slate-200 rounded-bl-md border border-white/5"
                      }`}
                  >
                    <p className="text-[13px] leading-relaxed">{message.text}</p>
                  </div>
                  {message.sender === "user" && (
                    <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0 mt-1">
                      <User size={14} className="text-slate-300" />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-2.5"
                >
                  <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={14} className="text-blue-400" />
                  </div>
                  <div className="bg-white/5 rounded-2xl rounded-bl-md border border-white/5 px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-slate-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Suggested Questions (only show when few messages) */}
              {messages.length <= 1 && (
                <div className="space-y-2 pt-2">
                  <p className="text-[10px] text-slate-600 uppercase tracking-wider">Quick questions</p>
                  {suggestedQuestions.map((q, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      onClick={() => handleSend(q)}
                      className="block w-full text-left px-3 py-2 rounded-xl bg-white/[0.03] border border-white/5 text-slate-400 text-xs hover:border-blue-500/30 hover:text-blue-400 transition-all"
                    >
                      {q}
                    </motion.button>
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="p-3 bg-slate-900/80 border-t border-white/5">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 text-sm transition-colors"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-shadow"
                >
                  <Send size={16} />
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-2xl shadow-blue-500/30 z-40 flex items-center justify-center hover:shadow-blue-500/50 transition-shadow"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
