/* eslint-disable */
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, storage } from "@/lib/firebase";
import { Loader2, UploadCloud, CheckCircle2, AlertCircle, Phone, Image as ImageIcon, Users, Check, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const formSchema = z.object({
  fullName: z.string().min(3, "Nama lengkap harus minimal 3 karakter"),
  angkatan: z.enum(["23", "24", "25", "26"], { message: "Silahkan pilih angkatan" }),
  whatsappNumber: z.string()
    .min(10, "Nomor minimal 10 digit")
    .max(15, "Nomor maksimal 15 digit")
    .regex(/^(08|628)/, "Nomor WA harus diawali dengan '08' atau '628'")
    .regex(/^[0-9]+$/, "Nomor hanya boleh berisi angka tanpa spasi atau karakter lain"),
  joinedWaGroup: z.boolean().refine((val) => val === true, {
    message: "Anda wajib bergabung ke grup WhatsApp",
  }),
  followedInstagram: z.boolean().refine((val) => val === true, {
    message: "Anda wajib mem-follow Instagram kami",
  }),
  proofScreenshot: z
    .any()
    .refine((file) => file instanceof File, "Bukti screenshot wajib diunggah")
    .refine((file) => file?.size <= MAX_FILE_SIZE, "Ukuran maksimal file adalah 5MB")
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
      "Format file hanya mendukung .jpg, .jpeg, .png, dan .webp"
    ),
});

type FormValues = z.infer<typeof formSchema>;

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { type: "spring" as const, stiffness: 100, damping: 15 } 
  }
};

export function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      whatsappNumber: "",
      joinedWaGroup: false,
      followedInstagram: false,
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, field: any) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validasi manual agar tidak memberatkan file picker bawaan Windows
      if (!file.type.startsWith('image/')) {
        alert('Mohon pilih file gambar (JPG, PNG, atau WEBP).');
        e.target.value = '';
        return;
      }
      field.onChange(file);
      // Gunakan URL.createObjectURL untuk performa instan tanpa membebani browser
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      // Upload to Cloudinary
      const file = data.proofScreenshot as File;
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'pamantiak_preset'); // Preset yang harus dibuat di Cloudinary
      formData.append('folder', 'pamantiak_proofs'); // Akan membuat folder ini otomatis

      const cloudinaryRes = await fetch(`https://api.cloudinary.com/v1_1/dr5lqvvhy/image/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!cloudinaryRes.ok) {
        throw new Error("Gagal mengupload gambar ke Cloudinary. Pastikan Upload Preset 'pamantiak_preset' sudah dibuat dan disetel ke 'Unsigned'.");
      }

      const cloudinaryData = await cloudinaryRes.json();
      const downloadURL = cloudinaryData.secure_url;

      await addDoc(collection(db, "registrations"), {
        fullName: data.fullName,
        angkatan: data.angkatan,
        whatsappNumber: data.whatsappNumber,
        proofImageUrl: downloadURL,
        joinedWaGroup: data.joinedWaGroup,
        followedInstagram: data.followedInstagram,
        createdAt: serverTimestamp(),
      });

      setIsSuccess(true);
    } catch (error: any) {
      console.error("Submission error:", error);
      setErrorMsg(error.message || "Terjadi kesalahan saat mendaftar. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="max-w-2xl mx-auto w-full p-6 md:p-12 text-center bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 flex flex-col items-center"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-8 border-4 border-green-100"
        >
          <CheckCircle2 size={40} strokeWidth={3} />
        </motion.div>
        <h2 className="text-4xl font-black mb-4 text-slate-900 tracking-tight">Pendaftaran Berhasil!</h2>
        <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto leading-relaxed">
          Terima kasih telah mendaftar PAMATIAK API VOL.1. Data Anda telah kami terima dengan baik. Sampai jumpa di Swastamita!
        </p>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant="outline"
            onClick={() => {
              setIsSuccess(false);
              form.reset();
              setFilePreview(null);
            }}
            className="rounded-full px-10 py-7 text-lg font-bold border-2 text-slate-700 hover:text-slate-900"
          >
            Daftar Peserta Lain
          </Button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto relative z-10">
      
      {/* Animated Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-16"
      >
        <h2 className="text-[10vw] sm:text-4xl md:text-6xl font-black mb-4 text-slate-900 tracking-tighter leading-tight">Bergabunglah<br/><span className="text-sky-500">Sekarang.</span></h2>
        <p className="text-slate-500 text-lg md:text-xl font-medium">Lengkapi data diri Anda di bawah ini dengan benar.</p>
      </motion.div>

      <AnimatePresence>
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="mb-8 p-5 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-4 text-red-600 shadow-sm overflow-hidden"
          >
            <AlertCircle size={24} className="shrink-0" />
            <p className="font-semibold">{errorMsg}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
          
          {/* Section 1: Data Diri */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="group p-5 sm:p-8 md:p-10 bg-white border border-slate-100/80 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-shadow duration-500"
          >
            <div className="flex items-center gap-4 mb-8 group/header">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-500">
                <Users size={24} strokeWidth={2.5} className="transform group-hover/header:-translate-y-1 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Data Diri</h3>
            </div>

            <div className="space-y-8">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm uppercase tracking-wider text-slate-500 font-bold ml-1">Nama Lengkap</FormLabel>
                    <div className="relative group/input">
                      <FormControl>
                        <Input 
                          placeholder="Ketik nama lengkap Anda" 
                          className="h-16 px-6 bg-slate-50/50 border-slate-200 focus-visible:bg-white focus-visible:border-sky-400 focus-visible:ring-4 focus-visible:ring-sky-400/10 text-lg rounded-2xl text-slate-900 font-medium transition-all" 
                          {...field} 
                        />
                      </FormControl>
                    </div>
                    <FormMessage className="ml-1" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="whatsappNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm uppercase tracking-wider text-slate-500 font-bold ml-1">Nomor WhatsApp</FormLabel>
                    <div className="relative">
                      <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <FormControl>
                        <Input 
                          placeholder="0812..." 
                          type="tel" 
                          className="h-16 pl-14 pr-6 bg-slate-50/50 border-slate-200 focus-visible:bg-white focus-visible:border-sky-400 focus-visible:ring-4 focus-visible:ring-sky-400/10 text-lg rounded-2xl text-slate-900 font-medium transition-all" 
                          {...field} 
                        />
                      </FormControl>
                    </div>
                    <FormMessage className="ml-1" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="angkatan"
                render={({ field }) => (
                  <FormItem className="space-y-4 pt-4">
                    <p className={cn("text-sm uppercase tracking-wider text-slate-500 font-bold ml-1 block mb-2", form.formState.errors.angkatan && "text-red-500")}>Angkatan (AKT)</p>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value || ""}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4"
                      >
                        {["23", "24", "25", "26"].map((akt) => {
                          const isActive = field.value === akt;
                          return (
                            <FormItem key={akt} className="relative">
                              <FormControl>
                                <RadioGroupItem value={akt} id={`angkatan-${akt}`} className="sr-only" />
                              </FormControl>
                              <Label
                                htmlFor={`angkatan-${akt}`}
                                className={cn(
                                  "relative flex flex-col items-center justify-center py-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 z-10",
                                  isActive ? "border-transparent text-white" : "border-slate-100 bg-white hover:border-slate-200 text-slate-400 hover:text-slate-600"
                                )}
                                onClick={() => field.onChange(akt)}
                              >
                                {isActive && (
                                  <motion.div
                                    layoutId="akt-pill"
                                    className="absolute inset-0 bg-sky-500 rounded-2xl -z-10 shadow-lg shadow-sky-500/25"
                                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                  />
                                )}
                                <span className="text-3xl font-black">{akt}</span>
                              </Label>
                            </FormItem>
                          );
                        })}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage className="ml-1" />
                  </FormItem>
                )}
              />
            </div>
          </motion.div>

          {/* Section 2: WhatsApp Group */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="group p-8 md:p-10 bg-white border border-slate-100/80 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-shadow duration-500 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-[100px] -z-0 opacity-50" />
            
            <div className="flex flex-col gap-6 relative z-10">
              <div className="flex flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Grup WhatsApp</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Wajib bergabung untuk info terbaru.<br/>
                    <span className="text-sky-600 font-bold bg-sky-50 px-3 py-1 rounded-lg mt-2 inline-block text-sm border border-sky-100">
                      Klik Ikon Telepon Hijau ➔
                    </span>
                  </p>
                </div>
                <a
                  href="https://chat.whatsapp.com/Hch7kKhTn6WB8q9X6Llzvo?s=cl&p=a&ilr=4"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 flex items-center justify-center w-14 h-14 rounded-full bg-green-100 text-green-600 hover:scale-110 transition-transform duration-300 group/wa"
                >
                  <Phone size={24} fill="currentColor" className="transform group-hover/wa:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>

              <FormField
                control={form.control}
                name="joinedWaGroup"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center space-x-4 space-y-0 p-6 bg-slate-50/50 rounded-2xl border border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors">
                    <FormControl>
                      <Checkbox
                        id="joinedWaGroup"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="w-7 h-7 rounded-lg border-2 border-slate-300 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500 data-[state=checked]:text-white transition-all"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none flex-1">
                      <FormLabel htmlFor="joinedWaGroup" className="text-base font-bold cursor-pointer text-slate-700">
                        Saya sudah bergabung ke grup WA
                      </FormLabel>
                    </div>
                  </FormItem>
                )}
              />
              {form.formState.errors.joinedWaGroup && (
                <p className="text-sm font-medium text-red-500 ml-1">{form.formState.errors.joinedWaGroup.message}</p>
              )}
            </div>
          </motion.div>

          {/* Section 3: Instagram */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="group p-8 md:p-10 bg-white border border-slate-100/80 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-shadow duration-500 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-bl-[100px] -z-0 opacity-50" />
            
            <div className="flex flex-col gap-6 relative z-10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Follow Instagram</h3>
                  <p className="text-slate-500 font-medium">Syarat wajib pendaftaran vol.1</p>
                </div>
                <a
                  href="https://www.instagram.com/sevenverse_vol.1?igsh=MWthMW4wMnBzMm04OQ=="
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 font-bold bg-sky-100 text-sky-600 px-6 py-3 rounded-full hover:bg-sky-200 hover:scale-105 transition-all duration-300"
                >
                  @sevenverse_vol.1
                </a>
              </div>

              <FormField
                control={form.control}
                name="followedInstagram"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center space-x-4 space-y-0 p-6 bg-slate-50/50 rounded-2xl border border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors">
                    <FormControl>
                      <Checkbox
                        id="followedInstagram"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="w-7 h-7 rounded-lg border-2 border-slate-300 data-[state=checked]:bg-sky-500 data-[state=checked]:border-sky-500 data-[state=checked]:text-white transition-all"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none flex-1">
                      <FormLabel htmlFor="followedInstagram" className="text-base font-bold cursor-pointer text-slate-700">
                        Saya sudah follow akun tersebut
                      </FormLabel>
                    </div>
                  </FormItem>
                )}
              />
              {form.formState.errors.followedInstagram && (
                <p className="text-sm font-medium text-red-500 ml-1">{form.formState.errors.followedInstagram.message}</p>
              )}

              <FormField
                control={form.control}
                name="proofScreenshot"
                render={({ field }) => (
                  <FormItem className="pt-4">
                    <FormLabel htmlFor="proofScreenshot" className="text-sm uppercase tracking-wider text-slate-500 font-bold ml-1 block mb-3">
                      Upload Bukti Screenshot <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <div className="relative group/upload">
                        <input
                          id="proofScreenshot"
                          type="file"
                          required
                          onChange={(e) => handleImageChange(e, field)}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        />
                        <div className={cn(
                          "relative overflow-hidden border-2 border-dashed rounded-3xl p-10 text-center transition-all flex flex-col items-center justify-center gap-4",
                          filePreview 
                            ? "border-sky-400 bg-sky-50/50" 
                            : "border-slate-200 bg-slate-50 group-hover/upload:border-sky-300 group-hover/upload:bg-sky-50/50"
                        )}>
                          
                          {/* Animated floating background blob */}
                          {!filePreview && (
                            <motion.div 
                              animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                              className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-sky-100/50 to-transparent rounded-full blur-3xl -z-10"
                            />
                          )}

                          {filePreview ? (
                            <motion.div 
                              initial={{ scale: 0.9, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className="relative w-full max-w-sm rounded-2xl overflow-hidden aspect-[4/3] shadow-lg shadow-black/10"
                            >
                              <img src={filePreview} alt="Preview" className="object-cover w-full h-full" />
                              <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover/upload:opacity-100 transition-opacity backdrop-blur-sm">
                                <span className="text-white font-bold flex items-center gap-3 bg-white/20 px-6 py-3 rounded-full">
                                  <UploadCloud size={20} /> Ganti File
                                </span>
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div 
                              whileHover={{ y: -5 }}
                              className="flex flex-col items-center"
                            >
                              <div className="p-5 sm:p-8 md:p-12 bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-slate-100/50 backdrop-blur-xl group-hover/upload:scale-110 transition-transform duration-300">
                                <ImageIcon size={32} strokeWidth={2} />
                              </div>
                              <p className="text-xl font-black text-slate-800">Klik atau seret gambar</p>
                              <p className="text-sm font-medium text-slate-500 mt-2">Format JPG, PNG, WEBP. Maks 5MB</p>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage className="ml-1" />
                  </FormItem>
                )}
              />
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="pt-4"
          >
            <MagneticButton className="w-full">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="relative w-full h-20 text-xl rounded-full bg-slate-900 text-white hover:bg-slate-800 shadow-2xl shadow-slate-900/20 font-black tracking-wide overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-4 h-6 w-6 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      Kirim Pendaftaran
                      <ArrowRight className="ml-4 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </>
                  )}
                </span>
                {!isSubmitting && (
                  <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                )}
              </Button>
            </MagneticButton>
          </motion.div>

        </form>
      </Form>
    </div>
  );
}
