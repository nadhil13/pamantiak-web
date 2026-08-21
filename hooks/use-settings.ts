"use client";

import { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface ContactPerson {
  id: string;
  angkatan: string;
  name: string;
  phone: string;
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  icon: string;
}

export interface AppSettings {
  eventDate: string;
  eventLocationName: string;
  eventLocationMapUrl: string;
  eventPrice: number;
  registrationDeadline: string;
  contactPersons: ContactPerson[];
  schedule: ScheduleItem[];
}

const defaultSettings: AppSettings = {
  eventDate: "05 - 06 September 2026",
  eventLocationName: "Swastamita, Alahan Panjang",
  eventLocationMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.120532244054!2d100.76371449999999!3d-1.0715913000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e2b5100299c325d%3A0xdaa1bbc2769ba77e!2sSwastamita%20Coffee%20%26%20Eatery!5e0!3m2!1sid!2sid!4v1787215306861!5m2!1sid!2sid",
  eventPrice: 180000,
  registrationDeadline: "28 Agustus 2026",
  contactPersons: [
    { id: "1", angkatan: "23", name: "Abiy Al-Fawwaz", phone: "628218432854" },
    { id: "2", angkatan: "23", name: "Zikri Syauki", phone: "62895354561700" },
    { id: "3", angkatan: "24", name: "Hawa Aulia", phone: "6281374130901" },
    { id: "4", angkatan: "25", name: "Afif Nadori", phone: "62895611452765" },
    { id: "5", angkatan: "25", name: "Waldhan Ashrafi", phone: "6285184047817" },
    { id: "6", angkatan: "25", name: "Rahmat Ridho A", phone: "628216253090" },
    { id: "7", angkatan: "26", name: "Dzaki Apr", phone: "6283182508705" },
    { id: "8", angkatan: "26", name: "Razik", phone: "6283188365478" }
  ],
  schedule: [
    { id: "1", title: "Registrasi Ulang", time: "08:00 - 09:00", icon: "Clock" },
    { id: "2", title: "Pembukaan & Sambutan", time: "09:00 - 10:00", icon: "Mic" },
    { id: "3", title: "Makan Siang & Hiburan", time: "12:00 - 13:30", icon: "Utensils" },
    { id: "4", title: "Game Lintas Angkatan", time: "14:00 - 16:00", icon: "Gamepad2" },
  ]
};

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "settings", "general"), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as Partial<AppSettings>;
        setSettings({ ...defaultSettings, ...data });
      } else {
        // If it doesn't exist, we just keep default settings
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching settings:", error);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  return { settings, loading };
}
