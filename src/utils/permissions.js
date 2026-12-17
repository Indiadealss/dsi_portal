// Anyone can post projects and use bulk project upload (each user sees only their own bulk uploads).

// compare on the last 10 digits so "+91 98187 52056" and "9818752056" both match
const last10 = (mobile) => String(mobile || "").replace(/\D/g, "").slice(-10);

// Mobiles that may approve / reject properties and see every lead.
// The backend re-checks this (indiadealss_backend/utils/approverAccess.js) — keep both lists in sync.
export const APPROVER_MOBILES = ["+919818752056"];

export const isApprover = (mobile) =>
  !!last10(mobile) && APPROVER_MOBILES.some((m) => last10(m) === last10(mobile));
