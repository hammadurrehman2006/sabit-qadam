import Link from "next/link";
import {
  Globe,
  ExternalLink,
  Share2,
  Link2,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
  { label: "Book a Scan", href: "/book" },
];

const services = [
  "3D Foot Scanning",
  "Custom Insole Design",
  "Gait Analysis",
  "Orthopedic Consultation",
  "Corporate Wellness",
];

const socialLinks = [
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: ExternalLink, href: "#", label: "Instagram" },
  { icon: Share2, href: "#", label: "Twitter" },
  { icon: Link2, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-obsidian-raised border-t border-white/5 text-slate-300">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-[1440px] px-[20px] md:px-[40px] py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white text-metallic">
              Sabit<span className="text-neon">Qadam</span>
            </h2>
            <p className="text-sm italic text-slate-400">
              Smart scanning. Firm foundations.
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              Pakistan&apos;s first AI-powered custom orthopedic insole
              platform. Precision-engineered for your unique gait.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-neon"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-slate-400">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Info */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Contact Info</h3>

            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-neon" />
                <span className="text-slate-400">hello@sabitqadam.pk</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-neon" />
                <span className="text-slate-400">+92 21 34567890</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-neon" />
                <span className="text-slate-400">Karachi, Pakistan</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-400 transition hover:bg-neon/20 hover:text-neon"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="from-transparent via-neon/50 to-transparent h-px bg-gradient-to-r" />

      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-[20px] md:px-[40px] py-6 sm:flex-row">
        <p className="text-sm text-slate-500">
          &copy; 2024 SabitQadam. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <Link
            href="/privacy"
            className="transition-colors hover:text-neon"
          >
            Privacy Policy
          </Link>
          <span>|</span>
          <Link
            href="/terms"
            className="transition-colors hover:text-neon"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
