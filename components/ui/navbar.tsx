"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useLenis } from "lenis/react";

const navItems = ["Jadwal", "Lokasi", "Registrasi", "Kontak"];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (lenis) {
      lenis.scrollTo(target, { lock: true });
    } else {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsOpen(false);
    if (lenis) {
      lenis.scrollTo(0, { lock: true });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full z-[100] pointer-events-none pt-4 md:pt-6 px-4">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="bg-white/90 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/50 pointer-events-auto rounded-[2rem] overflow-hidden w-full md:w-auto"
        >
          {/* Desktop View & Mobile Header */}
          <div className="flex items-center justify-between px-6 py-3 md:py-4 md:gap-12 w-full">
            <button onClick={handleScrollToTop} className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
              <Image 
                src="/logo_smanju.png" 
                alt="Logo SMAN 7 Padang" 
                width={32} 
                height={32} 
                className="w-8 h-8 rounded-full shadow-sm object-cover"
              />
              <span className="font-black text-sm tracking-widest text-slate-800 uppercase">
                Pamantiak
              </span>
            </button>
            
            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => handleNavClick(e, `#${item.toLowerCase()}`)}
                  className="text-sm font-bold tracking-wider text-slate-700 hover:text-sky-500 transition-colors uppercase"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-slate-700 hover:text-sky-500 transition-colors p-1"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Expanding Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="md:hidden border-t border-slate-100"
              >
                <div className="flex flex-col px-6 py-2 pb-4 gap-2">
                  {navItems.map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => handleNavClick(e, `#${item.toLowerCase()}`)}
                      className="block text-left text-sm font-bold tracking-wider text-slate-700 hover:text-sky-500 transition-colors uppercase py-3 w-full"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>
    </div>
  );
};
