"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, MessageCircle, Building2 } from "lucide-react";
import { company, whatsappLink } from "@/data/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });

  const onSubmit = (e) => {
    e.preventDefault();
    const text = `Hello, I'm ${form.name}.%0APhone: ${form.phone}%0AService: ${form.service}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/${company.phoneRaw}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-gray-50 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#0b3d91]/10 text-[#0b3d91] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Let&apos;s Discuss Your <span className="text-gradient">Project</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Reach out for a free consultation and competitive quote — our team will get back within hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg hover-lift border-l-4 border-[#0b3d91]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] flex items-center justify-center flex-shrink-0">
                  <Phone size={22} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wider">Phone &amp; WhatsApp</div>
                  <a href={`tel:${company.phoneRaw}`} className="font-bold text-lg text-gray-900 hover:text-[#0b3d91] block">
                    {company.phone}
                  </a>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-sm text-green-600 font-semibold hover:underline inline-flex items-center gap-1 mt-1">
                    <MessageCircle size={14} /> Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover-lift border-l-4 border-[#e63946]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e63946] to-[#f5b301] flex items-center justify-center flex-shrink-0">
                  <Mail size={22} className="text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wider">Email</div>
                  <a href={`mailto:${company.email}`} className="font-semibold text-gray-900 hover:text-[#0b3d91] block break-all text-sm">
                    {company.email}
                  </a>
                  <a href={`mailto:${company.email2}`} className="text-xs text-gray-600 hover:text-[#0b3d91] block break-all mt-1">
                    {company.email2}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover-lift border-l-4 border-yellow-500">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                  <MapPin size={22} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wider">Office Address</div>
                  <p className="font-semibold text-gray-900 text-sm leading-relaxed">{company.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] rounded-2xl p-6 shadow-lg text-white">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <Building2 size={18} /> Owner &amp; Manager
              </h4>
              <p className="text-blue-100 text-sm mb-2">{company.owner}</p>
              <p className="text-xs text-blue-200 leading-relaxed">
                Dubai-based technical contracting company delivering HVAC, electromechanical, plumbing, civil and fit-out solutions across the UAE.
              </p>
            </div>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl p-7 sm:p-9 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h3>
            <p className="text-sm text-gray-600 mb-6">Your message will be sent directly via WhatsApp.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Your Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d91] focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Phone Number</label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d91] focus:border-transparent transition-all"
                  placeholder="+971 5x xxx xxxx"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Service Needed</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d91] focus:border-transparent transition-all bg-white"
                >
                  <option value="">Select a service</option>
                  <option>HVAC &amp; Air Conditioning</option>
                  <option>Electromechanical</option>
                  <option>Plumbing &amp; Sanitary</option>
                  <option>Chilled Water Installation</option>
                  <option>Pump Installation</option>
                  <option>Electrical Termination &amp; Glanding</option>
                  <option>PRC / DDC Panel</option>
                  <option>Cable Pulling &amp; Dressing</option>
                  <option>Ducting Installation</option>
                  <option>Tiling / Plaster / Painting</option>
                  <option>Civil / Foundation Works</option>
                  <option>Porta Cabin Installation</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">Message</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b3d91] focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#0b3d91] to-[#1d6fff] hover:from-[#082b66] hover:to-[#0b3d91] text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
              >
                <Send size={18} /> Send via WhatsApp
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
