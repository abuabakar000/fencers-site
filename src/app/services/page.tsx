import React from "react";
import Image from "next/image";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";
import ProcessSection from "@/components/ProcessSection";
import MapSection from "@/components/MapSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Fence,
  Shield,
  Hammer,
  Wrench,
  Lock,
  Paintbrush,
  Sparkles,
  Brush,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export const metadata = {
  title: "Premium Fencing Services | Elite Fencing",
  description: "Explore our comprehensive range of high-end fencing services, from custom wood and vinyl privacy fences to automated driveway gates.",
};

const detailedServices = [
  {
    id: "wood-fencing",
    title: "Wood Fence Installation",
    icon: <Hammer strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Traditional privacy, picket, and post-and-rail fences crafted from premium cedar, redwood, and pressure-treated wood.",
    features: [
      "Premium cedar & redwood",
      "Privacy & picket styles",
      "Custom gate fabrication",
      "Post setting in concrete"
    ]
  },
  {
    id: "vinyl-fencing",
    title: "Vinyl & PVC Fencing",
    icon: <Fence strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Low-maintenance, weather-resistant privacy and decorative vinyl fencing designs that stand the test of time.",
    features: [
      "Low-maintenance PVC",
      "Privacy & semi-privacy",
      "Color options available",
      "Lifetime durability"
    ]
  },
  {
    id: "metal-fencing",
    title: "Aluminum & Metal Fencing",
    icon: <Shield strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Elegant, high-strength aluminum and wrought-iron style fencing, perfect for safety, security, and landscape accenting.",
    features: [
      "Rust-resistant aluminum",
      "Ornamental design choices",
      "Pool safety compliant",
      "Heavy-duty security gates"
    ]
  },
  {
    id: "chainlink-fencing",
    title: "Chain Link & Utility Fencing",
    icon: <Fence strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Cost-effective, highly durable galvanized and color-coated chain-link systems for residential and commercial security.",
    features: [
      "Galvanized steel mesh",
      "Black/green vinyl coating",
      "Commercial & residential grade",
      "Affordable boundary line"
    ]
  },
  {
    id: "gates-automation",
    title: "Gates & Automated Entry",
    icon: <Lock strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Custom walk gates, secure driveway access, automated gate openers, and advanced access control integration.",
    features: [
      "Driveway swing & slide gates",
      "Automated gate operators",
      "Keypad & remote entry",
      "Intercom access setups"
    ]
  },
  {
    id: "repair-restoration",
    title: "Fence Repair & Restoration",
    icon: <Wrench strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Comprehensive repairs including leaning post replacement, broken rail repair, gate alignment, power washing, and protective staining.",
    features: [
      "Post replacement & bracing",
      "Gate alignment & latch fix",
      "Power washing & cleaning",
      "Premium UV-resistant stains"
    ]
  },
  {
    id: "commercial-fencing",
    title: "Commercial Security Fencing",
    icon: <Sparkles strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Heavy-duty perimeter security fencing, temporary construction panels, and high-security access gates for commercial properties.",
    features: [
      "Industrial grade materials",
      "Barbed & razor wire options",
      "Automated commercial gates",
      "Construction temp fencing"
    ]
  },
  {
    id: "custom-design",
    title: "Custom Fence Styles",
    icon: <Brush strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Tailored fencing solutions combining different materials, custom post caps, integrated lighting, and unique architectural designs.",
    features: [
      "Mixed material modern style",
      "Integrated LED post lighting",
      "Custom wood carving/styling",
      "Horizontal slat designs"
    ]
  }
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-zinc-950 pt-24">

        {/* ── HERO SECTION ── */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden border-b border-zinc-800/60">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Image
              src="/services.webp"
              fill
              alt="Premium Fencing Services"
              className="object-cover object-center opacity-30 mix-blend-overlay"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/40 to-zinc-950"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24 pb-12">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-amber-500/50"></div>
              <span className="text-[11px] uppercase tracking-[0.4em] text-amber-500 font-bold">Our Services</span>
              <div className="w-12 h-[1px] bg-amber-500/50"></div>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-tighter leading-[1.05] mb-8">
              Superior Solutions for <br className="hidden md:block" />
              <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Every Boundary.</span>
            </h1>

            <p className="text-zinc-400 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
              From residential privacy fencing to custom automated security gates and repairs, we deliver unparalleled craftsmanship and reliability across every perimeter project.
            </p>
          </div>
        </section>

        {/* ── DETAILED SERVICES GRID ── */}
        <section className="py-24 relative z-10 bg-zinc-950">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
              {detailedServices.slice(0, 6).map((service, idx) => (
                <div
                  key={service.id}
                  id={service.id}
                  className="group relative bg-[#0c0e12] border border-zinc-800/60 rounded-2xl p-6 md:p-10 hover:bg-[#0f1116] hover:-translate-y-2 hover:border-amber-500/30 hover:shadow-[0_20px_40px_-15px_rgba(132,204,22,0.15)] transition-all duration-500 ease-out flex flex-col h-full overflow-hidden"
                >
                  {/* Ambient Hover Glow */}
                  <div className="absolute -top-32 -right-32 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>

                  <div className="relative z-10 flex flex-col h-full">

                    {/* Header Row */}
                    <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
                      <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full border border-zinc-700/50 flex items-center justify-center bg-zinc-900/50 group-hover:border-amber-500/40 group-hover:bg-amber-500/5 transition-colors duration-500 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)]">
                        <div className="scale-75 md:scale-100">
                          {service.icon}
                        </div>
                      </div>
                      <div>
                        <h2 className="text-white text-lg md:text-2xl font-light tracking-wide mb-1 group-hover:text-amber-500 transition-colors duration-300">
                          {service.title}
                        </h2>
                        <div className="w-8 h-[2px] bg-amber-500 group-hover:w-16 transition-all duration-500"></div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-zinc-400 text-sm md:text-[15px] font-light leading-relaxed mb-8">
                      {service.desc}
                    </p>

                    {/* Features List */}
                    <div className="mt-auto pt-6 border-t border-zinc-800/50 mb-8">
                      <h4 className="text-white text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase mb-4 opacity-70">
                        Service Highlights
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                        {service.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-[2px]" strokeWidth={2.5} />
                            <span className="text-zinc-300 text-xs md:text-sm font-light">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Mobile Action Button */}
                    <Link
                      href="/contact"
                      className="flex items-center justify-center gap-2 w-full py-4 bg-zinc-900/50 border border-zinc-800 text-zinc-300 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md group-hover:bg-amber-500 group-hover:text-zinc-950 group-hover:border-amber-500 transition-all duration-300"
                    >
                      Request this service
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </Link>

                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── HOW WE WORK (Process) ── */}
        <ProcessSection />

        {/* ── SERVICE AREA (Map) ── */}
        <MapSection />

        {/* ── CTA SECTION ── */}
        <CtaSection />

      </main>
      <Footer />
    </>
  );
}
