"use client";

import React, { useState, useEffect } from "react";
import { Radar, RefreshCw, Database, FileDown, ShieldAlert, Cpu, Layers, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface BiometricData {
  archHeight: number;
  medialLength: number;
  lateralWidth: number;
  pressureVariance: number;
  pronationAngle: number;
  contactTime: number;
}

export default function DashboardPage() {
  const [activeScan, setActiveScan] = useState<"standing" | "walking">("standing");
  const [selectedFoot, setSelectedFoot] = useState<"both" | "left" | "right">("both");
  const [calibrationState, setCalibrationState] = useState<"idle" | "calibrating" | "success">("idle");
  const [syncState, setSyncState] = useState<"idle" | "syncing" | "success">("idle");
  
  // Biometric sliders state
  const [biometrics, setBiometrics] = useState<BiometricData>({
    archHeight: 24,
    medialLength: 265,
    lateralWidth: 98,
    pressureVariance: 12,
    pronationAngle: 1.2,
    contactTime: 580,
  });

  const handleRecalibrate = () => {
    setCalibrationState("calibrating");
    setTimeout(() => {
      setCalibrationState("success");
      setTimeout(() => setCalibrationState("idle"), 2000);
    }, 3000);
  };

  const handleCloudSync = async () => {
    setSyncState("syncing");
    
    // Placeholder prop simulation for API database sync
    // In production, this will hit: POST /api/biometrics/sync
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      setSyncState("success");
      setTimeout(() => setSyncState("idle"), 2000);
    } catch (error) {
      setSyncState("idle");
    }
  };

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop min-h-screen">
      
      {/* ─── Header Dashboard Bar ─── */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-outline-variant/20 pb-8 pt-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-label-mono text-[10px] text-primary tracking-widest uppercase">Biometric Telemetry Hub</span>
          </div>
          
          <h1 className="font-display-lg text-3xl md:text-4xl text-on-surface font-extrabold tracking-tighter">
            Gait Analysis Report
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleRecalibrate}
            disabled={calibrationState === "calibrating"}
            className="px-5 py-2.5 rounded-lg border border-outline-variant hover:border-primary/50 text-xs font-label-mono text-on-surface hover:bg-white/5 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={cn("w-3.5 h-3.5", calibrationState === "calibrating" && "animate-spin")} />
            {calibrationState === "calibrating" ? "CALIBRATING..." : "RECALIBRATE SENSORS"}
          </button>

          <button
            onClick={handleCloudSync}
            disabled={syncState === "syncing"}
            className="px-5 py-2.5 rounded-lg bg-primary/10 border border-primary/20 hover:border-primary text-xs font-label-mono text-primary hover:bg-primary/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Database className={cn("w-3.5 h-3.5", syncState === "syncing" && "animate-pulse")} />
            {syncState === "syncing" ? "SYNCING..." : syncState === "success" ? "SYNCED" : "CLOUD SYNC"}
          </button>
        </div>
      </header>

      {/* ─── Main Analytics Layout ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: 2D Biometric Foot Scan Report */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
            {/* Overlay Grid Line Scanning Effect */}
            <div className="absolute inset-0 opacity-5 pointer-events-none z-10">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#4edea3_1px,transparent_1px),linear-gradient(to_bottom,#4edea3_1px,transparent_1px)] bg-[size:32px_32px]"></div>
            </div>
            
            <div className="scan-line z-20"></div>

            {/* Active Controls */}
            <div className="flex justify-between items-center mb-6 relative z-30">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveScan("standing")}
                  className={cn(
                    "px-4 py-1.5 rounded-full font-label-mono text-[10px] tracking-wider transition-all cursor-pointer",
                    activeScan === "standing" ? "bg-primary text-on-primary font-bold" : "bg-white/5 text-on-surface-variant hover:text-on-surface"
                  )}
                >
                  STANDING PRESSURE
                </button>
                <button
                  onClick={() => setActiveScan("walking")}
                  className={cn(
                    "px-4 py-1.5 rounded-full font-label-mono text-[10px] tracking-wider transition-all cursor-pointer",
                    activeScan === "walking" ? "bg-primary text-on-primary font-bold" : "bg-white/5 text-on-surface-variant hover:text-on-surface"
                  )}
                >
                  WALK PATTERN
                </button>
              </div>

              <div className="flex gap-1.5">
                {["both", "left", "right"].map((foot) => (
                  <button
                    key={foot}
                    onClick={() => setSelectedFoot(foot as any)}
                    className={cn(
                      "px-3 py-1 rounded border text-[9px] font-label-mono uppercase transition-all cursor-pointer",
                      selectedFoot === foot ? "border-primary text-primary bg-primary/5" : "border-outline-variant/30 text-on-surface-variant hover:text-on-surface"
                    )}
                  >
                    {foot}
                  </button>
                ))}
              </div>
            </div>

            {/* 2D Heatmap Image Panel */}
            <div className="aspect-[16/10] relative rounded-xl border border-outline-variant/30 bg-black/40 overflow-hidden flex items-center justify-center p-6">
              <img
                alt="2D Biometric Foot Scan Report showing foot heatmaps with color pressure zones"
                className={cn(
                  "w-full h-full object-contain opacity-90 transition-all duration-1000",
                  selectedFoot === "left" && "scale-x-[1.3] translate-x-24 origin-center",
                  selectedFoot === "right" && "scale-x-[1.3] -translate-x-24 origin-center"
                )}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_FPupwZgHobd1V05UtlQ9oCo1RuXte1atxmOjw9bXF5-jqtnREskPswpZeFbRJtsGwcAU9AK90ENpeu8WxPZltLb9nlOpxKkb3ae0JQu2fP_RhZ_pb17hfKu2cwxz6mYMFjUHQ6s_2QZx0tvOiNBWi4WeY-0-lFABb6CPdXTqFwMNFwut5lwq17BD8a7dqrQgpaAHM36uIOb2xhZspcWfsC207sSDUeCBOWmXfd4qxyCk5nTtJlSAiA"
              />

              {calibrationState === "calibrating" && (
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center space-y-4 z-40">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <p className="font-label-mono text-xs text-primary uppercase tracking-widest">RUNNING DIAGNOSTIC PATTERN...</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Biometric Parameter Editor Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="glass-card p-8 rounded-xl border border-primary/20">
            <h3 className="font-headline-md text-on-surface mb-6 flex items-center gap-2 text-sm">
              <Cpu className="w-4 h-4 text-primary" />
              Biometric Readouts
            </h3>

            <div className="space-y-6">
              
              {/* Arch Height */}
              <div className="space-y-2">
                <div className="flex justify-between font-label-mono text-xs">
                  <span className="text-on-surface-variant">Arch Height</span>
                  <span className="text-primary font-bold">{biometrics.archHeight}mm</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="35"
                  className="w-full accent-primary bg-black/40 h-1 rounded"
                  value={biometrics.archHeight}
                  onChange={(e) => setBiometrics({ ...biometrics, archHeight: parseInt(e.target.value) })}
                />
              </div>

              {/* Medial Length */}
              <div className="space-y-2">
                <div className="flex justify-between font-label-mono text-xs">
                  <span className="text-on-surface-variant">Medial Length</span>
                  <span className="text-primary font-bold">{biometrics.medialLength}mm</span>
                </div>
                <input
                  type="range"
                  min="240"
                  max="300"
                  className="w-full accent-primary bg-black/40 h-1 rounded"
                  value={biometrics.medialLength}
                  onChange={(e) => setBiometrics({ ...biometrics, medialLength: parseInt(e.target.value) })}
                />
              </div>

              {/* Lateral Width */}
              <div className="space-y-2">
                <div className="flex justify-between font-label-mono text-xs">
                  <span className="text-on-surface-variant">Lateral Width</span>
                  <span className="text-primary font-bold">{biometrics.lateralWidth}mm</span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="120"
                  className="w-full accent-primary bg-black/40 h-1 rounded"
                  value={biometrics.lateralWidth}
                  onChange={(e) => setBiometrics({ ...biometrics, lateralWidth: parseInt(e.target.value) })}
                />
              </div>

              {/* Pressure Variance */}
              <div className="space-y-2">
                <div className="flex justify-between font-label-mono text-xs">
                  <span className="text-on-surface-variant">Pressure Variance</span>
                  <span className={cn(
                    "font-bold",
                    biometrics.pressureVariance > 18 ? "text-error" : "text-primary"
                  )}>{biometrics.pressureVariance}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="30"
                  className="w-full accent-primary bg-black/40 h-1 rounded"
                  value={biometrics.pressureVariance}
                  onChange={(e) => setBiometrics({ ...biometrics, pressureVariance: parseInt(e.target.value) })}
                />
              </div>

              {/* Read-Only Parameters */}
              <div className="border-t border-outline-variant/30 pt-6 space-y-4">
                <div className="flex justify-between font-label-mono text-xs">
                  <span className="text-on-surface-variant">Pronation Angle</span>
                  <span className="text-white">Neutral (1.2°)</span>
                </div>
                <div className="flex justify-between font-label-mono text-xs">
                  <span className="text-on-surface-variant">Contact Duration</span>
                  <span className="text-white">580ms</span>
                </div>
              </div>

            </div>

            <button
              onClick={() => open("/pricing")}
              className="w-full py-4 bg-primary text-on-primary rounded-lg font-label-mono text-label-mono font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(78,222,163,0.4)] transition-all active:scale-[0.99] flex items-center justify-center gap-2 mt-8 cursor-pointer"
            >
              Export STL Grid
              <Layers className="w-4 h-4 text-on-primary" />
            </button>
          </div>
        </aside>

      </div>

    </div>
  );
}
