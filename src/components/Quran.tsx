/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Play, Pause, Bookmark, BookOpen, Volume2, VolumeX, Sparkles, Star, Search } from "lucide-react";
import { Surah } from "../types";
import { QURAN } from "../data/mockData";

export default function Quran() {
  const [selectedSurahIndex, setSelectedSurahIndex] = useState(0);
  const currentSurah = QURAN[selectedSurahIndex];

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Bookmark states
  const [bookmark, setBookmark] = useState<{ surahNumber: number; verseNumber: number } | null>(() => {
    const saved = localStorage.getItem("ramadana_quran_bookmark");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return null;
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync audio with selected surah and playback status
  useEffect(() => {
    // If audio is already playing, pause it before switching
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(currentSurah.audioUrl);
    audioRef.current = audio;
    audio.muted = isMuted;

    audio.addEventListener("ended", () => {
      setIsPlaying(false);
    });

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }

    return () => {
      audio.pause();
    };
  }, [selectedSurahIndex]);

  // Handle Play/Pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.error("Audio playback error:", err);
        alert("Gagal memutar audio murottal. Pastikan koneksi internet aktif.");
      });
    }
  };

  // Handle Mute
  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Handle Bookmark setting
  const setVerseBookmark = (surahNum: number, verseNum: number) => {
    const newBookmark = { surahNumber: surahNum, verseNumber: verseNum };
    setBookmark(newBookmark);
    localStorage.setItem("ramadana_quran_bookmark", JSON.stringify(newBookmark));
    alert(`Masya Allah, ayat ${verseNum} pada surah ${currentSurah.name} telah berhasil ditandai sebagai "Terakhir Dibaca"!`);
  };

  const isVerseBookmarked = (surahNum: number, verseNum: number) => {
    return bookmark && bookmark.surahNumber === surahNum && bookmark.verseNumber === verseNum;
  };

  // Filter verses
  const filteredVerses = currentSurah.verses.filter(
    (v) =>
      v.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.number.toString() === searchQuery
  );

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div>
        <h2 className="text-xl font-bold text-emerald-950 dark:text-gold flex items-center gap-2 font-display">
          <BookOpen className="text-gold" />
          Al-Quran Digital 30 Juz
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Tingkatkan tadarrus harian, dengarkan murottal merdu, dan tandai progres bacaan.
        </p>
      </div>

      {/* QUICK STATS & BOOKMARK RESTORATION BANNER */}
      {bookmark && (
        <div className="bg-gold/10 border border-gold/30 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gold/15 text-gold rounded-xl">
              <Bookmark className="fill-gold" size={20} />
            </div>
            <div>
              <p className="text-xs text-gold font-bold">Terakhir Dibaca (Bookmark Anda):</p>
              <p className="text-[11px] text-gray-700 dark:text-gray-300">
                Surah{" "}
                <span className="font-bold text-emerald-950 dark:text-gold">
                  {QURAN.find((q) => q.number === bookmark.surahNumber)?.name || "Al-Quran"}
                </span>{" "}
                &bull; Ayat {bookmark.verseNumber}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const bIdx = QURAN.findIndex((q) => q.number === bookmark.surahNumber);
              if (bIdx !== -1) {
                setSelectedSurahIndex(bIdx);
                // Scroll to bookmarked element
                setTimeout(() => {
                  const el = document.getElementById(`verse-${bookmark.verseNumber}`);
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 300);
              }
            }}
            className="text-[10px] bg-gold hover:bg-gold/80 font-extrabold text-emerald-950 px-3.5 py-1.5 rounded-xl shadow transition"
            id="jump-to-bookmark-btn"
          >
            Lompat Ke Ayat
          </button>
        </div>
      )}

      {/* MAIN VIEWGRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SURAH LIST LEFT COLUMN (4/12) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-white dark:bg-emerald-950/40 rounded-3xl p-5 border border-slate-100 dark:border-emerald-900/30 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-emerald-950 dark:text-gold uppercase tracking-wide font-display">Pilih Surah</h3>
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {QURAN.map((surah, idx) => (
                <button
                  key={surah.number}
                  onClick={() => {
                    setSelectedSurahIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`w-full p-3.5 rounded-2xl border text-left transition flex justify-between items-center ${
                    selectedSurahIndex === idx
                      ? "bg-emerald-950/20 dark:bg-gold/10 border-gold/40 text-emerald-950 dark:text-gold font-bold"
                      : "bg-white dark:bg-emerald-900/10 border-gray-100 dark:border-emerald-900/15 hover:bg-gray-50 text-gray-600 dark:text-gray-300"
                  }`}
                  id={`surah-select-btn-${surah.number}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-300 font-bold font-mono text-xs flex items-center justify-center">
                       {surah.number}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white">{surah.name}</h4>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500">
                        {surah.translation} &bull; {surah.totalVerses} Ayat
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-gray-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded text-gray-500 dark:text-emerald-300 font-semibold uppercase">
                    {surah.type}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* AUDIO CONTROLLER CONTAINER */}
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 border border-gold/10 rounded-3xl p-5 text-white shadow-lg space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] bg-gold text-emerald-950 px-2 py-0.5 rounded font-black tracking-wide">
                  MUROTTAL AUDIO
                </span>
                <h4 className="text-sm font-bold mt-1 text-gold">Syaikh Mishary Rasyid</h4>
                <p className="text-[10px] text-emerald-200">Surah {currentSurah.name}</p>
              </div>

              {/* Mute/Unmute */}
              <button
                onClick={toggleMute}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition text-gold"
                id="audio-mute-toggle"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>

            {/* Main Player Row */}
            <div className="flex items-center gap-4">
              <button
                onClick={togglePlay}
                className="w-12 h-12 bg-gold hover:bg-gold/80 transition text-emerald-950 rounded-full flex items-center justify-center font-bold shadow-md shrink-0 focus:outline-none"
                id="audio-play-pause-btn"
              >
                {isPlaying ? <Pause size={20} className="fill-emerald-950" /> : <Play size={20} className="fill-emerald-950 translate-x-0.5" />}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between text-[9px] text-gold mb-1.5 font-mono">
                  <span>Streaming MP3</span>
                  <span className="animate-pulse">{isPlaying ? "● SEEDING AUDIO" : "PAUSED"}</span>
                </div>
                
                {/* Simulated Wave bar audio visualizer */}
                <div className="flex items-end gap-1 h-6">
                  {[...Array(24)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-gold/80 rounded-full flex-1 transition-all"
                      style={{
                        height: isPlaying ? `${15 + Math.sin(Date.now() / 150 + i) * 65}%` : "20%",
                        animation: isPlaying ? `wave 1.2s ease-in-out infinite alternate` : "none",
                        animationDelay: `${i * 0.05}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VERSES READING SCREEN RIGHT COLUMN (8/12) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white dark:bg-emerald-950/40 rounded-3xl p-6 border border-slate-100 dark:border-emerald-900/30 shadow-sm flex flex-col h-full">
            
            {/* Search within surah */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-gray-100 dark:border-emerald-900/30">
              <div>
                <h3 className="text-base font-bold text-emerald-950 dark:text-gold font-display">
                  QS {currentSurah.name} ({currentSurah.translation})
                </h3>
                <p className="text-[11px] text-gray-400 dark:text-gray-500 capitalize">
                  {currentSurah.type} &bull; {currentSurah.totalVerses} Ayat
                </p>
              </div>

              <div className="relative w-full sm:w-48">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={14} />
                <input
                  type="text"
                  placeholder="Cari terjemahan / no..."
                  className="w-full pl-8 pr-3 py-1.5 bg-gray-50 dark:bg-emerald-900/10 border border-gray-200 dark:border-emerald-900/30 rounded-xl text-[11px] focus:outline-none text-gray-800 dark:text-gray-100 focus:ring-1 focus:ring-gold"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  id="search-verse-input"
                />
              </div>
            </div>

            {/* Bismillah Banner for non Al-Fatihah surahs */}
            {currentSurah.number !== 1 && (
              <div className="py-6 text-center text-xl font-semibold font-arabic text-gray-800 border-b border-gray-50/50">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </div>
            )}

            {/* Verses rendering */}
            <div className="divide-y divide-gray-150 overflow-y-auto max-h-[50vh] pr-1 space-y-6 pt-4">
              {filteredVerses.map((verse) => (
                <div
                  key={verse.number}
                  id={`verse-${verse.number}`}
                  className={`pt-6 pb-2 space-y-4 transition-all duration-300 rounded-xl px-2 ${
                    isVerseBookmarked(currentSurah.number, verse.number)
                      ? "bg-gold/10 border border-gold/30"
                      : ""
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    {/* Verse Number Circle & bookmark button */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-300 font-bold font-mono text-[10px] flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-850">
                        {verse.number}
                      </div>
                      <button
                        onClick={() => setVerseBookmark(currentSurah.number, verse.number)}
                        className={`p-1.5 rounded-lg transition ${
                          isVerseBookmarked(currentSurah.number, verse.number)
                            ? "bg-gold/20 text-gold"
                            : "bg-gray-50 dark:bg-emerald-900/40 text-gray-300 dark:text-emerald-700 hover:text-gold hover:bg-gold/10"
                        }`}
                        title="Tandai Terakhir Dibaca"
                        id={`bookmark-verse-btn-${verse.number}`}
                      >
                        <Bookmark size={12} className={isVerseBookmarked(currentSurah.number, verse.number) ? "fill-gold text-gold" : ""} />
                      </button>
                    </div>

                    {/* Arabic Text (Right Aligned, Beautiful Amiri Font) */}
                    <p
                      className="text-right text-2xl font-semibold font-arabic leading-loose text-gray-900 select-all tracking-wide break-words flex-1 pr-2"
                      style={{ direction: "rtl" }}
                    >
                      {verse.text}
                    </p>
                  </div>

                  {/* Transliteration & Translation (Left Aligned) */}
                  <div className="pl-10 space-y-1">
                    <p className="text-[11px] text-emerald-800 italic font-medium leading-relaxed">
                      {verse.transliteration}
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {verse.translation}
                    </p>
                  </div>
                </div>
              ))}

              {filteredVerses.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <p className="text-xs">Ayat tidak ditemukan untuk kata kunci "{searchQuery}"</p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 text-center text-[10px] text-gray-400 shrink-0">
              Murottal disuarakan oleh Syaikh Mishary Rashid Alafasy. Sumber teks Kemenag RI.
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
