// src/routes/share/[mood]/+page.js
const allowedMoods = ["good", "okay", "neutral", "stressed", "low"];

export function load({ params }) {
  const raw = (params.mood || "").toLowerCase();
  const mood = allowedMoods.includes(raw) ? raw : "neutral";

  return { mood };
}
