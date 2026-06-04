"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { company } from "@/data/site";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#clients", label: "Clients" },
  { href: "#why-us", label: "Why Us" },
  { href: "#coverage", label: "Coverage" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-md p-1.5">
            <img src="/images/logo-icon.png" alt="Hassam Khalid Technical Services logo" className="w-full h-full object-contain" />
          </div>
          <div className="hidden sm:block">
            <div className={`font-bold text-sm sm:text-base ${scrolled ? "text-[#0b3d91]" : "text-white"}`}>
              Hassam Khalid
            </div>
            <div className={`text-[10px] sm:text-xs ${scrolled ? "text-gray-600" : "text-gray-200"}`}>
              Technical Services LLC
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-[#e63946] ${
                scrolled ? "text-gray-700" : "text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={`tel:${company.phoneRaw}`}
          className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-[#0b3d91] to-[#1d6fff] text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        >
          <Phone size={16} />
          {company.phone}
        </a>

        <button
          aria-label="menu"
          className={`lg:hidden p-2 rounded-md ${scrolled ? "text-[#0b3d91]" : "text-white"}`}
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-white border-t border-gray-100"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-gray-700 font-medium py-2 border-b border-gray-100 hover:text-[#e63946]"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`tel:${company.phoneRaw}`}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#0b3d91] text-white px-5 py-3 rounded-full font-semibold"
              >
                <Phone size={16} /> {company.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
