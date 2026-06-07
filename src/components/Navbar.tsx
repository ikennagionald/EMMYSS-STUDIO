import { useState, useEffect } from "react";
import { Menu, X, Camera, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Why EMMYSS", href: "#why-choose-us" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Book Now", href: "#booking", isCta: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background overlay on scroll
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ["hero", "about", "services", "portfolio", "why-choose-us", "testimonials", "booking"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? "bg-[#0B0B0BL0]/80 backdrop-blur-xl border-b border-[#241338] shadow-2xl py-3" 
        : "bg-transparent py-6"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo block */}
        <a href="#hero" className="flex items-center gap-3 group">
          <picture className="block">
            <img 
              src="https://imgur.com/HwFx2uE.png" 
              alt="EMMYSS Logo" 
              referrerPolicy="no-referrer"
              className="h-10 md:h-12 w-auto object-contain brightness-110 group-hover:scale-[1.03] transition-transform duration-300"
            />
          </picture>
          <div className="hidden sm:block border-l border-[#241338] pl-3">
            <span className="font-serif text-xl font-bold tracking-[0.15em] text-white">
              EMMYSS
            </span>
            <div className="text-[7px] uppercase tracking-[0.3em] text-[#F5C242]">
              Shoot. Create. Inspire
            </div>
          </div>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            
            if (link.isCta) {
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative px-5 py-2.5 rounded text-xs font-mono font-bold uppercase tracking-wider text-[#0B0B0B] bg-[#F4B400] transition-all duration-300 shadow-md hover:shadow-[#F4B400]/25 focus:outline-none"
                >
                  {link.name}
                </motion.a>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative font-sans text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-300 py-1 ${
                  isActive ? "text-[#F4B400]" : "text-[#CCCCCC] hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-[#F5C242] to-transparent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 rounded-md text-[#CCCCCC] hover:text-[#F4B400] focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#0C0814]/95 backdrop-blur-2xl border-b border-[#241338]"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm uppercase tracking-widest font-mono ${
                      link.isCta
                        ? "text-center py-3 rounded text-[#0B0B0B] bg-[#F4B400] font-bold shadow-lg"
                        : isActive
                        ? "text-[#F4B400] font-semibold border-l-2 border-[#F4B400] pl-3"
                        : "text-[#CCCCCC] hover:text-white hover:border-l-2 hover:border-[#F4B400]/40 hover:pl-3 transition-all"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
