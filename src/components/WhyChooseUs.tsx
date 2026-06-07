import { Award, Eye, Zap, Smile, Cpu, Sliders, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { WHY_CHOOSE_US } from "../data";

export default function WhyChooseUs() {
  const chooseUsIcons: Record<string, any> = {
    Award: Award,
    Eye: Eye,
    Zap: Zap,
    Smile: Smile,
    Cpu: Cpu,
    Sliders: Sliders,
  };

  return (
    <section id="why-choose-us" className="relative py-24 md:py-32 bg-[#0E0B14] overflow-hidden border-t border-[#241338]/30">
      {/* Decorative vector layout */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#1A1028]/35 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-[#241338]/30 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-10 h-[1px] bg-[#F4B400]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#F4B400] font-bold">
              Our Creative Standard
            </span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight mb-8">
            Why Discerning Clients <br className="hidden sm:inline" />
            Choose <span className="italic font-normal">EMMYSS</span>
          </h2>

          <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed max-w-xl">
            We operate at the nexus of high-end commercial vision and flexible client service, ensuring a premium execution standard on every project we produce.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const IconComp = chooseUsIcons[item.iconName] || Award;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative rounded border border-[#241338]/60 bg-[#0B0B0BD0]/95 p-8 hover:border-[#F4B400]/40 hover:bg-[#1A1028]/25 transition-all duration-300 flex flex-col justify-between cursor-default"
              >
                <div>
                  
                  {/* Decorative Icon Holder */}
                  <div className="mb-6 flex items-center justify-between">
                    <div className="w-10 h-10 rounded bg-[#1A1028] border border-[#241338] group-hover:border-[#F4B400]/30 transition-colors flex items-center justify-center text-[#F4B400] group-hover:bg-[#241338]/50">
                      <IconComp className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <span className="font-mono text-[10px] text-gray-700 uppercase">
                      [ PILLAR-0{index + 1} ]
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white tracking-wide mb-3 group-hover:text-[#F4B400] transition-colors">
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs md:text-sm text-gray-400 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#241338]/20 flex justify-between items-center text-[9px] font-mono uppercase tracking-wider text-gray-500">
                  <span>EMMYSS APPROVED</span>
                  <span className="w-2 h-2 rounded-full bg-[#F4B400]/40 group-hover:bg-[#F4B400] group-hover:scale-125 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Stats Block banner below */}
        <div className="mt-20 border border-[#241338]/50 rounded bg-gradient-to-r from-[#110D1A] to-[#170F24] p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#F4B400]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            <div className="font-serif text-4xl font-bold text-white mb-2">500+</div>
            <div className="font-sans text-[10px] uppercase tracking-widest text-[#CCCCCC] font-semibold">Sessions Completed</div>
          </div>

          <div>
            <div className="font-serif text-4xl font-bold text-white mb-2">12+</div>
            <div className="font-sans text-[10px] uppercase tracking-widest text-[#CCCCCC] font-semibold">Years Fine-Tuning Optics</div>
          </div>

          <div>
            <div className="font-serif text-4xl font-bold text-[#F4B400] mb-2">100%</div>
            <div className="font-sans text-[10px] uppercase tracking-widest text-[#CCCCCC] font-semibold">Client Recommendation</div>
          </div>
        </div>

      </div>
    </section>
  );
}
