"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Cpu, Sparkles, User, Loader2 } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const PRESETS = [
  { label: "How does 3D scanning work?", text: "How does the 3D scanning work?" },
  { label: "Karachi studio location?", text: "Where is the Karachi studio located?" },
  { label: "What is the Solo Pair price?", text: "What is the price of a Solo Pair?" }
];

export default function GlobalChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hello! I am your SabitQadam biomechanical assistant. How can I help you optimize your gait today?",
      sender: "bot",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isTyping]);

  const getBotResponse = (text: string): string => {
    const query = text.toLowerCase();
    if (query.includes("scan") || query.includes("how does")) {
      return "Our Karachi studio utilizes a 500-point pressure grid scanner to map your arches, heels, and contact durations in 3D. The scan takes under 60 seconds and creates a customized kinetic outline.";
    }
    if (query.includes("karachi") || query.includes("location") || query.includes("studio")) {
      return "We are located at Plot 12-C, Khayaban-e-Ittehad, DHA Phase 6, Karachi. Our studio walk-in hours are Monday-Friday: 09:00 - 20:00, and Saturday: 10:00 - 17:00.";
    }
    if (query.includes("price") || query.includes("solo") || query.includes("cost") || query.includes("rs")) {
      return "A Solo Pair of custom orthotic insoles is Rs. 12,000, which includes the physical foot scan, a digital biomechanical report, and our comfort guarantee.";
    }
    if (query.includes("dual") || query.includes("family")) {
      return "The Dual Support package is Rs. 22,000, providing physical scans and custom insoles for two people, along with free fit adjustments.";
    }
    return "Telemetry link established. We have routed your query to our biomechanical technicians in Karachi. They will respond shortly. In the meantime, you can schedule a scan by clicking 'Book a Scan' above!";
  };

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      text: textToSend,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate database lookup/bot typing delay
    setTimeout(() => {
      const responseText = getBotResponse(textToSend);
      const botMsg: Message = {
        id: Math.random().toString(),
        text: responseText,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 flex items-center justify-center rounded-full bg-surface/40 backdrop-blur-xl border border-outline-variant/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.8)] hover:shadow-[0_0_20px_rgba(78,222,163,0.4)] hover:border-primary/50 transition-all duration-300 group cursor-pointer"
        aria-label="Open Chat"
      >
        {isOpen ? (
          <X className="w-5 h-5 text-primary transition-transform duration-300" />
        ) : (
          <MessageSquare className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
        )}
      </button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed bottom-24 right-8 z-50 w-[360px] h-[480px] rounded-2xl border border-primary/20 bg-surface shadow-2xl glass-panel-strong flex flex-col overflow-hidden animate-fade-up">
            
            {/* Header */}
            <div className="p-4 border-b border-outline-variant/20 bg-primary/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></div>
                <div>
                  <h4 className="font-headline-md text-xs text-on-surface font-bold">SabitQadam Assistant</h4>
                  <p className="font-label-mono text-[9px] text-primary uppercase tracking-widest">Active Biometrics Link</p>
                </div>
              </div>
              
              <button 
                onClick={() => setIsOpen(false)}
                className="text-on-surface-variant hover:text-on-surface transition-colors p-1 hover:bg-white/5 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col max-w-[80%] space-y-1",
                    msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className="flex items-center gap-1.5 font-label-mono text-[8px] text-on-surface-variant/40">
                    {msg.sender === "user" ? (
                      <>
                        <span>USER_ENTRY</span>
                        <User className="w-2 h-2" />
                      </>
                    ) : (
                      <>
                        <Cpu className="w-2 h-2 text-primary" />
                        <span>SQ_TELEMETRY</span>
                      </>
                    )}
                  </div>

                  <div
                    className={cn(
                      "p-3 rounded-xl text-xs font-body-base leading-relaxed border",
                      msg.sender === "user"
                        ? "bg-primary/10 border-primary/20 text-on-surface"
                        : "bg-surface-container border-outline-variant/20 text-on-surface-variant"
                    )}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col max-w-[80%] space-y-1 mr-auto items-start">
                  <div className="flex items-center gap-1.5 font-label-mono text-[8px] text-on-surface-variant/40">
                    <Cpu className="w-2 h-2 text-primary animate-pulse" />
                    <span>SQ_PROCESSING</span>
                  </div>
                  <div className="bg-surface-container border border-outline-variant/20 p-3 rounded-xl flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                    <span className="font-label-mono text-[9px] text-primary/60 uppercase animate-pulse">Routing query...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Presets / Quick Reply Chips */}
            {messages.length === 1 && !isTyping && (
              <div className="px-4 py-2 flex flex-wrap gap-2 border-t border-outline-variant/10 bg-black/10">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => handleSend(preset.text)}
                    className="px-2.5 py-1.5 rounded-lg border border-outline-variant/30 text-[10px] font-label-mono text-on-surface-variant hover:text-primary hover:border-primary/40 bg-white/5 transition-all text-left cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}

            {/* Footer Input Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="p-3 border-t border-outline-variant/20 bg-black/40 flex items-center gap-2"
            >
              <input
                className="flex-1 bg-black/60 border border-outline-variant/40 rounded-lg px-3 py-2 text-xs text-on-surface placeholder:text-on-surface-variant/30 focus:border-primary focus:outline-none transition-colors"
                placeholder="Type biomechanics query..."
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isTyping}
              />
              
              <button
                type="submit"
                disabled={isTyping || !inputValue.trim()}
                className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-on-primary" />
              </button>
            </form>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
