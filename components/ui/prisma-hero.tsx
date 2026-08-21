"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import Image from "next/image";
import { MagneticButton } from "@/components/ui/magnetic-button";

/* ---------------- WordsPullUp ---------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 50, opacity: 0, rotateX: -20 }}
            animate={isInView ? { y: 0, opacity: 1, rotateX: 0 } : {}}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 14,
              delay: i * 0.1
            }}
            className="inline-block relative origin-bottom"
            style={{ marginRight: isLast ? 0 : "0.2em" }}
          >
            {word}
            {showAsterisk && isLast && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ type: "spring", stiffness: 200, delay: 0.8 }}
                className="absolute top-[0.65em] -right-[0.35em] text-[0.35em] text-white"
              >
                *
              </motion.span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
};

/* ---------------- Hero ---------------- */
const navItems = ["Jadwal", "Lokasi", "Registrasi", "Kontak"];

const PrismaHero = () => {
  return (
    <section className="h-screen w-full bg-sky-50">
      <div className="relative h-full w-full overflow-hidden">

        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
        />

        {/* Light Blue & White Natural Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-sky-400/30 mix-blend-multiply" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sky-600/70 via-sky-300/10 to-transparent" />

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-10 md:p-12 lg:p-16 pb-24 lg:pb-32 h-full flex flex-col justify-end z-10">
          <div className="max-w-4xl flex flex-col items-center md:items-start text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 mb-6 shadow-xl"
            >
              <Image 
                src="/logo_smanju.png" 
                alt="SMAN 7 Padang Logo" 
                width={28} 
                height={28} 
                className="rounded-full shadow-sm"
              />
              <span className="text-white/90 font-bold tracking-widest text-xs sm:text-sm uppercase">SMAN 7 Padang</span>
            </motion.div>

            <WordsPullUp
              text="PAMATIAK"
              className="text-[12vw] sm:text-7xl md:text-8xl lg:text-[10rem] font-black text-white leading-none tracking-tighter"
              showAsterisk
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-4 sm:mt-6 text-sm sm:text-lg md:text-xl text-sky-100 max-w-2xl font-medium leading-relaxed drop-shadow-md"
            >
              PAMATIAK API VOL.1 adalah ajang silaturahmi lintas angkatan yang menyatukan kembali kehangatan, cerita, dan kenangan di Swastamita.
            </motion.p>

            <div className="mt-8">
              <MagneticButton onClick={() => document.getElementById("registrasi")?.scrollIntoView({ behavior: "smooth" })}>
                <motion.button
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 120, damping: 15, delay: 0.6 }}
                  className="group inline-flex items-center gap-4 rounded-full bg-white shadow-2xl py-2.5 pl-7 pr-2.5 text-lg font-bold text-sky-900 transition-all hover:shadow-sky-500/20 pointer-events-auto"
                >
                  Daftar Sekarang
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 transition-transform">
                    <ArrowRight className="h-6 w-6 text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { PrismaHero };
