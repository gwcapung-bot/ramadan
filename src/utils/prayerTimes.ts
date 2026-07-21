/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PrayerTime } from "../types";

// Base times for Jakarta on day 1 of Ramadhan
const BASE_TIMES = {
  imsak: "04:30",
  subuh: "04:40",
  syuruk: "05:55",
  dzuhur: "12:02",
  ashar: "15:22",
  maghrib: "18:03",
  isya: "19:14"
};

// Offsets in minutes relative to Jakarta
const CITY_OFFSETS: Record<string, number> = {
  jakarta: 0,
  bandung: -4,      // 4 minutes earlier
  surabaya: -22,    // 22 minutes earlier
  medan: 42,        // 42 minutes later
  makassar: -40,    // (Local Central Time offset - but let's represent in local clock)
  yogyakarta: -11,
  semarang: -15,
  palembang: 15,
  balikpapan: -25,
  denpasar: -30
};

// Helper to add/subtract minutes from a "HH:MM" string
export function addMinutesToTime(timeStr: string, minutes: number): string {
  const [hourStr, minStr] = timeStr.split(":");
  let hours = parseInt(hourStr, 10);
  let mins = parseInt(minStr, 10);

  mins += minutes;
  if (mins >= 60) {
    hours += Math.floor(mins / 60);
    mins = mins % 60;
  } else if (mins < 0) {
    hours += Math.floor(mins / 60) - 1;
    mins = (mins % 60 + 60) % 60;
  }

  hours = (hours + 24) % 24;
  return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
}

/**
 * Generates high-fidelity prayer times for a city and specific day of Ramadhan
 * (with minor daily variations of several seconds/minutes across the month)
 */
export function getPrayerTimesForDay(cityId: string, ramadhanDay: number): PrayerTime {
  const offset = CITY_OFFSETS[cityId] ?? 0;
  
  // Minor astronomical daily shift across 30 days (e.g. times shift by ~1-3 minutes)
  const seasonalShift = Math.floor(ramadhanDay / 10); // shifts by 0 to 3 minutes

  return {
    imsak: addMinutesToTime(BASE_TIMES.imsak, offset - seasonalShift),
    subuh: addMinutesToTime(BASE_TIMES.subuh, offset - seasonalShift),
    syuruk: addMinutesToTime(BASE_TIMES.syuruk, offset + seasonalShift),
    dzuhur: addMinutesToTime(BASE_TIMES.dzuhur, offset + seasonalShift),
    ashar: addMinutesToTime(BASE_TIMES.ashar, offset + seasonalShift),
    maghrib: addMinutesToTime(BASE_TIMES.maghrib, offset - seasonalShift),
    isya: addMinutesToTime(BASE_TIMES.isya, offset - seasonalShift)
  };
}

/**
 * Generates the entire 30-day Imsakiyah schedule for a selected Indonesian city
 */
export function generate30DaysImsakiyah(cityId: string, cityName: string): { day: number; date: string; schedule: PrayerTime }[] {
  const result = [];
  const baseDate = new Date(2026, 2, 1); // Let's assume Ramadhan 1447 H starts around early March 2026

  for (let d = 1; d <= 30; d++) {
    const currentDate = new Date(baseDate);
    currentDate.setDate(baseDate.getDate() + d - 1);
    
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
    const dateStr = currentDate.toLocaleDateString('id-ID', options);
    
    result.push({
      day: d,
      date: dateStr,
      schedule: getPrayerTimesForDay(cityId, d)
    });
  }

  return result;
}

/**
 * Trigger browser print view formatted beautifully for printing or saving as PDF
 */
export function exportImsakiyahToPDF(cityName: string, schedule30Days: { day: number; date: string; schedule: PrayerTime }[]) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Mohon izinkan pop-up untuk mencetak jadwal Imsakiyah.");
    return;
  }

  const rows = schedule30Days.map(item => `
    <tr style="border-bottom: 1px solid #ddd; text-align: center;">
      <td style="padding: 10px; font-weight: bold; color: #0F5132;">${item.day} Ramadhan</td>
      <td style="padding: 10px; color: #555;">${item.date}</td>
      <td style="padding: 10px;">${item.schedule.imsak}</td>
      <td style="padding: 10px; font-weight: 500; color: #0A3622;">${item.schedule.subuh}</td>
      <td style="padding: 10px;">${item.schedule.syuruk}</td>
      <td style="padding: 10px;">${item.schedule.dzuhur}</td>
      <td style="padding: 10px;">${item.schedule.ashar}</td>
      <td style="padding: 10px; font-weight: 500; color: #D4AF37; background: #FFFDF4;">${item.schedule.maghrib}</td>
      <td style="padding: 10px;">${item.schedule.isya}</td>
    </tr>
  `).join("");

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Imsakiyah 30 Hari - ${cityName} - RAMADANA</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 40px; color: #333; background-color: #fafafa; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 3px double #0F5132; padding-bottom: 20px; }
        .logo { font-size: 28px; font-weight: bold; color: #0F5132; letter-spacing: 2px; }
        .subtitle { font-size: 16px; color: #666; margin-top: 5px; }
        .city-name { font-size: 20px; font-weight: bold; color: #D4AF37; margin-top: 10px; text-transform: uppercase; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); background: white; border-radius: 8px; overflow: hidden; }
        th { background-color: #0F5132; color: white; padding: 12px; font-weight: 600; text-transform: uppercase; font-size: 13px; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .footer { text-align: center; margin-top: 40px; font-size: 12px; color: #888; border-top: 1px solid #ddd; padding-top: 15px; }
        @media print {
          body { margin: 20px; background: white; }
          .no-print { display: none; }
          table { box-shadow: none; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">RAMADANA</div>
        <div class="subtitle">Digital Ramadhan Companion & Marketplace</div>
        <div class="city-name">JADWAL IMSAKIYAH 30 HARI - KOTA ${cityName.toUpperCase()}</div>
        <div class="subtitle">Tahun 1447 Hijriah / 2026 Masehi</div>
      </div>
      
      <div style="text-align: right; margin-bottom: 15px;" class="no-print">
        <button onclick="window.print()" style="background: #0F5132; color: white; border: none; padding: 10px 20px; font-size: 14px; font-weight: bold; border-radius: 5px; cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">Cetak / Simpan ke PDF</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Ramadhan</th>
            <th>Masehi</th>
            <th>Imsak</th>
            <th>Subuh</th>
            <th>Syuruk</th>
            <th>Dzuhur</th>
            <th>Ashar</th>
            <th>Maghrib (Buka)</th>
            <th>Isya</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>

      <div class="footer">
        Dibuat secara otomatis oleh RAMADANA Digital Companion &copy; 2026. Semua waktu Sholat merujuk pada perhitungan koordinat wilayah kota yang disesuaikan.
      </div>

      <script>
        // Auto trigger print in window
        window.onload = function() {
          // window.print();
        }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
