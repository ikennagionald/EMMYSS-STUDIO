import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-[#0B0B0B] overflow-hidden">
      {/* Decorative colored glow lights */}
      <div className="absolute top-[40%] left-[-10%] w-[380px] h-[380px] rounded-full bg-[#241338]/30 blur-[170px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[420px] h-[420px] rounded-full bg-[#1A1028]/35 blur-[165px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-6 h-[1px] bg-[#F4B400]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#F4B400] font-bold">
              Voice of Our Clients
            </span>
            <span className="w-6 h-[1px] bg-[#F4B400]" />
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight mb-6">
            Trusted by Creators & <span className="italic font-normal">Brands</span>
          </h2>

          <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed">
            Read testimonials from corporate partners, independent luxury founders, and wedding couples who have experienced the EMMYSS creative standard.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative flex flex-col justify-between rounded border border-[#241338]/70 bg-[#120D1AC0]/50 p-8 hover:border-[#F4B400]/30 hover:bg-[#120D1A]/80 transition-all duration-300"
            >
              <div>
                {/* Visual quote icon and rating block */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-9 h-9 rounded bg-[#1C1726] border border-[#241338] text-[#F4B400] flex items-center justify-center">
                    <Quote className="w-4 h-4 fill-current" />
                  </div>
                  
                  {/* Luxury Star Rating */}
                  <div className="flex items-center gap-1 text-[#F4B400]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Actual quote content */}
                <p className="font-sans text-sm md:text-base text-gray-200 leading-relaxed italic mb-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </div>

              {/* Client Profile Info Footer row */}
              <div className="flex items-center gap-4 pt-6 mt-auto border-t border-[#241338]/30">
                <picture>
                  <img
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border border-[#F4B400]/40 group-hover:border-[#F4B400] transition-colors"
                  />
                </picture>
                <div>
                  <h4 className="font-serif text-base font-bold text-white tracking-wide">
                    {testimonial.name}
                  </h4>
                  <p className="font-sans text-[11px] text-[#F4B400] uppercase tracking-wider mt-0.5 font-medium">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Little artistic decoration bottom right */}
              <div className="absolute bottom-6 right-6 font-mono text-[8px] text-gray-700 pointer-events-none group-hover:text-gray-500 transition-colors">
                [ {testimonial.id.toUpperCase()} ]
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Editorial Brand Statement bottom */}
        <div className="mt-16 md:mt-24 text-center border-t border-[#241338]/20 pt-10">
          <span className="font-serif italic text-2xl md:text-3xl text-gray-400">
            &ldquo;Exceptional moments deserve the frame of a lifetime.&rdquo;
          </span>
        </div>

      </div>
    </section>
  );
}
