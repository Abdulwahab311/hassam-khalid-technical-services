"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { coverage } from "@/data/site";

export default function Coverage() {
  return (
    <section id="coverage" className="relative py-20 sm:py-28 bg-gradient-to-br from-[#0b3d91] via-[#082b66] to-[#0b3d91] overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full border-2 border-dashed border-white/10"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full border-2 border-dashed border-white/10"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 text-white"
        >
          <span className="inline-block bg-white/15 backdrop-blur text-white font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-white/20">
            GEOGRAPHIC COVERAGE
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4">
            Serving Every Corner of <span className="text-yellow-300">Dubai</span>
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Capable of quick mobilization across the city — from industrial areas to commercial hubs.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {coverage.map((area, i) => (
            <motion.div
              key={area}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-white text-center hover:bg-white/20 transition-colors cursor-default"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-red-500 flex items-center justify-center mb-3 shadow-lg">
                <MapPin size={20} className="text-white" />
              </div>
              <div className="font-semibold text-sm sm:text-base">{area}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
