// Prestige Sector 150, Noida: facts and switches for the landing page.

// The project's UP-RERA number. While this is empty the page runs as a launch alert: no price, no sizes,
// no amenities, no booking, because RERA does not allow an unregistered project to be advertised for sale.
// Add the number (from up-rera.in) and check the figures below against the filing: the full page then appears.
export const RERA_NO = "";

// IndiaDeals' own UP-RERA agent number, shown in the footer once filled in.
export const AGENT_RERA = "";

export const PHONE = "919818752056"; // the number on the existing Prestige website
export const PHONE_DISPLAY = "+91 98187 52056";

// ---- Shown only after registration. From the sales note; not yet published by Prestige. ----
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
export const CONFIRMED = [
  "Prestige Estates is planning homes in Sector 150, Noida.",
  "Its November 2026 investor presentation lists the project as Prestige Bougainvillea Gardens.",
  "Prestige lists it as a launch for the financial year ending March 2027.",
  "Management has said the launch is waiting for RERA registration.",
];
export const AWAITED = ["UP-RERA number", "Official price list", "Floor plans and carpet areas", "Number of towers and homes", "Completion date"];

export const SECTOR = [
  ["Expressways", "The sector sits where the Noida-Greater Noida Expressway meets the road to the Yamuna Expressway."],
  ["Metro", "Sector 148 station on the Aqua Line is the nearest."],
  ["Green space", "Shaheed Bhagat Singh Park is inside the sector."],
  ["Airport", "The Yamuna Expressway runs on to Noida International Airport."],
];
