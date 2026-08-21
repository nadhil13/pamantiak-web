"use client";

import React, { useEffect, useRef } from "react";
import { PrismaHero } from "@/components/ui/prisma-hero";
import { Navbar } from "@/components/ui/navbar";
import { RegistrationForm } from "@/components/registration-form";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { Phone, MapPin, Calendar, Users, Target, ArrowRight } from "lucide-react";
import { SmoothScrolling } from "@/components/smooth-scrolling";
import { useSettings } from "@/hooks/use-settings";

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const { settings } = useSettings();

  useEffect(() => {
    let ctx: any;
    
    Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger")
    ]).then(([gsapModule, ScrollTriggerModule]) => {
      const gsap = gsapModule.default;
      const ScrollTrigger = ScrollTriggerModule.default;
      
      gsap.registerPlugin(ScrollTrigger);
      
      ctx = gsap.context(() => {
        const wrappers = gsap.utils.toArray<HTMLElement>('.gsap-wrapper');
        
        wrappers.forEach((wrapper, i) => {
          if (i === wrappers.length - 1) return;
          
          const nextWrapper = wrappers[i + 1];
          const content = wrapper.querySelector('.gsap-content');
          
          if (content) {
            gsap.to(content, {
              scale: 0.9,
              opacity: 0.2,
              y: -100,
              ease: "none",
              scrollTrigger: {
                trigger: nextWrapper,
                start: "top bottom",
                end: "top top",
                scrub: 0.5,
              }
            });
          }
        });
      }, mainRef);
    });

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <SmoothScrolling>
    <main ref={mainRef} className="bg-background text-foreground flex flex-col w-full relative overflow-x-hidden">
      <Navbar />
      {/* Hero Section - Native Sticky Pin */}
      <section className="sticky top-0 h-screen w-full z-0 gsap-wrapper bg-sky-50">
        <div className="h-full w-full gsap-content origin-top">
          <PrismaHero />
        </div>
      </section>

      {/* Jadwal Section */}
      <section id="jadwal" className="w-full relative z-10 bg-white rounded-t-[3rem] md:rounded-t-[4rem] gsap-wrapper">
        <div className="pt-20 pb-32 px-6 md:px-12 w-full h-full gsap-content origin-top bg-white rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.15)]">
          <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span className="text-sm font-bold text-slate-600 tracking-wider uppercase">Timeline Acara</span>
          </div>
          <h2 className="text-[9vw] sm:text-5xl md:text-6xl font-black mb-6 text-slate-900 leading-tight tracking-tight">
            SILATURAHMI LINTAS ANGKATAN <br className="hidden md:block" />
            <span className="text-sky-500">23, 24, 25 & 26</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[39px] top-4 bottom-4 w-[2px] bg-slate-100 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            
            {/* Timeline Item 1 */}
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between group">
              <div className="md:w-[45%] text-left md:text-right pr-0 md:pr-12 pl-24 md:pl-0 order-2 md:order-1 mt-2 md:mt-0">
                <p className="text-sm font-bold text-sky-500 uppercase tracking-widest mb-1">Tanggal Pelaksanaan</p>
                <h4 className="text-2xl font-black text-slate-900">{settings.eventDate}</h4>
              </div>
              <div className="absolute left-6 md:left-1/2 top-0 md:top-auto md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-16 h-16 rounded-full bg-white border-4 border-slate-50 flex items-center justify-center text-sky-500 shadow-lg z-10 group-hover:scale-110 group-hover:border-sky-50 transition-all duration-300">
                <Calendar size={24} />
              </div>
              <div className="hidden md:block md:w-[45%] order-3" />
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between group">
              <div className="hidden md:block md:w-[45%] order-1" />
              <div className="absolute left-6 md:left-1/2 top-0 md:top-auto md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-16 h-16 rounded-full bg-white border-4 border-slate-50 flex items-center justify-center text-sky-500 shadow-lg z-10 group-hover:scale-110 group-hover:border-sky-50 transition-all duration-300">
                <MapPin size={24} />
              </div>
              <div className="md:w-[45%] text-left pl-24 md:pl-12 order-2 mt-2 md:mt-0">
                <p className="text-sm font-bold text-sky-500 uppercase tracking-widest mb-1">Lokasi</p>
                <h4 className="text-2xl font-black text-slate-900">{settings.eventLocationName}</h4>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between group">
              <div className="md:w-[45%] text-left md:text-right pr-0 md:pr-12 pl-24 md:pl-0 order-2 md:order-1 mt-2 md:mt-0">
                <p className="text-sm font-bold text-sky-500 uppercase tracking-widest mb-1">Insert</p>
                <h4 className="text-2xl font-black text-slate-900">Rp {settings.eventPrice.toLocaleString('id-ID')} <span className="text-slate-400 font-medium text-lg">/ orang</span></h4>
              </div>
              <div className="absolute left-6 md:left-1/2 top-0 md:top-auto md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-16 h-16 rounded-full bg-white border-4 border-slate-50 flex items-center justify-center text-sky-500 shadow-lg z-10 group-hover:scale-110 group-hover:border-sky-50 transition-all duration-300">
                <Users size={24} />
              </div>
              <div className="hidden md:block md:w-[45%] order-3" />
            </div>

            {/* Timeline Item 4 */}
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between group">
              <div className="hidden md:block md:w-[45%] order-1" />
              <div className="absolute left-6 md:left-1/2 top-0 md:top-auto md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-16 h-16 rounded-full bg-white border-4 border-slate-50 flex items-center justify-center text-sky-500 shadow-lg z-10 group-hover:scale-110 group-hover:border-sky-50 transition-all duration-300">
                <Target size={24} />
              </div>
              <div className="md:w-[45%] text-left pl-24 md:pl-12 order-2 mt-2 md:mt-0">
                <p className="text-sm font-bold text-rose-500 uppercase tracking-widest mb-1">Batas Pendaftaran</p>
                <h4 className="text-2xl font-black text-slate-900">{settings.registrationDeadline}</h4>
              </div>
            </div>

            </div>

          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section id="registrasi" className="w-full relative z-20 bg-slate-50 rounded-t-[3rem] md:rounded-t-[4rem] -mt-16 gsap-wrapper">
        <div className="pt-20 pb-32 px-6 md:px-12 w-full h-full gsap-content origin-top bg-slate-50 rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.15)] relative overflow-hidden">
          {/* Organic Background Blurs inside the form area */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden rounded-t-[3rem] md:rounded-t-[4rem]">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-100/50 rounded-full blur-[100px] animate-footer-breathe" />
            <div className="absolute top-1/2 -left-32 w-96 h-96 bg-blue-50/50 rounded-full blur-[100px] animate-footer-breathe" style={{ animationDelay: '2s' }} />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto">
            <RegistrationForm />
          </div>
        </div>
      </section>

      {/* Lokasi Section */}
      <section id="lokasi" className="w-full relative z-30 bg-white rounded-t-[3rem] md:rounded-t-[4rem] -mt-16 gsap-wrapper">
        <div className="pt-24 pb-32 px-4 sm:px-6 md:px-12 w-full h-full gsap-content origin-top bg-white rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.15)] flex flex-col items-center">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-16 items-center w-full">
          
          {/* Text & Info */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 mb-8 self-start shadow-sm">
              <MapPin size={16} className="text-sky-500" />
              <span className="text-xs font-bold text-slate-700 tracking-widest uppercase">Titik Kumpul</span>
            </div>
            
            <h2 className="text-[12vw] sm:text-6xl lg:text-[4rem] font-black text-slate-900 leading-[1.1] tracking-tighter mb-6">
              {settings.eventLocationName.split(',')[0]},<br/>
              <span className="text-slate-400">{settings.eventLocationName.split(',')[1] || ''}</span>
            </h2>
            
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-10 max-w-lg">
              Silaturahmi lintas angkatan kita akan digelar di salah satu titik paling memesona di Alahan Panjang. Siapkan diri Anda untuk mengukir memori baru.
            </p>
            
            <div className="space-y-4 max-w-md w-full">
              {/* Card 1: Detail Tempat */}
              <div className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100/50 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-sky-50 group-hover:text-sky-500 transition-colors shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 mb-1">{settings.eventLocationName.split(',')[0]}</h4>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">{settings.eventLocationName}</p>
                </div>
              </div>
              
              {/* Card 2: Akses Navigasi */}
              <div className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100/50 transition-all duration-300 flex items-start gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-sky-50 group-hover:text-sky-500 transition-colors shrink-0">
                  <ArrowRight size={22} className="-rotate-45" />
                </div>
                <div className="flex-1">
                  <h4 className="text-base font-bold text-slate-900 mb-1">Panduan Arah</h4>
                  <p className="text-sm text-slate-500 font-medium mb-4">Buka navigasi peta secara instan di perangkat Anda.</p>
                  <a href={settings.eventLocationMapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-sky-500 transition-colors shadow-md">
                    Buka Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="w-full lg:w-7/12 h-[450px] md:h-[600px] relative rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl group bg-slate-100">
            <div className="absolute top-6 left-6 z-20 pointer-events-none">
              <div className="bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border border-white/50 flex items-center gap-3 pointer-events-auto">
                 <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                 </div>
                 <span className="text-xs font-bold text-slate-800 tracking-wide uppercase">Lokasi Terkonfirmasi</span>
              </div>
            </div>
            
            <div className="absolute inset-0 bg-slate-900/5 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="bg-white/95 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 pointer-events-auto">
                <MapPin size={20} className="text-sky-500" />
                <span className="text-sm font-bold text-slate-900">Eksplorasi Area Sekitar</span>
              </div>
            </div>
            
            <iframe
              src={settings.eventLocationMapUrl.includes("pb=") ? settings.eventLocationMapUrl : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.120532244054!2d100.76371449999999!3d-1.0715913000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e2b5100299c325d%3A0xdaa1bbc2769ba77e!2sSwastamita%20Coffee%20%26%20Eatery!5e0!3m2!1sid!2sid!4v1787215306861!5m2!1sid!2sid"}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[30%] opacity-90 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100"
            ></iframe>
          </div>
          
          </div>
        </div>
      </section>

      {/* Kontak Section */}
      <section id="kontak" className="w-full relative z-40 bg-slate-50 rounded-t-[3rem] md:rounded-t-[4rem] -mt-16 gsap-wrapper">
        <div className="pt-24 pb-32 px-6 md:px-12 w-full h-full gsap-content origin-top bg-slate-50 rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.15)] flex flex-col items-center">
          <div className="max-w-4xl mx-auto text-center mb-20 w-full">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-sky-100/50 border border-sky-200 mb-6">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span className="text-sm font-bold text-sky-800 tracking-wider uppercase">Info & Pendaftaran</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 text-slate-900">Hubungi <span className="text-sky-500">Panitia.</span></h2>
          <p className="text-lg text-slate-600 font-medium">Silakan hubungi perwakilan angkatan Anda untuk informasi lebih lanjut dan proses pendaftaran.</p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {['23', '24', '25', '26'].map((angkatan) => {
            const persons = settings.contactPersons.filter(p => p.angkatan === angkatan);
            if (persons.length === 0) return null;
            return (
              <div key={angkatan} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-sky-100/50 transition-all duration-300">
                <div className="w-12 h-12 bg-sky-50 text-sky-500 rounded-xl flex items-center justify-center font-black text-xl mb-6">{angkatan}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 pb-4 border-b border-slate-100">Angkatan {angkatan}</h3>
                <div className="space-y-4">
                  {persons.map((person) => (
                    <a key={person.id} href={`https://wa.me/${person.phone}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                      <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-green-500 group-hover:text-white group-hover:border-green-500 transition-colors">
                        <Phone size={14} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-green-600 transition-colors">{person.name}</p>
                        <p className="text-xs text-slate-500">{person.phone.replace('62', '0')}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Lebih Lanjut */}
        <div className="max-w-md mx-auto mt-16 text-center">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Info Lebih Lanjut</p>
          <a href="https://instagram.com/seven.verse" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-white px-8 py-4 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.16)] border border-slate-100 group transition-all duration-300">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-rose-500 to-purple-600 flex items-center justify-center text-white">
              <Target size={14} />
            </div>
            <span className="font-bold text-slate-900 group-hover:text-rose-500 transition-colors">@seven.verse</span>
          </a>
          </div>
        </div>
      </section>

      {/* Cinematic Footer Section */}
      <section className="relative z-0 gsap-wrapper">
        <div className="gsap-content origin-bottom h-full w-full">
          <CinematicFooter />
        </div>
      </section>
    </main>
    </SmoothScrolling>
  );
}
