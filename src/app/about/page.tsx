"use client";

import React, { useState } from "react";
import { Locate, CheckCircle, ArrowRight, Shield, Award } from "lucide-react";
import BookingModal from "@/components/BookingModal";

export default function AboutPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
      {/* ─── Hero Section ─── */}
      <section className="md:grid grid-cols-12 gap-gutter items-center mb-20 pt-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/5">
            <span className="font-label-mono text-label-mono text-primary uppercase tracking-widest text-[10px]">
              SABITQADAM // INITIATIVE
            </span>
          </div>
          
          <h1 className="font-display-lg text-[44px] md:text-[64px] leading-[1.0] text-metallic font-extrabold tracking-tighter">
            Revolutionizing comfort with every step.
          </h1>
          
          <p className="font-headline-md text-headline-md text-on-surface-variant max-w-2xl text-lg md:text-xl">
            Smart scanning. Firm foundations. We believe that walking should be effortless, not painful.
          </p>
        </div>

        {/* Heatmap Graphic Panel */}
        <div className="lg:col-span-4 mt-8 lg:mt-0 relative group h-[400px] rounded-xl overflow-hidden glass-card">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none z-10"></div>
          <div className="scan-line z-20"></div>
          <img
            alt="SabitQadam Foot Heatmap Visualization"
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_FPupwZgHobd1V05UtlQ9oCo1RuXte1atxmOjw9bXF5-jqtnREskPswpZeFbRJtsGwcAU9AK90ENpeu8WxPZltLb9nlOpxKkb3ae0JQu2fP_RhZ_pb17hfKu2cwxz6mYMFjUHQ6s_2QZx0tvOiNBWi4WeY-0-lFABb6CPdXTqFwMNFwut5lwq17BD8a7dqrQgpaAHM36uIOb2xhZspcWfsC207sSDUeCBOWmXfd4qxyCk5nTtJlSAiA"
          />
          <div className="absolute bottom-4 left-4 font-label-mono text-[10px] bg-surface/80 backdrop-blur px-3 py-1 border border-primary/20 rounded z-20">
            DATA_VIZ_01 // HEATMAP_ANALYSIS
          </div>
        </div>
      </section>

      {/* ─── Bento Grid Story ─── */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-bento-gap mb-20">
        {/* Origin / The Problem */}
        <div className="md:col-span-2 glass-card rounded-xl p-8 flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded bg-surface-container border border-outline-variant/30 flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors">
              <Locate className="w-6 h-6" />
            </div>
            
            <h3 className="font-headline-md text-headline-md text-on-surface">The Karachi Initiative</h3>
            
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed pt-2">
              In the bustling heart of Karachi, millions spend their entire day on their feet. 
              From the long shifts of service workers to the daily commutes on uneven pavements, 
              foot fatigue isn&apos;t just a nuisance—it&apos;s a barrier to a productive life. 
              SabitQadam was born from a simple mission: to help our community walk without pain 
              and stand comfortably from dawn to dusk.
            </p>
          </div>
          
          <div className="mt-8 flex items-center gap-4">
            <div className="h-[1px] flex-grow bg-outline-variant/30"></div>
            <span className="font-label-mono text-xs text-on-surface-variant italic">
              Rooted in local engineering
            </span>
          </div>
        </div>

        {/* The Tech / Product */}
        <div className="md:col-span-1 glass-card rounded-xl overflow-hidden flex flex-col group justify-between">
          <div className="h-64 overflow-hidden relative">
            <img
              alt="SabitQadam Custom Insole Graphic"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDNT0N0NhfplDlpvbWGJD1Sd7vuMqXSFI7M4lWeNjZFie4AVX5QztqJu41RkXKbK8sqXavYe17b5l3xiTJTOhICBwpldYl0zoRIS2l1u7zxcjGzkmFnMyw4AmLVjY07CON9nztQLd3QW7A0mYBSGjsV2a02vfQDg7tkIs8zc68eKe2xilQcky1gGVC-JDlsI4i7P8-Qitouh823aQAmorrhS11CuDStYoR3likwWSgb6t5t-HJS-h2eA"
            />
          </div>
          
          <div className="p-6 flex-1 flex flex-col justify-center">
            <h3 className="font-label-mono text-label-mono font-bold text-primary mb-2 text-xs">
              PRECISION FIT
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Our custom insoles aren&apos;t just accessories; they are high-stakes precision hardware for your feet, designed for elite performance and all-day reliability.
            </p>
          </div>
        </div>

        {/* The Experience */}
        <div className="glass-card rounded-xl p-8 flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-label-mono text-xs text-primary">PHYSICAL SCANNING</span>
            </div>
            
            <h4 className="font-headline-md text-headline-md text-on-surface">Exclusive Location</h4>
            
            <p className="text-on-surface-variant text-sm leading-relaxed">
              To ensure the highest accuracy, our advanced scanning experience is located exclusively in Karachi. We believe in tactile, hands-on precision.
            </p>
          </div>
          
          <div className="mt-8 flex items-center gap-2 text-primary font-bold hover:translate-x-1 transition-transform cursor-pointer">
            <span className="font-label-mono text-xs">VIEW MAP</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* The Philosophy */}
        <div className="md:col-span-2 glass-card rounded-xl p-8 flex flex-col justify-center border-l-4 border-l-primary group">
          <blockquote className="text-2xl md:text-3xl font-light italic text-on-surface leading-tight mb-6">
            &ldquo;Comfort is the foundation of confidence. When your feet are stable, your entire day changes.&rdquo;
          </blockquote>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
              SQ
            </div>
            
            <div>
              <p className="font-bold text-on-surface">Team SabitQadam</p>
              <p className="text-on-surface-variant text-[10px] font-label-mono uppercase tracking-widest">
                The Engineering Collective
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Action Banner ─── */}
      <section className="glass-card rounded-xl p-12 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32 pointer-events-none"></div>
        
        <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-6 text-on-surface">
          Ready to stand firm?
        </h2>
        
        <p className="text-on-surface-variant max-w-xl mx-auto mb-10 text-base md:text-lg">
          Book your personalized scan at our Karachi studio today and experience the difference of engineering-grade comfort.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setIsBookingOpen(true)}
            className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-mono text-label-mono font-bold hover:shadow-[0_0_20px_rgba(78,222,163,0.4)] transition-all active:scale-95 cursor-pointer"
          >
            BOOK APPOINTMENT
          </button>
          
          <button
            onClick={() => open("/about#engineering")}
            className="border border-outline-variant text-on-surface px-10 py-4 rounded-full font-label-mono text-label-mono hover:border-primary/50 transition-all cursor-pointer"
          >
            OUR HARDWARE
          </button>
        </div>
      </section>

      {/* Booking Overlay Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
