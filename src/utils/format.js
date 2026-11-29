export const STATUSES = ["pending", "started", "finished", "cancelled"];

export const STATUS_LABELS = {
  pending: "To do",
  started: "In progress",
  finished: "Done",
  cancelled: "Cancelled",
};

export const PRIORITIES = ["low", "medium", "high"];

export const CATEGORIES = [
  "web development",
  "mobile development",
  "desktop development",
  "other",
];

export function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatDate(date) {
  if (!date) return "No date";
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// value for <input type="date">
export function toInputDate(date) {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
}

export const PRIORITY_ORDER = { low: 1, medium: 2, high: 3 };

export function fullName(user) {
  if (!user) return "Unknown";
  if (user.firstName) return `${user.firstName} ${user.lastName || ""}`.trim();
  return user.username || "Unknown";
}
