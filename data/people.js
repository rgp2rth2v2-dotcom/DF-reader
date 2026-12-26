// The people on DeanFlip's tiles. Dean picked who hosts what (2026-12-25); never add anyone Dean did not name.
//   host:   the section key in index.html (SECTIONS), or "song" / "spanish" / "mahjong" (someone who hosts two things has two lines)
//   photos: files in img/people/, e.g. ["img/people/liz-1.jpg"]; one per day, in turn, starting with the first on 2026-12-25. Empty = the topic's own photo with the person's initial.
// Never write captions or quotes for these people; only Dean supplies those. First names only: this site is public.
window.PEOPLE = [
  { name: "Danielle", host: "song",       photos: ["img/people/danielle-1.jpg"] },
  { name: "Emily",    host: "spanish",    photos: ["img/people/emily-1.jpg", "img/people/emily-3.jpg", "img/people/emily-2.jpg"] },
  { name: "Mom",      host: "mahjong",    photos: ["img/people/mom-1.jpg", "img/people/mom-4.jpg", "img/people/mom-2.jpg"] },
  { name: "Joey",     host: "inventions", photos: ["img/people/joey-3.jpg", "img/people/joey-2.jpg", "img/people/joey-1.jpg"] },
  { name: "Charles",  host: "history",    photos: ["img/people/charles-1.jpg", "img/people/charles-2.jpg"] },
  { name: "Liz",      host: "lit",        photos: ["img/people/liz-1.jpg", "img/people/liz-2.jpg"] },
  { name: "Danielle", host: "fashion",    photos: ["img/people/danielle-1.jpg"] },
  { name: "Tori",     host: "south",      photos: ["img/people/tori-3.jpg", "img/people/tori-1.jpg"] },
  { name: "Carrie",   host: "writing",    photos: ["img/people/carrie-1.jpg", "img/people/carrie-2.jpg"] },
  { name: "BJ",       host: "camp",       photos: ["img/people/bj-3.jpg", "img/people/bj-1.jpg", "img/people/bj-4.jpg", "img/people/bj-2.jpg"] },
  { name: "Michael",  host: "broadway",   photos: ["img/people/michael-1.jpg", "img/people/michael-3.jpg", "img/people/michael-2.jpg"] },
  { name: "Ari",      host: "nyc",        photos: ["img/people/ari-3.jpg", "img/people/ari-1.jpg", "img/people/ari-2.jpg"] }
];
// Mark's section is copied from JoeyFlip: its own cover photo, and his notes on the first four stories.

// How far down each photo the face sits, in percent (measured when the photos were cropped, 2026-12-25).
// The tiles use it to keep the whole face in view when only part of the photo fits.
window.PHOTO_FACE = {
  "img/people/ari-1.jpg": 44,
  "img/people/ari-2.jpg": 39,
  "img/people/ari-3.jpg": 31,
  "img/people/bj-1.jpg": 32,
  "img/people/bj-2.jpg": 38,
  "img/people/bj-3.jpg": 50,
  "img/people/bj-4.jpg": 30,
  "img/people/carrie-1.jpg": 29,
  "img/people/carrie-2.jpg": 37,
  "img/people/charles-1.jpg": 34,
  "img/people/charles-2.jpg": 25,
  "img/people/danielle-1.jpg": 37,
  "img/people/emily-1.jpg": 43,
  "img/people/emily-2.jpg": 27,
  "img/people/emily-3.jpg": 46,
  "img/people/joey-1.jpg": 28,
  "img/people/joey-2.jpg": 37,
  "img/people/joey-3.jpg": 34,
  "img/people/liz-1.jpg": 47,
  "img/people/liz-2.jpg": 48,
  "img/people/michael-1.jpg": 45,
  "img/people/michael-2.jpg": 29,
  "img/people/michael-3.jpg": 39,
  "img/people/mom-1.jpg": 44,
  "img/people/mom-2.jpg": 20,
  "img/people/mom-4.jpg": 45,
  "img/people/tori-1.jpg": 48,
  "img/people/tori-3.jpg": 36
};
