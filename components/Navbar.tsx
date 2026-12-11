"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ArrowUpRight, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CONTACT, WHATSAPP_URL_PRIMARY, WHATSAPP_URL_SECONDARY } from "@/lib/contact-data";

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Why Us", href: "#why-choose-us" },
  { label: "Plot Options", href: "#plot-options" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Amenities", href: "#amenities" },
  { label: "Master Plan", href: "#masterplan" },
  { label: "Location", href: "#location" },
  { label: "Documents", href: "#documents" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAFAFA]/95 backdrop-blur-md shadow-xs py-3 border-b border-[#E6E1DF]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container-sanctuary">
          <div className="flex items-center justify-between gap-3 xl:gap-5">
            {/* Brand Logo */}
            <Link
              href="#home"
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
            >
              <Image
                src="/images/logo/nexhouz-logo.png"
                alt="NEXHOUZ Logo"
                width={118}
                height={53}
                priority
                className="h-8 xl:h-9 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <div className="h-5 w-px bg-[#D6CECE] shrink-0" />
              <Image
                src="/images/logo/sanctuary-logo.png"
                alt="Sanctuary Logo"
                width={112}
                height={40}
                priority
                className="h-6 sm:h-7 xl:h-8 w-auto object-contain transition-transform group-hover:scale-105 shrink-0"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-3 xl:gap-4 2xl:gap-6 bg-white/85 backdrop-blur-md px-4 xl:px-5 2xl:px-6 py-2.5 rounded-full border border-[#E6E1DF] shadow-xs">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="font-manrope text-[#1F1F23] text-[11px] xl:text-xs font-medium tracking-wide whitespace-nowrap hover:text-[#CD1E27] transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Desktop Contact & CTA Actions */}
            <div className="hidden lg:flex items-center gap-3 xl:gap-3.5 2xl:gap-5 shrink-0">
              <a
                href="tel:+918501878585"
                className="flex items-center gap-2 group whitespace-nowrap"
                aria-label="Call Primary Sales Desk"
              >
                <div className="w-8 h-8 rounded-full bg-[#F3F0EF] flex items-center justify-center text-[#161618] group-hover:bg-[#CD1E27] group-hover:text-white transition-colors shrink-0">
                  <Phone size={13} />
                </div>
                <div className="hidden xl:flex flex-col text-left leading-tight">
                  <span className="font-manrope text-[9px] font-bold text-[#CD1E27] uppercase tracking-wider">
                    PRIMARY SALES DESK
                  </span>
                  <span className="font-manrope text-xs font-bold text-[#161618] tracking-wide group-hover:text-[#CD1E27] transition-colors">
                    +91 8501878585
                  </span>
                </div>
              </a>

              <button
                onClick={() => handleNavClick("#enquiry")}
                className="btn-primary text-[11px] py-2.5 px-5 2xl:px-6 whitespace-nowrap shrink-0"
              >
                ENQUIRE NOW
                <ArrowUpRight size={14} />
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2.5">
              <a
                href="tel:+918501878585"
                className="w-9 h-9 rounded-full bg-[#CD1E27] text-white flex items-center justify-center shadow-xs"
                aria-label="Call Primary Sales Desk"
              >
                <Phone size={15} />
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-9 h-9 rounded-full bg-white border border-[#E6E1DF] text-[#161618] flex items-center justify-center shadow-xs"
                aria-label="Toggle navigation menu"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#FAFAFA] flex flex-col pt-24 pb-8 px-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-2 mb-8">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left font-cormorant text-2xl text-[#161618] hover:text-[#CD1E27] py-2.5 border-b border-[#E6E1DF] transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Contact Information with Modern Sans-Serif Typography */}
            <div className="flex flex-col gap-3 mt-auto mb-6">
              {/* Primary Sales Desk */}
              <div className="p-4 rounded-2xl bg-white border border-[#E6E1DF]">
                <span className="font-manrope text-[10px] font-bold text-[#CD1E27] uppercase tracking-wider block mb-1">
                  PRIMARY SALES DESK
                </span>
                <div className="font-manrope text-lg font-bold text-[#161618] tracking-wide mb-2.5">
                  +91 8501878585
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="tel:+918501878585"
                    className="flex-1 py-2 px-3 rounded-full bg-[#CD1E27] text-white font-manrope text-xs font-semibold text-center flex items-center justify-center gap-1.5"
                  >
                    <Phone size={12} />
                    <span>Call Desk</span>
                  </a>
                  <a
                    href="https://wa.me/918501878585"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-full bg-[#F3F0EF] text-[#161618] font-manrope text-xs font-semibold text-center flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle size={12} className="text-[#CD1E27]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Secondary Contact */}
              <div className="p-4 rounded-2xl bg-white border border-[#E6E1DF]">
                <span className="font-manrope text-[10px] font-bold text-[#CD1E27] uppercase tracking-wider block mb-1">
                  SECONDARY CONTACT
                </span>
                <div className="font-manrope text-lg font-bold text-[#161618] tracking-wide mb-2.5">
                  +91 9885858529
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="tel:+919885858529"
                    className="flex-1 py-2 px-3 rounded-full bg-[#161618] text-white font-manrope text-xs font-semibold text-center flex items-center justify-center gap-1.5"
                  >
                    <Phone size={12} />
                    <span>Call Team</span>
                  </a>
                  <a
                    href="https://wa.me/919885858529"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-full bg-[#F3F0EF] text-[#161618] font-manrope text-xs font-semibold text-center flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle size={12} className="text-[#CD1E27]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="font-manrope text-xs text-[#555358]">
                TG RERA Registered: <strong className="text-[#161618]">P01100010026</strong>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
