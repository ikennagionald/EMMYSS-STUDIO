import { useState } from "react";
import { Camera, Video, Palette, Check, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "../data";

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categoryIcons: Record<string, any> = {
    Camera: Camera,
    Video: Video,
    Palette: Palette,
  };

  const filteredServices = selectedCategory === "all" 
    ? SERVICES 
    : SERVICES.filter(s => s.id === selectedCategory);

  return (
    <section id="services" className="relative py-24 md:py-32 bg-[#0E0B14] overflow-hidden border-y border-[#241338]/30">
      {/* Background radial glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#1A1028]/40 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-6 h-[1px] bg-[#F4B400]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#F4B400] font-bold">
              What We Orchestrate
            </span>
            <span className="w-6 h-[1px] bg-[#F4B400]" />
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight mb-6">
            Bespoke Creative <span className="italic font-normal">Services</span>
          </h2>
          
          <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed">
            Choose a specialized discipline. We offer high-contrast digital imagery, documentary cinema loops, and bespoke modern typography styles customized for your goals.
          </p>

          {/* Interactive filter caps to make it highly reactive */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedCategory("all")}
              className={`relative px-5 py-2.5 rounded text-[10px] font-mono font-bold uppercase tracking-widest border transition-all duration-300 focus:outline-none cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#F4B400] text-[#0C0814] border-[#F4B400] font-extrabold"
                  : "bg-transparent text-[#CCCCCC] border-[#241338] hover:border-[#F4B400]/40"
              }`}
            >
              All Concepts
            </motion.button>
            {SERVICES.map((serv) => (
              <motion.button
                key={serv.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(serv.id)}
                className={`relative px-5 py-2.5 rounded text-[10px] font-mono font-bold uppercase tracking-widest border transition-all duration-300 focus:outline-none cursor-pointer ${
                  selectedCategory === serv.id
                    ? "bg-[#F4B400] text-[#0C0814] border-[#F4B400] font-extrabold"
                    : "bg-transparent text-[#CCCCCC] border-[#241338] hover:border-[#F4B400]/40"
                }`}
              >
                {serv.title}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Services Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 items-stretch min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const IconComponent = categoryIcons[service.iconName] || Camera;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative flex flex-col justify-between h-full rounded border border-[#241338] bg-[#0B0B0BD0]/90 p-8 hover:border-[#F4B400]/40 hover:bg-[#1A1028]/30 transition-all duration-500 shadow-xl overflow-hidden hover:shadow-[#F4B400]/5"
                >
                {/* Micro gold gradient leak inside block */}
                <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-gradient-to-br from-[#F4B400]/5 to-transparent rounded-full blur-2xl group-hover:from-[#F4B400]/10 transition-colors pointer-events-none" />

                <div>
                  {/* Service Header Row */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center justify-center w-12 h-12 rounded bg-[#1A1028] border border-[#241338] group-hover:border-[#F4B400]/30 transition-colors text-[#F4B400]">
                      <IconComponent className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </div>
                    {/* Index Indicator */}
                    <span className="font-mono text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      [ srv-0{index + 1} ]
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold tracking-tight text-white mb-4 group-hover:text-[#F4B400] transition-colors">
                    {service.title}
                  </h3>

                  <p className="font-sans text-xs md:text-sm text-gray-400 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Nested detailed specs */}
                  <div className="space-y-6 pt-6 border-t border-[#241338]/35">
                    {service.details.map((sub, sIdx) => (
                      <div key={sIdx}>
                        <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#F4B400] mb-3 flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-[#F5C242]/70" />
                          {sub.title}
                        </h4>
                        <ul className="space-y-2">
                          {sub.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-2.5 text-xs text-[#CCCCCC] font-sans">
                              <Check className="w-3.5 h-3.5 text-[#F4B400] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-[#241338]/20 flex items-center justify-between">
                  <a 
                    href="#booking"
                    className="text-[10px] font-mono font-bold uppercase tracking-wider text-white group-hover:text-[#F4B400] flex items-center gap-1.5 transition-colors"
                  >
                    Configure Package
                    <span>&rarr;</span>
                  </a>
                  <span className="text-[9px] font-mono tracking-widest text-[#CCCCCC]/30 uppercase group-hover:text-[#CCCCCC]/60 transition-colors">
                    EMMYSS ORIGINAL
                  </span>
                </div>
              </motion.div>
            );
          })}
          </AnimatePresence>
        </div>

        {/* Custom package notification block */}
        <div className="mt-16 md:mt-24 p-6 rounded bg-[#130E1F] border border-[#241338] max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-5 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#F4B400]/10 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-[#F5C242]" />
            </div>
            <div>
              <h4 className="font-sans text-sm font-semibold text-white">Need a dynamic, multi-disciplinary hybrid package?</h4>
              <p className="font-sans text-xs text-[#CCCCCC] mt-0.5">We synchronize graphic flyers, brand video intros, and professional location photography into single bundled sessions.</p>
            </div>
          </div>
          <a
            href="#booking"
            className="px-5 py-2.5 rounded bg-transparent border border-[#F4B400]/30 hover:border-[#F4B400] text-[#F4B400] hover:text-white hover:bg-[#F4B400]/5 text-xs font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap"
          >
            Request custom brief
          </a>
        </div>

      </div>
    </section>
  );
}
