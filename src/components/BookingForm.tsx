import React, { useState } from "react";
import { Send, CheckCircle2, AlertTriangle, Calendar, User, Mail, Phone, BookOpen, AlertCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BookingFormData } from "../types";

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    eventDate: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<BookingFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{ referenceNo: string } | null>(null);

  const servicesList = [
    { value: "photography-portrait", label: "Photography — Portrait Session" },
    { value: "photography-event", label: "Photography — Event Coverage" },
    { value: "photography-family", label: "Photography — Family Shoot" },
    { value: "photography-corporate", label: "Photography — Corporate Branding" },
    { value: "videography-event", label: "Videography — Live Event Film" },
    { value: "videography-promo", label: "Videography — Commercial/Ad Prod" },
    { value: "videography-social", label: "Videography — Social Media Content" },
    { value: "graphic-branding", label: "Graphic Design — Brand Identity" },
    { value: "graphic-print", label: "Graphic Design — Flyers & Posters" },
    { value: "graphic-digital", label: "Graphic Design — Keynotes & Layouts" },
    { value: "custom-hybrid", label: "Custom Multi-disciplinary Hybrid Package" },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name as keyof BookingFormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<BookingFormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Name must be at least 3 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.service) {
      newErrors.service = "Please choose a desired service";
    }

    if (!formData.eventDate) {
      newErrors.eventDate = "Please pick a target session date";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please describe details about your shoot/project";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Details must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("https://formspree.io/f/xlgkjlaq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          eventDate: formData.eventDate,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Transmittal failed. Formspree returned non-ok status.");
      }

      const uppercaseRef = "EMM-" + Math.floor(100000 + Math.random() * 900000);
      setSuccessData({ referenceNo: uppercaseRef });

      // Clean form inputs
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        service: "",
        eventDate: "",
        message: "",
      });
    } catch (err) {
      console.error("Transmittal Error: ", err);
      setSubmitError("There was an issue submitting your campaign request. Please check your network and try again, or reach out to us at info@emmyss.com.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="relative py-24 md:py-32 bg-[#0E0B14] overflow-hidden border-y border-[#241338]/30">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#1A1028]/35 blur-[185px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Visual Details / Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-[1px] bg-[#F4B400]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#F4B400] font-bold">
                Bespoke Scheduling
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight mb-8">
              Book Your <span className="italic font-normal">Session</span>
            </h2>

            <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed mb-8">
              Tell us your creative goals, targeted date ranges, and design expectations. Our director reviews every booking request personally within 2 hours to calibrate custom lighting, lens specs, and draft concepts.
            </p>

            {/* Direct Value list */}
            <div className="space-y-6">
              <div className="flex gap-4 p-4 rounded bg-[#1A1028]/40 border border-[#241338]/40">
                <div className="w-9 h-9 rounded bg-[#130E1F] border border-[#F4B400]/25 text-[#F4B400] flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-white">Dynamic Lock-In</h4>
                  <p className="font-sans text-xs text-gray-400 mt-1">Calendar dates remain securely locked for up to 5 days during concept briefings.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded bg-[#1A1028]/40 border border-[#1A1028] border-b-[#241338]">
                <div className="w-9 h-9 rounded bg-[#130E1F] border border-[#F4B400]/25 text-[#F4B400] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-white">No Hidden Surcharges</h4>
                  <p className="font-sans text-xs text-gray-400 mt-1">Estimates comprise high-res digital backups, light rigs, lens assets, and edit revisions.</p>
                </div>
              </div>
            </div>

            {/* Simulated Live status badge */}
            <div className="mt-10 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400 font-bold">
                EMMYSS Creative Desk is currently reserving for Q3/Q4 2026
              </span>
            </div>
          </div>

          {/* Right Column: Dynamic Form Wrapper */}
          <div className="lg:col-span-7 bg-[#0B0B0BD0]/95 border border-[#241338] shadow-2xl p-8 md:p-10 rounded relative">
            <AnimatePresence mode="wait">
              {!successData ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full name input */}
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="block font-mono text-[10px] uppercase font-bold tracking-wider text-gray-400">
                        Full Name *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className={`w-full bg-[#1A1028]/40 border ${
                            errors.fullName ? "border-red-500/60 focus:border-red-500" : "border-[#241338] focus:border-[#F4B400]"
                          } rounded px-3 py-3 pl-10 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors font-sans`}
                          placeholder="Lord/Lady Sterling"
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-red-400 text-xs flex items-center gap-1 font-sans">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email address input */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block font-mono text-[10px] uppercase font-bold tracking-wider text-gray-400">
                        Email Address *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                          <Mail className="w-4 h-4" />
                        </span>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full bg-[#1A1028]/40 border ${
                            errors.email ? "border-red-500/60 focus:border-red-500" : "border-[#241338] focus:border-[#F4B400]"
                          } rounded px-3 py-3 pl-10 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors font-sans`}
                          placeholder="client@emmyss.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-red-400 text-xs flex items-center gap-1 font-sans">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone Number input */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block font-mono text-[10px] uppercase font-bold tracking-wider text-gray-400">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                          <Phone className="w-4 h-4" />
                        </span>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full bg-[#1A1028]/40 border ${
                            errors.phone ? "border-red-500/60 focus:border-red-500" : "border-[#241338] focus:border-[#F4B400]"
                          } rounded px-3 py-3 pl-10 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors font-sans`}
                          placeholder="+1 216 440 0155"
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-400 text-xs flex items-center gap-1 font-sans">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Service Needed Selection */}
                    <div className="space-y-2">
                      <label htmlFor="service" className="block font-mono text-[10px] uppercase font-bold tracking-wider text-gray-400">
                        Service Needed *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                          <BookOpen className="w-4 h-4" />
                        </span>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className={`w-full bg-[#1A1028] border ${
                            errors.service ? "border-red-500/60 focus:border-red-500" : "border-[#241338] focus:border-[#F4B400]"
                          } rounded px-3 py-3 pl-10 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors appearance-none font-sans`}
                        >
                          <option value="">Select an EMMYSS Discipline</option>
                          {servicesList.map((srv) => (
                            <option key={srv.value} value={srv.value} className="bg-[#0B0B0B] text-white">
                              {srv.label}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                          </svg>
                        </div>
                      </div>
                      {errors.service && (
                        <p className="text-red-400 text-xs flex items-center gap-1 font-sans">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Target Event Datepicker */}
                  <div className="space-y-2">
                    <label htmlFor="eventDate" className="block font-mono text-[10px] uppercase font-bold tracking-wider text-gray-400">
                      Target Session or Event Date *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                        <Calendar className="w-4 h-4" />
                      </span>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className={`w-full bg-[#1A1028]/40 border ${
                          errors.eventDate ? "border-red-500/60 focus:border-red-500" : "border-[#241338] focus:border-[#F4B400]"
                        } rounded px-3 py-3 pl-10 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors font-sans`}
                      />
                    </div>
                    {errors.eventDate && (
                      <p className="text-red-400 text-xs flex items-center gap-1 font-sans">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        {errors.eventDate}
                      </p>
                    )}
                  </div>

                  {/* Detailed Description textarea */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block font-mono text-[10px] uppercase font-bold tracking-wider text-gray-400">
                      Project Details & Brief *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full bg-[#1A1028]/40 border ${
                        errors.message ? "border-red-500/60 focus:border-red-500" : "border-[#241338] focus:border-[#F4B400]"
                      } rounded px-3.5 py-3 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors font-sans`}
                      placeholder="Describe locations, event schedules, styling mood-boards, corporate goals, or flyer specs..."
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs flex items-center gap-1 font-sans">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="p-3.5 rounded bg-red-500/10 border border-red-500/25 text-red-200 text-xs flex items-center gap-2 font-sans">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full relative py-4 bg-[#F4B400] hover:bg-[#FAD161] text-[#0C0814] font-mono text-xs uppercase font-extrabold tracking-widest rounded transition-all duration-300 shadow-xl shadow-[#F4B400]/10 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#0C0814] border-t-transparent rounded-full animate-spin" />
                        Transmitting Package Brief...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Transmit Brief to EMMYSS Desk
                      </>
                    )}
                  </button>
                    
                  {/* Subtle security/confidentiality line */}
                  <div className="pt-2 flex items-center justify-center gap-1.5 text-gray-500 font-mono text-[8px] uppercase tracking-wider text-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span>Secure End-to-End Brief Routing Guaranteed</span>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6 text-green-400">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <h3 className="font-serif text-3xl font-bold text-white mb-2">
                    Successful Submission!
                  </h3>
                  
                  <span className="inline-block px-3 py-1 font-mono text-[10px] uppercase font-bold text-[#F4B400] bg-[#F4B400]/10 border border-[#F4B400]/30 rounded-full mb-6">
                    Reference: {successData.referenceNo}
                  </span>

                  <p className="font-sans text-sm text-[#CCCCCC] max-w-md mx-auto leading-relaxed mb-4">
                    Your luxury campaign brief has bypassed system networks and routed straight to the EMMYSS Studio Desk. Our director will calibrate initial lighting schemas and dial your line within the hour.
                  </p>

                  <div className="p-4 rounded-md border border-[#241338] bg-[#130E1F]/60 text-left max-w-sm mx-auto mb-8 font-sans text-xs space-y-2">
                    <div className="text-gray-500 uppercase font-mono text-[9px] mb-1">Session Protocol</div>
                    <p className="text-gray-300"><strong className="text-white">Validation Link:</strong> We sent confirmation details to your inbox.</p>
                    <p className="text-gray-300"><strong className="text-white">Next Event:</strong> Concept feedback proposal arriving in under 2 hours.</p>
                  </div>

                  <button
                    onClick={() => setSuccessData(null)}
                    className="px-6 py-3 rounded bg-transparent border border-[#F4B400] text-[#F4B400] hover:bg-[#F4B450]/10 hover:text-white font-mono text-xs uppercase font-bold tracking-wider transition-all"
                  >
                    Submit another campaign request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
