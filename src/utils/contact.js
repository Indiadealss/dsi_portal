// IndiaDeals contact number — shown on the Careers page and the HR Manager card on Our Team
export const HR_PHONE = "+919818763100";          // for tel: links
export const HR_PHONE_DISPLAY = "+91-9818763100";

// Owner numbers that must not be shown on the public site — visitors get the office number instead.
const PUBLIC_NUMBER_SWAPS = { "7906518272": "9818763100" };

const last10 = (mobile) => String(mobile || "").replace(/\D/g, "").slice(-10);

// number to show / dial for a property owner (swapped if listed above)
export const publicMobile = (mobile) => {
  const swap = PUBLIC_NUMBER_SWAPS[last10(mobile)];
  return swap ? `+91${swap}` : mobile;
};

// wa.me wants digits only, with the country code
export const whatsappNumber = (mobile) => {
  const digits = String(publicMobile(mobile) || "").replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
};
