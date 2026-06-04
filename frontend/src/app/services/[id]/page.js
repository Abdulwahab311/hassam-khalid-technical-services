"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { services, company, whatsappLink } from "@/data/site";
import { galleryMap, longDesc } from "@/data/serviceDetails";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatBot from "@/components/ChatBot";

export default function ServiceDetailPage() {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);
  const gallery = (service && galleryMap[service.id]) || (service ? [service.image] : []);
  const [activeImg, setActiveImg] = useState(gallery[0]);

  if (!service) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Service not found</h1>
        <p className="text-gray-600 mb-6">The service you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/#services" className="inline-flex items-center gap-2 bg-[#0b3d91] text-white px-6 py-3 rounded-full font-semibold">
          <ArrowLeft size={16} /> Back to Services
        </Link>
      </main>
    );
  }

  const index = services.findIndex((s) => s.id === service.id);

  return (
    <main className="bg-white">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow p-1">
              <img src="/images/logo-icon.png" alt="logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#0b3d91]">Hassam Khalid</div>
              <div className="text-[10px] text-gray-500">Technical Services LLC</div>
            </div>
          </Link>
          <Link href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b3d91] hover:text-[#e63946]">
            <ArrowLeft size={16} /> All Services
          </Link>
        </div>
      </header>

      {/* Hero banner */}
      <section className="relative">
        <div className="relative h-[42vh] sm:h-[55vh] min-h-[320px] overflow-hidden">
          <img src={activeImg} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082b66] via-[#0b3d91]/60 to-[#0b3d91]/20" />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-4 right-4 bg-white/95 backdrop-blur rounded-2xl px-4 py-2 shadow-xl text-center"
          >
            <div className="text-2xl font-extrabold text-[#0b3d91] leading-none">100+</div>
            <div className="text-[10px] font-semibold text-gray-600 mt-0.5">Projects Successful</div>
          </motion.div>

          <div className="absolute bottom-0 left-0 right-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block bg-[#e63946] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                  SERVICE {String(index + 1).padStart(2, "0")}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white drop-shadow-lg max-w-3xl">
                  {service.title}
                </h1>
                <p className="text-blue-100 mt-3 max-w-2xl">{service.short}</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-7 relative z-10">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {gallery.map((img) => (
              <button
                key={img}
                onClick={() => setActiveImg(img)}
                className={`relative w-24 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 shadow-md transition-all ${
                  activeImg === img ? "border-[#e63946] scale-105" : "border-white opacity-80 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-4">
            About this <span className="text-gradient">Service</span>
          </h2>
          <p className="text-gray-700 leading-relaxed mb-8">{longDesc[service.id] || service.short}</p>

          <h3 className="text-xl font-bold text-gray-900 mb-4">What We Deliver</h3>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-10">
            {service.points.map((p, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle2 size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          {/* Project gallery grid */}
          <h3 className="text-xl font-bold text-gray-900 mb-4">Project Gallery</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {gallery.map((img, i) => (
              <motion.button
                key={img + i}
                onClick={() => {
                  setActiveImg(img);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
                className="relative h-28 sm:h-36 rounded-xl overflow-hidden group shadow"
              >
                <img src={img} alt={`${service.title} ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-[#0b3d91]/0 group-hover:bg-[#0b3d91]/20 transition-colors" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Sticky CTA sidebar */}
        <aside className="lg:sticky lg:top-24 h-fit">
          <div className="bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] text-white rounded-3xl p-7 shadow-2xl">
            <h3 className="text-xl font-bold mb-2">Interested in {service.title}?</h3>
            <p className="text-blue-100 text-sm mb-6">
              Get a free, no-obligation quote. Our team responds fast on WhatsApp.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mb-3 inline-flex items-center justify-center gap-2 bg-[#f5b301] hover:bg-[#ffc722] text-[#0b3d91] font-bold px-5 py-3 rounded-xl transition-colors"
            >
              Request a Quote <ArrowRight size={16} />
            </a>
            <a
              href={`tel:${company.phoneRaw}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-5 py-3 rounded-xl transition-colors"
            >
              <Phone size={16} /> {company.phone}
            </a>

            <div className="mt-6 pt-6 border-t border-white/20 text-sm text-blue-100 space-y-2">
              <div>📍 {company.address}</div>
              <div>✉️ {company.email}</div>
              <div>🕒 Mon–Sat, 8:00 AM – 7:00 PM</div>
            </div>
          </div>

          {/* Other services */}
          <div className="mt-6 bg-gray-50 rounded-2xl p-5">
            <h4 className="font-bold text-gray-900 mb-3 text-sm">Other Services</h4>
            <div className="flex flex-col gap-1.5">
              {services
                .filter((s) => s.id !== service.id)
                .slice(0, 6)
                .map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${s.id}`}
                    className="flex items-center justify-between text-sm text-gray-700 hover:text-[#0b3d91] py-1.5 px-2 rounded-lg hover:bg-white transition-colors"
                  >
                    <span>{s.title}</span>
                    <ArrowRight size={14} />
                  </Link>
                ))}
            </div>
          </div>
        </aside>
      </section>

      <Footer />
      <WhatsAppButton />
      <ChatBot />
    </main>
  );
}
