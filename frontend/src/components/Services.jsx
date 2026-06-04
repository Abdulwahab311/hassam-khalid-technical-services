"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { services, whatsappLink } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28 bg-gray-50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(11,61,145,0.08),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#e63946]/10 text-[#e63946] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            OUR CORE SERVICES
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Complete Technical <span className="text-gradient">Solutions</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            End-to-end services for commercial, residential and industrial projects — from HVAC and chilled water systems to civil, fit-out and finishing works.
            <span className="block text-sm text-[#0b3d91] font-medium mt-2">Tap any service to open its full page with more photos &amp; details.</span>
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            >
              <Link
                href={`/services/${s.id}`}
                className="group block h-full bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-[#0b3d91]/40"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b3d91]/85 via-[#0b3d91]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-white font-bold text-lg drop-shadow-lg">{s.title}</h3>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur rounded-full w-9 h-9 flex items-center justify-center font-bold text-[#0b3d91] text-sm shadow-md">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm text-gray-600 mb-4">{s.short}</p>
                  <ul className="space-y-2 mb-5">
                    {s.points.slice(0, 3).map((p, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                        <CheckCircle2 size={14} className="text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0b3d91] group-hover:text-[#e63946] transition-colors">
                    View Details <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-[#0b3d91] to-[#1d6fff] text-white p-8 rounded-3xl shadow-2xl max-w-3xl">
            <div className="text-left">
              <div className="text-xl sm:text-2xl font-bold mb-1">Need a custom service?</div>
              <div className="text-sm text-blue-100">We offer skilled manpower supply &amp; project-specific solutions.</div>
            </div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#0b3d91] font-semibold px-6 py-3 rounded-full hover:scale-105 transition-transform whitespace-nowrap"
            >
              Get a Free Quote <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
