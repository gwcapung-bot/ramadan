/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Moon,
  Sun,
  Home,
  Award,
  BookOpen,
  ShoppingCart,
  BookMarked,
  Sparkles,
  Maximize2,
  Minimize2,
  Contrast
} from "lucide-react";
import { CityLocation, CartItem } from "./types";
import { CITIES } from "./data/mockData";

// Import custom sub-components
import Dashboard from "./components/Dashboard";
import Tracker from "./components/Tracker";
import Quran from "./components/Quran";
import Marketplace from "./components/Marketplace";
import Pustaka from "./components/Pustaka";

export default function App() {
  // Shared globals
  const [activeTab, setActiveTab] = useState<"beranda" | "tracker" | "quran" | "pasar" | "pustaka">("beranda");
  const [selectedCity, setSelectedCity] = useState<CityLocation>(CITIES[0]); // Default Jakarta
  const [ramadhanDay, setRamadhanDay] = useState<number>(1); // Default Day 1
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false); // Desktop expansion toggle

  // Shopping Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("ramadana_cart");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [];
  });

  // Load preferences on startup
  useEffect(() => {
    const savedTheme = localStorage.getItem("ramadana_dark_mode");
    if (savedTheme) {
      setDarkMode(savedTheme === "true");
    }
    const savedHC = localStorage.getItem("ramadana_high_contrast");
    if (savedHC) {
      setHighContrast(savedHC === "true");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newVal = !prev;
      localStorage.setItem("ramadana_dark_mode", String(newVal));
      return newVal;
    });
  };

  const toggleHighContrast = () => {
    setHighContrast((prev) => {
      const newVal = !prev;
      localStorage.setItem("ramadana_high_contrast", String(newVal));
      return newVal;
    });
  };

  // Bottom navbar items
  const NAV_ITEMS = [
    { id: "beranda", label: "Beranda", icon: Home },
    { id: "tracker", label: "Tracker", icon: Award },
    { id: "quran", label: "Al-Quran", icon: BookOpen },
    { id: "pasar", label: "Pasar", icon: ShoppingCart },
    { id: "pustaka", label: "Pustaka", icon: BookMarked }
  ] as const;

  return (
    <div
      className="min-h-screen transition-colors duration-300 flex flex-col items-center justify-center p-0 md:p-6 bg-gradient-to-br from-[#0A3622] via-[#0F5132] to-[#0D4329] text-gray-800"
    >
      {/* BACKGROUND DECORATIVE GLOWS */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gold/10 rounded-full blur-3xl" />
      </div>

      {/* MAIN CONTAINER */}
      <div
        className={`relative z-10 w-full h-full md:h-auto transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xl md:rounded-[36px] border ${
          darkMode
            ? "dark bg-[#061F13] border-emerald-900/40 text-white"
            : "bg-[#FAFAFA] border-gold/15 text-gray-800"
        } ${
          highContrast ? "high-contrast" : ""
        } ${
          isFullscreen
            ? "max-w-7xl md:my-0 h-screen"
            : "max-w-md md:my-4 h-full md:h-[840px]"
        }`}
        style={{ minHeight: isFullscreen ? "100vh" : "100%" }}
        id="app-root-container"
      >
        {/* TOP STATUS BAR (MOBILE APP FEEL) */}
        <div
          className={`px-6 py-4 flex justify-between items-center border-b shrink-0 ${
            darkMode ? "bg-emerald-950/60 border-emerald-900/30" : "bg-white border-gold/10"
          }`}
          id="app-top-bar"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-2xl animate-pulse">🌙</span>
            <div>
              <span className="font-extrabold text-sm tracking-widest text-gold font-display block sm:inline">
                RAMADANA
              </span>
              <span className="text-[9px] bg-gold text-emerald-950 font-black px-2 py-0.5 rounded-full ml-0 sm:ml-2 uppercase tracking-widest">
                COMPANION
              </span>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-2.5">
            {/* Fullscreen desktop expansion toggle */}
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className={`p-2 rounded-xl transition hidden md:block ${
                darkMode ? "hover:bg-white/10 text-emerald-300" : "hover:bg-gold/10 text-emerald-800"
              }`}
              title={isFullscreen ? "Kecilkan Tampilan" : "Besarkan Tampilan"}
              id="fullscreen-toggle-btn"
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>

            {/* High Contrast Toggle */}
            <button
              onClick={toggleHighContrast}
              className={`p-2 rounded-xl transition ${
                highContrast
                  ? "bg-gold text-emerald-950 font-bold"
                  : darkMode
                  ? "hover:bg-white/10 text-emerald-300"
                  : "hover:bg-gold/10 text-emerald-800"
              }`}
              title={highContrast ? "Matikan Aksesibilitas Kontras Tinggi" : "Aktifkan Aksesibilitas Kontras Tinggi"}
              id="high-contrast-toggle-btn"
            >
              <Contrast size={16} />
            </button>

            {/* Dark/Light mode toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-xl transition ${
                darkMode ? "hover:bg-white/10 text-gold" : "hover:bg-gold/10 text-[#0F5132]"
              }`}
              title={darkMode ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
              id="theme-toggle-btn"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>

        {/* INNER SCROLLABLE CONTENT BODY */}
        <div className="flex-1 overflow-y-auto p-5 pb-24" id="app-content-body">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -5 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {activeTab === "beranda" && (
                <Dashboard
                  selectedCity={selectedCity}
                  setSelectedCity={setSelectedCity}
                  ramadhanDay={ramadhanDay}
                  setRamadhanDay={setRamadhanDay}
                />
              )}

              {activeTab === "tracker" && (
                <Tracker
                  ramadhanDay={ramadhanDay}
                  setRamadhanDay={setRamadhanDay}
                />
              )}

              {activeTab === "quran" && <Quran />}

              {activeTab === "pasar" && (
                <Marketplace cart={cart} setCart={setCart} />
              )}

              {activeTab === "pustaka" && <Pustaka />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BOTTOM NAVIGATION DRAWER (MOBILE NAV) */}
        <div
          className={`absolute bottom-0 left-0 right-0 py-3.5 px-5 border-t z-40 backdrop-blur-md shrink-0 flex justify-between items-center ${
            darkMode
              ? "bg-emerald-950/95 border-emerald-900/30 text-white"
              : "bg-white/95 border-gold/15 text-gray-800"
          }`}
          id="app-bottom-nav"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center justify-center flex-1 relative py-1 focus:outline-none"
                id={`nav-tab-btn-${item.id}`}
              >
                <div
                  className={`p-1 rounded-xl transition duration-300 ${
                    isActive
                      ? "text-gold scale-110"
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                </div>
                <span
                  className={`text-[9px] font-semibold mt-1 tracking-wider ${
                    isActive
                      ? "text-gold font-bold"
                      : "text-gray-400"
                  }`}
                >
                  {item.label}
                </span>

                {/* Micro notification bubble on Cart or active glow dots */}
                {item.id === "pasar" && cart.length > 0 && (
                  <span className="absolute top-0 right-4 bg-gold text-emerald-950 font-black text-[8px] w-4 h-4 rounded-full flex items-center justify-center border border-white dark:border-[#061F13]">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}

                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute -bottom-1 w-1.5 h-1.5 bg-gold rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
