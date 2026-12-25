// Publishers and articles that can't open in Reader View (the site blocks the helper, or the page has no article text).
// DeanFlip keeps them, but moves them to the back of every list so Dean mostly stays inside the app.
// Tested through the helper on 2026-12-25: every article in links.js and daily.json.
window.WEB_ONLY_SITES = ["dezeen.com", "positive.news", "fastcompany.com", "broadwayworld.com"];
// single articles that fail although their publisher usually works (add the article id here)
window.WEB_ONLY = new Set([
  "h-allamby" // NPR, 2022
]);
