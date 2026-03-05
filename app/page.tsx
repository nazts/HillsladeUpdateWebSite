/*
 * Architecture & Development: naztwo
 */
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VideoShowcase from "@/components/VideoShowcase";
import Capabilities from "@/components/Capabilities";
import Sustainability from "@/components/Sustainability";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <VideoShowcase />
      <Capabilities />
      <Sustainability />
      <ContactForm />
      <Footer />
    </main>
  );
}
