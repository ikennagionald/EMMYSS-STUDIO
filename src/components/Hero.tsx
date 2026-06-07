import { motion } from "motion/react";
import { Sparkles, Calendar, Grid } from "lucide-react";

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0B0B]"
    >
      {/* Background Graphic Asset with Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <img 
            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2000" 
            alt="Cinematic Camera Setup" 
            className="w-full h-full object-cover object-center scale-105 filter brightness-50"
          />
        </picture>
        {/* Dual layer overlay for high contrast text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0BE0]/60 to-[#0C0814]/70 z-10" />
        {/* Subtle decorative gold lighting spot */}
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[#F4B400]/5 blur-[200px] pointer-events-none" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-[#1A1028]/80 blur-[250px] pointer-events-none" />
      </div>

      {/* Hero Core Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center pt-24 pb-12 flex flex-col items-center">
        {/* Premium Super-Header Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4"
        >
          <span className="text-[#F4B400] uppercase tracking-[0.4em] text-xs font-semibold mb-4 block font-mono">
            Shoot. Create. Inspire
          </span>
        </motion.div>

        {/* Master Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light italic text-white mb-6 leading-[1.05] max-w-4xl"
        >
          Capturing <span className="text-[#F4B400] not-italic font-bold">Moments</span> <br/>That Last Forever
        </motion.h1>

        {/* Supporting Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="font-sans text-base md:text-xl text-[#CCCCCC] max-w-2xl mb-12 leading-relaxed"
        >
          Professional Photography, Videography, and Graphic Design Services for Individuals, Brands, and Events. Let&apos;s capture your best moments—events, portraits, branding, and beyond.
        </motion.p>

        {/* Buttons layout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center pointer-events-auto"
        >
          <motion.a
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#booking"
            className="group relative flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded text-xs font-mono font-bold uppercase tracking-[0.15em] text-[#0B0B0B] bg-[#F4B400] transition-colors focus:outline-none shadow-xl shadow-[#F4B400]/10"
          >
            <Calendar className="w-4 h-4 text-[#0B0B0B]" />
            Book a Session
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#portfolio"
            className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded text-xs font-mono font-bold uppercase tracking-[0.15em] text-white border border-white/20 hover:border-[#F4B400] hover:bg-white/5 transition-all duration-300 focus:outline-none"
          >
            <Grid className="w-4 h-4 text-[#F4B400] group-hover:rotate-45 transition-transform duration-300" />
            View Portfolio
          </motion.a>
        </motion.div>

        {/* Subtle statistics / accolades in hero spacing to look authentic */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="grid grid-cols-2 gap-8 md:gap-16 pt-20 border-t border-[#241338]/30 w-full max-w-2xl mt-12 text-center"
        >
          <div>
            <div className="font-serif text-2xl md:text-3xl font-bold text-white">100%</div>
            <div className="text-[9px] uppercase tracking-wider text-gray-400 mt-1 font-mono">Satisfaction</div>
          </div>
          <div>
            <div className="font-serif text-2xl md:text-3xl font-bold text-white">Elite</div>
            <div className="text-[9px] uppercase tracking-wider text-gray-400 mt-1 font-mono">Equipment</div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elegant Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-[8px] uppercase tracking-[0.3em] text-[#CCCCCC]/60 font-mono">
          Scroll Down
        </span>
        <div className="w-[1.5px] h-10 bg-gradient-to-b from-[#F4B400] to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ 
              y: ["-100%", "100%"] 
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute top-0 left-0 w-full h-1/2 bg-[#FFFFFFA0]"
          />
        </div>
      </div>
    </section>
  );
}
