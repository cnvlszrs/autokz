import GlowBall from "@/components/GlowBall";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import Fleet from "@/components/Fleet";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <GlowBall />
      <Navbar />
      <Hero />
      <Marquee />
      <Stats />
      <Process />
      <Fleet />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}