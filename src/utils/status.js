// Project / property availability status.
// A listing can have several statuses; they are saved in the one `availabestatus`
// text field joined with ", " (e.g. "Pre Launch, Under construction"), so old
// single-status data and text searches keep working.

export const STATUS_OPTIONS = ["Pre Launch", "Under construction", "Ready to move"];

export const statusList = (value) =>
  (Array.isArray(value) ? value : String(value || "").split(","))
    .map((s) => String(s).trim())
    .filter(Boolean);

// case-insensitive: "Ready To Move" matches "Ready to move"
export const hasStatus = (value, wanted) =>
  statusList(value).some((s) => s.toLowerCase() === String(wanted).trim().toLowerCase());

// list -> saved text, in the same order as STATUS_OPTIONS
export const joinStatus = (list) => {
  const rank = (s) => {
    const i = STATUS_OPTIONS.findIndex((o) => o.toLowerCase() === s.toLowerCase());
    return i === -1 ? STATUS_OPTIONS.length : i;
  };
  return [...new Set(statusList(list))].sort((a, b) => rank(a) - rank(b)).join(", ");
};

// add the status if missing, remove it if present
export const toggleStatus = (value, status) =>
  hasStatus(value, status)
    ? joinStatus(statusList(value).filter((s) => s.toLowerCase() !== status.toLowerCase()))
    : joinStatus([...statusList(value), status]);
