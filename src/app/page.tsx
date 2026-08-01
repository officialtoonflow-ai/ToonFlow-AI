import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Preview from "@/components/landing/preview";
import Features from "@/components/landing/features";
import CTA from "@/components/landing/cta";
import Footer from "@/components/landing/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <Hero />
      <Preview />
      <Features />
      <CTA />
      <Footer />
    </main>
  );
}