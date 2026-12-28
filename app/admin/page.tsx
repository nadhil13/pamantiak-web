"use client";

import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { collection, onSnapshot, doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useSettings, AppSettings } from "@/hooks/use-settings";
import { Users, MapPin, Calendar, CheckCircle2, Image as ImageIcon, Search, LogOut, Plus, Trash2, FileText, FileSpreadsheet } from "lucide-react";
import gsap from "gsap";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

interface Registration {
  id: string;
  fullName: string;
  angkatan: string;
  whatsappNumber: string;
  joinedWaGroup: boolean;
  followedInstagram: boolean;
  proofImageUrl: string;
  createdAt: any;
}

export default function AdminDashboard() {
  const { settings, loading: settingsLoading } = useSettings();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loadingRegs, setLoadingRegs] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [editSettings, setEditSettings] = useState<AppSettings | null>(null);

  useEffect(() => {
    if (settings && !settingsLoading && !editSettings) {
      setEditSettings(settings);
    }
  }, [settings, settingsLoading]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "registrations"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Registration[];
      setRegistrations(data);
      setLoadingRegs(false);
    }, (error) => {
      console.error("Error fetching registrations:", error);
      setLoadingRegs(false);
    });
    
    // GSAP Entry Animation
    const ctx = gsap.context(() => {
      gsap.from(".bento-item", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.2
      });
    });

    return () => {
      unsub();
      ctx.revert();
    };
  }, []);

  const handleLogout = () => signOut(auth);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editSettings) return;
    try {
      await setDoc(doc(db, "settings", "general"), editSettings);
      alert("Pengaturan berhasil disimpan!");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Gagal menyimpan pengaturan.");
    }
  };

  const exportToPDF = () => {
    const doc = new jsPDF('landscape');
    
    // Header styling
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(14, 165, 233); // Sky-500
    doc.text("LAPORAN DATA PESERTA PAMATIAK API VOL.1", 14, 20);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139); // Slate-500
    doc.text(`Tanggal Cetak: ${new Date().toLocaleString('id-ID')}`, 14, 28);
    doc.text(`Total Pendaftar: ${registrations.length} Orang`, 14, 34);

    const tableColumn = ["No", "Nama Lengkap", "Angkatan", "No WhatsApp", "Grup WA", "Instagram", "Waktu Daftar", "Link Bukti"];
    const tableRows = registrations.map((reg, index) => {
      let dateString = "-";
      if (reg.createdAt) {
        if (typeof reg.createdAt.toDate === 'function') {
          dateString = reg.createdAt.toDate().toLocaleString('id-ID');
        } else if (reg.createdAt.seconds) {
          dateString = new Date(reg.createdAt.seconds * 1000).toLocaleString('id-ID');
        } else {
          dateString = new Date(reg.createdAt).toLocaleString('id-ID');
        }
      }
      return [
        (index + 1).toString(),
        reg.fullName,
        reg.angkatan,
        reg.whatsappNumber,
        reg.joinedWaGroup ? "Ya" : "Belum",
        reg.followedInstagram ? "Ya" : "Belum",
        dateString,
        reg.proofImageUrl ? "Lihat Bukti" : "-"
      ];
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
      theme: 'grid',
      headStyles: { fillColor: [14, 165, 233], textColor: 255, fontStyle: 'bold' },
      styles: { fontSize: 9, cellPadding: 3 },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      didParseCell: (data: any) => {
        if (data.section === 'body' && data.column.index === 7) {
          if (data.cell.raw !== "-") {
            data.cell.styles.textColor = [14, 165, 233]; // Blue link color
          }
        }
      },
      didDrawCell: (data: any) => {
        if (data.section === 'body' && data.column.index === 7) {
          const reg = registrations[data.row.index];
          if (reg && reg.proofImageUrl) {
            doc.link(data.cell.x, data.cell.y, data.cell.width, data.cell.height, { url: reg.proofImageUrl });
          }
        }
      }
    });

    doc.save("Data_Peserta_Pamatiak.pdf");
  };

  const exportToExcel = () => {
    const excelData = registrations.map((reg, index) => {
      let dateString = "-";
      if (reg.createdAt) {
        if (typeof reg.createdAt.toDate === 'function') {
          dateString = reg.createdAt.toDate().toLocaleString('id-ID');
        } else if (reg.createdAt.seconds) {
          dateString = new Date(reg.createdAt.seconds * 1000).toLocaleString('id-ID');
        } else {
          dateString = new Date(reg.createdAt).toLocaleString('id-ID');
        }
      }
      return {
        "No": index + 1,
        "Nama Lengkap": reg.fullName,
        "Angkatan": reg.angkatan,
        "No WhatsApp": reg.whatsappNumber,
        "Masuk Grup WA?": reg.joinedWaGroup ? "Ya" : "Belum",
        "Follow IG?": reg.followedInstagram ? "Ya" : "Belum",
        "Waktu Daftar": dateString,
        "Link Bukti Transfer": reg.proofImageUrl ? "Lihat Bukti" : "-"
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    
    // Add clickable hyperlinks
    excelData.forEach((row, i) => {
      if (row["Link Bukti Transfer"] === "Lihat Bukti") {
        const cellRef = XLSX.utils.encode_cell({ r: i + 1, c: 7 }); // 8th column
        if (worksheet[cellRef]) {
          worksheet[cellRef].l = { Target: registrations[i].proofImageUrl };
        }
      }
    });
    
    // Auto-size columns
    const maxWidths = excelData.reduce((acc, row) => {
      Object.keys(row).forEach((key) => {
        const value = String((row as any)[key]);
        const width = Math.max(key.length, value.length);
        acc[key] = Math.max(acc[key] || 0, width);
      });
      return acc;
    }, {} as Record<string, number>);

    worksheet['!cols'] = Object.keys(maxWidths).map(key => ({
      wch: maxWidths[key] + 2 // Add padding
    }));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Peserta");
    
    XLSX.writeFile(workbook, "Data_Peserta_Pamatiak.xlsx");
  };

  const filteredRegs = registrations.filter(r => 
    r.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.angkatan.includes(searchTerm)
  );

  const countByAngkatan = (angkatan: string) => registrations.filter(r => r.angkatan === angkatan).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      {/* Header */}
      <header className="bento-item max-w-7xl mx-auto flex items-center justify-between mb-8 bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Admin <span className="text-sky-500">Panel</span></h1>
          <p className="text-sky-600/80 text-sm font-medium">Pemantauan & Pengaturan Real-time</p>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-100 hover:border-red-100 hover:bg-red-50 hover:text-red-500 rounded-xl font-bold text-sm transition-all text-slate-600 shadow-sm">
          <LogOut size={16} /> Keluar
        </button>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Bento: Stats (Col span 1) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bento-item bg-gradient-to-br from-sky-400 to-blue-500 text-white p-6 rounded-3xl shadow-xl shadow-sky-500/20 border border-sky-300">
            <h3 className="text-sky-100 font-bold uppercase tracking-widest text-xs mb-4">Total Pendaftar</h3>
            <div className="text-5xl font-black mb-6">{registrations.length} <span className="text-xl text-sky-100 font-medium">Orang</span></div>
            
            <div className="grid grid-cols-2 gap-4">
              {['23', '24', '25', '26'].map(a => (
                <div key={a} className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                  <p className="text-xs text-sky-100 font-bold mb-1">Angkatan {a}</p>
                  <p className="text-2xl font-bold">{countByAngkatan(a)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Settings Form */}
          <div className="bento-item bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
            <h3 className="text-slate-900 font-black text-lg mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-sky-500"/> Pengaturan Utama
            </h3>
            
            {editSettings ? (
              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Lokasi (Teks)</label>
                  <input 
                    type="text" 
                    value={editSettings.eventLocationName} 
                    onChange={e => setEditSettings({...editSettings, eventLocationName: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Link Embed Maps</label>
                  <input 
                    type="text" 
                    value={editSettings.eventLocationMapUrl} 
                    onChange={e => setEditSettings({...editSettings, eventLocationMapUrl: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tanggal</label>
                    <input 
                      type="text" 
                      value={editSettings.eventDate} 
                      onChange={e => setEditSettings({...editSettings, eventDate: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Deadline</label>
                    <input 
                      type="text" 
                      value={editSettings.registrationDeadline} 
                      onChange={e => setEditSettings({...editSettings, registrationDeadline: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                    />
                  </div>
                </div>
                
                {/* Contacts Editor */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-xs font-bold text-slate-500 uppercase">Kontak Person</label>
                    <button 
                      type="button" 
                      onClick={() => setEditSettings({...editSettings, contactPersons: [...editSettings.contactPersons, { id: Date.now().toString(), angkatan: "23", name: "", phone: "" }]})}
                      className="text-xs bg-sky-100 text-sky-600 px-2 py-1 rounded font-bold hover:bg-sky-200"
                    >
                      <Plus size={12} className="inline mr-1"/> Tambah
                    </button>
                  </div>
                  <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                    {editSettings.contactPersons.map((contact, index) => (
                      <div key={contact.id} className="flex gap-2 items-center bg-slate-50 p-2 rounded-xl border border-slate-100">
                        <select 
                          value={contact.angkatan}
                          onChange={e => {
                            const newContacts = [...editSettings.contactPersons];
                            newContacts[index].angkatan = e.target.value;
                            setEditSettings({...editSettings, contactPersons: newContacts});
                          }}
                          className="w-20 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs outline-none"
                        >
                          <option value="23">23</option><option value="24">24</option><option value="25">25</option><option value="26">26</option>
                        </select>
                        <input 
                          type="text" placeholder="Nama" value={contact.name}
                          onChange={e => {
                            const newContacts = [...editSettings.contactPersons];
                            newContacts[index].name = e.target.value;
                            setEditSettings({...editSettings, contactPersons: newContacts});
                          }}
                          className="flex-1 min-w-0 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs outline-none"
                        />
                        <input 
                          type="text" placeholder="No HP (628...)" value={contact.phone}
                          onChange={e => {
                            const newContacts = [...editSettings.contactPersons];
                            newContacts[index].phone = e.target.value;
                            setEditSettings({...editSettings, contactPersons: newContacts});
                          }}
                          className="flex-1 min-w-0 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs outline-none"
                        />
                        <button type="button" onClick={() => {
                          const newContacts = editSettings.contactPersons.filter((_, i) => i !== index);
                          setEditSettings({...editSettings, contactPersons: newContacts});
                        }} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Schedule Editor */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-xs font-bold text-slate-500 uppercase">Jadwal Acara</label>
                  </div>
                  <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                    {editSettings.schedule.map((item, index) => (
                      <div key={item.id} className="flex gap-2 items-center bg-slate-50 p-2 rounded-xl border border-slate-100">
                        <input 
                          type="text" placeholder="Waktu (08:00)" value={item.time}
                          onChange={e => {
                            const newSched = [...editSettings.schedule];
                            newSched[index].time = e.target.value;
                            setEditSettings({...editSettings, schedule: newSched});
                          }}
                          className="w-24 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs outline-none"
                        />
                        <input 
                          type="text" placeholder="Kegiatan" value={item.title}
                          onChange={e => {
                            const newSched = [...editSettings.schedule];
                            newSched[index].title = e.target.value;
                            setEditSettings({...editSettings, schedule: newSched});
                          }}
                          className="flex-1 min-w-0 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold shadow-md shadow-sky-500/20 transition-all mt-4">
                  Simpan Perubahan
                </button>
              </form>
            ) : (
              <p className="text-sm text-slate-500">Memuat pengaturan...</p>
            )}
          </div>
        </div>

        {/* Bento: Table (Col span 2) */}
        <div className="bento-item lg:col-span-2 bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col min-h-[500px]">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="text-slate-900 font-black text-xl flex items-center gap-2">
              <Users size={24} className="text-sky-500" /> Data Peserta Masuk
            </h3>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Cari nama atau angkatan..." 
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-sky-50/50 border border-sky-100 rounded-xl text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                />
              </div>
              <button onClick={exportToPDF} className="flex items-center justify-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-500 hover:text-white hover:border-rose-500 rounded-xl font-bold text-sm transition-all shadow-sm w-full sm:w-auto">
                <FileText size={16} /> PDF
              </button>
              <button onClick={exportToExcel} className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 rounded-xl font-bold text-sm transition-all shadow-sm w-full sm:w-auto">
                <FileSpreadsheet size={16} /> Excel
              </button>
            </div>
          </div>
          
          <div className="flex-1 w-full overflow-x-auto p-0 rounded-b-3xl">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">Nama</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">Agt</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200">Kontak</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200 text-center">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200 text-center">Bukti</th>
                </tr>
              </thead>
              <tbody>
                {loadingRegs ? (
                  <tr><td colSpan={5} className="text-center py-12 text-slate-400">Memuat data secara realtime...</td></tr>
                ) : filteredRegs.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-12 text-slate-400">Belum ada data pendaftar.</td></tr>
                ) : (
                  filteredRegs.map((reg) => (
                    <tr key={reg.id} className="hover:bg-slate-50 border-b border-slate-100 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-900">{reg.fullName}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 font-bold rounded-lg text-xs">
                          {reg.angkatan}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <a 
                          href={`https://wa.me/${reg.whatsappNumber.startsWith('0') ? '62' + reg.whatsappNumber.slice(1) : reg.whatsappNumber}`} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-sm font-medium text-slate-600 hover:text-sky-500 flex items-center gap-1"
                        >
                          {reg.whatsappNumber}
                        </a>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          {reg.joinedWaGroup ? (
                            <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center" title="Join Grup WA">
                              <CheckCircle2 size={16} />
                            </div>
                          ) : null}
                          {reg.followedInstagram ? (
                            <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center" title="Follow IG">
                              <CheckCircle2 size={16} />
                            </div>
                          ) : null}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {reg.proofImageUrl ? (
                          <a href={reg.proofImageUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-8 h-8 bg-slate-100 text-slate-500 hover:bg-sky-500 hover:text-white rounded-lg transition-colors">
                            <ImageIcon size={14} />
                          </a>
                        ) : (
                          <span className="text-xs text-slate-400">-</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}
