/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Clock, Calendar, Download, Eye, Sparkles, ChevronRight, Share2 } from "lucide-react";
import { CityLocation, PrayerTime } from "../types";
import { CITIES } from "../data/mockData";
import { getPrayerTimesForDay, generate30DaysImsakiyah, exportImsakiyahToPDF } from "../utils/prayerTimes";

interface DashboardProps {
  selectedCity: CityLocation;
  setSelectedCity: (city: CityLocation) => void;
  ramadhanDay: number;
  setRamadhanDay: (day: number) => void;
}

export default function Dashboard({
  selectedCity,
  setSelectedCity,
  ramadhanDay,
  setRamadhanDay
}: DashboardProps) {
  const [time, setTime] = useState(new Date());
  const [currentPrayerSchedule, setCurrentPrayerSchedule] = useState<PrayerTime>(
    getPrayerTimesForDay(selectedCity.id, ramadhanDay)
  );
  const [showImsakiyahModal, setShowImsakiyahModal] = useState(false);
  const [searchCity, setSearchCity] = useState("");
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [countdownStr, setCountdownStr] = useState("");
  const [nextPrayerName, setNextPrayerName] = useState("");

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Update prayer times when city or Ramadhan day changes
  useEffect(() => {
    setCurrentPrayerSchedule(getPrayerTimesForDay(selectedCity.id, ramadhanDay));
  }, [selectedCity, ramadhanDay]);

  // Compute countdown to the next prayer
  useEffect(() => {
    const computeCountdown = () => {
      const hours = time.getHours();
      const minutes = time.getMinutes();
      const seconds = time.getSeconds();
      const currentSeconds = hours * 3600 + minutes * 60 + seconds;

      const schedule = currentPrayerSchedule;
      const parseTimeToSeconds = (tStr: string) => {
        const [h, m] = tStr.split(":").map(Number);
        return h * 3600 + m * 60;
      };

      const prayerTimesInSeconds = [
        { name: "Imsak", secs: parseTimeToSeconds(schedule.imsak) },
        { name: "Subuh", secs: parseTimeToSeconds(schedule.subuh) },
        { name: "Syuruk", secs: parseTimeToSeconds(schedule.syuruk) },
        { name: "Dzuhur", secs: parseTimeToSeconds(schedule.dzuhur) },
        { name: "Ashar", secs: parseTimeToSeconds(schedule.ashar) },
        { name: "Maghrib (Buka)", secs: parseTimeToSeconds(schedule.maghrib) },
        { name: "Isya", secs: parseTimeToSeconds(schedule.isya) }
      ];

      // Sort prayers chronologically
      prayerTimesInSeconds.sort((a, b) => a.secs - b.secs);

      let nextPrayer = prayerTimesInSeconds.find((p) => p.secs > currentSeconds);
      let diffSeconds = 0;

      if (!nextPrayer) {
        // If past Isya, next prayer is Imsak tomorrow
        const tomorrowImsak = getPrayerTimesForDay(selectedCity.id, (ramadhanDay % 30) + 1).imsak;
        const tomorrowSecs = parseTimeToSeconds(tomorrowImsak) + 24 * 3600;
        diffSeconds = tomorrowSecs - currentSeconds;
        nextPrayer = { name: "Imsak (Besok)", secs: tomorrowSecs };
      } else {
        diffSeconds = nextPrayer.secs - currentSeconds;
      }

      setNextPrayerName(nextPrayer.name);

      const hDiff = Math.floor(diffSeconds / 3600);
      const mDiff = Math.floor((diffSeconds % 3600) / 60);
      const sDiff = diffSeconds % 60;

      setCountdownStr(
        `${hDiff.toString().padStart(2, "0")}:${mDiff
          .toString()
          .padStart(2, "0")}:${sDiff.toString().padStart(2, "0")}`
      );
    };

    computeCountdown();
    const timer = setInterval(computeCountdown, 1000);
    return () => clearInterval(timer);
  }, [time, currentPrayerSchedule, selectedCity, ramadhanDay]);

  // Handle GPS location mockup
  const handleGPSLocation = () => {
    // Select Bandung or Yogyakarta as a dynamic mock change
    const otherCities = CITIES.filter((c) => c.id !== selectedCity.id);
    if (otherCities.length > 0) {
      const randomCity = otherCities[Math.floor(Math.random() * otherCities.length)];
      setSelectedCity(randomCity);
      alert(`[GPS Mock] Lokasi berhasil terdeteksi! Mengubah lokasi ke: ${randomCity.name}, ${randomCity.province}`);
    }
  };

  const filteredCities = CITIES.filter((city) =>
    city.name.toLowerCase().includes(searchCity.toLowerCase())
  );

  const getActivePrayerClass = (prayerName: string, prayerTimeStr: string) => {
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const currentMins = hours * 60 + minutes;

    const [pHour, pMin] = prayerTimeStr.split(":").map(Number);
    const prayerMins = pHour * 60 + pMin;

    // Check if current time is within 30 minutes after this prayer
    if (currentMins >= prayerMins && currentMins < prayerMins + 30) {
      return "bg-gold/10 border-gold/40 text-emerald-950 dark:text-gold shadow-md ring-2 ring-gold/20";
    }
    return "bg-white dark:bg-emerald-950/40 border border-slate-100 dark:border-emerald-900/40 text-gray-800 dark:text-gray-200 hover:border-gold/30 shadow-sm";
  };

  // 30 Days schedule for the modal lookup
  const imsakiyah30Days = generate30DaysImsakiyah(selectedCity.id, selectedCity.name);

  return (
    <div className="space-y-6">
      {/* 1. TOP HEADER & GPS SEARCH */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-950 to-emerald-900 rounded-3xl p-6 text-white shadow-xl border border-gold/20">
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-gold/15 to-transparent rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-emerald-800/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 z-10 relative">
          <div>
            <div className="flex items-center gap-2 text-gold font-semibold text-xs tracking-wider uppercase">
              <Sparkles size={14} />
              <span>Sambut Ramadhan 1447 H</span>
            </div>
            <h1 className="text-3xl font-black tracking-widest mt-1 text-gold font-display">
              RAMADANA
            </h1>
            <p className="text-white/70 text-[10px] uppercase tracking-[0.2em] mt-0.5">
              Digital Companion & Curated Islamic Marketplace
            </p>
          </div>

          {/* Location Selector */}
          <div className="relative w-full md:w-64">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-xl p-2 border border-white/15">
              <MapPin size={18} className="text-gold shrink-0" />
              <div className="text-left flex-1 min-w-0">
                <p className="text-[10px] text-emerald-300 font-medium">Lokasi Aktif</p>
                <button
                  onClick={() => setShowCityDropdown(!showCityDropdown)}
                  className="text-sm font-semibold truncate text-white block w-full text-left focus:outline-none"
                  id="loc-dropdown-btn"
                >
                  {selectedCity.name}
                </button>
              </div>
              <button
                onClick={handleGPSLocation}
                className="p-1.5 hover:bg-white/10 rounded-lg text-emerald-300 transition"
                title="Gunakan Lokasi GPS"
                id="gps-location-btn"
              >
                <CompassIcon className="w-4 h-4 animate-pulse" />
              </button>
            </div>

            {/* City Dropdown Menu */}
            <AnimatePresence>
              {showCityDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 left-0 mt-2 bg-white text-gray-800 rounded-xl shadow-xl z-50 border border-gray-100 overflow-hidden max-h-60 flex flex-col"
                  id="city-dropdown-menu"
                >
                  <div className="p-2 border-b border-gray-100 shrink-0">
                    <input
                      type="text"
                      placeholder="Cari kota di Indonesia..."
                      className="w-full text-xs p-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      value={searchCity}
                      onChange={(e) => setSearchCity(e.target.value)}
                    />
                  </div>
                  <div className="overflow-y-auto flex-1">
                    {filteredCities.map((city) => (
                      <button
                        key={city.id}
                        onClick={() => {
                          setSelectedCity(city);
                          setShowCityDropdown(false);
                          setSearchCity("");
                        }}
                        className={`w-full text-left px-4 py-2 text-xs transition hover:bg-emerald-50 flex justify-between items-center ${
                          selectedCity.id === city.id
                            ? "bg-emerald-50/50 font-bold text-emerald-800"
                            : "text-gray-700"
                        }`}
                      >
                        <span>{city.name}</span>
                        <span className="text-[10px] text-gray-400">{city.province}</span>
                      </button>
                    ))}
                    {filteredCities.length === 0 && (
                      <p className="text-center text-xs text-gray-400 py-4">Kota tidak ditemukan</p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 2. DYNAMIC REAL-TIME TIMES & COUNTDOWN */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-white/10">
          {/* Clock Card */}
          <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/5">
            <div className="p-3 bg-gold/15 rounded-xl text-gold">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs text-emerald-300/85">Waktu Real-time</p>
              <h3 className="text-xl font-bold font-mono text-white">
                {time.toLocaleTimeString("id-ID", { hour12: false })}
              </h3>
              <p className="text-[10px] text-emerald-100/60 mt-0.5">Waktu Indonesia Barat (WIB)</p>
            </div>
          </div>

          {/* Hijri Calendar Card */}
          <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/5">
            <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-300">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-xs text-emerald-300/85">Kalender Hijriah</p>
              <h3 className="text-lg font-bold text-white">
                {ramadhanDay} Ramadhan 1447 H
              </h3>
              <p className="text-[10px] text-emerald-100/60 mt-0.5">
                {time.toLocaleDateString("id-ID", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric"
                })}
              </p>
            </div>
          </div>

          {/* Countdown Card */}
          <div className="bg-gold/10 backdrop-blur-md rounded-2xl p-4 border border-gold/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 px-2 py-0.5 bg-gold text-emerald-950 font-bold text-[8px] rounded-bl-lg">
              LIVE COUNTDOWN
            </div>
            <div className="flex flex-col justify-between h-full">
              <div>
                <p className="text-xs text-gold">Menuju Waktu {nextPrayerName}</p>
                <h2 className="text-3xl font-bold font-mono text-white tracking-widest mt-1">
                  {countdownStr}
                </h2>
              </div>
              <div className="text-[10px] text-gold/70 flex items-center gap-1 mt-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
                <span>Semoga ibadah hari ini mendapat berkah</span>
              </div>
            </div>
          </div>
        </div>

        {/* Day Carousel inside header */}
        <div className="flex items-center justify-between mt-6 bg-black/20 rounded-xl p-2 border border-white/5">
          <button
            onClick={() => setRamadhanDay(Math.max(1, ramadhanDay - 1))}
            disabled={ramadhanDay === 1}
            className="p-1.5 hover:bg-white/10 rounded-lg text-white disabled:opacity-30 disabled:hover:bg-transparent"
            id="prev-ramadhan-day-btn"
          >
            &larr; <span className="text-xs hidden sm:inline ml-1">Sebelumnya</span>
          </button>
          <div className="text-center">
            <span className="text-xs font-bold text-gold block tracking-wider">JADWAL SHOLAT AKTIF</span>
            <span className="text-sm font-semibold text-white">
              Hari ke-{ramadhanDay} dari 30 Ramadhan 1447 H
            </span>
          </div>
          <button
            onClick={() => setRamadhanDay(Math.min(30, ramadhanDay + 1))}
            disabled={ramadhanDay === 30}
            className="p-1.5 hover:bg-white/10 rounded-lg text-white disabled:opacity-30 disabled:hover:bg-transparent"
            id="next-ramadhan-day-btn"
          >
            <span className="text-xs hidden sm:inline mr-1">Selanjutnya</span> &rarr;
          </button>
        </div>
      </div>

      {/* 3. SHOLAT TIMES GRID */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-bold text-emerald-950">Jadwal Sholat & Imsakiyah</h2>
            <p className="text-xs text-gray-500">Mendukung alarm imbauan sholat dan imsak otomatis</p>
          </div>
          <button
            onClick={() => setShowImsakiyahModal(true)}
            className="flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg font-semibold transition border border-emerald-100"
            id="view-imsakiyah-modal-btn"
          >
            <Eye size={14} />
            <span>Lihat 30 Hari</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {[
            { name: "Imsak", value: currentPrayerSchedule.imsak, icon: "🌙" },
            { name: "Subuh", value: currentPrayerSchedule.subuh, icon: "🌅" },
            { name: "Syuruk", value: currentPrayerSchedule.syuruk, icon: "🔆" },
            { name: "Dzuhur", value: currentPrayerSchedule.dzuhur, icon: "☀️" },
            { name: "Ashar", value: currentPrayerSchedule.ashar, icon: "⛅" },
            { name: "Maghrib", value: currentPrayerSchedule.maghrib, icon: "🌇" },
            { name: "Isya", value: currentPrayerSchedule.isya, icon: "🌃" }
          ].map((prayer) => (
            <div
              key={prayer.name}
              className={`p-4 rounded-2xl border transition flex flex-col items-center text-center ${getActivePrayerClass(
                prayer.name,
                prayer.value
              )}`}
            >
              <span className="text-xl mb-1">{prayer.icon}</span>
              <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                {prayer.name}
              </span>
              <span className="text-lg font-bold font-mono text-gray-800 mt-1">
                {prayer.value}
              </span>
              {prayer.name === "Maghrib" && (
                <span className="text-[8px] bg-gold/15 text-gold border border-gold/30 font-extrabold px-2 py-0.5 rounded-full mt-1.5 animate-pulse">
                  BUKA PUASA
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 4. MODAL: 30 DAYS IMSAKIYAH SCHEDULE */}
      <AnimatePresence>
        {showImsakiyahModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-emerald-950 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden border border-gold/20"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-emerald-900 to-emerald-950 p-6 text-white shrink-0 flex justify-between items-center border-b border-gold/15">
                <div>
                  <h3 className="text-xl font-bold text-gold font-display">Jadwal Imsakiyah 30 Hari</h3>
                  <p className="text-xs text-emerald-200">
                    Kota {selectedCity.name} &bull; Tahun 1447 H / 2026 M
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => exportImsakiyahToPDF(selectedCity.name, imsakiyah30Days)}
                    className="p-2 bg-gold text-emerald-950 hover:bg-gold/80 rounded-xl transition flex items-center gap-1 text-xs font-bold border border-gold/10"
                    title="Cetak Jadwal PDF"
                    id="export-pdf-btn"
                  >
                    <Download size={16} />
                    <span className="hidden sm:inline">Export PDF / Cetak</span>
                  </button>
                  <button
                    onClick={() => setShowImsakiyahModal(false)}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition font-bold"
                    id="close-imsakiyah-modal-btn"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Modal Table Body */}
              <div className="p-6 overflow-y-auto flex-1 dark:bg-[#061F13]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-gold/20 text-gold font-bold uppercase tracking-wider bg-emerald-950/20">
                        <th className="py-3 px-3">Hari</th>
                        <th className="py-3 px-3">Tanggal Masehi</th>
                        <th className="py-3 px-3">Imsak</th>
                        <th className="py-3 px-3">Subuh</th>
                        <th className="py-3 px-3">Syuruk</th>
                        <th className="py-3 px-3">Dzuhur</th>
                        <th className="py-3 px-3">Ashar</th>
                        <th className="py-3 px-3">Maghrib (Buka)</th>
                        <th className="py-3 px-3">Isya</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-emerald-900/40 text-gray-800 dark:text-gray-200">
                      {imsakiyah30Days.map((item) => (
                        <tr
                          key={item.day}
                          className={`hover:bg-gold/5 transition ${
                            ramadhanDay === item.day ? "bg-gold/10 font-bold" : ""
                          }`}
                        >
                          <td className="py-3 px-3 font-bold text-gold">
                            Day {item.day}
                          </td>
                          <td className="py-3 px-3 text-gray-500 dark:text-gray-400">{item.date}</td>
                          <td className="py-3 px-3 font-mono">{item.schedule.imsak}</td>
                          <td className="py-3 px-3 font-mono text-emerald-800 dark:text-emerald-400 font-medium">
                            {item.schedule.subuh}
                          </td>
                          <td className="py-3 px-3 font-mono">{item.schedule.syuruk}</td>
                          <td className="py-3 px-3 font-mono">{item.schedule.dzuhur}</td>
                          <td className="py-3 px-3 font-mono">{item.schedule.ashar}</td>
                          <td className="py-3 px-3 font-mono text-gold font-bold bg-gold/5">
                            {item.schedule.maghrib}
                          </td>
                          <td className="py-3 px-3 font-mono">{item.schedule.isya}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-gray-50 dark:bg-emerald-950/80 border-t border-gold/10 text-center text-[10px] text-gray-400 shrink-0">
                Waktu sholat dihitung berdasarkan astronomi lokal. Deviasi toleransi sekitar &plusmn;1-2 menit.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Custom simple compass SVG icon for GPS trigger
function CompassIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}
