import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Clients from "@/components/Clients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Coverage from "@/components/Coverage";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Clients />
      <WhyChooseUs />
      <Coverage />
      <Reviews />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <ChatBot />
    </main>
  );
}
