"use client";

import React, { useState, useEffect } from "react";
import { X, Calendar, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlan?: string;
}

export default function BookingModal({ isOpen, onClose, defaultPlan = "PERSONAL PAIR" }: BookingModalProps) {
  const [formStep, setFormStep] = useState<"fill" | "submitting" | "success">("fill");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState(defaultPlan);
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string; email?: string }>({});

  useEffect(() => {
    if (isOpen) {
      setFormStep("fill");
      setFullName("");
      setPhone("");
      setEmail("");
      setErrors({});
    }
  }, [isOpen]);

  const validate = () => {
    const tempErrors: typeof errors = {};
    if (!fullName.trim()) tempErrors.fullName = "Full Name is required";
    if (!phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(phone)) {
      tempErrors.phone = "Enter a valid phone number (e.g. +92 300 1234567)";
    }
    if (!email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Enter a valid email address";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormStep("submitting");

    // Simulate technical telemetry load registration
    setTimeout(() => {
      setFormStep("success");
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className={cn(
        "relative w-full max-w-lg overflow-hidden rounded-xl border border-primary/20 bg-surface p-8 shadow-2xl glass-panel-strong transition-all duration-300 animate-fade-up z-10"
      )}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface transition-colors p-1.5 rounded-full hover:bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        {formStep === "fill" && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="font-label-mono text-[10px] text-primary tracking-widest uppercase">Redistribution Portal</span>
            </div>
            
            <h3 className="font-headline-md text-on-surface mb-6">Schedule 3D Foot Scan</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="font-label-mono text-[10px] text-on-surface-variant ml-1 uppercase">Full Name</label>
                <input
                  className={cn(
                    "w-full bg-black border rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all focus:outline-none",
                    errors.fullName ? "border-error focus:border-error focus:ring-1 focus:ring-error" : "border-outline-variant/50 focus:border-primary"
                  )}
                  placeholder="J. DOE"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                {errors.fullName && <p className="text-xs text-error font-mono mt-1 ml-1">{errors.fullName}</p>}
              </div>

              {/* Phone & Email Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div className="space-y-2">
                  <label className="font-label-mono text-[10px] text-on-surface-variant ml-1 uppercase">Phone Number</label>
                  <input
                    className={cn(
                      "w-full bg-black border rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all focus:outline-none",
                      errors.phone ? "border-error focus:border-error focus:ring-1 focus:ring-error" : "border-outline-variant/50 focus:border-primary"
                    )}
                    placeholder="+92 3XX XXXXXXX"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  {errors.phone && <p className="text-xs text-error font-mono mt-1 ml-1">{errors.phone}</p>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="font-label-mono text-[10px] text-on-surface-variant ml-1 uppercase">Email</label>
                  <input
                    className={cn(
                      "w-full bg-black border rounded-lg p-4 font-body-base text-on-surface placeholder:text-on-surface-variant/20 input-gradient-focus transition-all focus:outline-none",
                      errors.email ? "border-error focus:border-error focus:ring-1 focus:ring-error" : "border-outline-variant/50 focus:border-primary"
                    )}
                    placeholder="JDOE@TECH.PK"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && <p className="text-xs text-error font-mono mt-1 ml-1">{errors.email}</p>}
                </div>
              </div>

              {/* Plan interest */}
              <div className="space-y-2">
                <label className="font-label-mono text-[10px] text-on-surface-variant ml-1 uppercase">Inquiry Type / Plan</label>
                <select 
                  className="w-full bg-black border border-outline-variant/50 rounded-lg p-4 font-body-base text-on-surface focus:border-primary focus:ring-0 transition-all cursor-pointer focus:outline-none"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                >
                  <option value="PERSONAL PAIR">PERSONAL PAIR (SOLO)</option>
                  <option value="FAMILY PLAN">FAMILY PLAN (DUAL)</option>
                  <option value="WORKPLACE WELLNESS">WORKPLACE WELLNESS</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-on-primary py-5 rounded-lg font-label-mono text-body-base font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(78,222,163,0.4)] transition-all active:scale-[0.99] flex items-center justify-center gap-3 cursor-pointer mt-4"
              >
                INITIALIZE BOOKING
                <Calendar className="w-4 h-4 text-on-primary" />
              </button>
            </form>
          </div>
        )}

        {formStep === "submitting" && (
          <div className="py-16 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="font-label-mono text-xs text-primary uppercase tracking-widest animate-pulse">Establishing Scan Pipeline...</p>
            <p className="font-body-base text-xs text-on-surface-variant">Allocating biometric slot in Karachi lab</p>
          </div>
        )}

        {formStep === "success" && (
          <div className="py-8 text-center space-y-6">
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>

            <div>
              <h3 className="font-headline-md text-on-surface mb-2">Transmission complete</h3>
              <p className="font-body-base text-sm text-on-surface-variant max-w-sm mx-auto">
                Biometric slot reserved successfully. A scan technician will contact you shortly to confirm your visit parameters.
              </p>
            </div>

            <div className="border-t border-white/5 pt-6 font-mono text-[9px] text-on-surface-variant/40 space-y-1">
              <p>SECURE LOG ENTRY: OK</p>
              <p>ROUTING: DHA PHASE 6, KARACHI</p>
              <p>KEY: SABITQADAM-SECURE-ALPHA-6</p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-4 border border-outline-variant hover:border-primary/40 rounded-lg font-label-mono text-label-mono hover:bg-white/5 transition-all mt-4"
            >
              CLOSE SYSTEM PORT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
