"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Phone } from "lucide-react";
import { company, services, coverage, whyUs, whatsappLink } from "@/data/site";

// ---- Frontend-only conversational assistant ----------------------------
// Understands greetings, small talk and questions about this website /
// company / services. No backend — pure keyword matching over site data.

const has = (text, ...words) => words.some((w) => text.includes(w));

function findService(text) {
  return services.find((s) => {
    const t = s.title.toLowerCase();
    if (text.includes(s.id.replace(/-/g, " "))) return true;
    // match on any significant word of the title
    return t
      .split(/[^a-z]+/)
      .filter((w) => w.length > 3)
      .some((w) => text.includes(w));
  });
}

function botReply(raw) {
  const text = raw.toLowerCase().trim();

  if (!text) return "Please type a message and I'll help you. 🙂";

  // Greetings
  if (has(text, "hello", "hi", "hey", "salam", "assalam", "hola", "good morning", "good evening", "good afternoon")) {
    return "Hello! 👋 Welcome to Hassam Khalid Technical Services. How can I help you today — services, a quote, or our contact details?";
  }

  // How are you  -> fine + ask back
  if (has(text, "how are you", "how r u", "how do you do", "kaise ho", "kaisे", "how are u")) {
    return "I'm doing great, thank you! 😊 What about you? Meanwhile, feel free to ask me anything about our services or projects.";
  }

  // Answering the "and you?" back from the bot
  if (has(text, "i am fine", "i'm fine", "im fine", "good", "fine", "great", "okay", "ok", "alhamdulillah") && text.length < 25) {
    return "Glad to hear that! 🙌 So, how can I help — would you like to know about our services, coverage areas, or get a quote?";
  }

  // Thanks
  if (has(text, "thank", "shukria", "thanks", "thx")) {
    return "You're most welcome! 🙏 If you need a quote, tap the WhatsApp button below and our team will assist you right away.";
  }

  // Bye
  if (has(text, "bye", "goodbye", "see you", "khuda hafiz", "allah hafiz")) {
    return "Goodbye! 👋 Thank you for visiting Hassam Khalid Technical Services. Have a great day!";
  }

  // What is your name / who are you
  if (has(text, "your name", "who are you", "what are you", "kون", "introduce")) {
    return `I'm the ${company.name} virtual assistant. 🤖 I can tell you about our technical services, coverage areas, working hours and how to reach us.`;
  }

  // About the company / website
  if (has(text, "about", "company", "who is", "website", "what do you do", "tell me about", "hassam", "khalid", "business")) {
    return `${company.name} is a Dubai-based technical contracting company. 🏗️ We deliver HVAC, electromechanical, plumbing, chilled water, civil & fit-out works, underground tank cleaning, and road/asphalt/parking works — all under one roof. Owner: ${company.owner}.`;
  }

  // Owner
  if (has(text, "owner", "founder", "ceo", "manager", "boss")) {
    return `Our company is led by ${company.owner}. 👔`;
  }

  // Quote / price / cost
  if (has(text, "quote", "price", "cost", "charge", "rate", "budget", "estimate", "kitna", "how much")) {
    return "We'd be happy to give you a free, no-obligation quote. 💰 Share your project details with us on WhatsApp (button below) or call us, and our team will get back quickly.";
  }

  // Coverage / location / where
  if (has(text, "area", "areas", "location", "where", "cover", "city", "dubai", "uae", "address", "office")) {
    return `📍 We're based at ${company.address}. We cover all major Dubai areas including ${coverage.slice(0, 6).join(", ")} and across the UAE.`;
  }

  // Contact / phone / email
  if (has(text, "contact", "phone", "call", "number", "email", "reach", "whatsapp", "mobile")) {
    return `📞 Phone: ${company.phone}\n✉️ Email: ${company.email}\n📍 ${company.address}\n\nYou can also tap the WhatsApp button below to chat instantly.`;
  }

  // Working hours
  if (has(text, "hour", "time", "open", "close", "timing", "available", "when")) {
    return "🕒 We're available Mon–Sat, 8:00 AM – 7:00 PM. For urgent works, message us on WhatsApp anytime and we'll respond fast.";
  }

  // Why choose / experience / trust
  if (has(text, "why", "experience", "trust", "license", "quality", "best", "reliable", "choose")) {
    return `Here's why clients trust us: ✅ ${whyUs.slice(0, 4).map((w) => w.title).join(" · ")}. Licensed, Dubai-based and fully documented work.`;
  }

  // Specific service match
  const svc = findService(text);
  if (svc) {
    return `Yes, we provide ${svc.title}. 🛠️\n${svc.short}\nKey points: ${svc.points.slice(0, 3).join("; ")}.\nWant a quote for this? Tap WhatsApp below.`;
  }

  // General "services" list
  if (has(text, "service", "services", "work", "do you", "can you", "provide", "offer", "kaam")) {
    return `We offer ${services.length}+ services including HVAC, Electromechanical, Plumbing, Chilled Water, Pump Installation, Ducting, Tiling, False Ceiling, Underground Tank Cleaning, and Road/Asphalt/Parking works. 🛠️ Which one would you like to know about?`;
  }

  // Tank cleaning keyword
  if (has(text, "tank", "cleaning", "fuel", "chemical", "water tank")) {
    return "Yes! 🚰 We do Underground Tank Cleaning for water, chemical and fuel tanks — including de-sludging, disinfection and water-quality testing. Want a quote? Tap WhatsApp below.";
  }

  // Road / asphalt / parking
  if (has(text, "road", "asphalt", "parking", "wheel stopper", "marking", "paving")) {
    return "Yes! 🛣️ We handle Road Base, Asphalt paving, Parking line marking and Concrete Wheel Stoppers. Share your site details on WhatsApp for a quick quote.";
  }

  // Fallback
  return "I can help with our services, coverage areas, working hours, quotes and contact details. 🙂 Try asking e.g. \"What services do you offer?\" or \"How can I get a quote?\" — or chat with our team on WhatsApp below.";
}

const SUGGESTIONS = ["Services", "Get a quote", "Areas covered", "Contact", "Working hours"];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: `👋 Hi! I'm the ${company.name.split(" ").slice(0, 2).join(" ")} assistant. Ask me anything — say "hello" or "what services do you offer?"`,
    },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  const sendMessage = (raw) => {
    const value = raw.trim();
    if (!value) return;
    setMessages((m) => [...m, { from: "user", text: value }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: botReply(value) }]);
    }, 650);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 overflow-hidden border border-gray-100 flex flex-col max-h-[75vh]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0b3d91] to-[#1d6fff] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
                  <Bot className="text-[#0b3d91]" size={22} />
                </div>
                <div className="text-white">
                  <div className="font-bold text-sm">HK Assistant</div>
                  <div className="text-xs text-blue-100 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                    Online now
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white hover:bg-white/20 rounded-full p-1.5"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`text-sm px-3.5 py-2.5 max-w-[85%] shadow-sm whitespace-pre-line ${
                      msg.from === "user"
                        ? "bg-[#0b3d91] text-white rounded-2xl rounded-br-none"
                        : "bg-white text-gray-700 rounded-2xl rounded-tl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className="px-3 pt-2 bg-white flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs font-medium bg-[#0b3d91]/5 hover:bg-[#0b3d91]/10 text-[#0b3d91] px-3 py-1.5 rounded-full transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 text-sm bg-gray-100 rounded-full px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#0b3d91]/30"
              />
              <button
                type="submit"
                aria-label="Send"
                className="w-10 h-10 rounded-full bg-[#0b3d91] hover:bg-[#082b66] text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Send size={16} />
              </button>
            </form>

            {/* Direct actions */}
            <div className="grid grid-cols-2 gap-2 px-3 pb-3 bg-white">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Send size={15} /> WhatsApp
              </a>
              <a
                href={`tel:${company.phoneRaw}`}
                className="bg-[#0b3d91] hover:bg-[#082b66] text-white text-sm font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone size={15} /> Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <button
        onClick={() => setOpen((s) => !s)}
        aria-label="Open chat assistant"
        className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
      >
        {!open && (
          <>
            <span className="absolute inset-0 rounded-full bg-[#1d6fff] pulse-ring" />
            <span
              className="absolute inset-0 rounded-full bg-[#1d6fff] pulse-ring"
              style={{ animationDelay: "0.6s" }}
            />
          </>
        )}
        {open ? (
          <X size={28} className="text-white relative z-10" />
        ) : (
          <Bot size={30} className="text-white relative z-10" />
        )}
      </button>
    </div>
  );
}
