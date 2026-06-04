"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle, ShieldCheck, Award, Wrench } from "lucide-react";
import { whatsappLink, company } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#082b66] via-[#0b3d91] to-[#1d6fff] animate-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(230,57,70,0.18),transparent_50%)]" />

      <motion.div
        className="absolute top-20 left-10 w-72 h-72 rounded-full bg-blue-400/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-red-400/20 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6"
          >
            <ShieldCheck size={16} className="text-green-300" />
            <span className="text-xs sm:text-sm font-medium">Licensed Dubai-Based Contractor</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
          >
            Trusted Technical
            <br />
            Services Across
            <span className="block bg-gradient-to-r from-yellow-300 via-orange-300 to-red-400 bg-clip-text text-transparent">
              the UAE
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-base sm:text-lg text-gray-200 mb-8 max-w-xl"
          >
            HVAC, electromechanical, plumbing, civil & fit-out works delivered by experienced engineers — to ASHRAE, SMACNA, DEWA &amp; Dubai Municipality standards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3.5 rounded-full font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-white text-[#0b3d91] px-6 py-3.5 rounded-full font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Explore Services <ArrowRight size={18} />
            </a>
            <a
              href={`tel:${company.phoneRaw}`}
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white px-6 py-3.5 rounded-full font-semibold hover:bg-white/10 transition-all"
            >
              <Phone size={18} /> Call Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-3 gap-4 max-w-md"
          >
            {[
              { icon: Wrench, num: "17+", label: "Core Services" },
              { icon: Award, num: "100%", label: "Licensed" },
              { icon: ShieldCheck, num: "24/7", label: "Support" },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-center"
              >
                <s.icon size={20} className="mx-auto mb-1 text-yellow-300" />
                <div className="text-xl sm:text-2xl font-bold">{s.num}</div>
                <div className="text-[10px] sm:text-xs text-gray-200">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full max-w-lg mx-auto">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-8 rounded-full border-2 border-dashed border-white/20"
            />
            <motion.div
              className="absolute -top-6 -left-6 bg-white text-[#0b3d91] rounded-2xl px-5 py-3 shadow-2xl font-bold z-10"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="text-xs text-gray-500">Based In</div>
              <div className="text-lg">Dubai, UAE</div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-2xl px-5 py-3 shadow-2xl font-bold z-10"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
              <div className="text-xs">Trusted By</div>
              <div className="text-lg">8+ Companies</div>
            </motion.div>

            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
              <img
                src="/images/hvac.jpeg"
                alt="HVAC installation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b3d91]/60 to-transparent" />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-3 right-3 z-10 bg-white/95 backdrop-blur rounded-2xl px-4 py-2 shadow-xl text-center"
              >
                <div className="text-2xl font-extrabold text-[#0b3d91] leading-none">100+</div>
                <div className="text-[10px] font-semibold text-gray-600 mt-0.5">Projects Successful</div>
              </motion.div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="text-xs uppercase tracking-wider text-gray-200 mb-1">Featured Capability</div>
                <div className="text-2xl font-bold">HVAC &amp; Chilled Water Systems</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80"
      >
        <div className="flex flex-col items-center gap-1">
          <span className="text-xs">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-8 bg-white/40 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
