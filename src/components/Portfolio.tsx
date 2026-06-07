import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight, Eye, Play, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PORTFOLIO_ITEMS } from "../data";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["All", "Portraits", "Weddings", "Events", "Branding", "Commercial", "Videography"];

  const filteredItems = activeTab === "All"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeTab);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const currentFilteredItem = filteredItems[lightboxIndex];
    // Find previous index inside currently filtered array
    const prevIdx = lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIdx);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    // Find next index inside currently filtered array
    const nextIdx = lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(nextIdx);
  };

  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-[#0B0B0B] overflow-hidden">
      <div className="absolute top-[10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-[#1A1028]/35 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#241338]/30 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-[1px] bg-[#F4B400]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#F4B400] font-bold">
                The Master Gallery
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight">
              Selected <span className="italic font-normal">Works</span>
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-gray-400 max-w-sm leading-relaxed">
            Every snapshot represents a deep calibration of exposure, mood, timing, and cinematic styling. Filter frames by category below.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center gap-2 md:gap-4 border-b border-[#241338]/40 pb-6 mb-12">
          {categories.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setLightboxIndex(null); // Reset lightbox view
              }}
              className={`relative px-4 py-2 rounded text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest transition-colors duration-300 ${
                activeTab === tab ? "text-[#F4B400]" : "text-gray-400 hover:text-white"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.span
                  layoutId="portfolioActiveUnderline"
                  className="absolute bottom-[-25px] left-0 right-0 h-[1.5px] bg-[#F4B400]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const isVideo = item.category === "Videography";
              return (
                <motion.div
                  key={item.id}
                  layoutId={`portfolio-card-${item.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45 }}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative cursor-pointer overflow-hidden rounded bg-[#130E1F] border border-[#241338]/40 hover:border-[#F4B400]/40 transition-colors"
                >
                  {/* Image wrapper */}
                  <div className={`relative w-full ${item.aspectRatio} overflow-hidden`}>
                    <picture>
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover filter transition-transform duration-700 ease-out scale-100 group-hover:scale-105 group-hover:brightness-95 select-none"
                        loading="lazy"
                      />
                    </picture>

                    {/* Dark gradient gloss overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0BD0]/95 via-[#0B0B0B00]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                    {/* Quick Trigger Button hover feedback */}
                    <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0B0B0B90]/70 backdrop-blur-md border border-[#F4B400]/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-20 hover:border-[#F4B400] hover:text-[#F4B400]">
                      {isVideo ? <Play className="w-4 h-4 fill-current ml-0.5" /> : <Eye className="w-4 h-4" />}
                    </div>

                    {/* Metadata Card Info Slide-up */}
                    <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F4B400] font-bold">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-white tracking-wide mt-1 mb-2">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs text-gray-300 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty status check */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center text-gray-500 font-mono text-sm max-w-sm mx-auto">
            No frames found in this category at this time. More prints coming soon.
          </div>
        )}

      </div>

      {/* Lightbox Modal System */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#06040AC0]/96 backdrop-blur-2xl flex items-center justify-center p-4 md:p-10 select-none"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#120D1A] border-2 border-[#241338] shadow-2xl rounded max-h-[85vh] overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 flex-none"
            >
              
              {/* Image Frame Column */}
              <div className="lg:col-span-8 relative bg-black/40 min-h-[250px] md:min-h-[450px] flex items-center justify-center p-2">
                <picture>
                  <img
                    src={filteredItems[lightboxIndex].imageUrl}
                    alt={filteredItems[lightboxIndex].title}
                    className="max-h-[65vh] w-auto max-w-full object-contain rounded-sm"
                  />
                </picture>

                {/* Left Arrow Controls overlay */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black border border-white/10 hover:border-[#F4B400] text-white hover:text-[#F4B400] flex items-center justify-center transition-all"
                  aria-label="Previous work"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Right Arrow Controls overlay */}
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black border border-white/10 hover:border-[#F4B400] text-white hover:text-[#F4B400] flex items-center justify-center transition-all"
                  aria-label="Next work"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Informative details panel column */}
              <div className="lg:col-span-4 p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-[#241338] flex flex-col justify-between">
                <div>
                  
                  {/* Top line category spec */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-[#F4B400] bg-[#F4B400]/10 border border-[#F4B400]/20 rounded-full font-bold">
                      {filteredItems[lightboxIndex].category}
                    </span>
                    <span className="font-mono text-[9px] text-[#CCCCCC]/40">
                      [ RAW-PRINT-0{lightboxIndex + 1} ]
                    </span>
                  </div>

                  {/* Title and details */}
                  <h3 className="font-serif text-3xl font-bold tracking-tight text-white mb-4">
                    {filteredItems[lightboxIndex].title}
                  </h3>

                  <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed mb-8">
                    {filteredItems[lightboxIndex].description}
                  </p>

                  <div className="space-y-4 pt-6 border-t border-[#241338] text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-gray-500 uppercase">Camera Equipment</span>
                      <span className="text-white text-right">Sony Alpha 7R V / Prime glass</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 uppercase">Focal Space</span>
                      <span className="text-white text-right">35mm & 85mm G-Master</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 uppercase">Aspect Profile</span>
                      <span className="text-[#F4B400] text-right font-bold uppercase">{filteredItems[lightboxIndex].aspectRatio.replace("aspect-", "")}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#241338]/30 flex flex-col gap-3">
                  <a
                    href="#booking"
                    onClick={() => setLightboxIndex(null)}
                    className="w-full text-center py-3 rounded text-xs font-mono font-bold uppercase tracking-wider text-[#0B0B0B] bg-[#F4B400] hover:bg-white transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#0B0B0B]" />
                    Book Similar Style Session
                  </a>
                  
                  <button
                    onClick={() => setLightboxIndex(null)}
                    className="w-full text-center py-2.5 rounded text-xs font-mono uppercase tracking-wider text-[#CCCCCC] bg-[#241338]/20 border border-[#241338] hover:bg-[#241338]/40 hover:text-white transition-all"
                  >
                    Return to Gallery
                  </button>
                </div>
              </div>

              {/* Close Button absolute/fixed inside viewport */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="fixed lg:absolute top-4 right-4 z-50 lg:z-30 w-10 h-10 rounded-full bg-[#130E1F]/90 border border-[#241338]/90 text-[#CCCCCC] hover:text-[#F4B400] hover:border-[#F4B400] flex items-center justify-center transition-all bg-black/40 backdrop-blur-md shadow-lg"
                aria-label="Close modal slider"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
