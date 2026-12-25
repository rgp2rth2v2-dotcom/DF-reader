// Song of the Day: one official music video per day, played inside DeanFlip.
// Current pop only. No EDM; avoid hip hop, rap and R&B. Official videos on the artist's own channel.
// v = YouTube video id, t = song, a = artist, rel = when the video came out (approximate for my-body-isnt-ready, stupid-song, hate-that-i-made-you, the-cure and house-tour).
// The app plays the newest song Dean hasn't been shown yet, one per day; when all are used it replays the one seen longest ago.
// Every video is checked with tools/check_video.py (plays embedded) before it goes in. First 14 checked 2026-12-25.
window.SONGS = [
  { id: "babydoll", v: "HQoB61gvVOw", t: "Babydoll", a: "Jamie Miller", rel: "2026-11-25" },
  { id: "coming-up-roses", v: "M4qX5wzx-wY", t: "Coming Up Roses", a: "Harry Styles", rel: "2026-10-26" },
  { id: "expectations", v: "gsZauX8gwxo", t: "expectations", a: "Olivia Rodrigo feat. Chappell Roan", rel: "2026-10-15" },
  { id: "housewife", v: "DPEodkHzH-s", t: "Housewife", a: "Tate McRae", rel: "2026-10-15" },
  { id: "blue-moon", v: "LB72Mbd88mU", t: "Blue Moon", a: "Zara Larsson", rel: "2026-10-14" },
  { id: "patient-zero", v: "mw3kSNIxjqo", t: "Patient Zero", a: "Taylor Swift", rel: "2026-09-29" },
  { id: "petal", v: "afSgBNwmZrQ", t: "petal", a: "Ariana Grande", rel: "2026-07-31" },
  { id: "animal", v: "m7k9UMcHbr0", t: "Animal", a: "KATSEYE", rel: "2026-07-23" },
  { id: "my-body-isnt-ready", v: "ofywN3NgGqY", t: "My Body Isn't Ready", a: "sombr", rel: "2026-07-20" },
  { id: "look-at-my-life", v: "2YSnCqHXMGY", t: "Look at My Life", a: "Gracie Abrams", rel: "2026-06-25" },
  { id: "stupid-song", v: "Rt9tW3cMLhI", t: "stupid song", a: "Olivia Rodrigo", rel: "2026-06-12" },
  { id: "hate-that-i-made-you", v: "82-jTNka3uc", t: "hate that i made you love me", a: "Ariana Grande", rel: "2026-05-30" },
  { id: "the-cure", v: "B402rKl4bUg", t: "the cure", a: "Olivia Rodrigo", rel: "2026-05-22" },
  { id: "house-tour", v: "KWoTyfPsqbE", t: "House Tour", a: "Sabrina Carpenter", rel: "2026-04-06" }
];
