import { motion } from "motion/react";
import { Sparkles, ArrowRight, ShieldCheck, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#0B0B0B] overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#1A1028]/40 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#241338]/30 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Story Layout */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-[1px] bg-[#F4B400]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#F4B400] font-bold">
                Elite Narrative
              </span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight mb-8">
              About <span className="italic font-normal">EMMYSS</span>
            </h2>

            <div className="space-y-6 text-[#CCCCCC]">
              <p className="font-sans text-lg text-white leading-relaxed font-light">
                EMMYSS is an elite, multi-disciplinary creative studio dedicated to helping individuals, businesses, and organizations tell their stories through powerful, high-definition visuals.
              </p>
              
              <blockquote className="border-l-2 border-[#F4B400] pl-6 italic font-serif text-xl my-8 text-gray-300">
                &ldquo;We don&apos;t just frame images. We immortalize the essence of individual souls, high-energy events, and luxury business brands.&rdquo;
              </blockquote>

              <p className="font-sans text-sm leading-relaxed text-gray-300">
                From luxury studio portraits and high-society event coverage to corporate business branding and promotional video content, we design stunning imagery that inspires curiosity, fosters connection, and commands absolute attention. By fusing top-tier mirrorless optics, cinematic lighting, and modern layouts, we turn brief frames into persistent visual masterpieces.
              </p>
            </div>

            {/* Accolades grid under story */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 pt-8 border-t border-[#241338]/40">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#1A1028] border border-[#F4B400]/20">
                  <ShieldCheck className="w-4 h-4 text-[#F4B400]" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-white tracking-wide">Elite Execution</h4>
                  <p className="font-sans text-xs text-gray-400 mt-1">Calibrated color spaces, redundant backups, and absolute professional focus.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#1A1028] border border-[#F4B400]/20">
                  <Heart className="w-4 h-4 text-[#F5C242]" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold text-white tracking-wide font-medium">Bespoke Curation</h4>
                  <p className="font-sans text-xs text-gray-400 mt-1">Every element custom-built around your brand philosophy and soul.</p>
                </div>
              </div>
            </div>

            <div className="mt-10 self-start">
              <motion.a 
                whileHover={{ scale: 1.03, x: 2 }}
                whileTap={{ scale: 0.98 }}
                href="#booking" 
                className="inline-flex items-center gap-2 group text-xs uppercase font-mono font-bold tracking-widest text-[#F4B400] hover:text-white transition-colors duration-300 focus:outline-none"
              >
                Let&apos;s Design Your Story 
                <ArrowRight className="w-4 h-4 text-[#F4B400] group-hover:translate-x-2 transition-transform duration-300" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Premium Collage Frame */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Main large printed photo frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative w-full max-w-[360px] aspect-[3/4] z-10 p-2.5 bg-[#120D1A] border-2 border-[#241338] shadow-2xl rounded"
            >
              <picture>
                <img 
                  src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=700" 
                  alt="EMMYSS Master Photography Work" 
                  className="w-full h-full object-cover filter brightness-90 hover:brightness-100 transition-all duration-700"
                />
              </picture>
              {/* Outer decorative light glare */}
              <div className="absolute inset-x-2.5 inset-y-2.5 border border-white/10 pointer-events-none hover:border-white/20 transition-colors" />
            </motion.div>

            {/* Overlaid second offset frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -15, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -6, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.4 }}
              whileHover={{ rotate: 0, scale: 1.04, y: -5 }}
              className="absolute -bottom-8 -left-6 sm:-left-12 w-[180px] sm:w-[220px] aspect-square z-20 p-2 bg-[#1C1726] border border-[#F4B400]/40 shadow-2xl rounded hover:shadow-[#F4B400]/10 transition-transform duration-300"
            >
              <picture>
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500" 
                  alt="EMMYSS Portrait Focus" 
                  className="w-full h-full object-cover filter contrast-105 select-none"
                />
              </picture>
              <div className="absolute inset-2 border border-white/15 pointer-events-none" />
            </motion.div>

            {/* Little aesthetic sticker overlay */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 12 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.6 }}
              whileHover={{ scale: 1.1, rotate: 15 }}
              className="absolute -top-6 -right-4 z-20 bg-[#F4B400] text-[#0B0B0B] px-3.5 py-1.5 rounded-sm font-mono text-[9px] uppercase font-extrabold tracking-widest shadow-xl select-none cursor-default"
            >
              Est. STUDIO
            </motion.div>

            {/* Minimal line details for artistic appeal */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-[#241338]/20 pointer-events-none z-0 rounded-full" />
          </div>

        </div>
      </div>
    </section>
  );
}
