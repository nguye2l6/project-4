// src/routes/share/[mood]/+page.js
const allowedMoods = ["good", "okay", "neutral", "stressed", "low"];

export function load({ params }) {
  const unedited = (params.mood || "").toLowerCase();
  const mood = allowedMoods.includes(unedited) ? unedited : "neutral";

  return { mood };
}
