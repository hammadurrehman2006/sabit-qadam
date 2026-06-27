"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import BookingModal from "./BookingModal";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Subscription", href: "/subscription" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 lg:p-8">
        <nav
          className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 py-2 border border-outline-variant/20 bg-surface/40 backdrop-blur-xl rounded-full shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-headline-md text-headline-md font-bold tracking-tighter text-white hover:opacity-90 active:scale-[0.98] transition-all"
            aria-label="SabitQadam Home"
          >
            SabitQadam
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.href} className="relative py-2">
                  <Link
                    href={link.href}
                    className={cn(
                      "font-label-mono text-label-mono transition-all duration-300 active:scale-[0.98] pb-1",
                      isActive
                        ? "text-primary border-b-2 border-primary"
                        : "text-on-surface-variant hover:text-on-surface hover:shadow-[0_0_15px_rgba(78,222,163,0.3)]"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-mono text-label-mono hover:shadow-[0_0_15px_rgba(78,222,163,0.3)] hover:border-primary/50 active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              Book a Scan
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/5 hover:text-white lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
              onClick={closeMobileMenu}
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 300 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[300px] flex-col border-l border-white/5 bg-surface-container-lowest p-6 shadow-2xl lg:hidden"
            >
              {/* Drawer Header */}
              <div className="flex h-16 items-center justify-between border-b border-white/5 pb-4 mb-6">
                <span className="font-headline-md text-headline-md font-bold tracking-tighter text-white">
                  SabitQadam
                </span>
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <nav className="flex-1 overflow-y-auto" aria-label="Mobile navigation">
                <ul className="space-y-2" role="list">
                  {NAV_LINKS.map((link, index) => {
                    const isActive = pathname === link.href;
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 + 0.1 }}
                      >
                        <Link
                          href={link.href}
                          onClick={closeMobileMenu}
                          className={cn(
                            "flex items-center rounded-lg px-4 py-3 font-label-mono text-label-mono transition-all",
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-slate-300 hover:bg-white/5 hover:text-white"
                          )}
                        >
                          {link.label}
                          {isActive && (
                            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Drawer CTA */}
              <div className="border-t border-white/5 pt-4 mt-6">
                <button
                  onClick={() => {
                    closeMobileMenu();
                    setIsBookingOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-label-mono text-label-mono text-black shadow-lg shadow-primary/10 transition-all hover:bg-neon-bright active:scale-[0.98] cursor-pointer"
                >
                  Book a Scan
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Booking Overlay Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}
