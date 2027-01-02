
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowitWorks";
import { Contact } from "lucide-react";
import ContactSection from "./components/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks/>
      <Features/>
      <ContactSection/>
    </main>
  );
}
