import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeadphoneScroll from "@/components/HeadphoneScroll";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-[#050505] min-h-screen">
      <Navbar />

      {/* Scroll Animation Section — THE SHOW STEALER (first) */}
      <div className="relative">
        <HeadphoneScroll />
        {/* Bottom fade from canvas into landing page */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent z-10 pointer-events-none" />
      </div>

      {/* Landing Page Content (second) */}
      <Hero />

      {/* Divider */}
      <div className="relative h-px max-w-md mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />
      </div>

      <Features />

      {/* Divider */}
      <div className="relative h-px max-w-md mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
