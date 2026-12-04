// Prices are stored as typed by whoever listed the project: "10000000", "1,25,00,000",
// "₹ 85 L", "40 L - 2 Cr" ... Plain rupee amounts are shown in Cr / L; text that already
// has a unit is left as it is.

const trim = (n) => String(Number(n.toFixed(2)));

// 10000000 -> "1 Cr", 12500000 -> "1.25 Cr", 8500000 -> "85 L"
export const inrShort = (n) => {
  n = Number(n);
  if (!Number.isFinite(n) || n <= 0) return "";
  if (n >= 1e7) return `${trim(n / 1e7)} Cr`;
  if (n >= 1e5) return `${trim(n / 1e5)} L`;
  return n.toLocaleString("en-IN");
};

// "10000000" -> "1 Cr", "10000000 - 25000000" -> "1 Cr - 2.5 Cr", "₹ 85 L" -> "85 L"
export const displayPrice = (val) => {
  if (val == null) return "";
  if (typeof val === "number") return inrShort(val);
  const s = String(val).replace(/₹|rs\.?|inr/gi, "").trim();
  // every run of digits (with Indian / western commas) that has no unit after it becomes Cr / L
  return s.replace(/(\d[\d,]*(?:\.\d+)?)(?!\s*(?:\d|cr|crore|l\b|lac|lakh|k\b|%|sq))/gi, (m) => {
    const n = Number(m.replace(/,/g, ""));
    return n >= 1e5 ? inrShort(n) : m;
  }).replace(/\s+/g, " ").trim();
};
