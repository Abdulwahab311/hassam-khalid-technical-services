"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { company, whatsappLink } from "@/data/site";

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowPopup(true), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 overflow-hidden border border-gray-100"
            >
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center">
                    <MessageCircle className="text-green-600" size={22} />
                  </div>
                  <div className="text-white">
                    <div className="font-bold text-sm">Hassam Khalid Tech</div>
                    <div className="text-xs text-green-100 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                      Online — Replies within minutes
                    </div>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="text-white hover:bg-white/20 rounded-full p-1.5">
                  <X size={18} />
                </button>
              </div>

              <div className="p-4 bg-gray-50">
                <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm mb-3 max-w-[85%]">
                  <p className="text-sm text-gray-700">
                    👋 Hi there! Welcome to <strong>Hassam Khalid Technical Services</strong>.
                  </p>
                  <p className="text-sm text-gray-700 mt-2">
                    How can we help you with your project today?
                  </p>
                  <span className="text-[10px] text-gray-400 mt-1 block">Just now</span>
                </div>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  <Send size={16} /> Start Chat on WhatsApp
                </a>
                <div className="text-center text-[10px] text-gray-500 mt-2">
                  Opens WhatsApp with {company.phone}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showPopup && !open && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white rounded-2xl shadow-xl px-4 py-3 max-w-[240px] relative border border-gray-100"
            >
              <button
                onClick={() => setShowPopup(false)}
                className="absolute -top-2 -right-2 bg-gray-200 hover:bg-gray-300 rounded-full w-5 h-5 flex items-center justify-center"
              >
                <X size={12} />
              </button>
              <div className="text-xs text-gray-700 font-medium">Need a quote?</div>
              <div className="text-[11px] text-gray-500 mt-0.5">Chat with us on WhatsApp — we reply fast!</div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => {
            setOpen((s) => !s);
            setShowPopup(false);
          }}
          aria-label="WhatsApp chat"
          className="relative w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
        >
          <span className="absolute inset-0 rounded-full bg-green-500 pulse-ring" />
          <span className="absolute inset-0 rounded-full bg-green-500 pulse-ring" style={{ animationDelay: "0.6s" }} />
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-white relative z-10 fill-current">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
          </svg>
        </button>
      </div>
    </>
  );
}
