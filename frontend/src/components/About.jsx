"use client";

import { motion } from "framer-motion";
import { Target, Eye, Users, Building2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-mesh overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-red-100 rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#0b3d91]/10 text-[#0b3d91] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            ABOUT US
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Who We <span className="text-gradient">Are</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base sm:text-lg">
            A Dubai-based technical contracting company licensed under the Department of Economy &amp; Tourism, delivering high-quality, timely, and cost-effective technical solutions across the UAE.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="/images/electrical-panel.jpeg" alt="Electrical" className="rounded-2xl shadow-xl hover-lift w-full h-48 object-cover" />
                <img src="/images/plumbing.jpeg" alt="Plumbing" className="rounded-2xl shadow-xl hover-lift w-full h-56 object-cover" />
              </div>
              <div className="space-y-4 mt-8">
                <img src="/images/chilled-water.jpeg" alt="Chilled Water" className="rounded-2xl shadow-xl hover-lift w-full h-56 object-cover" />
                <img src="/images/ducting.jpeg" alt="Ducting" className="rounded-2xl shadow-xl hover-lift w-full h-48 object-cover" />
              </div>
            </div>
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-red-500 flex items-center justify-center shadow-xl"
            >
              <div className="text-white text-center">
                <div className="text-xl font-bold">UAE</div>
                <div className="text-[10px]">Licensed</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-5 -right-4 z-10 bg-white rounded-2xl px-4 py-2.5 shadow-2xl text-center border-t-4 border-[#0b3d91]"
            >
              <div className="text-2xl font-extrabold text-[#0b3d91] leading-none">100+</div>
              <div className="text-[10px] font-semibold text-gray-600 mt-0.5">Projects Successful</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-gray-700 leading-relaxed">
              Owned and managed by <strong>Mr. Muhammad Khalid Abdullah</strong>, we specialize in delivering civil works, fit-out works, maintenance services, MEP support and skilled manpower supply for residential, commercial and industrial projects across the UAE.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our operations are driven by experienced engineers, supervisors and skilled technicians who adhere to international standards, local regulations and strict HSE practices — focused on client satisfaction, transparency and long-term partnerships.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-white rounded-2xl p-5 shadow-lg border-l-4 border-[#0b3d91] hover-lift">
                <Eye className="text-[#0b3d91] mb-2" size={28} />
                <h3 className="font-bold text-lg text-gray-900 mb-1">Our Vision</h3>
                <p className="text-sm text-gray-600">
                  To be a trusted partner in delivering innovative, sustainable and cost-effective technical solutions across the UAE.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-lg border-l-4 border-[#e63946] hover-lift">
                <Target className="text-[#e63946] mb-2" size={28} />
                <h3 className="font-bold text-lg text-gray-900 mb-1">Our Mission</h3>
                <p className="text-sm text-gray-600">
                  To provide reliable services with safety, integrity and customer satisfaction at the forefront.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Building2, label: "LLC", sub: "Single Owner" },
                { icon: Users, label: "Expert", sub: "Engineers" },
                { icon: Target, label: "100%", sub: "Compliant" },
              ].map((s, i) => (
                <div key={i} className="bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] rounded-xl p-4 text-white text-center shadow-md">
                  <s.icon size={20} className="mx-auto mb-1" />
                  <div className="font-bold">{s.label}</div>
                  <div className="text-[10px] opacity-80">{s.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
