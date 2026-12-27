// Eldeco Quintessence: every project fact on the landing page lives here.
// Prices and payment plan: Eldeco_Price_List.jpeg. Amenities and planning: the project deck.
// Carpet areas and registration: UP-RERA filing as summarised by public listings, 24 Dec 2026.
// Check against up-rera.in and the developer's current documents before running ads.
import nature from "../../Images/quintessence/nature.webp";
import wellness from "../../Images/quintessence/wellness.webp";
import harmony from "../../Images/quintessence/harmony.webp";
import joy from "../../Images/quintessence/joy.webp";
import indulgence from "../../Images/quintessence/indulgence.webp";
import towers from "../../Images/quintessence/towers.webp";
import arrival from "../../Images/quintessence/arrival.webp";
import pool from "../../Images/quintessence/pool.webp";
import play from "../../Images/quintessence/play.webp";
import lawn from "../../Images/quintessence/lawn.webp";
import walk from "../../Images/quintessence/walk.webp";
import court from "../../Images/quintessence/court.webp";

export const RERA_NO = "UPRERAPRJ619565/12/2026";

// IndiaDeals' own UP-RERA agent number. UP-RERA expects it on ads; shown in the footer once filled in.
export const AGENT_RERA = "";

export const PHONE = "919818763100";
export const PHONE_DISPLAY = "+91 98187 63100";

export const HOMES = [
  { name: "3 BHK", detail: "3 bathrooms", area: "1,700", carpet: "916", price: "1.96" },
  { name: "3 BHK Large", detail: "4 bathrooms and servant room", area: "2,100", carpet: "1,114", price: "2.42" },
  { name: "4 BHK", detail: "5 bathrooms and servant room", area: "2,700", carpet: "1,493", price: "3.11" },
];
export const RATE = "11,500";

export const PLAN = [
  { share: 30, when: "At booking" },
  { share: 40, when: "During construction" },
  { share: 30, when: "On possession" },
];

export const ESSENCES = [
  { name: "Nature", image: nature, alt: "Tree-lined garden path between the towers", line: "Step out of the lobby and into a garden.",
    items: ["45 metre wide green belt", "4.42 acres of lawns and leisure parks", "Herbs garden and orchard garden", "Green-facing balconies"] },
  { name: "Wellness", image: wellness, alt: "Main swimming pool beside the clubhouse", line: "Swim, run or sit still, without driving anywhere.",
    items: ["Swimming pool with jacuzzi, and a lap pool", "Jogging and cycling tracks", "Outdoor fitness garden and gymnasium", "Yoga and meditation zone"] },
  { name: "Harmony", image: harmony, alt: "Shaded outdoor lounge with seating", line: "Places to sit long enough to know your neighbours.",
    items: ["Elders' court", "Cabanas and outdoor lounges", "Scent gardens and water features", "Party lawn and banquet hall"] },
  { name: "Joy", image: joy, alt: "Outdoor pickleball court below the towers", line: "Something to play at every age.",
    items: ["Cricket pitch and multipurpose court", "Two pickleball and two badminton courts", "Squash courts and indoor games room", "Kids' play areas and creche"] },
  { name: "Indulgence", image: indulgence, alt: "Double-height entrance lobby with reception", line: "Arrive the way you would at a good hotel.",
    items: ["Grand clubhouse with mini theatre", "Double-height tower lobbies", "Duplex penthouses on the top floor", "Private lawns with select homes"] },
];

export const NEARBY = [
  { title: "Getting around", places: [["Pari Chowk metro", "6.1"], ["Yamuna Expressway", "7"], ["Noida-Greater Noida Expressway", "7"], ["Noida International Airport", "40"]] },
  { title: "Every day", places: [["Fortis Hospital", "4.5"], ["Radisson Blu Hotel", "4.9"], ["The Grand Venice Mall", "5.1"], ["MSX Mall", "5.8"]] },
  { title: "Learning", places: [["Ryan International School", "6.7"], ["Delhi Public School", "7.5"], ["Bennett University", "6"], ["Sharda University", "10"]] },
];

export const GALLERY = [
  { image: towers, text: "The towers from the green belt" },
  { image: arrival, text: "Arrival court" },
  { image: pool, text: "Clubhouse pool" },
  { image: walk, text: "Garden walk with water wall" },
  { image: play, text: "Kids' playground" },
  { image: lawn, text: "Open lawn" },
  { image: court, text: "Basketball court" },
];

export const RECORD = [
  ["UP-RERA number", RERA_NO],
  ["Promoter", "Eldeco Abode Estates Solutions Limited"],
  ["Address", "Plot 151, Sigma 3, Greater Noida"],
  ["Registered land", "22,757 sq m (about 5.6 acres)"],
  ["Declared completion", "3 August 2031"],
];
