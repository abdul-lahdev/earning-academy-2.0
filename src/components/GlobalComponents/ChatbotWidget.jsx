"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  MessageSquare,
  User,
  ExternalLink,
  Compass,
  ArrowRight,
  HelpCircle
} from "lucide-react";
import Link from "next/link";
import "./chatbot.css";

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      content: "Welcome to **Jetnetix Academy**! 👋 I'm your career advisor.\n\nI can help you choose the right training program based on your goals, check timings, explain tuition fees, or guide you to admissions. How can I help you today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isPulsing, setIsPulsing] = useState(true);

  const chatEndRef = useRef(null);
  const nextIdRef = useRef(1);
  const newId = () => `msg-${nextIdRef.current++}`;

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);


  const handleSend = async (textToSend) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    if (!textToSend) setInput(""); // Clear input field if sent from input
    setIsLoading(true);

    const userMessage = {
      id: newId(),
      role: "user",
      content: text
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      // Gather last 8 messages for context memory (exclude initial message ID if it isn't relevant to backend history)
      const contextMessages = messages
        .concat(userMessage)
        .slice(-8)
        .map(({ role, content }) => ({ role, content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: contextMessages })
      });

      if (!res.ok) {
        throw new Error("Failed to fetch response");
      }

      const data = await res.json();

      if (data.isDemo) {
        setIsDemoMode(true);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: newId(),
          role: "assistant",
          content: data.content
        }
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: newId(),
          role: "assistant",
          content: "⚠️ **Admissions Bot Connection Issue**:\n\nI'm having trouble reaching the server. Please check your internet connection or reach out to our team directly on WhatsApp: [Admissions Office](https://wa.me/923432881398)."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Simple parser to convert Markdown **bold** and [links](/url) to HTML safely
  const renderMessageContent = (text) => {
    if (!text) return "";

    const lines = text.split("\n");

    return lines.map((line, lineIdx) => {
      let processedLine = line;

      // Check for bullet list item
      const isBullet = line.trim().startsWith("* ") || line.trim().startsWith("- ");
      if (isBullet) {
        processedLine = line.trim().substring(2);
      }

      const boldRegex = /\*\*(.*?)\*\*/g;
      const linkRegex = /\[(.*?)\]\((.*?)\)/g;

      let formattedText = processedLine;

      // Format bold text
      formattedText = formattedText.replace(boldRegex, '<strong class="font-black text-slate-900">$1</strong>');

      // Format link text
      formattedText = formattedText.replace(
        linkRegex,
        '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline font-bold text-[#f41f11] hover:text-[#fa8704] transition-colors">$1 <span class="inline-block text-[10px]">↗</span></a>'
      );

      const Component = isBullet ? "li" : "p";

      return (
        <Component
          key={lineIdx}
          className={`${isBullet ? "list-disc ml-4 my-1" : "my-1.5"} leading-relaxed text-[13.5px] text-slate-700`}
          dangerouslySetInnerHTML={{ __html: formattedText }}
        />
      );
    });
  };

  const suggestions = [
    { label: "What courses do you teach? 🎓", query: "What courses do you offer?" },
    { label: "Timings & schedules? 📅", query: "What are the timings and schedules for upcoming batches?" },
    { label: "How to enroll? 📝", query: "How do I enroll in a course?" },
    { label: "Are classes live or recorded? 🎙️", query: "Are classes live or recorded?" }
  ];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed inset-x-0 bottom-0 w-full h-[100dvh] sm:relative sm:inset-auto sm:w-[380px] sm:h-[520px] sm:rounded-[28px] sm:mb-4 bg-white/95 backdrop-blur-xl border-0 sm:border border-slate-200/80 chat-window-shadow flex flex-col overflow-hidden z-10 rounded-none"
          >
            {/* Header */}
            <div className="bg-[#120402] text-white p-4 pt-[max(1rem,env(safe-area-inset-top))] flex items-center justify-between chat-header-glow">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#f41f11] to-[#fa8704] flex items-center justify-center text-white shadow-lg">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  {/* Active dot */}
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#120402]" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-bold text-[14px] leading-tight flex items-center gap-1.5">
                    Jetnetix Admissions Bot
                  </h3>
                  <span className="text-[10px] text-slate-400 font-medium">Online • Active Counselor</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Notification banner for Demo Mode */}
            {isDemoMode && (
              <div className="bg-[#f41f11]/5 border-b border-[#f41f11]/10 px-4 py-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f41f11] animate-ping" />
                <span className="text-[11px] font-bold text-[#f41f11]">
                  Demo Mode (API Key not set)
                </span>
              </div>
            )}

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 chatbot-scrollbar">
              {messages.map((msg) => {
                const isBot = msg.role === "assistant";
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 ${isBot ? "justify-start" : "justify-end"}`}
                  >
                    {isBot && (
                      <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200/60 flex items-center justify-center shrink-0">
                        <Sparkles className="w-3.5 h-3.5 text-[#f41f11]" />
                      </div>
                    )}

                    <div className="flex flex-col max-w-[80%]">
                      <div className={`p-3.5 rounded-2xl text-[13px] ${isBot
                        ? "bg-slate-50 border border-slate-200/40 text-slate-700 rounded-tl-none"
                        : "bg-[#FEF2E6] text-white rounded-tr-none shadow-md shadow-[#120402]/10"
                        }`}>
                        {renderMessageContent(msg.content)}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex gap-2.5 justify-start">
                  <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200/60 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-[#f41f11]" />
                  </div>
                  <div className="bg-slate-50 border border-slate-200/40 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Suggestion list */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 pt-1 border-t border-slate-100 bg-white/50">
                <p className="text-[11px] font-bold text-slate-400 mb-1.5 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-slate-400" />
                  Suggested Questions:
                </p>
                <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto chatbot-scrollbar">
                  {suggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(sug.query)}
                      className="text-[11px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-lg text-left cursor-pointer transition-all duration-200 flex items-center gap-1.5"
                    >
                      <span>{sug.label}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-slate-100 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask our career counselor..."
                disabled={isLoading}
                className="flex-1 text-[13px] bg-slate-50 border border-slate-200/60 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#f41f11]/50 focus:ring-1 focus:ring-[#f41f11]/15 text-slate-800 placeholder-slate-400 transition-all"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 rounded-xl bg-[#120402] hover:bg-[#f41f11] text-white flex items-center justify-center transition-all disabled:opacity-40 disabled:hover:bg-[#120402] shrink-0 cursor-pointer shadow-md shadow-black/5 hover:shadow-lg hover:shadow-[#f41f11]/10"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Trigger Button — hidden when chat is open on mobile */}
      <motion.button
        whileHover={{ scale: 1.08, translateY: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen(!isOpen);
          setIsPulsing(false); // stop the attention pulse once the chat has been opened
        }}
        className={`w-14 h-14 rounded-full bg-[#f41f11] text-white flex items-center justify-center shadow-lg shadow-[#f41f11]/25 hover:shadow-xl hover:shadow-[#f41f11]/35 cursor-pointer relative ${isPulsing ? "chat-trigger-pulse" : ""} ${isOpen ? "hidden sm:flex" : ""}`}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6 text-white" strokeWidth={2.5} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageCircle className="w-6 h-6 text-white" strokeWidth={2.5} />
              {/* Soft notification dot */}
              {isPulsing && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-[#f41f11] rounded-full" />
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
