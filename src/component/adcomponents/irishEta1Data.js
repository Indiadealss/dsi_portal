// Irish Eta 1, Greater Noida: facts and switches for the landing page.

// The project's UP-RERA number. While this is empty the page runs as a launch alert: no price, no sizes,
// no amenities, no booking, because RERA does not allow an unregistered project to be advertised for sale.
// Add the number (from up-rera.in) and check the figures below against the filing: the full page then appears.
export const RERA_NO = "";

// Official base rate, ₹ per sq ft. While this is 0 the full page says "Price on request".
export const RATE = 0;

// IndiaDeals' own UP-RERA agent number, shown in the footer once filled in.
export const AGENT_RERA = "";

export const PHONE = "919818763100";
export const PHONE_DISPLAY = "+91 98187 63100";

// The project's _id in the portal. Eta 1 has no record there yet; add the _id once it is created, so the CRM fills in the project name.
export const PROPERTY_ID = "";

// ---- Shown only after registration. From IndiaDeals' project note; not yet published by the developer. ----
export const HOMES = [
  { bhk: "3 BHK", name: "3 BHK", detail: "2 bathrooms", area: 1450 },
  { bhk: "3 BHK", name: "3 BHK Large", detail: "3 bathrooms", area: 1750 },
  { bhk: "4 BHK", name: "4 BHK", detail: "4 bathrooms", area: 2050 },
  { bhk: "4 BHK", name: "4 BHK Large", detail: "5 bathrooms, study and pooja room", area: 2450 },
];
export const PLAN = [25, 25, 25, 25];
export const FACTS = [
  ["Developer", "Irish Group"],
  ["Land", "6 acres, open on three sides"],
  ["Towers", "4, up to stilt + 34 floors"],
  ["Homes per floor", "8 in standard towers, 4 in premium"],
  ["Ceiling height", "12 feet"],
];
export const AMENITIES = ["Clubhouse of about 62,000 sq ft", "Central air conditioning in every home", "5 to 6 high-speed lifts in each tower", "Mivan (aluminium formwork) construction"];

// ---- Always shown ----
export const KNOWN = [
  "Irish Group is planning homes in Sector Eta 1, Greater Noida.",
  "The group's earlier projects are in Greater Noida West.",
  "No UP-RERA number for this project had been published as of December 2026.",
];
export const AWAITED = ["UP-RERA number", "official price list", "floor plans and carpet areas", "approved amenities", "completion date"];

export const NEARBY = [
  ["130 metre road", "300 m"],
  ["Nearest metro station", "2 km"],
  ["Schools", "2 km"],
  ["Colleges and universities", "4 km"],
  ["Hospital", "5 km"],
  ["Railway station", "5 km"],
  ["Noida International Airport", "35 km"],
];
