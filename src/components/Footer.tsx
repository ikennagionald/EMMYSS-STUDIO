import { Camera, Sparkles, Instagram, Facebook, Twitter, Youtube, ArrowUp } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  const socialIcons = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram Link" },
    { icon: Facebook, href: "https://facebook.com", label: "Facebook Link" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter Link" },
    { icon: Youtube, href: "https://youtube.com", label: "Youtube Link" },
  ];

  const quickLinks = [
    { name: "Top", href: "#hero" },
    { name: "About Story", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Work Gallery", href: "#portfolio" },
    { name: "Core Pillars", href: "#why-choose-us" },
    { name: "Testimony", href: "#testimonials" },
    { name: "Book Now", href: "#booking" },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#06040A] border-t border-[#241338]/40 pt-16 pb-12 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#1A1028]/25 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 justify-between items-start pb-12 border-b border-[#241338]/30">
          
          {/* Logo, tagline and socials */}
          <div className="md:col-span-5 space-y-6 text-left">
            <a href="#hero" className="inline-flex items-center gap-3 group">
              <picture className="block">
                <img 
                  src="https://imgur.com/HwFx2uE.png" 
                  alt="EMMYSS Logo" 
                  referrerPolicy="no-referrer"
                  className="h-10 md:h-12 w-auto object-contain brightness-110 group-hover:scale-[1.03] transition-transform duration-300"
                />
              </picture>
              <div className="border-l border-[#241338] pl-3">
                <span className="font-serif text-xl font-bold tracking-[0.15em] text-white">
                  EMMYSS
                </span>
                <div className="text-[7px] uppercase tracking-[0.3em] text-[#F4B400]">
                  Shoot. Create. Inspire
                </div>
              </div>
            </a>

            <p className="font-sans text-xs md:text-sm text-gray-400 max-w-sm leading-relaxed">
              Bespoke luxury photography, videography, and graphic design systems engineered for creators, high-society events, and game-changing brands.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3.5 pt-2">
              {socialIcons.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="w-10 h-10 rounded bg-[#120D1A] border border-[#241338] hover:border-[#F4B400]/50 text-gray-400 hover:text-[#F4B400] flex items-center justify-center transition-all hover:-translate-y-1"
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links block */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="font-mono text-[10px] uppercase font-bold text-[#F4B400] tracking-[0.15em]">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-sans">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-[#F4B400] transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact snippets */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="font-mono text-[10px] uppercase font-bold text-[#F4B400] tracking-[0.15em]">
              The Euclid Headquarter
            </h4>
            <div className="space-y-2 font-sans text-xs text-gray-400 leading-relaxed">
              <p>25701 N Lakeland Blvd, Suite 312,<br />Euclid, OH 44132, United States</p>
              <p className="pt-2">
                <span className="text-gray-500">Sales dial:</span> <a href="tel:+12164400155" className="text-white hover:text-[#F4B400] transition-colors">+1 216 440 0155</a>
              </p>
              <p>
                <span className="text-gray-500">Inbox:</span> <a href="mailto:info@emmyss.com" className="text-white hover:text-[#F4B400] transition-colors">info@emmyss.com</a>
              </p>
            </div>
          </div>

        </div>

        {/* Dynamic bottom copyrights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-sans text-[11px] text-gray-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} EMMYSS Studio Inc. All Rights Reserved. Built to elite performance visual specs.
          </p>

          {/* Small back to top indicator */}
          <button
            onClick={handleScrollToTop}
            className="group flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-gray-400 hover:text-[#F4B400] transition-colors focus:outline-none"
          >
            <span>Back to top</span>
            <div className="w-6 h-6 rounded bg-[#120D1A] border border-[#241338] group-hover:border-[#F4B400] text-gray-400 group-hover:text-[#F4B400] flex items-center justify-center transition-all group-hover:-translate-y-0.5">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
