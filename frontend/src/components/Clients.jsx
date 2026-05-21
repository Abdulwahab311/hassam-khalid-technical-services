"use client";

import { motion } from "framer-motion";
import { Building2, CheckCircle2, Handshake } from "lucide-react";
import { clients, whatsappLink } from "@/data/site";

export default function Clients() {
  return (
    <section id="clients" className="relative py-20 sm:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-red-50 rounded-full blur-3xl opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#0b3d91]/10 text-[#0b3d91] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            OUR CLIENTS &amp; PROJECTS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Trusted by <span className="text-gradient">Leading Companies</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            We have proudly delivered projects in collaboration with reputable UAE companies across electromechanical, fire safety, trading and interior fit-out sectors.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {clients.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl border border-gray-100 transition-all overflow-hidden"
            >
              <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${c.color} opacity-10 group-hover:opacity-20 group-hover:scale-150 transition-all duration-500`} />

              <div className="relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-4 shadow-lg text-white font-extrabold text-xl group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  {c.initials}
                </div>

                <h3 className="font-bold text-gray-900 mb-1 leading-tight">{c.name}</h3>
                <div className="text-xs text-[#e63946] font-semibold uppercase tracking-wider mb-3">{c.short}</div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{c.desc}</p>

                <div className="flex items-center gap-2 text-xs text-green-600 font-semibold pt-3 border-t border-gray-100">
                  <CheckCircle2 size={14} />
                  <span>Project Completed</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="relative bg-gradient-to-r from-[#0b3d91] via-[#1d6fff] to-[#0b3d91] animate-gradient rounded-3xl p-8 sm:p-12 text-white shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl" />

            <div className="relative grid sm:grid-cols-4 gap-6 items-center">
              <div className="sm:col-span-3">
                <div className="flex items-center gap-3 mb-3">
                  <Handshake size={28} className="text-yellow-300" />
                  <h3 className="text-2xl sm:text-3xl font-bold">Join Our List of Trusted Clients</h3>
                </div>
                <p className="text-blue-100 text-sm sm:text-base max-w-2xl">
                  Whether it&apos;s a small fit-out job or a large electromechanical project, we deliver with quality, safety and on-time execution. Get in touch for a free consultation.
                </p>
              </div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0b3d91] font-bold px-6 py-4 rounded-full hover:scale-105 transition-transform shadow-xl whitespace-nowrap"
              >
                <Building2 size={18} /> Start a Project
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
