"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Calendar, MapPin, Ticket, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const bentoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Intro animations
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1.2, delay: 0.2 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          bentoRefs.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
          "-=0.4"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-6 md:px-12 overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center w-full">
        {/* Title & Subtitle */}
        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/60 mb-6 drop-shadow-sm"
        >
          PAMATIAK <br className="hidden md:block" />
          <span className="text-primary">API VOL.1</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-xl md:text-3xl text-muted-foreground font-medium mb-16 tracking-tight max-w-2xl"
        >
          Silaturahmi Lintas Angkatan <br /> <span className="text-secondary-foreground font-bold">AKT 23, 24, 25 & 26</span>
        </p>

        {/* Bento Box Details Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl">
          {/* Date */}
          <div
            ref={(el) => { bentoRefs.current[0] = el; }}
            className="group relative overflow-hidden rounded-3xl border border-border/50 bg-background/40 backdrop-blur-xl p-8 hover:bg-background/60 transition-colors duration-500 flex flex-col items-center text-center gap-4"
          >
            <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-500">
              <Calendar size={32} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-1">Tanggal</h3>
              <p className="text-xl font-bold">05 - 06 Sept 2026</p>
            </div>
          </div>

          {/* Location */}
          <div
            ref={(el) => { bentoRefs.current[1] = el; }}
            className="group relative overflow-hidden rounded-3xl border border-border/50 bg-background/40 backdrop-blur-xl p-8 hover:bg-background/60 transition-colors duration-500 flex flex-col items-center text-center gap-4"
          >
            <div className="p-4 rounded-2xl bg-secondary/20 text-secondary-foreground group-hover:scale-110 transition-transform duration-500">
              <MapPin size={32} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-1">Lokasi</h3>
              <p className="text-xl font-bold">Swastamita,<br />Alahan Panjang</p>
            </div>
          </div>

          {/* Fee */}
          <div
            ref={(el) => { bentoRefs.current[2] = el; }}
            className="group relative overflow-hidden rounded-3xl border border-border/50 bg-background/40 backdrop-blur-xl p-8 hover:bg-background/60 transition-colors duration-500 flex flex-col items-center text-center gap-4"
          >
            <div className="p-4 rounded-2xl bg-green-500/10 text-green-500 group-hover:scale-110 transition-transform duration-500">
              <Ticket size={32} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-1">Insert</h3>
              <p className="text-3xl font-black">180K</p>
            </div>
          </div>

          {/* Deadline */}
          <div
            ref={(el) => { bentoRefs.current[3] = el; }}
            className="group relative overflow-hidden rounded-3xl border border-destructive/30 bg-destructive/5 backdrop-blur-xl p-8 hover:bg-destructive/10 transition-colors duration-500 flex flex-col items-center text-center gap-4 md:col-span-2 lg:col-span-1 lg:row-span-1"
          >
            <div className="absolute top-6 right-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive"></span>
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-destructive/10 text-destructive group-hover:scale-110 transition-transform duration-500">
              <AlertCircle size={32} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest text-destructive/80 font-semibold mb-1">Batas Pendaftaran</h3>
              <p className="text-lg font-bold text-destructive">28 Agustus 2026</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-20 flex flex-col items-center text-muted-foreground gap-2"
        >
          <span className="text-xs uppercase tracking-widest font-semibold">Scroll untuk Mendaftar</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-muted-foreground to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
