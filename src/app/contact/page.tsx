"use client";

import React, { useState } from "react";
import { Locate, Phone, Clock, Mail, Send, Loader2, CheckCircle2, Target } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("Technical Implementation");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [formState, setFormState] = useState<"fill" | "submitting" | "success">("fill");

  const validate = () => {
    const tempErrors: typeof errors = {};
    if (!name.trim()) tempErrors.name = "Full Name is required";
    if (!phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(phone)) {
      tempErrors.phone = "Enter a valid phone number (e.g. +92 300 1234567)";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleTransmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormState("submitting");

    // Simulate database secure pipeline upload
    setTimeout(() => {
      setFormState("success");
    }, 2000);
  };

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop min-h-screen">
      
      {/* ─── Header Section ─── */}
      <header className="mb-16 text-center md:text-left pt-8">
        <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/5 mb-6">
          <span className="font-label-mono text-label-mono text-primary uppercase tracking-widest text-[10px]">
            Global Support Matrix
          </span>
        </div>
        
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-4 text-on-surface text-metallic font-extrabold leading-tight tracking-tighter">
          Get in touch with us.
        </h1>
        
        <p className="font-body-base text-body-base text-on-surface-variant max-w-xl text-base leading-relaxed">
          Smart scanning. Firm foundations. Our engineering team is ready to assist with high-stakes precision inquiries and hardware implementation.
        </p>
      </header>

      {/* ─── Grid layout ─── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
        
        {/* Left Panel: Info Coordinates */}
        <aside className="md:col-span-5 space-y-gutter">
          <div className="glass-card p-8 rounded-xl relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors pointer-events-none"></div>
            
            <div className="space-y-10 relative z-10">
              
              {/* Headquarters */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors shrink-0">
                  <Locate className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-label-mono text-label-mono text-on-surface-variant uppercase mb-2 text-xs">Headquarters</h3>
                  <p className="font-body-base text-body-base text-on-surface text-sm leading-relaxed">
                    Karachi Technology Park,<br />
                    Building 7A, Engineering Wing,<br />
                    Karachi, Pakistan
                  </p>
                </div>
              </div>

              {/* Direct Line */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-label-mono text-label-mono text-on-surface-variant uppercase mb-2 text-xs">Direct Line</h3>
                  <p className="font-body-base text-body-base text-on-surface text-sm">+92 (021) 3456-7890</p>
                  <p className="font-label-mono text-[9px] text-primary mt-1.5 font-bold uppercase tracking-wider">AVAILABLE 24/7 FOR GOLD SUBSCRIPTIONS</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-label-mono text-label-mono text-on-surface-variant uppercase mb-2 text-xs">Support Hours</h3>
                  <p className="font-body-base text-body-base text-on-surface text-sm">Mon — Fri: 09:00 - 21:00 PKT</p>
                  <p className="font-body-base text-body-base text-on-surface text-sm">Sat — Sun: 10:00 - 16:00 PKT</p>
                </div>
              </div>

            </div>
          </div>

          {/* Subdued Visual Asset Card */}
          <div className="glass-card h-64 rounded-xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none z-10"></div>
            <img
              className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700"
              alt="Futuristic clinical biomechanical analysis scan"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAS0gxL_IEgsGSn0d_KCJsRWA6q4hb_6B-XccK0Qt0t6NonKqPQU82CnRf1j499mEs5lcRCAgnmhRf34SuUOXm9Sz0z_U5HJp0sVJaBI8E4tYkTcTtl8UvyqfoTg_ZTZS-7q0l3brFIG4NDLm7PcQAqgbezBA0XtDp2sb4agIlf6Vc43dogqzCPW1g8dW5FCamT4xuEbdJ7sERewWKwTBBL_ZXvw7cfifm9OAW4phcCTpn01m94UA3cA"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 z-20">
              <span className="font-label-mono text-[9px] text-primary/60 tracking-wider font-bold">HARDWARE_PRECISION_UNIT_V2</span>
            </div>
          </div>
        </aside>

        {/* Right Panel: Intake Transmission Form */}
        <section className="md:col-span-7">
          <div className="glass-card p-8 md:p-12 rounded-xl relative overflow-hidden min-h-[500px] flex flex-col justify-center">
            
            {/* Ambient target watermark icon */}
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <Target className="text-primary w-24 h-24 stroke-[1]" />
            </div>

            {formState === "fill" && (
              <form onSubmit={handleTransmission} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="font-label-mono text-label-mono text-on-surface-variant ml-1 uppercase text-xs">Full Name</label>
                    <input
                      className={cn(
                        "w-full bg-black border rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all focus:outline-none",
                        errors.name ? "border-error focus:ring-1 focus:ring-error" : "border-outline-variant/50 focus:border-primary"
                      )}
                      placeholder="J. DOE"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name && <p className="text-xs text-error font-mono mt-1 ml-1">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="font-label-mono text-label-mono text-on-surface-variant ml-1 uppercase text-xs">Phone Number</label>
                    <input
                      className={cn(
                        "w-full bg-black border rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all focus:outline-none",
                        errors.phone ? "border-error focus:ring-1 focus:ring-error" : "border-outline-variant/50 focus:border-primary"
                      )}
                      placeholder="+92 3XX XXXXXXX"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    {errors.phone && <p className="text-xs text-error font-mono mt-1 ml-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Inquiry Type */}
                <div className="space-y-2">
                  <label className="font-label-mono text-label-mono text-on-surface-variant ml-1 uppercase text-xs">Inquiry Type</label>
                  <select
                    className="w-full bg-black border border-outline-variant/50 rounded-lg p-4 font-body-base text-on-surface focus:border-primary focus:ring-0 transition-all focus:outline-none cursor-pointer"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                  >
                    <option value="Technical Implementation">Technical Implementation</option>
                    <option value="Retail Partnership">Retail Partnership</option>
                    <option value="Subscription Support">Subscription Support</option>
                    <option value="Custom Hardware Request">Custom Hardware Request</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="font-label-mono text-label-mono text-on-surface-variant ml-1 uppercase text-xs">Message</label>
                  <textarea
                    className="w-full bg-black border border-outline-variant/50 rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all resize-none focus:outline-none"
                    placeholder="Describe your technical requirements or support needs..."
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary py-5 rounded-lg font-label-mono text-body-base font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(78,222,163,0.4)] transition-all active:scale-[0.99] flex items-center justify-center gap-3 group cursor-pointer"
                >
                  Initialize Transmission
                  <Send className="w-4 h-4 text-on-primary transition-transform group-hover:translate-x-1" />
                </button>

                <p className="font-label-mono text-[10px] text-center text-on-surface-variant/40 pt-4">
                  ENCRYPTED END-TO-END VIA SABITQADAM PROTOCOL ALPHA-6
                </p>
              </form>
            )}

            {formState === "submitting" && (
              <div className="py-24 flex flex-col items-center justify-center space-y-4 animate-pulse">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="font-label-mono text-xs text-primary uppercase tracking-widest">TRANSMITTING OVER LINK ALPHA...</p>
              </div>
            )}

            {formState === "success" && (
              <div className="py-12 text-center space-y-6 animate-fade-up">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                
                <div>
                  <h3 className="font-headline-md text-on-surface mb-2">Transmission complete</h3>
                  <p className="font-body-base text-sm text-on-surface-variant max-w-sm mx-auto">
                    Biometric query registered under routing protocol ALPHA-6. We will contact you at {phone} within 24 hours.
                  </p>
                </div>

                <div className="border-t border-white/5 pt-6 font-mono text-[9px] text-on-surface-variant/40 space-y-1">
                  <p>SECURE LOG ENTRY: OK</p>
                  <p>SYS_INQUIRY: {inquiryType.toUpperCase()}</p>
                  <p>ROUTE: KARACHI HQ ENGINE</p>
                </div>

                <button
                  onClick={() => {
                    setFormState("fill");
                    setName("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="px-6 py-3 border border-outline-variant hover:border-primary/40 rounded-full font-label-mono text-xs hover:bg-white/5 transition-all cursor-pointer"
                >
                  NEW TRANSMISSION
                </button>
              </div>
            )}

          </div>
        </section>

      </div>

    </div>
  );
}
