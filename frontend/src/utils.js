export function timeAgo(date) {
  const s = Math.floor((Date.now() - new Date(date)) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`;
  return new Date(date).toLocaleDateString();
}

const COLORS = ["#2563eb", "#db2777", "#7c3aed", "#059669", "#d97706", "#0891b2"];

// Same username always gets the same colour.
export const avatarColor = (name) =>
  COLORS[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % COLORS.length];