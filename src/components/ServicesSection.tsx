import Image from "next/image";
import Link from "next/link";
import { LeadData, getLeadData } from "@/data/leads";
import {
  Fence,
  Shield,
  Hammer,
  Wrench,
  Lock,
  Paintbrush
} from "lucide-react";

export default function ServicesSection({ leadData: passedLeadData }: { leadData?: LeadData }) {
  const leadData = passedLeadData || getLeadData();

  const services = [
    {
      title: leadData.services?.[0]?.title || "Wood Fence Installation",
      desc: leadData.services?.[0]?.desc || "Traditional privacy, picket, and post-and-rail fences crafted from premium cedar, redwood, and pressure-treated wood.",
      icon: <Hammer strokeWidth={1.5} style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }} className={`w-8 h-8 ${leadData.slug === "default" ? "text-amber-500" : ""} transition-transform duration-500 group-hover:scale-110`} />
    },
    {
      title: leadData.services?.[1]?.title || "Vinyl & PVC Fencing",
      desc: leadData.services?.[1]?.desc || "Low-maintenance, weather-resistant privacy and decorative vinyl fencing designs that stand the test of time.",
      icon: <Fence strokeWidth={1.5} style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }} className={`w-8 h-8 ${leadData.slug === "default" ? "text-amber-500" : ""} transition-transform duration-500 group-hover:scale-110`} />
    },
    {
      title: leadData.services?.[2]?.title || "Aluminum & Ornamental Metal",
      desc: leadData.services?.[2]?.desc || "Elegant, high-strength aluminum and wrought-iron style fencing, perfect for safety, security, and landscape accenting.",
      icon: <Shield strokeWidth={1.5} style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }} className={`w-8 h-8 ${leadData.slug === "default" ? "text-amber-500" : ""} transition-transform duration-500 group-hover:scale-110`} />
    },
    {
      title: leadData.services?.[3]?.title || "Chain Link & Utility Fencing",
      desc: leadData.services?.[3]?.desc || "Cost-effective, highly durable galvanized and color-coated chain-link systems for residential and commercial security.",
      icon: <Fence strokeWidth={1.5} style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }} className={`w-8 h-8 ${leadData.slug === "default" ? "text-amber-500" : ""} transition-transform duration-500 group-hover:scale-110`} />
    },
    {
      title: leadData.services?.[4]?.title || "Gates & Automated Entry",
      desc: leadData.services?.[4]?.desc || "Custom walk gates, secure driveway access, automated gate openers, and advanced access control integration.",
      icon: <Lock strokeWidth={1.5} style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }} className={`w-8 h-8 ${leadData.slug === "default" ? "text-amber-500" : ""} transition-transform duration-500 group-hover:scale-110`} />
    },
    {
      title: leadData.services?.[5]?.title || "Fence Repair & Restoration",
      desc: leadData.services?.[5]?.desc || "Comprehensive repairs including leaning post replacement, broken rail repair, gate alignment, power washing, and protective staining.",
      icon: <Wrench strokeWidth={1.5} style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }} className={`w-8 h-8 ${leadData.slug === "default" ? "text-amber-500" : ""} transition-transform duration-500 group-hover:scale-110`} />
    }
  ];
  return (
    <section className="bg-[#07090c] pt-20 pb-20 relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-800/10 via-[#07090c] to-[#07090c] pointer-events-none z-0"></div>

      {/* Top Right Absolute Image */}
      <div className="absolute top-0 right-0 w-full lg:w-[55%] h-[400px] lg:h-[600px] z-0 pointer-events-none hidden md:block">
        {/* Gradients to blend the image into the background seamlessly */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090c] via-[#07090c]/40 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090c] via-transparent to-[#07090c] z-10"></div>

        <Image
          src="/services.webp"
          alt="Premium Fencing Services"
          fill
          className="object-cover object-right grayscale-[15%] contrast-125"
          priority
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">

        {/* Top Header Row */}
        <div className="mb-14 max-w-2xl relative z-20">
          <div className="flex items-center gap-3 mb-6">
            <span
              style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }}
              className={`text-[11px] font-bold tracking-[0.2em] ${leadData.slug === "default" ? "text-amber-500" : ""} uppercase`}
            >
              Our Services
            </span>
            <div
              style={{ backgroundColor: leadData.slug === "default" ? "" : leadData.primaryColor }}
              className={`w-8 h-px ${leadData.slug === "default" ? "bg-amber-500" : ""}`}
            />
          </div>

          <h2 className="text-[38px] md:text-5xl font-light text-white leading-[1.1] tracking-tight mb-6">
            Expert Craftsmanship for Your <br />
            <span
              style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }}
              className={`${leadData.slug === "default" ? "text-amber-500" : ""} font-medium`}
            >
              Boundaries & Security.
            </span>
          </h2>

          <p className="text-zinc-400 text-[15px] font-light leading-relaxed max-w-lg">
            From new fence installations to custom automated gates and repairs, we provide reliable,
            professional boundary solutions with unmatched attention to detail.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 md:mb-16">
          {services.map((service, idx) => (
            <div
              key={idx}
              style={{
                "--hover-border": leadData.slug === "default" ? "" : `${leadData.primaryColor}4d`,
                "--hover-shadow": leadData.slug === "default" ? "" : `0 20px 40px -15px ${leadData.primaryColor}26`
              } as any}
              className={`group relative bg-[#0c0e12] border border-zinc-800/60 rounded-xl p-6 md:p-8 hover:bg-[#0f1116] hover:-translate-y-2 ${leadData.slug === "default" ? "hover:border-amber-500/30 hover:shadow-[0_20px_40px_-15px_rgba(132,204,22,0.15)]" : "hover:border-[var(--hover-border)] hover:shadow-[var(--hover-shadow)]"} transition-all duration-500 ease-out flex flex-col h-full overflow-hidden z-10 ${idx >= 4 ? 'hidden lg:flex' : 'flex'}`}
            >
              {/* Ambient Hover Glow inside the tile */}
              <div
                style={{ backgroundColor: leadData.slug === "default" ? "" : leadData.primaryColor }}
                className={`absolute -top-24 -right-24 w-48 h-48 ${leadData.slug === "default" ? "bg-amber-500/10" : "opacity-[0.1]"} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0`}
              />

              {/* Large Faint Watermark Icon */}
              <div className="absolute -bottom-6 -right-6 opacity-[0.05] group-hover:opacity-[0.15] transition-all duration-700 pointer-events-none group-hover:scale-110 group-hover:-rotate-12">
                <div
                  style={{ "--hover-icon": leadData.slug === "default" ? "" : leadData.primaryColor } as any}
                  className={`w-48 h-48 text-zinc-400 ${leadData.slug === "default" ? "group-hover:text-amber-500" : "group-hover:text-[var(--hover-icon)]"} transition-colors duration-700 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:stroke-[0.8]`}
                >
                  {service.icon}
                </div>
              </div>

              <div className="flex flex-col relative z-10 h-full">
                <div
                  style={{
                    borderColor: leadData.slug === "default" ? "" : `${leadData.primaryColor}66`,
                    backgroundColor: leadData.slug === "default" ? "" : `${leadData.primaryColor}0d`
                  }}
                  className={`shrink-0 w-14 h-14 rounded-full border border-zinc-700/50 flex items-center justify-center bg-zinc-900/50 ${leadData.slug === "default" ? "group-hover:border-amber-500/40 group-hover:bg-amber-500/5" : ""} transition-colors duration-500 mb-6`}
                >
                  {service.icon}
                </div>
                <h3 className="text-white font-bold tracking-widest text-[13px] uppercase mb-3">
                  {service.title}
                </h3>
                <div
                  style={{ backgroundColor: leadData.slug === "default" ? "" : leadData.primaryColor }}
                  className={`w-8 h-[2px] ${leadData.slug === "default" ? "bg-amber-500" : ""} mb-4 group-hover:w-12 transition-all duration-500`}
                />
                <p className="text-zinc-400 text-[15px] font-light leading-relaxed mt-auto">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center">
          <Link
            href={leadData.slug === "default" ? "/services" : `/${leadData.slug}/services`}
            style={{ "--hover-color": leadData.slug === "default" ? "" : leadData.primaryColor } as any}
            className={`flex items-center gap-4 px-8 py-4 border border-zinc-700/80 rounded ${leadData.slug === "default" ? "hover:border-amber-500 hover:text-amber-500" : "hover:border-[var(--hover-color)] hover:text-[var(--hover-color)] group"} text-white transition-colors duration-300`}
          >
            <div
              style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }}
              className={`grid grid-cols-3 gap-0.5 w-4 h-4 ${leadData.slug === "default" ? "text-amber-500" : "group-hover:text-[var(--hover-color)]"}`}
            >
              {[...Array(9)].map((_, i) => (
                <div key={i} className="bg-current w-full h-full rounded-[1px]"></div>
              ))}
            </div>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase mt-px">View All Services</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              style={{ color: leadData.slug === "default" ? "" : leadData.primaryColor }}
              className={`w-4 h-4 ${leadData.slug === "default" ? "text-amber-500" : "group-hover:text-[var(--hover-color)]"}`}
            >
              <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
