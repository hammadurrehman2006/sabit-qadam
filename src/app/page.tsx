"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Radar, Truck, Package, Check, Calendar, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import BookingModal from "@/components/BookingModal";

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPlan, setBookingPlan] = useState("PERSONAL PAIR");

  // Inline Contact Form State
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactInterest, setContactInterest] = useState("PERSONAL PAIR");
  const [contactMessage, setContactMessage] = useState("");
  const [contactErrors, setContactErrors] = useState<{ name?: string; email?: string }>({});
  const [contactStep, setContactStep] = useState<"fill" | "loading" | "success">("fill");

  const openBooking = (planName: string) => {
    setBookingPlan(planName);
    setIsBookingOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: typeof contactErrors = {};
    if (!contactName.trim()) errors.name = "Name is required";
    if (!contactEmail.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(contactEmail)) {
      errors.email = "Enter a valid email address";
    }

    if (Object.keys(errors).length > 0) {
      setContactErrors(errors);
      return;
    }

    setContactErrors({});
    setContactStep("loading");

    setTimeout(() => {
      setContactStep("success");
    }, 2000);
  };

  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="max-w-7xl mx-auto px-margin-desktop md:grid grid-cols-2 gap-gutter items-center min-h-[80vh] pt-12 pb-16">
        {/* Left Column: Text & CTA */}
        <div className="relative z-10">
          <div className="font-label-mono text-label-mono text-primary mb-4 flex items-center gap-2">
            <span className="w-8 h-[1px] bg-primary"></span>
            THE FUTURE OF COMFORT
          </div>
          
          <h1 className="font-display-lg text-[56px] md:text-[80px] leading-[1.0] text-metallic font-extrabold mb-8 tracking-tighter">
            Smart scanning.<br />Firm foundations.
          </h1>
          
          <p className="font-body-base text-on-surface-variant max-w-lg mb-10 text-lg">
            Discover relief and performance through personalized support. We use advanced mapping to create insoles that fit your life perfectly, reducing pain and maximizing comfort in every step.
          </p>
          
          <div className="flex gap-4">
            <button
              onClick={() => openBooking("PERSONAL PAIR")}
              className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-mono text-label-mono flex items-center gap-2 transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(78,222,163,0.4)] cursor-pointer"
            >
              START YOUR JOURNEY
              <ArrowRight className="w-4 h-4 text-on-primary" />
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Scan Graphic */}
        <div className="relative h-[500px] mt-12 md:mt-0 glass-card rounded-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full overflow-hidden">
              <div className="scan-line z-20"></div>
              
              {/* Featured Foot Heatmap */}
              <img
                alt="2D Biometric Foot Scan Report"
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_FPupwZgHobd1V05UtlQ9oCo1RuXte1atxmOjw9bXF5-jqtnREskPswpZeFbRJtsGwcAU9AK90ENpeu8WxPZltLb9nlOpxKkb3ae0JQu2fP_RhZ_pb17hfKu2cwxz6mYMFjUHQ6s_2QZx0tvOiNBWi4WeY-0-lFABb6CPdXTqFwMNFwut5lwq17BD8a7dqrQgpaAHM36uIOb2xhZspcWfsC207sSDUeCBOWmXfd4qxyCk5nTtJlSAiA"
              />
            </div>
          </div>
          
          <div className="absolute top-8 right-8 flex flex-col gap-2">
            <div className="glass-card px-3 py-1 rounded-full border border-outline-variant font-label-mono text-[10px] text-primary">
              MAPPING COMFORT
            </div>
          </div>
        </div>
      </section>

      {/* ─── Value Bar ─── */}
      <div className="w-full border-y border-outline-variant/30 py-10 mt-12 bg-surface-container-lowest/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-margin-desktop flex flex-wrap justify-between items-center gap-8 font-label-mono text-label-mono text-on-surface-variant">
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl font-bold">PAIN-FREE</span>
            <span>Daily Movement</span>
          </div>
          <div className="w-1 h-1 bg-outline-variant rounded-full hidden sm:block"></div>
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl font-bold">100%</span>
            <span>Anatomical Fit</span>
          </div>
          <div className="w-1 h-1 bg-outline-variant rounded-full hidden sm:block"></div>
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl font-bold">ULTRA</span>
            <span>Lightweight Support</span>
          </div>
        </div>
      </div>

      {/* ─── Bento Grid Section ─── */}
      <section className="max-w-7xl mx-auto px-margin-desktop py-24 relative z-10">
        <div className="mb-16">
          <h2 className="font-display-lg text-headline-md text-on-surface mb-2">Designed for You</h2>
          <div className="h-1 w-24 bg-primary"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-bento-gap h-auto md:h-[700px]">
          
          {/* Card 1: Scanning */}
          <div className="md:col-span-7 glass-card rounded-2xl p-8 flex flex-col justify-between group overflow-hidden relative transition-all duration-700">
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="font-label-mono text-primary text-xs">STEP 1 / INSTANT SCAN</span>
                <Radar className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-headline-md text-on-surface mb-4">See Your Stride</h3>
              <p className="font-body-base text-on-surface-variant max-w-md">
                Our quick, non-invasive scan reveals exactly how you stand and walk, identifying pressure points before they become pain.
              </p>
            </div>
            <div className="mt-8 flex-1 relative min-h-[180px] rounded-xl overflow-hidden border border-outline-variant/30">
              <img
                alt="Scanning process"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBw04OKz70WIPILWB5_ZnbD0SvCkKwSDSs0VS_3gCEpInDUH6KWD9QDuB1Tx3AOUtenM-vukK5w5O1kM9jblYbrOCpKdinwTnNLqDxRBsPY63AbjhzqzJgIoN7pISGEtgnpLxapi-0Pw1ocmdtdChOSrK-9u3lCZ0mu6LUNavW-G-ZHIijNvb4ckYubKF973_XdVVPcDtki-i4YXJr2m7FYIdaYswP-ptD-ROaWm7Fx3x0CpbiSYXYr1A"
              />
            </div>
          </div>

          {/* Card 2: Personalization */}
          <div className="md:col-span-5 glass-card rounded-2xl p-8 flex flex-col justify-between group overflow-hidden transition-all duration-700">
            <div className="mb-6">
              <span className="font-label-mono text-primary mb-4 block text-xs">STEP 2 / PERSONAL DESIGN</span>
              <h3 className="font-headline-md text-on-surface">Tailored Relief</h3>
            </div>
            
            <div className="flex-1 flex flex-col justify-center gap-6">
              <p className="font-body-base text-on-surface-variant">
                We translate your scan data into a custom support profile, ensuring every millimeter of the insole serves your comfort.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="font-label-mono text-xs text-on-surface">ARCH ALIGNMENT</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="font-label-mono text-xs text-on-surface">HEEL CUSHIONING</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="font-label-mono text-xs text-on-surface">PRESSURE REDISTRIBUTION</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Featured Insole Product */}
          <div className="md:col-span-5 glass-card rounded-2xl p-8 flex flex-col justify-between group transition-all duration-700">
            <div>
              <span className="font-label-mono text-primary mb-4 block text-xs">STEP 3 / THE FINAL PRODUCT</span>
              <h3 className="font-headline-md text-on-surface">Your Perfect Fit</h3>
            </div>
            
            <div className="aspect-video relative mt-8 border border-outline-variant/30 rounded-xl overflow-hidden">
              <img
                alt="Premium custom insole"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDNT0N0NhfplDlpvbWGJD1Sd7vuMqXSFI7M4lWeNjZFie4AVX5QztqJu41RkXKbK8sqXavYe17b5l3xiTJTOhICBwpldYl0zoRIS2l1u7zxcjGzkmFnMyw4AmLVjY07CON9nztQLd3QW7A0mYBSGjsV2a02vfQDg7tkIs8zc68eKe2xilQcky1gGVC-JDlsI4i7P8-Qitouh823aQAmorrhS11CuDStYoR3likwWSgb6t5t-HJS-h2eA"
              />
            </div>
          </div>

          {/* Card 4: Delivery */}
          <div className="md:col-span-7 glass-card rounded-2xl p-8 grid md:grid-cols-2 gap-8 group transition-all duration-700">
            <div className="flex flex-col justify-between">
              <div>
                <span className="font-label-mono text-primary mb-4 block text-xs">STEP 4 / DOORSTEP DELIVERY</span>
                <h3 className="font-headline-md text-on-surface">Easy &amp; Reliable</h3>
                <p className="font-body-base text-on-surface-variant mt-4">
                  Your custom insoles are shipped directly to you, ready to slide into your favorite shoes for immediate relief.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4 text-on-surface font-label-mono text-label-mono">
                <Truck className="w-5 h-5 text-primary" />
                <span>DELIVERED NATIONWIDE</span>
              </div>
            </div>
            
            <div className="h-48 md:h-full bg-black/20 rounded-xl flex items-center justify-center p-6 border border-outline-variant/20 relative group-hover:bg-black/30 transition-colors">
              <Package className="w-16 h-16 text-primary opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>

        </div>
      </section>

      {/* ─── Pricing Section ─── */}
      <section className="max-w-7xl mx-auto px-margin-desktop py-24 border-t border-outline-variant/20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display-lg text-headline-md text-on-surface">Start Walking Better</h2>
          <p className="font-label-mono text-label-mono text-on-surface-variant mt-2 uppercase tracking-widest text-xs">Simple plans for every lifestyle</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Solo Plan */}
          <div className="glass-card rounded-2xl p-8 flex flex-col justify-between transition-all duration-700">
            <div>
              <span className="font-label-mono text-on-surface-variant text-[10px] tracking-widest uppercase">Personal</span>
              <h3 className="font-headline-md text-on-surface mt-2">Solo Pair</h3>
              <div className="mt-6 mb-8">
                <span className="text-4xl font-bold text-on-surface">₨ 12k</span>
              </div>
              <ul className="space-y-4 mb-12">
                <li className="flex items-center gap-3 font-body-base text-on-surface-variant text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  Professional Foot Scan
                </li>
                <li className="flex items-center gap-3 font-body-base text-on-surface-variant text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  1 Pair Custom Insoles
                </li>
                <li className="flex items-center gap-3 font-body-base text-on-surface-variant text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  Comfort Guarantee
                </li>
              </ul>
            </div>
            <button 
              onClick={() => openBooking("PERSONAL PAIR")}
              className="w-full py-4 border border-primary/30 rounded-full font-label-mono text-label-mono hover:bg-primary hover:text-on-primary transition-all duration-300 cursor-pointer"
            >
              BOOK SCAN
            </button>
          </div>

          {/* Dual Support Plan (Highlighted) */}
          <div className="glass-card rounded-2xl p-8 flex flex-col justify-between border-primary/40 bg-primary/5 relative transition-all duration-700">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              Most Popular
            </div>
            
            <div>
              <span className="font-label-mono text-primary text-[10px] tracking-widest uppercase">Family &amp; Sport</span>
              <h3 className="font-headline-md text-on-surface mt-2">Dual Support</h3>
              <div className="mt-6 mb-8">
                <span className="text-4xl font-bold text-on-surface">₨ 22k</span>
              </div>
              <ul className="space-y-4 mb-12">
                <li className="flex items-center gap-3 font-body-base text-on-surface text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  Scans for Two People
                </li>
                <li className="flex items-center gap-3 font-body-base text-on-surface text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  2 Pairs Custom Insoles
                </li>
                <li className="flex items-center gap-3 font-body-base text-on-surface text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  Free Fit Adjustments
                </li>
              </ul>
            </div>
            
            <button 
              onClick={() => openBooking("FAMILY PLAN")}
              className="w-full py-4 bg-primary text-on-primary rounded-full font-label-mono text-label-mono hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20 cursor-pointer"
            >
              GET STARTED
            </button>
          </div>

          {/* Corporate Care Plan */}
          <div className="glass-card rounded-2xl p-8 flex flex-col justify-between transition-all duration-700">
            <div>
              <span className="font-label-mono text-on-surface-variant text-[10px] tracking-widest uppercase">Workplace</span>
              <h3 className="font-headline-md text-on-surface mt-2">Corporate Care</h3>
              <div className="mt-6 mb-8">
                <span className="text-4xl font-bold text-on-surface">Custom</span>
              </div>
              <ul className="space-y-4 mb-12">
                <li className="flex items-center gap-3 font-body-base text-on-surface-variant text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  On-site Staff Scanning
                </li>
                <li className="flex items-center gap-3 font-body-base text-on-surface-variant text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  Bulk Comfort Packages
                </li>
                <li className="flex items-center gap-3 font-body-base text-on-surface-variant text-sm">
                  <Check className="w-4 h-4 text-primary" />
                  Wellness Support
                </li>
              </ul>
            </div>
            
            <button 
              onClick={() => openBooking("WORKPLACE WELLNESS")}
              className="w-full py-4 border border-outline-variant rounded-full font-label-mono text-label-mono hover:bg-surface-variant transition-all duration-300 cursor-pointer"
            >
              INQUIRE NOW
            </button>
          </div>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
      <section className="max-w-7xl mx-auto px-margin-desktop py-24 mb-24 relative z-10" id="book-a-scan">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Walking Hours & Studio Map */}
          <div>
            <h2 className="font-display-lg text-headline-md text-on-surface mb-8">Visit Our Studio</h2>
            
            <div className="space-y-8">
              <div className="glass-card p-6 rounded-2xl">
                <h4 className="font-label-mono text-primary mb-2 text-xs">WALK-IN HOURS</h4>
                <p className="font-body-base text-on-surface-variant text-sm">Monday — Friday: 09:00 - 20:00</p>
                <p className="font-body-base text-on-surface-variant text-sm">Saturday: 10:00 - 17:00</p>
              </div>
              
              <div className="h-64 glass-card rounded-2xl relative overflow-hidden group border border-outline-variant/30">
                <img
                  alt="Our location in Karachi"
                  className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyb_qZysdkKQjiQat7NupxYAaaOR5cI3P0oUGuzITOK5eJVCZPd4Kgr95pu-Ww5cNtnOSHgjrkrrHRwBSFazvOzSKqOCj9jID2jGRzWkgkTqHPa78b4qhkeMcP160i-5mvdWCoI3a6ubQgO5upurzAKQSX4EbTRlOdqM3HWi81xqqyIKkUXaxkreCNgpnZuN3k9Fv4d-DC58Da-o6-cFkBDRrG_P60pcxYgGAzdaJO18jLmNjRE9DRDw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 font-label-mono text-[10px] text-on-surface">
                  PLOT 12-C, KHAYABAN-E-ITTEHAD, DHA PHASE 6, KARACHI
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card p-10 rounded-2xl border border-primary/20 relative overflow-hidden">
            {contactStep === "fill" && (
              <>
                <h3 className="font-headline-md text-on-surface mb-8">Ready for Comfort?</h3>
                
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="font-label-mono text-[10px] text-primary uppercase">Name</label>
                    <input
                      className={cn(
                        "w-full bg-black border rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all focus:outline-none",
                        contactErrors.name ? "border-error focus:ring-1 focus:ring-error" : "border-outline-variant/50 focus:border-primary"
                      )}
                      placeholder="ABDUL REHMAN"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                    />
                    {contactErrors.name && <p className="text-xs text-error font-mono mt-1 ml-1">{contactErrors.name}</p>}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-label-mono text-[10px] text-primary uppercase">Email</label>
                      <input
                        className={cn(
                          "w-full bg-black border rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all focus:outline-none",
                          contactErrors.email ? "border-error focus:ring-1 focus:ring-error" : "border-outline-variant/50 focus:border-primary"
                        )}
                        placeholder="REHMAN@TECH.PK"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                      />
                      {contactErrors.email && <p className="text-xs text-error font-mono mt-1 ml-1">{contactErrors.email}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <label className="font-label-mono text-[10px] text-primary uppercase">Interests</label>
                      <select 
                        className="w-full bg-black border border-outline-variant/50 rounded-lg p-4 font-body-base text-on-surface focus:border-primary focus:ring-0 transition-all focus:outline-none cursor-pointer"
                        value={contactInterest}
                        onChange={(e) => setContactInterest(e.target.value)}
                      >
                        <option value="PERSONAL PAIR">PERSONAL PAIR</option>
                        <option value="FAMILY PLAN">FAMILY PLAN</option>
                        <option value="WORKPLACE WELLNESS">WORKPLACE WELLNESS</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="font-label-mono text-[10px] text-primary uppercase">Your Message</label>
                    <textarea
                      className="w-full bg-black border border-outline-variant/50 rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all resize-none focus:outline-none"
                      placeholder="TELL US ABOUT YOUR DAILY ROUTINE OR ANY PAIN POINTS..."
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-primary text-on-primary py-4 font-label-mono text-label-mono rounded-full transition-all active:scale-95 hover:shadow-[0_0_20px_rgba(78,222,163,0.3)] flex items-center justify-center gap-3 cursor-pointer"
                  >
                    BOOK YOUR SCAN
                    <Calendar className="w-4 h-4 text-on-primary" />
                  </button>
                </form>
              </>
            )}

            {contactStep === "loading" && (
              <div className="py-24 flex flex-col items-center justify-center space-y-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="font-label-mono text-xs text-primary uppercase tracking-widest animate-pulse">TRANSMITTING TELEMETRY...</p>
              </div>
            )}

            {contactStep === "success" && (
              <div className="py-12 text-center space-y-6 animate-fade-up">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-headline-md text-on-surface mb-2">Transmission complete</h3>
                  <p className="font-body-base text-sm text-on-surface-variant max-w-sm mx-auto">
                    Thank you, {contactName}. We have registered your request for a {contactInterest} scan. Our Karachi studio team will email you at {contactEmail} shortly.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setContactStep("fill");
                    setContactName("");
                    setContactEmail("");
                    setContactMessage("");
                  }}
                  className="px-6 py-3 border border-outline-variant hover:border-primary/40 rounded-full font-label-mono text-xs hover:bg-white/5 transition-all"
                >
                  NEW TRANSMISSION
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Booking Overlay Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        defaultPlan={bookingPlan}
      />
    </>
  );
}
