"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

interface NavLink {
  href: string;
  label: string;
}

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact Us" },
];

export default function MobileNav() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>

      <SheetContent>
        <SheetHeader className="border-b border-white/5 pb-4">
          <SheetTitle className="text-xl font-bold tracking-tight text-metallic">
            Sabit
            <span className="text-neon">Qadam</span>
          </SheetTitle>
        </SheetHeader>

        <nav className="mt-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-4 py-3 text-lg text-slate-200 transition hover:bg-white/5"
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
        </nav>

        <div className="mt-auto pt-8">
          <SheetClose asChild>
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="block w-full rounded-lg bg-neon px-4 py-3 text-center text-base font-semibold text-black shadow-lg shadow-neon/15 transition hover:bg-neon-bright"
            >
              Book a Scan
            </Link>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
