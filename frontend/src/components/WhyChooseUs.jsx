"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Award,
  Sparkles,
  HardHat,
  Layers,
  DollarSign,
  Users,
  Truck,
} from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Licensed & Approved", desc: "Fully licensed Dubai-based technical contractor." },
  { icon: Sparkles, title: "Technical Expertise", desc: "Specialized in chilled water, BMS/DDC, and electromechanical." },
  { icon: Award, title: "Quality Assurance", desc: "All work tested, commissioned, and documented." },
  { icon: HardHat, title: "Safety Compliance", desc: "Strict HSE policies and Dubai Municipality standards." },
  { icon: Layers, title: "Single-Source Solution", desc: "Cable pulling to panel termination to pump installation." },
  { icon: DollarSign, title: "Cost-Effective", desc: "Competitive pricing with efficient project execution." },
  { icon: Users, title: "Experienced Team", desc: "Projects delivered with Concorde Corodex Group." },
  { icon: Truck, title: "Fast Mobilization", desc: "Quick deployment across major Dubai industrial areas." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-20 sm:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#f5b301]/15 text-[#b8860b] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            WHY CHOOSE US
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Built on <span className="text-gradient">Trust &amp; Expertise</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            We combine technical depth, regulatory compliance and an experienced team to deliver projects without compromise.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-md hover:shadow-2xl border border-gray-100 hover-lift overflow-hidden"
            >
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-[#0b3d91]/10 to-[#e63946]/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all">
                  <item.icon size={26} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid sm:grid-cols-4 gap-6 bg-gradient-to-r from-[#0b3d91] via-[#1d6fff] to-[#0b3d91] animate-gradient rounded-3xl p-8 sm:p-10 text-white shadow-2xl"
        >
          {[
            { num: "17+", label: "Core Services" },
            { num: "8+", label: "Trusted Clients" },
            { num: "100%", label: "Quality Works" },
            { num: "24/7", label: "Client Support" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, type: "spring" }}
                className="text-4xl sm:text-5xl font-extrabold mb-1"
              >
                {stat.num}
              </motion.div>
              <div className="text-sm text-blue-100">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
