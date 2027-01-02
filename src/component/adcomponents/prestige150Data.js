// Prestige Bougainvillea Gardens, Sector 150, Noida: facts and switches for the landing page.

// From the project's page on up-rera.in
export const PROJECT = "Prestige Bougainvillea Gardens";
export const RERA_NO = "UPRERAPRJ829407/12/2026";
export const REGISTRATION = [
  ["UP-RERA number", RERA_NO],
  ["Registered on", "31 December 2026"],
  ["Promoter", "Allure Developers Private Limited"],
  ["Promoter ID", "UPRERAPRM525140"],
  ["Location", "Sector 150, Noida"],
];

// Prices, sizes, towers and amenities (RATE, HOMES, PLANNED below) stay hidden while this is false.
// Check them against the UP-RERA filing and the official price list, correct them, then set it to true.
export const DETAILS_CONFIRMED = false;

// IndiaDeals' own UP-RERA agent number, shown in the footer once filled in.
export const AGENT_RERA = "";

export const PHONE = "919818752056"; // the number on the existing Prestige website
export const PHONE_DISPLAY = "+91 98187 52056";

// ---- Shown only when DETAILS_CONFIRMED is true. From the sales note; not checked against the UP-RERA filing. ----
export const RATE = 18000; // ₹ per sq ft
export const HOMES = [
  { bhk: "2 BHK", name: "2 BHK", detail: "2 bathrooms", from: 1289, area: "1,289 to 1,295" },
  { bhk: "3 BHK", name: "3 BHK", detail: "2 bathrooms", from: 1545, area: "1,545 to 1,583" },
  { bhk: "3 BHK", name: "3 BHK Large", detail: "3 bathrooms", from: 2004, area: "2,004" },
  { bhk: "3 BHK", name: "3 BHK + Office", detail: "4 bathrooms and home office", from: 2402, area: "2,402" },
  { bhk: "4 BHK", name: "4 BHK + Office", detail: "4 bathrooms and home office", from: 3250, area: "3,250 to 3,263" },
];
export const PLANNED = [
  ["Tennis", "International academy and stadium"],
  ["Padel and pickleball", "Dedicated courts"],
  ["Basketball and skating", "Outdoor facilities"],
  ["Scale", "About 14.8 acres, 12 towers, about 1,025 homes"],
  ["Parking", "Two basement levels"],
  ["Payment plan", "Construction linked"],
];

// ---- Always shown ----
export const SECTOR = [
  ["Expressways", "The sector sits where the Noida-Greater Noida Expressway meets the road to the Yamuna Expressway."],
  ["Metro", "Sector 148 station on the Aqua Line is the nearest."],
  ["Green space", "Shaheed Bhagat Singh Park is inside the sector."],
  ["Airport", "The Yamuna Expressway runs on to Noida International Airport."],
];
