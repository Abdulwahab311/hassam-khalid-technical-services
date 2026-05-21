"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { company, whatsappLink } from "@/data/site";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#clients", label: "Clients" },
  { href: "#why-us", label: "Why Us" },
  { href: "#coverage", label: "Coverage" },
  { href: "#contact", label: "Contact" },
];

const topServices = [
  "HVAC & Air Conditioning",
  "Chilled Water Installation",
  "Electromechanical",
  "Plumbing & Sanitary",
  "PRC / DDC Panels",
  "Civil & Fit-Out Works",
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#082b66] to-[#0b3d91] text-white pt-16 pb-6 overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-lg p-1.5">
                <img src="/images/logo-icon.png" alt="Hassam Khalid Technical Services logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-bold">Hassam Khalid</div>
                <div className="text-xs text-blue-200">Technical Services LLC</div>
              </div>
            </div>
            <p className="text-sm text-blue-100 leading-relaxed mb-4">
              A Dubai-based technical contracting company delivering HVAC, MEP, civil and fit-out solutions across the UAE.
            </p>
            <p className="text-xs text-blue-200">
              Trusted by leading UAE companies for technical contracting projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-blue-100 hover:text-yellow-300 transition-colors">
                    → {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-bold mb-4 text-lg">Top Services</h4>
            <ul className="space-y-2">
              {topServices.map((s) => (
                <li key={s} className="text-sm text-blue-100">• {s}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href={`tel:${company.phoneRaw}`} className="flex items-start gap-2 text-blue-100 hover:text-yellow-300 transition-colors">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span>{company.phone}</span>
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-blue-100 hover:text-green-300 transition-colors">
                <MessageCircle size={16} className="mt-0.5 flex-shrink-0" />
                <span>WhatsApp Us</span>
              </a>
              <a href={`mailto:${company.email}`} className="flex items-start gap-2 text-blue-100 hover:text-yellow-300 transition-colors break-all">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span>{company.email}</span>
              </a>
              <div className="flex items-start gap-2 text-blue-100">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>{company.address}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200">
          <div>© {new Date().getFullYear()} Hassam Khalid Technical Services LLC. All rights reserved.</div>
          <div>Owned &amp; Managed by {company.owner}</div>
        </div>
      </div>
    </footer>
  );
}
