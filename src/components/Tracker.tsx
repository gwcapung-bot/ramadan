/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Check, Plus, Minus, Calculator, Award, Star, RefreshCw, BookOpen, Heart, DollarSign } from "lucide-react";
import { DailyTracker, KhatamTarget } from "../types";

interface TrackerProps {
  ramadhanDay: number;
  setRamadhanDay: (day: number) => void;
}

const DEFAULT_TRACKER_DAY = (dayNum: number): DailyTracker => ({
  date: `day-${dayNum}`,
  puasa: true,
  sholatWajib: {
    subuh: false,
    dzuhur: false,
    ashar: false,
    maghrib: false,
    isya: false
  },
  tarawih: false,
  sedekah: false,
  tadarrus: 0
});

export default function Tracker({ ramadhanDay, setRamadhanDay }: TrackerProps) {
  // --- STATE FOR MUTABA'AH YAUMIYAH ---
  const [allTrackers, setAllTrackers] = useState<Record<number, DailyTracker>>(() => {
    const saved = localStorage.getItem("ramadana_mutabaah");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    const init: Record<number, DailyTracker> = {};
    for (let i = 1; i <= 30; i++) {
      init[i] = DEFAULT_TRACKER_DAY(i);
    }
    return init;
  });

  const currentTracker = allTrackers[ramadhanDay] || DEFAULT_TRACKER_DAY(ramadhanDay);

  // Save to LocalStorage whenever tracking changes
  useEffect(() => {
    localStorage.setItem("ramadana_mutabaah", JSON.stringify(allTrackers));
  }, [allTrackers]);

  const toggleCheck = (field: keyof Omit<DailyTracker, "sholatWajib" | "tadarrus" | "date">) => {
    setAllTrackers((prev) => ({
      ...prev,
      [ramadhanDay]: {
        ...prev[ramadhanDay],
        [field]: !prev[ramadhanDay][field]
      }
    }));
  };

  const toggleSholat = (prayer: keyof DailyTracker["sholatWajib"]) => {
    setAllTrackers((prev) => ({
      ...prev,
      [ramadhanDay]: {
        ...prev[ramadhanDay],
        sholatWajib: {
          ...prev[ramadhanDay].sholatWajib,
          [prayer]: !prev[ramadhanDay].sholatWajib[prayer]
        }
      }
    }));
  };

  const adjustTadarrus = (amount: number) => {
    setAllTrackers((prev) => {
      const currentVal = prev[ramadhanDay]?.tadarrus || 0;
      const newVal = Math.max(0, currentVal + amount);
      return {
        ...prev,
        [ramadhanDay]: {
          ...prev[ramadhanDay],
          tadarrus: newVal
        }
      };
    });
  };

  // Compute Daily Completion %
  // Total checkpoints: 9 (Puasa, 5 Sholat, Tarawih, Sedekah, Tadarrus > 0)
  const computeCompletionPercentage = (tracker: DailyTracker) => {
    let completed = 0;
    if (tracker.puasa) completed++;
    if (tracker.sholatWajib.subuh) completed++;
    if (tracker.sholatWajib.dzuhur) completed++;
    if (tracker.sholatWajib.ashar) completed++;
    if (tracker.sholatWajib.maghrib) completed++;
    if (tracker.sholatWajib.isya) completed++;
    if (tracker.tarawih) completed++;
    if (tracker.sedekah) completed++;
    if (tracker.tadarrus > 0) completed++;

    return Math.round((completed / 9) * 100);
  };

  const completionRate = computeCompletionPercentage(currentTracker);

  // --- STATE FOR KHATAM TRACKER ---
  const [khatamTarget, setKhatamTarget] = useState<KhatamTarget>(() => {
    const saved = localStorage.getItem("ramadana_khatam");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      targetDays: 30,
      versesPerDay: 208, // 6236 total verses in Quran / 30 days
      currentVerse: 0,
      startDate: new Date().toISOString().split("T")[0]
    };
  });

  useEffect(() => {
    localStorage.setItem("ramadana_khatam", JSON.stringify(khatamTarget));
  }, [khatamTarget]);

  const updateKhatamProgress = (verseCount: number) => {
    setKhatamTarget((prev) => {
      const updatedVerse = Math.min(6236, Math.max(0, verseCount));
      return {
        ...prev,
        currentVerse: updatedVerse
      };
    });
  };

  // --- STATE FOR ZAKAT CALCULATOR ---
  const [zakatTab, setZakatTab] = useState<"fitrah" | "maal">("fitrah");
  
  // Zakat Fitrah Inputs
  const [fitrahFamilyCount, setFitrahFamilyCount] = useState(1);
  const [fitrahRicePrice, setFitrahRicePrice] = useState(16000); // Rupiah per Kg

  // Zakat Maal Inputs
  const [maalGoldPrice, setMaalGoldPrice] = useState(1400000); // Rp / gram
  const [maalCashSavings, setMaalCashSavings] = useState(0);
  const [maalGoldJewelry, setMaalGoldJewelry] = useState(0);
  const [maalBusinessAssets, setMaalBusinessAssets] = useState(0);
  const [maalDebts, setMaalDebts] = useState(0);

  // Compute Zakat Fitrah
  const totalRiceFitrah = fitrahFamilyCount * 2.5; // 2.5 kg per person
  const totalCashFitrah = fitrahFamilyCount * 2.5 * fitrahRicePrice;

  // Compute Zakat Maal
  const totalWealthMaal = Math.max(
    0,
    maalCashSavings + maalGoldJewelry + maalBusinessAssets - maalDebts
  );
  const nisabValueMaal = 85 * maalGoldPrice; // Nisab is 85g gold
  const isEligibleMaal = totalWealthMaal >= nisabValueMaal;
  const totalZakatMaal = isEligibleMaal ? Math.round(totalWealthMaal * 0.025) : 0;

  return (
    <div className="space-y-6">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-bold text-emerald-950 dark:text-gold flex items-center gap-2 font-display">
          <Award className="text-gold animate-bounce" />
          Companion Tracker & Kalkulator Zakat
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Ukur konsistensi ibadah yaumiyah dan kelola kewajiban finansial syariah Anda.
        </p>
      </div>

      {/* TABS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: MUTABA'AH YAUMIYAH CHECKLIST (7/12) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-emerald-950/40 rounded-3xl p-6 border border-slate-100 dark:border-emerald-900/30 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] bg-gold/15 text-gold font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Mutaba'ah Yaumiyah
                </span>
                <h3 className="text-lg font-bold text-emerald-950 dark:text-white mt-2">
                  Amalan Ramadhan Hari ke-{ramadhanDay}
                </h3>
              </div>

              {/* Day Quick Selector Carousel */}
              <div className="flex gap-1">
                {[...Array(30)].map((_, i) => {
                  const dayNum = i + 1;
                  // check if this day has any completed items
                  const dayTracker = allTrackers[dayNum];
                  const hasDone = dayTracker && computeCompletionPercentage(dayTracker) > 0;
                  return (
                    <button
                      key={dayNum}
                      onClick={() => setRamadhanDay(dayNum)}
                      className={`w-7 h-7 text-xs font-semibold rounded-lg flex items-center justify-center shrink-0 transition ${
                        ramadhanDay === dayNum
                          ? "bg-emerald-800 text-white border border-gold/40 shadow-md font-bold"
                          : hasDone
                          ? "bg-gold/10 text-gold border border-gold/20 font-bold"
                          : "bg-gray-50 dark:bg-emerald-900/20 text-gray-500 hover:bg-gray-100"
                      }`}
                      style={{ display: Math.abs(ramadhanDay - dayNum) < 3 ? "flex" : "none" }}
                      id={`day-select-btn-${dayNum}`}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Circular Progress Gauge */}
            <div className="flex flex-col sm:flex-row items-center gap-6 bg-gold/5 rounded-2xl p-4 border border-gold/20 mb-6">
              <div className="relative w-20 h-20 shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    strokeWidth="6"
                    stroke="#E2E8F0"
                    className="dark:stroke-emerald-900/30"
                    fill="transparent"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    strokeWidth="6"
                    stroke="#D4AF37"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={2 * Math.PI * 34 * (1 - completionRate / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-gold font-mono">{completionRate}%</span>
                </div>
              </div>
              <div className="text-center sm:text-left">
                <h4 className="text-sm font-bold text-emerald-950 dark:text-gold">
                  {completionRate === 100
                    ? "Masya Allah, Sempurna!"
                    : completionRate >= 60
                    ? "Pertahankan Konsistensimu!"
                    : "Lengkapi amalanmu hari ini"}
                </h4>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                  Amalan harian melatih disiplin spiritual Anda. Semakin banyak yang dicentang, semakin tebal ketakwaan.
                </p>
              </div>
            </div>

            {/* Checklists */}
            <div className="space-y-3">
              {/* Puasa */}
              <button
                onClick={() => toggleCheck("puasa")}
                className={`w-full flex justify-between items-center p-3 rounded-xl border transition text-left focus:outline-none ${
                  currentTracker.puasa
                    ? "bg-emerald-50/50 border-emerald-200 text-emerald-950"
                    : "bg-white border-gray-100 text-gray-500 hover:bg-gray-50"
                }`}
                id="check-puasa-btn"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                    currentTracker.puasa ? "bg-emerald-700 border-emerald-700 text-white" : "border-gray-300"
                  }`}>
                    {currentTracker.puasa && <Check size={14} />}
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Puasa Ramadhan</p>
                    <p className="text-[10px] text-gray-400">Kewajiban utama rukun Islam keempat</p>
                  </div>
                </div>
                <span className="text-lg">🥣</span>
              </button>

              {/* Sholat Wajib 5 Waktu */}
              <div className="bg-white border border-gray-100 rounded-xl p-3 space-y-2">
                <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                  <p className="text-xs font-semibold text-gray-800">Sholat Fardhu 5 Waktu</p>
                  <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-bold">
                    {Object.values(currentTracker.sholatWajib).filter(Boolean).length}/5 Waktu
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {(["subuh", "dzuhur", "ashar", "maghrib", "isya"] as const).map((prayer) => {
                    const isChecked = currentTracker.sholatWajib[prayer];
                    return (
                      <button
                        key={prayer}
                        onClick={() => toggleSholat(prayer)}
                        className={`py-2 rounded-lg text-center flex flex-col items-center justify-center transition border ${
                          isChecked
                            ? "bg-emerald-800 border-emerald-800 text-white font-semibold"
                            : "bg-gray-50 border-gray-150 text-gray-500 hover:bg-gray-100"
                        }`}
                        id={`check-prayer-btn-${prayer}`}
                      >
                        <span className="text-[10px] capitalize">{prayer}</span>
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center mt-1.5 ${
                          isChecked ? "bg-white text-emerald-800 border-white" : "border-gray-300"
                        }`}>
                          {isChecked && <Check size={10} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sholat Tarawih */}
              <button
                onClick={() => toggleCheck("tarawih")}
                className={`w-full flex justify-between items-center p-3 rounded-xl border transition text-left focus:outline-none ${
                  currentTracker.tarawih
                    ? "bg-emerald-50/50 border-emerald-200 text-emerald-950"
                    : "bg-white border-gray-100 text-gray-500 hover:bg-gray-50"
                }`}
                id="check-tarawih-btn"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                    currentTracker.tarawih ? "bg-emerald-700 border-emerald-700 text-white" : "border-gray-300"
                  }`}>
                    {currentTracker.tarawih && <Check size={14} />}
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Sholat Qiyam / Tarawih</p>
                    <p className="text-[10px] text-gray-400">Sholat malam berjamaah penghapus dosa lalu</p>
                  </div>
                </div>
                <span className="text-lg">🕌</span>
              </button>

              {/* Sedekah */}
              <button
                onClick={() => toggleCheck("sedekah")}
                className={`w-full flex justify-between items-center p-3 rounded-xl border transition text-left focus:outline-none ${
                  currentTracker.sedekah
                    ? "bg-emerald-50/50 border-emerald-200 text-emerald-950"
                    : "bg-white border-gray-100 text-gray-500 hover:bg-gray-50"
                }`}
                id="check-sedekah-btn"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                    currentTracker.sedekah ? "bg-emerald-700 border-emerald-700 text-white" : "border-gray-300"
                  }`}>
                    {currentTracker.sedekah && <Check size={14} />}
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Sedekah Harian / Berbagi Takjil</p>
                    <p className="text-[10px] text-gray-400">Merajut berkah melalui kepedulian sesama</p>
                  </div>
                </div>
                <span className="text-lg">🪙</span>
              </button>

              {/* Tadarrus Al-Quran */}
              <div className="bg-white border border-gray-100 rounded-xl p-3 flex justify-between items-center">
                <div>
                  <p className="text-xs font-semibold text-gray-800">Tadarrus Al-Quran</p>
                  <p className="text-[10px] text-gray-400">Jumlah ayat dibaca hari ini</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => adjustTadarrus(-5)}
                    className="p-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 rounded-lg transition"
                    id="tadarrus-minus-btn"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-bold text-emerald-900 font-mono w-10 text-center">
                    {currentTracker.tadarrus} <span className="text-[10px] text-gray-400 font-normal">Ayat</span>
                  </span>
                  <button
                    onClick={() => adjustTadarrus(5)}
                    className="p-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 rounded-lg transition"
                    id="tadarrus-plus-btn"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: KHATAM & ZAKAT CALCULATORS (5/12) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* A. KHATAM AL-QURAN TARGET TRACKER */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Khatam Planner
            </span>
            <h3 className="text-lg font-bold text-emerald-950 mt-1 flex items-center gap-1.5">
              <BookOpen size={18} className="text-amber-500" />
              Target Khatam Al-Quran
            </h3>
            <p className="text-[11px] text-gray-500">
              Lacak target tadarrus Anda hingga khatam 30 Juz (6,236 ayat).
            </p>

            <div className="bg-amber-50 rounded-2xl p-4 mt-4 border border-amber-100 space-y-3">
              <div className="flex justify-between text-xs text-amber-900">
                <span>Progress saat ini:</span>
                <span className="font-bold">{khatamTarget.currentVerse} / 6236 Ayat</span>
              </div>
              <div className="w-full bg-gray-200/60 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.round((khatamTarget.currentVerse / 6236) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-amber-800">
                <span>Sisa: {6236 - khatamTarget.currentVerse} ayat</span>
                <span className="font-bold">
                  {Math.round((khatamTarget.currentVerse / 6236) * 100)}% Selesai
                </span>
              </div>
            </div>

            {/* Quick adjust verse slider or buttons */}
            <div className="mt-4 space-y-3">
              <label className="text-xs font-semibold text-gray-700 block">
                Sesuaikan Progress Juz/Ayat:
              </label>
              <input
                type="range"
                min="0"
                max="6236"
                step="10"
                value={khatamTarget.currentVerse}
                onChange={(e) => updateKhatamProgress(Number(e.target.value))}
                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-emerald-800 focus:outline-none"
              />
              <div className="flex gap-2">
                {[+10, +50, +200].map((num) => (
                  <button
                    key={num}
                    onClick={() => updateKhatamProgress(khatamTarget.currentVerse + num)}
                    className="flex-1 text-[10px] bg-emerald-50 hover:bg-emerald-100 font-bold py-1.5 rounded-lg border border-emerald-100 text-emerald-800 transition"
                  >
                    +{num} Ayat
                  </button>
                ))}
                <button
                  onClick={() => updateKhatamProgress(0)}
                  className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg transition"
                  title="Reset Progress"
                >
                  <RefreshCw size={14} />
                </button>
              </div>

              {/* Recommended Daily Quota */}
              <div className="text-[10px] text-gray-500 bg-gray-50 rounded-xl p-3 flex justify-between items-center">
                <span>Rekomendasi bacaan per hari:</span>
                <span className="font-mono font-bold text-emerald-800">
                  {Math.ceil((6236 - khatamTarget.currentVerse) / Math.max(1, 30 - ramadhanDay + 1))} Ayat / hari
                </span>
              </div>
            </div>
          </div>

          {/* B. SHARIAH ZAKAT CALCULATOR */}
          <div className="bg-white dark:bg-emerald-950/40 rounded-3xl p-6 border border-slate-100 dark:border-emerald-900/30 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-bold text-emerald-950 dark:text-gold flex items-center gap-1.5 font-display">
                <Calculator size={18} className="text-gold" />
                Kalkulator Zakat Ramadhan
              </h3>
            </div>
            
            {/* Inner Tabs */}
            <div className="grid grid-cols-2 gap-2 bg-gray-50 dark:bg-emerald-900/20 p-1 rounded-xl mb-4 border border-gray-100 dark:border-emerald-800/20">
              <button
                onClick={() => setZakatTab("fitrah")}
                className={`py-2 text-xs font-semibold rounded-lg transition ${
                  zakatTab === "fitrah"
                    ? "bg-emerald-800 border border-gold/20 text-white shadow-md font-bold"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-200"
                }`}
                id="tab-zakat-fitrah-btn"
              >
                Zakat Fitrah
              </button>
              <button
                onClick={() => setZakatTab("maal")}
                className={`py-2 text-xs font-semibold rounded-lg transition ${
                  zakatTab === "maal"
                    ? "bg-emerald-800 border border-gold/20 text-white shadow-md font-bold"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-200"
                }`}
                id="tab-zakat-maal-btn"
              >
                Zakat Maal
              </button>
            </div>

            {/* ZAKAT FITRAH VIEW */}
            {zakatTab === "fitrah" ? (
              <div className="space-y-4">
                <p className="text-[11px] text-gray-500">
                  Zakat Fitrah wajib dikeluarkan bagi setiap muslim sebelum pelaksanaan sholat Idul Fitri sebesar 2.5 kg atau 3.5 liter beras per jiwa.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Jumlah Anggota Keluarga (Jiwa):
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setFitrahFamilyCount(Math.max(1, fitrahFamilyCount - 1))}
                        className="p-2 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100"
                        id="fitrah-family-minus-btn"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-bold text-gray-800 font-mono w-12 text-center">
                        {fitrahFamilyCount} Orang
                      </span>
                      <button
                        onClick={() => setFitrahFamilyCount(fitrahFamilyCount + 1)}
                        className="p-2 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100"
                        id="fitrah-family-plus-btn"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Harga Beras Konsumsi Rata-rata (per kg):
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs text-gray-400 font-bold">Rp</span>
                      <input
                        type="number"
                        className="w-full text-xs pl-8 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono font-bold"
                        value={fitrahRicePrice}
                        onChange={(e) => setFitrahRicePrice(Number(e.target.value))}
                        id="fitrah-rice-price-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Calculation Result */}
                <div className="bg-gold/10 border border-gold/30 rounded-2xl p-4 text-center mt-4">
                  <p className="text-[10px] text-gray-400 dark:text-emerald-200 uppercase font-bold tracking-wider">
                    Total Zakat Fitrah Wajib Dibayarkan
                  </p>
                  <h4 className="text-xl font-black text-emerald-900 dark:text-gold mt-1">
                    Rp {totalCashFitrah.toLocaleString("id-ID")}
                  </h4>
                  <p className="text-[10px] text-emerald-800 dark:text-emerald-300 font-medium mt-1">
                    Atau Beras: <span className="font-bold text-gold">{totalRiceFitrah} kg</span> ({fitrahFamilyCount} x 2.5kg)
                  </p>
                </div>
              </div>
            ) : (
              /* ZAKAT MAAL VIEW */
              <div className="space-y-4">
                <p className="text-[11px] text-gray-500">
                  Zakat Maal (harta) dikenakan atas kekayaan yang dimiliki minimal 1 tahun (haul) dengan nisab setara harga 85 gram emas murni. Tarif zakat: 2.5%.
                </p>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-semibold text-gray-600 block mb-0.5">
                        Harga Emas Saat Ini / Gram:
                      </label>
                      <div className="relative">
                        <span className="absolute left-2.5 top-2 text-[10px] text-gray-400 font-bold">Rp</span>
                        <input
                          type="number"
                          className="w-full text-[11px] pl-7 pr-2 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500 font-mono"
                          value={maalGoldPrice}
                          onChange={(e) => setMaalGoldPrice(Number(e.target.value))}
                          id="maal-gold-price-input"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-gray-600 dark:text-gray-400 block mb-0.5">
                        Nisab Maal (85g Emas):
                      </label>
                      <div className="w-full text-[11px] py-1.5 px-3 bg-gold/15 text-gold border border-gold/30 rounded-lg font-mono font-bold">
                        Rp {nisabValueMaal.toLocaleString("id-ID")}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-gray-600 block mb-0.5">
                      Uang Tunai, Tabungan & Rekening Bank:
                    </label>
                    <div className="relative">
                      <span className="absolute left-2.5 top-2 text-[10px] text-gray-400">Rp</span>
                      <input
                        type="number"
                        className="w-full text-[11px] pl-7 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500 font-mono"
                        placeholder="Masukkan tabungan..."
                        value={maalCashSavings || ""}
                        onChange={(e) => setMaalCashSavings(Number(e.target.value))}
                        id="maal-cash-savings-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-gray-600 block mb-0.5">
                      Logam Mulia / Emas Simpanan (Nilai Rupiah):
                    </label>
                    <div className="relative">
                      <span className="absolute left-2.5 top-2 text-[10px] text-gray-400">Rp</span>
                      <input
                        type="number"
                        className="w-full text-[11px] pl-7 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500 font-mono"
                        placeholder="Masukkan nilai emas..."
                        value={maalGoldJewelry || ""}
                        onChange={(e) => setMaalGoldJewelry(Number(e.target.value))}
                        id="maal-gold-jewelry-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-gray-600 block mb-0.5">
                      Aset Bisnis / Dagang / Investasi Saham:
                    </label>
                    <div className="relative">
                      <span className="absolute left-2.5 top-2 text-[10px] text-gray-400">Rp</span>
                      <input
                        type="number"
                        className="w-full text-[11px] pl-7 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500 font-mono"
                        placeholder="Masukkan nilai aset..."
                        value={maalBusinessAssets || ""}
                        onChange={(e) => setMaalBusinessAssets(Number(e.target.value))}
                        id="maal-business-assets-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-gray-600 block mb-0.5">
                      Utang / Kewajiban Jatuh Tempo (Mengurangi):
                    </label>
                    <div className="relative">
                      <span className="absolute left-2.5 top-2 text-[10px] text-gray-400">Rp</span>
                      <input
                        type="number"
                        className="w-full text-[11px] pl-7 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-emerald-500 font-mono text-red-700"
                        placeholder="Masukkan utang..."
                        value={maalDebts || ""}
                        onChange={(e) => setMaalDebts(Number(e.target.value))}
                        id="maal-debts-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Calculation Result */}
                <div className={`border rounded-2xl p-4 text-center mt-4 transition ${
                  isEligibleMaal
                    ? "bg-gold/10 border-gold/30"
                    : "bg-gray-50 dark:bg-emerald-950/20 border-gray-200 dark:border-emerald-900/20"
                }`}>
                  <p className="text-[9px] text-gray-400 dark:text-emerald-300 uppercase font-bold tracking-wider">
                    Total Harta Terhitung: Rp {totalWealthMaal.toLocaleString("id-ID")}
                  </p>
                  
                  {isEligibleMaal ? (
                    <>
                      <span className="text-[10px] font-semibold text-red-800 bg-gold border border-gold/30 px-2 py-0.5 rounded-full inline-block mt-1">
                        WAJIB ZAKAT MAAL (Harta &gt; Nisab)
                      </span>
                      <h4 className="text-xl font-black text-emerald-900 dark:text-gold mt-2">
                        Rp {totalZakatMaal.toLocaleString("id-ID")}
                      </h4>
                      <p className="text-[8px] text-gray-400 dark:text-emerald-200 mt-0.5">Dihitung otomatis: 2.5% dari harta bersih</p>
                    </>
                  ) : (
                    <>
                      <span className="text-[10px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100 dark:border-emerald-800/40 px-2 py-0.5 rounded-full inline-block mt-1">
                        BELUM WAJIB ZAKAT (Harta &lt; Nisab)
                      </span>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-2 font-medium">
                        Kekayaan bersih Anda belum melampaui batas nisab Rp {nisabValueMaal.toLocaleString("id-ID")}. Mari perbanyak Sedekah sunnah!
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
