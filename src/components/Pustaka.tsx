/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Search, Filter, Sparkles, RefreshCw, Share2, Clipboard, Check, Star } from "lucide-react";
import { SUPPLICATIONS, KULTUM_30_DAYS } from "../data/mockData";

export default function Pustaka() {
  const [activeTab, setActiveTab] = useState<"doa" | "tasbih" | "kultum">("doa");

  // --- STATE FOR DOA ---
  const [doaSearch, setDoaSearch] = useState("");
  const [selectedDoaCategory, setSelectedDoaCategory] = useState<string>("Semua");

  const doaCategories = ["Semua", "Ramadhan", "Dzikir", "Harian"];
  const filteredDoas = SUPPLICATIONS.filter((doa) => {
    const matchesCategory = selectedDoaCategory === "Semua" || doa.category === selectedDoaCategory;
    const matchesSearch =
      doa.title.toLowerCase().includes(doaSearch.toLowerCase()) ||
      doa.translation.toLowerCase().includes(doaSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- STATE FOR TASBIH DIGITAL ---
  const [tasbihPhrase, setTasbihPhrase] = useState("Subhanallah");
  const [tasbihCount, setTasbihCount] = useState(0);
  const [tasbihTotalLaps, setTasbihTotalLaps] = useState(0);

  const PHRASES = [
    { name: "Subhanallah", arabic: "سُبْحَانَ اللَّهِ", translation: "Maha Suci Allah" },
    { name: "Alhamdulillah", arabic: "الْحَمْدُ لِلَّهِ", translation: "Segala Puji Bagi Allah" },
    { name: "Allahu Akbar", arabic: "اللَّهُ أَكْبَرُ", translation: "Allah Maha Besar" },
    { name: "Astaghfirullah", arabic: "أَسْتَغْفِرُ اللَّهَ", translation: "Aku memohon ampun kepada Allah" }
  ];

  const handleTasbihTap = () => {
    setTasbihCount((prev) => {
      const next = prev + 1;
      if (next === 33) {
        setTasbihTotalLaps((laps) => laps + 1);
        // Alert briefly or pulse
      } else if (next === 100) {
        setTasbihTotalLaps((laps) => laps + 1);
      }
      return next;
    });
  };

  const resetTasbih = () => {
    setTasbihCount(0);
    setTasbihTotalLaps(0);
  };

  const activePhraseDetails = PHRASES.find((p) => p.name === tasbihPhrase) || PHRASES[0];

  // --- STATE FOR KULTUM ---
  const [kultumSearch, setKaltumSearch] = useState("");
  const [selectedKultumDay, setSelectedKultumDay] = useState(1);
  const [copiedKultumDay, setCopiedKultumDay] = useState<number | null>(null);

  const activeKultum = KULTUM_30_DAYS.find((k) => k.day === selectedKultumDay) || KULTUM_30_DAYS[0];

  const handleCopyKultum = (content: string, day: number) => {
    navigator.clipboard.writeText(content);
    setCopiedKultumDay(day);
    setTimeout(() => setCopiedKultumDay(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-emerald-950 dark:text-gold flex items-center gap-2 font-display">
            <BookOpen className="text-gold" />
            Pustaka Islami & Tasbih Digital
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Kumpulan doa, counter dzikir interaktif, dan kultum penyejuk hati selama 30 hari.
          </p>
        </div>

        {/* INNER PAGE SWITCHER */}
        <div className="grid grid-cols-3 gap-1 bg-gray-50 dark:bg-emerald-900/20 p-1 rounded-2xl border border-gray-100 dark:border-emerald-800/20 w-full sm:w-auto">
          {[
            { id: "doa", label: "Doa & Dzikir" },
            { id: "tasbih", label: "Tasbih Digital" },
            { id: "kultum", label: "Kultum 30 Hari" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-2 px-3.5 text-xs font-bold rounded-xl transition whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-emerald-800 border border-gold/20 text-white shadow-md font-bold"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-950 dark:hover:text-white"
              }`}
              id={`tab-pustaka-${tab.id}-btn`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* RENDER ACTIVE TAB */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {/* TAB 1: DOA & SUPPLICATIONS */}
          {activeTab === "doa" && (
            <div className="space-y-4">
              {/* Filter and Search Row */}
              <div className="bg-white dark:bg-emerald-950/40 rounded-3xl p-5 border border-slate-100 dark:border-emerald-900/30 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-3.5 text-gray-400" size={16} />
                    <input
                      type="text"
                      placeholder="Cari doa buka puasa, istighfar, doa lailatul qadar..."
                      className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-emerald-900/10 border border-gray-200 dark:border-emerald-900/30 rounded-xl text-xs focus:outline-none text-gray-900 dark:text-gray-100 focus:ring-1 focus:ring-gold"
                      value={doaSearch}
                      onChange={(e) => setDoaSearch(e.target.value)}
                      id="search-doa-input"
                    />
                  </div>

                  <div className="flex gap-1 overflow-x-auto">
                    {doaCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedDoaCategory(cat)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold transition border shrink-0 ${
                          selectedDoaCategory === cat
                            ? "bg-emerald-800 border-emerald-800 text-white font-bold"
                            : "bg-white dark:bg-emerald-900/10 border-gray-100 dark:border-emerald-900/20 text-gray-500 dark:text-gray-400 hover:bg-gray-50 hover:border-gray-200"
                        }`}
                        id={`doa-category-${cat.toLowerCase()}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Doa Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDoas.map((doa) => (
                  <div
                    key={doa.id}
                    className="bg-white dark:bg-emerald-950/40 rounded-3xl p-6 border border-gray-100 dark:border-emerald-900/20 shadow-sm space-y-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-emerald-900/30">
                        <span className="text-[10px] text-emerald-850 dark:text-gold bg-emerald-50 dark:bg-gold/10 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                          Kategori {doa.category}
                        </span>
                        <span className="text-lg">🕌</span>
                      </div>

                      <h4 className="text-sm font-bold text-gray-950 dark:text-white mt-3">{doa.title}</h4>

                      {/* Arabic script */}
                      <p
                        className="text-right text-xl font-semibold font-arabic leading-loose text-gray-950 dark:text-gray-100 py-4"
                        style={{ direction: "rtl" }}
                      >
                        {doa.arabic}
                      </p>

                      {/* Transliteration & translation */}
                      <div className="space-y-1.5 text-left border-t border-gray-100 dark:border-emerald-900/30 pt-3">
                        <p className="text-[11px] text-emerald-900 dark:text-emerald-300 italic leading-relaxed">
                          {doa.latin}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                          {doa.translation}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {filteredDoas.length === 0 && (
                  <div className="col-span-full text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200">
                    <p className="text-xs text-gray-500">Doa tidak ditemukan untuk pencarian Anda.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: TASBIH DIGITAL INTERACTIVE COUNTER */}
          {activeTab === "tasbih" && (
            <div className="max-w-md mx-auto bg-white dark:bg-emerald-950/40 rounded-3xl p-6 border border-gray-100 dark:border-emerald-900/20 shadow-sm space-y-6">
              <div className="text-center">
                <span className="text-[10px] bg-gold/15 text-gold border border-gold/30 font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
                  Dzikir Counter
                </span>
                <h3 className="text-lg font-bold text-emerald-950 dark:text-gold mt-1.5 font-display">Tasbih Digital</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Pilih lafadz dzikir Anda, ketuk tombol emas, dan hitung hingga lap 33/100 selesai.
                </p>
              </div>

              {/* Phrase Carousel selector */}
              <div className="grid grid-cols-2 gap-2">
                {PHRASES.map((p) => (
                  <button
                    key={p.name}
                    onClick={() => {
                      setTasbihPhrase(p.name);
                      setTasbihCount(0);
                    }}
                    className={`p-3 rounded-2xl border text-center transition flex flex-col justify-center items-center ${
                      tasbihPhrase === p.name
                        ? "bg-emerald-950/20 dark:bg-gold/10 border-gold/40 text-emerald-950 dark:text-gold font-bold"
                        : "bg-white dark:bg-emerald-900/10 border-gray-100 dark:border-emerald-900/15 hover:bg-gray-50 text-gray-600 dark:text-gray-300"
                    }`}
                    id={`tasbih-phrase-btn-${p.name.toLowerCase()}`}
                  >
                    <span className="text-xs font-bold">{p.name}</span>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{p.translation}</span>
                  </button>
                ))}
              </div>

              {/* Active display area */}
              <div className="bg-gray-50 dark:bg-emerald-900/10 rounded-2xl p-4 text-center border border-gray-100 dark:border-emerald-900/20">
                <p className="font-arabic text-xl text-emerald-900 dark:text-gold font-semibold mb-1">
                  {activePhraseDetails.arabic}
                </p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 italic font-mono">{activePhraseDetails.translation}</p>
              </div>

              {/* Digital counter numbers */}
              <div className="text-center relative">
                <div className="text-[10px] text-emerald-800 dark:text-gold font-mono tracking-widest uppercase block mb-1">
                  LAP {tasbihTotalLaps} &bull; TOTAL CLICKS
                </div>
                
                {/* Count Circle display */}
                <div className="w-40 h-40 rounded-full border-4 border-gold/20 bg-emerald-950 flex flex-col items-center justify-center mx-auto shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-full blur-lg pointer-events-none" />
                  
                  <span className="text-5xl font-black text-white font-mono tracking-tighter">
                    {tasbihCount.toString().padStart(2, "0")}
                  </span>
                  
                  <span className="text-[9px] text-gold font-bold mt-2">
                    {tasbihCount >= 33 ? "PUTARAN LENGKAP!" : "TAP EMAS DI BAWAH"}
                  </span>
                </div>
              </div>

              {/* Interactive tapping trigger */}
              <div className="flex gap-4 items-center">
                <button
                  onClick={resetTasbih}
                  className="p-3 bg-gray-50 dark:bg-emerald-900/10 border border-gray-100 dark:border-emerald-900/20 hover:bg-gray-100 dark:hover:bg-emerald-900/20 text-gray-500 dark:text-gray-400 rounded-2xl transition"
                  title="Reset Counter"
                  id="tasbih-reset-btn"
                >
                  <RefreshCw size={18} />
                </button>

                {/* BIG GOLD TAP BUTTON */}
                <button
                  onClick={handleTasbihTap}
                  className="flex-1 py-4 bg-gold hover:bg-gold/80 active:scale-95 transition text-emerald-950 font-extrabold rounded-2xl text-sm shadow-xl flex items-center justify-center gap-2 select-none focus:outline-none"
                  id="tasbih-tap-trigger-btn"
                >
                  <Sparkles size={16} />
                  <span>KETUK TASBIH (DZIKIR)</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: 30 KULTUM RAMADHAN DAILY */}
          {activeTab === "kultum" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Day sidebar scroll (4/12) */}
              <div className="lg:col-span-4 bg-white dark:bg-emerald-950/40 rounded-3xl p-5 border border-gray-100 dark:border-emerald-900/20 shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-emerald-950 dark:text-gold uppercase tracking-wide font-display">Pilih Hari Kultum</h3>
                
                <div className="grid grid-cols-5 gap-2 max-h-80 overflow-y-auto pr-1">
                  {[...Array(30)].map((_, i) => {
                    const dayNum = i + 1;
                    return (
                      <button
                        key={dayNum}
                        onClick={() => setSelectedKultumDay(dayNum)}
                        className={`py-2 text-xs font-bold rounded-xl transition ${
                          selectedKultumDay === dayNum
                            ? "bg-emerald-800 border border-gold/20 text-white shadow font-bold"
                            : "bg-gray-50 dark:bg-emerald-900/10 text-gray-600 dark:text-gray-400 hover:bg-gray-150 dark:hover:bg-emerald-900/25"
                        }`}
                        id={`kultum-day-btn-${dayNum}`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Kultum screen (8/12) */}
              <div className="lg:col-span-8 bg-white dark:bg-emerald-950/40 rounded-3xl p-6 border border-gray-100 dark:border-emerald-900/20 shadow-sm space-y-4">
                <div className="flex justify-between items-start border-b border-gray-100 dark:border-emerald-900/30 pb-4">
                  <div>
                    <span className="text-[9px] bg-gold/15 border border-gold/30 text-gold font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                      Ramadhan Hari ke-{activeKultum.day}
                    </span>
                    <h3 className="text-base font-bold text-emerald-950 dark:text-gold mt-1.5 font-display">{activeKultum.title}</h3>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">Oleh: {activeKultum.author}</p>
                  </div>

                  {/* Copy content button */}
                  <button
                    onClick={() => handleCopyKultum(`${activeKultum.title}\n\nSummary: ${activeKultum.summary}\n\nOleh: ${activeKultum.author}`, activeKultum.day)}
                    className={`p-2 rounded-xl border transition text-xs font-semibold flex items-center gap-1 ${
                      copiedKultumDay === activeKultum.day
                        ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-300 text-emerald-800 dark:text-gold"
                        : "bg-white dark:bg-emerald-900/10 border-gray-200 dark:border-emerald-900/30 text-gray-600 dark:text-gray-300 hover:bg-gray-50"
                    }`}
                    id="copy-kultum-btn"
                  >
                    {copiedKultumDay === activeKultum.day ? <Check size={14} /> : <Clipboard size={14} />}
                    <span>{copiedKultumDay === activeKultum.day ? "Tersalin!" : "Salin Kultum"}</span>
                  </button>
                </div>

                {/* Summary Box */}
                <div className="bg-gold/10 border border-gold/20 p-4 rounded-2xl">
                  <h4 className="text-xs font-bold text-gold flex items-center gap-1">
                    <Sparkles size={12} />
                    Ringkasan Kultum:
                  </h4>
                  <p className="text-xs text-emerald-950 dark:text-gray-200 leading-relaxed mt-1">{activeKultum.summary}</p>
                </div>

                {/* Full Article Content */}
                <div>
                  <h4 className="text-xs font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wide">Artikel Lengkap:</h4>
                  <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed mt-2 text-justify indent-8 space-y-2">
                    {activeKultum.content}
                  </p>
                </div>

                {/* Share mock buttons */}
                <div className="pt-4 border-t border-gray-100 dark:border-emerald-900/30 flex justify-between items-center text-[10px] text-gray-400">
                  <span>Bagikan berkah ilmu di bulan Ramadhan</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => alert("Mock Share: Link Kultum berhasil dibagikan ke WhatsApp!")}
                      className="px-2.5 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-850 dark:text-gold hover:bg-emerald-100 font-bold rounded-lg transition border border-emerald-850/10"
                      id="share-kultum-wa"
                    >
                      WhatsApp
                    </button>
                    <button
                      onClick={() => alert("Mock Share: Kultum berhasil dibagikan ke Telegram!")}
                      className="px-2.5 py-1.5 bg-gray-55 dark:bg-emerald-900/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200 font-bold rounded-lg transition"
                      id="share-kultum-tg"
                    >
                      Telegram
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
