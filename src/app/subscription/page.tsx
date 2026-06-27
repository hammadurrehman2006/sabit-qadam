"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2, User, Users, Landmark, Cpu } from "lucide-react";
import BookingModal from "@/components/BookingModal";

export default function SubscriptionPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("PERSONAL PAIR");

  const triggerPlan = (planName: string) => {
    setSelectedPlan(planName);
    setIsBookingOpen(true);
  };

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop min-h-screen">
      {/* ─── Hero Section ─── */}
      <header className="text-center mb-24 relative z-10 pt-8">
        <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="font-label-mono text-[10px] tracking-[0.2em] uppercase">High-Precision Engineering</span>
        </div>
        
        <h1 className="font-display-lg text-display-lg text-on-surface max-w-3xl mx-auto mb-6 text-metallic font-extrabold leading-tight tracking-tighter">
          Your path to lasting comfort.
        </h1>
        
        <p className="font-body-base text-body-base text-on-surface-variant max-w-xl mx-auto text-lg leading-relaxed">
          Smart scanning. Firm foundations. Secure your biomechanical future with SabitQadam&apos;s tailored support ecosystem.
        </p>
      </header>

      {/* ─── Subscription Grid ─── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        
        {/* Solo Stride Card */}
        <div className="glass-card rounded-xl p-8 flex flex-col h-full group justify-between">
          <div>
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="font-headline-md text-headline-md mb-1 text-on-surface">Solo Stride</h3>
                <p className="font-label-mono text-[11px] text-primary text-xs uppercase tracking-wider">INDIVIDUAL PRECISION</p>
              </div>
              <User className="w-6 h-6 text-primary/40 group-hover:text-primary transition-colors duration-300" />
            </div>

            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-surface-container-lowest mb-8 border border-white/5">
              <div className="scan-line z-20"></div>
              <img
                alt="Individual custom insole"
                className="w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlm9KMuQG1urPFxBnjMO_CVr4aMUP4KLjGfvrUwXcO-x1RpM-p7CncMRelrSK_dHQLV65-OJhnBAphO5IN2CQ-siL4DLKLiUZH4Y-V9AZBsHyI2TJFQf7gpMNc4vwD2OkubL6WBdbODPM6H5LmoN8CIlA4xSLcg-TqnpBe-V9SwcFKWSo9ynYIohFQVmSuMRaG0C2tzTDCZsr1THn-A3nMrZDWCLGrYS2ICqxlmbSCCRvTrx-sPZPESw"
              />
            </div>

            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface-variant">Full Biometric 3D Foot Scan</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface-variant">Custom Carbon-Composite Insole Pair</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface-variant">Digital Biomechanical Report</span>
              </li>
            </ul>
          </div>

          <div className="mt-auto">
            <div className="mb-6 flex items-baseline gap-1">
              <span className="font-display-lg text-3xl text-on-surface font-extrabold">$249</span>
              <span className="font-label-mono text-on-surface-variant text-xs">/ ONE-TIME</span>
            </div>
            
            <button
              onClick={() => triggerPlan("PERSONAL PAIR")}
              className="w-full py-4 rounded-lg border border-outline-variant hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 font-label-mono text-label-mono font-bold tracking-widest uppercase active:scale-[0.98] cursor-pointer"
            >
              Order Now
            </button>
          </div>
        </div>

        {/* Corporate Mobility Card */}
        <div className="glass-card rounded-xl p-8 flex flex-col h-full group border-primary/30 bg-primary/[0.02] relative justify-between">
          <div className="absolute -top-3 right-8 bg-primary text-on-primary px-4 py-1 rounded-full font-label-mono text-[10px] font-bold tracking-tighter uppercase">
            MOST POPULAR
          </div>
          
          <div>
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="font-headline-md text-headline-md mb-1 text-on-surface">Corporate Mobility</h3>
                <p className="font-label-mono text-[11px] text-primary text-xs uppercase tracking-wider">WELLNESS AT SCALE</p>
              </div>
              <Users className="w-6 h-6 text-primary" />
            </div>

            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-surface-container-lowest mb-8 border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
              <img
                alt="Clinic custom insoles array"
                className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkXt9LAcLufISfXnk5CZfjtmku3EJZadou8s3jxhZJDrtknB-IbzQ5M_CnVdIsW8aLUGPNYOwUce0hfbtw13VFE2NEwKWPaxxZa0ZzP9i8DHeL7jG23NibCVRaPcQxNTsRNP935GX7VywCQf0D6_QVnqF9lQbgsraxyhu1cYL00bGtLNQSEIBaYwqysTISrFIJjxqhudr0EPCk0_MvGPShp4Yv4z1wS5jFqebA0IKERKuDmkANqVfPvA"
              />
              <div className="absolute bottom-4 left-4 z-20 font-label-mono text-[9px] text-primary tracking-widest">BATCH PROCESSING ACTIVE</div>
            </div>

            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface">On-site employee scanning event</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface">Bulk pricing for 20+ units</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface">Posture &amp; ergonomic consultation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface">Dedicated account manager</span>
              </li>
            </ul>
          </div>

          <div className="mt-auto">
            <div className="mb-6 flex items-baseline gap-1">
              <span className="font-display-lg text-3xl text-on-surface font-extrabold">Custom</span>
              <span className="font-label-mono text-on-surface-variant text-xs">/ QUOTE BASED</span>
            </div>
            
            <button
              onClick={() => triggerPlan("WORKPLACE WELLNESS")}
              className="w-full py-4 rounded-lg bg-primary text-on-primary hover:shadow-[0_0_20px_rgba(78,222,163,0.4)] transition-all duration-300 font-label-mono text-label-mono font-bold tracking-widest uppercase active:scale-[0.98] cursor-pointer"
            >
              Contact Sales
            </button>
          </div>
        </div>

        {/* Clinic Partner Card */}
        <div className="glass-card rounded-xl p-8 flex flex-col h-full group justify-between">
          <div>
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="font-headline-md text-headline-md mb-1 text-on-surface">Clinic Partner</h3>
                <p className="font-label-mono text-[11px] text-primary text-xs uppercase tracking-wider">B2B INTEGRATION</p>
              </div>
              <Landmark className="w-6 h-6 text-primary/40 group-hover:text-primary transition-colors duration-300" />
            </div>

            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-surface-container-lowest mb-8 border border-white/5">
              <div className="scan-line z-20" style={{ animationDelay: "2s" }}></div>
              <img
                alt="Futuristic clinical biomechanical analysis scan"
                className="w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdJPoCP_iM7hw_c3PtAbKskseM5LzOKeWGjaHPsWWmVsptfGJ50NSpCzdtFsBRdDCV5y-pSdxDtPM182mTe3b325W1VGLgzXD-MWX8ThaOemZ06ikQD2cbN9GotqmIJ0Yyu44UoiWVaY700NWbfsiokvEJqJ6thI_izPVomGE4Lfjcsy1q-3W6qsfuoYD0eeHlJzRVpavkbHBniEIBYYnhVuoVkXz2z3Z7y-0o5s-dpamrCyy4ikYZdw"
              />
            </div>

            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface-variant">Proprietary scanning hardware lease</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface-variant">White-labeled mobile diagnostic app</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface-variant">48-hour prototype manufacturing</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body-base text-sm text-on-surface-variant">Physio-grade API integration</span>
              </li>
            </ul>
          </div>

          <div className="mt-auto">
            <div className="mb-6 flex items-baseline gap-1">
              <span className="font-display-lg text-3xl text-on-surface font-extrabold">$1,499</span>
              <span className="font-label-mono text-on-surface-variant text-xs">/ MONTHLY BASE</span>
            </div>
            
            <button
              onClick={() => triggerPlan("WORKPLACE WELLNESS")}
              className="w-full py-4 rounded-lg border border-outline-variant hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 font-label-mono text-label-mono font-bold tracking-widest uppercase active:scale-[0.98] cursor-pointer"
            >
              Partner with Us
            </button>
          </div>
        </div>

      </div>

      {/* ─── Secondary Section: Data Mesh ─── */}
      <section className="mt-32 p-12 glass-card rounded-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4edea3_1px,transparent_1px),linear-gradient(to_bottom,#4edea3_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="font-display-lg text-3xl mb-6 text-metallic font-extrabold">Unrivaled Precision.<br />Zero Compromise.</h2>
            <p className="font-body-base text-on-surface-variant mb-8 text-base leading-relaxed">
              Every SabitQadam foundation starts with a high-fidelity 500-point pressure scan. Our algorithms analyze your kinetic chain to engineer support that doesn&apos;t just feel good—it improves your structural alignment.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="font-label-mono text-primary text-xl mb-1 font-bold">0.05mm</div>
                <div className="font-label-mono text-[9px] text-on-surface-variant uppercase tracking-widest">Print Tolerance</div>
              </div>
              
              <div>
                <div className="font-label-mono text-primary text-xl mb-1 font-bold">100%</div>
                <div className="font-label-mono text-[9px] text-on-surface-variant uppercase tracking-widest">Carbon Recycled</div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 relative group">
            <div className="absolute -inset-4 bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all duration-700 pointer-events-none"></div>
            
            <div className="relative rounded-xl border border-primary/30 overflow-hidden shadow-2xl">
              <img
                className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-500 object-cover"
                alt="2D biometric foot scan report showing heatmaps and technical parameters"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_FPupwZgHobd1V05UtlQ9oCo1RuXte1atxmOjw9bXF5-jqtnREskPswpZeFbRJtsGwcAU9AK90ENpeu8WxPZltLb9nlOpxKkb3ae0JQu2fP_RhZ_pb17hfKu2cwxz6mYMFjUHQ6s_2QZx0tvOiNBWi4WeY-0-lFABb6CPdXTqFwMNFwut5lwq17BD8a7dqrQgpaAHM36uIOb2xhZspcWfsC207sSDUeCBOWmXfd4qxyCk5nTtJlSAiA"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Booking Overlay Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        defaultPlan={selectedPlan}
      />
    </div>
  );
}
