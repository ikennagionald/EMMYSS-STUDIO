import { Phone, Mail, MapPin, Clock, ExternalLink, Calendar, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
  const contactDetails = [
    {
      icon: Phone,
      title: "Call Direct line",
      value: "+1 216 440 0155",
      href: "tel:+12164400155",
      description: "Available from Mon-Sat, 9AM to 6PM EST."
    },
    {
      icon: Mail,
      title: "Electronic mail Desk",
      value: "info@emmyss.com",
      href: "mailto:info@emmyss.com",
      description: "Direct correspondence & brand briefing PDF router."
    },
    {
      icon: MapPin,
      title: "Physical Creative Studio",
      value: "25701 N Lakeland Blvd, Suite 312, Euclid, OH 44132",
      href: "https://maps.google.com/?q=25701+N+Lakeland+Blvd,+Suite+312,+Euclid,+OH+44132",
      description: "Aesthetics lab & fine-art printed catalog cabinet."
    }
  ];

  return (
    <section id="contact" className="relative py-24 bg-[#0B0B0B] overflow-hidden">
      <div className="absolute top-[10%] right-[-10%] w-[380px] h-[380px] rounded-full bg-[#1A1028]/35 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-[1px] bg-[#F4B400]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#F4B400] font-bold">
                Operational Base
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight">
              Get in <span className="italic font-normal">Touch</span>
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-gray-400 max-w-sm leading-relaxed">
            Connect directly with our producers. Dial, email, or stop by our Euclid studio lab for a catalog viewing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Details Column (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {contactDetails.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-6 rounded border border-[#241338]/60 bg-[#120D1A]/35 hover:border-[#F4B400]/25 transition-all text-left flex gap-5 group"
                  >
                    <div className="w-11 h-11 rounded-lg bg-[#1A1028] border border-[#241338]/80 text-[#F4B400] flex items-center justify-center shrink-0 group-hover:border-[#F4B400]/45 transition-colors">
                      <Icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    </div>

                    <div>
                      <h4 className="font-sans text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                        {item.title}
                      </h4>
                      <a
                        href={item.href}
                        target={item.title.includes("Studio") ? "_blank" : undefined}
                        className="block font-serif text-lg md:text-xl font-bold text-white hover:text-[#F4B400] transition-colors leading-snug"
                        rel="noreferrer"
                      >
                        {item.value}
                      </a>
                      <p className="font-sans text-xs text-gray-500 mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Support timing details */}
            <div className="p-6 rounded border border-[#241338]/40 bg-[#0E0B14] flex items-center gap-4 text-left">
              <Clock className="w-6 h-6 text-[#F4B400] shrink-0" />
              <div>
                <h5 className="font-mono text-[10px] uppercase font-bold text-gray-400 tracking-wider">Viewing Hours</h5>
                <p className="font-sans text-xs text-[#CCCCCC] mt-1">Book ahead before physical visits to assure sample project setups are ready.</p>
              </div>
            </div>
          </div>

          {/* Map Column (Right) */}
          <div className="lg:col-span-7 h-[350px] md:h-[480px] rounded border-2 border-[#241338] overflow-hidden relative shadow-2xl">
            {/* Interactive Dark Themed Google Maps widget */}
            <iframe
              title="EMMYSS Studio Map Location"
              src="https://maps.google.com/maps?q=25701%20N%20Lakeland%20Blvd,%20Suite%20312,%20Euclid,%20OH%2044132&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 filter grayscale invert contrast-[110%] brightness-[70%] focus:outline-none"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Elegant luxury corner overlays to integrate map inside theme context */}
            <div className="absolute top-4 left-4 bg-[#0B0B0BE0]/90 backdrop-blur-md border border-[#241338]/90 px-3.5 py-1.5 rounded flex items-center gap-2 pointer-events-none z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4B400] animate-pulse" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-white font-bold">Euclid, OH Creative Lab</span>
            </div>
            
            {/* Directions overlay link */}
            <a
              href="https://maps.google.com/?q=25701+N+Lakeland+Blvd,+Suite+312,+Euclid,+OH+44132"
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 right-4 bg-[#F4B400] hover:bg-white text-[#0B0B0B] p-2.5 rounded-md border border-[#F4B400] transition-all flex items-center gap-1.5 text-[10px] font-mono uppercase font-bold z-10 hover:shadow-lg shadow-[#F4B400]/20"
            >
              Get Directions
              <ExternalLink className="w-3.5 h-3.5 text-[#0B0B0B]" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
