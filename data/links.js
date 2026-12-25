// DeanFlip: every card links to a real article by a professional writer.
// t = the publication's own headline, src = publication, by = author when known,
// d = a one-line teaser in our own words (never copied), wi = Wikipedia title used only for the photo.
window.STORIES = (window.STORIES || []).concat([

// ---------- Human Interest ----------
{ id: "h-moses", s: "human", src: "Smithsonian", t: "In Her 70s, Grandma Moses Began Painting Lovely Scenes of Rural Life. Then She Became an Icon",
  d: "A farm wife picks up a brush late in life and becomes a household name.", wi: "Grandma Moses",
  url: "https://www.smithsonianmag.com/smithsonian-institution/in-her-70s-grandma-moses-began-painting-lovely-scenes-of-rural-life-then-she-became-an-icon-180987732/" },
{ id: "h-train", s: "human", src: "NPR", date: "2025-01-20", t: "How a stranger's kindness taught a mom to be a 'more accepting person'",
  d: "A short encounter on a train that changed how one mother sees people.", wi: "Passenger car (rail)",
  url: "https://www.npr.org/2025/01/20/g-s1-43351/unsung-hero-stranger-train-accepting-person" },
{ id: "h-choctaw", s: "human", src: "Smithsonian", t: "The Unlikely, Enduring Friendship Between Ireland and the Choctaw Nation",
  d: "A gift sent during the Irish famine started a bond that has lasted nearly two centuries.", wi: "Kindred Spirits (sculpture)",
  url: "https://www.smithsonianmag.com/history/unlikely-enduring-friendship-between-ireland-choctaw-nation-180982700/" },
{ id: "h-allamby", s: "human", src: "NPR", date: "2022-10-05", t: "What's it take to go from mechanic to physician at 51? Patience, an Ohio doctor says",
  d: "Twenty years fixing cars, then a white coat.", wi: "Cleveland Clinic",
  url: "https://www.npr.org/2022/10/05/1126661330/carl-allamby-mechanic-to-physician" },
{ id: "h-christmas", s: "human", src: "NPR", by: "Laura Kwerel", date: "2025-12-24", t: "The strangers who guided her home — and returned with Christmas dinner",
  d: "Lost in a new city, she got a guide home, and then a holiday meal.", wi: "Phoenix, Arizona",
  url: "https://www.npr.org/2025/12/24/nx-s1-5648191/strangers-christmas-kindness" },
{ id: "h-seedbomb", s: "human", src: "Reasons to be Cheerful", t: "Reviving L.A.'s Burned Landscapes, One Seed Bomb at a Time",
  d: "After the Palisades Fire, a family and a school start replanting the hills.", wi: "California poppy",
  url: "https://reasonstobecheerful.world/california-fires-seed-bomb-project/" },
{ id: "h-manjiro", s: "human", src: "Smithsonian", t: "The Shipwrecked Teenager Who Helped End Japan’s Isolationist Era",
  d: "A castaway fisherman’s son becomes an unlikely bridge between two nations.", wi: "John Manjirō",
  url: "https://www.smithsonianmag.com/history/the-shipwrecked-teenager-who-helped-end-japans-isolationist-era-180982199/" },
{ id: "h-readers", s: "human", src: "NPR", date: "2026-09-06", t: "Whatever happened to kindness? Spoiler alert: Our readers prove it's alive and well",
  d: "A collection of small, unforgettable moments sent in by listeners.", wi: "Hug",
  url: "https://www.npr.org/2026/09/06/g-s1-141564/kindness-respect-feelings" },
{ id: "h-culebra", s: "human", src: "Reasons to be Cheerful", t: "Tiny Island, Big Dreams",
  d: "Fishers on a small Puerto Rican island bring their old cooperative back to life.", wi: "Culebra, Puerto Rico",
  url: "https://reasonstobecheerful.world/tiny-island-big-dreams-culebra-puerto-rico-fishing-cooperative/" },
{ id: "h-danes", s: "human", src: "HistoryNet", by: "Duane Schultz", t: "The Kindness of Strangers",
  d: "How ordinary Danes ferried their Jewish neighbors to safety in 1943.", wi: "Rescue of the Danish Jews",
  url: "https://www.historynet.com/the-kindness-of-strangers/" },

// ---------- Philosophy ----------
{ id: "p-james", s: "philosophy", src: "Aeon", by: "John Kaag", t: "The greatest use of life",
  d: "William James on why life is worth living, and why “maybe” is enough.", wi: "William James",
  url: "https://aeon.co/essays/is-life-worth-living-the-pragmatic-maybe-of-william-james" },
{ id: "p-routines", s: "philosophy", src: "Psyche", by: "Joel Owen", t: "Sprinkle a little ancient philosophy into your daily routines",
  d: "Small daily practices borrowed from the ancient schools.", wi: "Marcus Aurelius",
  url: "https://psyche.co/ideas/sprinkle-a-little-ancient-philosophy-into-your-daily-routines" },
{ id: "p-simple", s: "philosophy", src: "Aeon", by: "Emrys Westacott", t: "Why the simple life is not just beautiful, it's necessary",
  d: "The old case for wanting less, made new.", wi: "Walden",
  url: "https://aeon.co/ideas/why-the-simple-life-is-not-just-beautiful-it-s-necessary" },
{ id: "p-epicurean", s: "philosophy", src: "Psyche", by: "Emily Austin", t: "How to live like an Epicurean",
  d: "Epicurus was less about feasting and more about friendship and calm.", wi: "Epicurus",
  url: "https://psyche.co/guides/how-to-seek-out-and-savour-lifes-joys-like-an-epicurean" },
{ id: "p-useless", s: "philosophy", src: "Psyche", by: "Helen De Cruz and Pauline Lee", t: "How to be useless",
  d: "Zhuangzi’s gentle argument for wandering instead of striving.", wi: "Zhuangzi (book)",
  url: "https://psyche.co/guides/how-to-wander-free-and-easy-through-life-by-being-useless" },
{ id: "p-seneca", s: "philosophy", src: "Philosophy Now", by: "Meena Danishmal", t: "How to Have a Good Life",
  d: "What Seneca’s letters still offer anyone trying to live well.", wi: "Seneca the Younger",
  url: "https://philosophynow.org/issues/160/How_to_Have_a_Good_Life" },
{ id: "p-aristotle", s: "philosophy", src: "Aeon", t: "Why read Aristotle today?",
  d: "Aristotle’s practical map to a flourishing life.", wi: "Aristotle",
  url: "https://aeon.co/essays/what-can-aristotle-teach-us-about-the-routes-to-happiness" },
{ id: "p-wise", s: "philosophy", src: "Aeon", t: "How to become wise",
  d: "Korean philosophy treats wisdom as a habit you practice every day.", wi: "Yi Hwang",
  url: "https://aeon.co/essays/korean-philosophy-is-built-upon-daily-practice-of-good-habits" },

// ---------- History in a Minute ----------
{ id: "hi-taft", s: "history", src: "Smithsonian", t: "Popular Lore Claims That William Howard Taft Got Stuck in a Bathtub. New Research Sheds Light on the Legend's Forgotten Origins",
  d: "Where the famous presidential bathtub story really came from.", wi: "William Howard Taft",
  url: "https://www.smithsonianmag.com/history/popular-lore-claims-that-william-howard-taft-got-stuck-in-a-bathtub-new-research-sheds-light-on-the-legends-forgotten-origins-180988386/" },
{ id: "hi-teaparty", s: "history", src: "Smithsonian", t: "The Many Myths of the Boston Tea Party",
  d: "What we get wrong about one of America’s best-known protests.", wi: "Boston Tea Party",
  url: "https://www.smithsonianmag.com/history/the-many-myths-of-the-boston-tea-party-180983399/" },
{ id: "hi-darkages", s: "history", src: "Smithsonian", by: "Naoíse Mac Sweeney", t: "The Myth of the ‘Dark Ages’ Ignores How Classical Traditions Flourished Around the World",
  d: "The so-called Dark Ages were bright in many places.", wi: "House of Wisdom",
  url: "https://www.smithsonianmag.com/history/the-myth-of-the-dark-ages-ignores-how-classical-traditions-flourished-around-the-world-180982190/" },
{ id: "hi-wacky", s: "history", src: "Atlas Obscura", t: "A Year in Wacky History, from Renaissance “Hell Banquets” to Georgia’s Muddy Spring Rites",
  d: "A roundup of history’s oddest parties, badges, and time zones.", wi: "Carnival",
  url: "https://www.atlasobscura.com/articles/2021-favorite-wacky-history-stories" },
{ id: "hi-tallest", s: "history", src: "Smithsonian", t: "The History of the World's Tallest Buildings",
  d: "From a medieval cathedral spire to today’s skyscrapers, the title keeps changing hands.", wi: "Lincoln Cathedral",
  url: "https://www.smithsonianmag.com/innovation/race-to-the-sky-the-worlds-tallest-buildings-180983131/" },

// ---------- Nature & Animals ----------
{ id: "n-thinking", s: "nature", src: "National Geographic", by: "Yudhijit Bhattacharjee", t: "What are animals thinking? They feel empathy, grieve, seek joy just like us.",
  d: "The science of animal inner lives is catching up with what pet owners suspected.", wi: "Elephant",
  url: "https://www.nationalgeographic.com/magazine/article/what-are-animals-thinking-feature" },
{ id: "n-birdbrain", s: "nature", src: "National Geographic", by: "Virginia Morell", t: "Think ‘Birdbrain’ Is an Insult? Think Again.",
  d: "Crows, cockatoos, and songbirds are far cleverer than we gave them credit for.", wi: "New Caledonian crow",
  url: "https://www.nationalgeographic.com/magazine/article/bird-brains-crows-cockatoos-songbirds-corvids" },
{ id: "n-octopus", s: "nature", src: "Smithsonian", t: "Watch Octopuses Team Up With Fish to Hunt—and Punch Those That Don’t Contribute",
  d: "Underwater teamwork, with a little enforcement.", wi: "Octopus cyanea",
  url: "https://www.smithsonianmag.com/smart-news/watch-octopuses-team-up-with-fish-to-hunt-and-punch-those-that-dont-contribute-180985134/" },
{ id: "n-cockatoo", s: "nature", src: "Smithsonian", by: "Marlene Zuk", t: "What Can Dancing Cockatoos Teach Us About Ourselves?",
  d: "A bird that grooves to the beat raises big questions about rhythm.", wi: "Sulphur-crested cockatoo",
  url: "https://www.smithsonianmag.com/science-nature/what-can-dancing-cockatoos-teach-us-about-ourselves-180980460/" },
{ id: "n-intelligence", s: "nature", src: "National Geographic", by: "Natasha Daly", t: "See 14 animals that have shown us their impressive smarts",
  d: "A tour of the surprising minds in the animal kingdom.", wi: "Bonobo",
  url: "https://www.nationalgeographic.com/animals/article/animal-intelligence" },

// ---------- Inventions ----------
{ id: "i-eureka", s: "inventions", src: "Smithsonian", t: "Eureka!",
  d: "The happy accidents behind penicillin, the Web, and more.", wi: "Penicillin",
  url: "https://www.smithsonianmag.com/science-nature/eureka-89414180/" },
{ id: "i-snowglobe", s: "inventions", src: "Smithsonian", t: "How an Experiment to Amplify Light in Hospital Operating Rooms Led to the Accidental Invention of the Snow Globe",
  d: "A Viennese tinkerer tried to build a better lamp and made a holiday classic.", wi: "Snow globe",
  url: "https://www.smithsonianmag.com/innovation/how-an-experiment-to-amplify-light-in-hospital-operating-rooms-led-to-the-accidental-invention-of-the-snow-globe-180985742/" },
{ id: "i-bandaid", s: "inventions", src: "Smithsonian", t: "Get Stuck on Band-Aid History",
  d: "A husband’s fix for his wife’s kitchen cuts became a household staple.", wi: "Adhesive bandage",
  url: "https://www.smithsonianmag.com/smart-news/get-stuck-band-aid-history-180965157/" },
{ id: "i-poptop", s: "inventions", src: "Smithsonian", t: "How Popping Open a Can Became the Sound of Summer",
  d: "A forgotten can opener at a picnic led to the pop-top.", wi: "Ring pull",
  url: "https://www.smithsonianmag.com/innovation/how-popping-open-a-can-became-the-sound-of-summer-180982527/" },
{ id: "i-women", s: "inventions", src: "Smithsonian", t: "Five Women Inventors You Didn't Learn About in History Class",
  d: "From invisible glass to a self-cleaning house.", wi: "Katharine Burr Blodgett",
  url: "https://www.smithsonianmag.com/innovation/five-women-inventors-you-didnt-learn-about-in-history-class-180979844/" },
{ id: "i-dixie", s: "inventions", src: "Smithsonian", t: "The Unnatural History of the Dixie Cup",
  d: "The paper cup began as a public health idea.", wi: "Dixie Cup",
  url: "https://www.smithsonianmag.com/arts-culture/the-unnatural-history-of-the-dixie-cup-119828457/" },
{ id: "i-teflon", s: "inventions", src: "Smithsonian", t: "The Long, Strange History of Teflon, the Indestructible Product Nothing Seems to Stick to",
  d: "A failed experiment in 1938 ended up in every kitchen.", wi: "Polytetrafluoroethylene",
  url: "https://www.smithsonianmag.com/science-nature/the-long-strange-history-of-teflon-the-indestructible-product-nothing-seems-to-stick-to-180984920/" },
{ id: "i-sailboard", s: "inventions", src: "Smithsonian", t: "Invention at Play",
  d: "A lifelong boat tinkerer and the birth of the sailboard.", wi: "Windsurfing",
  url: "https://www.smithsonianmag.com/science-nature/invention-at-play-80728974/" },

// ---------- Design & Typography ----------
{ id: "d-garamond", s: "design", src: "Fast Company", by: "Sean Adams", t: "Who was Garamond, anyway? The history behind 5 classic typefaces",
  d: "The real people behind the font menu’s famous names.", wi: "Claude Garamond",
  url: "https://www.fastcompany.com/90322896/who-was-garamond-anyway-the-people-behind-typographys-famous-names" },
{ id: "d-univers", s: "design", src: "PRINT", by: "Paul Shaw", t: "The Univers of Helvetica: A Tale of Two Typefaces",
  d: "Two Swiss fonts born the same year, and how they diverged.", wi: "Helvetica",
  url: "https://printmag.com/typography/univers-of-helvetica-history" },
{ id: "d-logos", s: "design", src: "Fast Company", by: "Belinda Lanks", t: "The Histories Of 11 Super Famous Logos, From Apple To Levi’s",
  d: "How some of the world’s most familiar marks came to be.", wi: "Apple logo",
  url: "https://www.fastcompany.com/1670886/the-histories-of-11-super-famous-logos-from-apple-to-levis" },
{ id: "d-twa", s: "design", src: "Fast Company", by: "Mark Wilson", t: "TWA's long-lost typeface embodied the golden age of flying. Now it's being reborn",
  d: "Reviving the lettering of jet-age glamour.", wi: "TWA Flight Center",
  url: "https://www.fastcompany.com/90340841/twas-long-lost-typeface-embodied-the-golden-age-of-flying-now-its-being-reborn" },
{ id: "d-strangerthings", s: "design", src: "Fast Company", by: "John Brownlee", t: "Meet The Man Who Designed The Iconic Font In \"Stranger Things\"",
  d: "The designer behind the glowing title lettering.", wi: "ITC Benguiat",
  url: "https://www.fastcompany.com/3062722/meet-the-man-who-designed-the-iconic-80s-font-in-stranger-things" },
{ id: "d-typehistory", s: "design", src: "PRINT", t: "A Brief History of Typography 1928 – 1980",
  d: "Half a century of type in one quick tour.", wi: "Futura (typeface)",
  url: "https://www.printmag.com/design-events-conferences/a-brief-history-of-typography-1928-1980/" },

// ---------- Architecture ----------
{ id: "a-sagrada", s: "architecture", src: "Smithsonian", date: "2026-10-05", t: "This Basilica Has Been Rising Above Barcelona for 144 Years. With Its Central Tower Now Complete, Pope Leo XIV Prepares to Visit",
  d: "Gaudí’s tallest tower is finally finished, a century after his death.", wi: "Sagrada Família",
  url: "https://www.smithsonianmag.com/smart-news/sagrada-familia-basilica-has-been-rising-above-barcelona-for-144-years-with-its-central-tower-now-complete-pope-leo-XIV-prepares-to-visit-180988906/" },
{ id: "a-fallingwater", s: "architecture", src: "Smithsonian", t: "Frank Lloyd Wright's Most Beautiful Work",
  d: "The house that sits on top of a waterfall.", wi: "Fallingwater",
  url: "https://www.smithsonianmag.com/travel/frank-lloyd-wrights-most-beautiful-work-12103484/" },
{ id: "a-guggenheim", s: "architecture", src: "Smithsonian", t: "The Triumph of Frank Lloyd Wright",
  d: "Wright’s concrete spiral opened just months after he died.", wi: "Solomon R. Guggenheim Museum",
  url: "https://www.smithsonianmag.com/history/the-triumph-of-frank-lloyd-wright-132535844/" },
{ id: "a-pei", s: "architecture", src: "Dezeen", t: "10 of IM Pei’s most significant buildings",
  d: "From the Louvre pyramid to Hong Kong’s Bank of China Tower.", wi: "Louvre Pyramid",
  url: "https://www.dezeen.com/2017/04/26/architect-im-pei-100-birthday-10-most-significant-buildings/" },
{ id: "a-women", s: "architecture", src: "Smithsonian", t: "Six Wonders Built by Pioneering Women Architects",
  d: "Including the woman who spent 28 years building Hearst Castle.", wi: "Hearst Castle",
  url: "https://www.smithsonianmag.com/travel/six-wonders-built-pioneering-women-architects-180977099/" },
{ id: "a-influential", s: "architecture", src: "Dezeen", t: "American architects select 11 of the country’s most influential buildings",
  d: "Working architects pick the American buildings that shaped them.", wi: "Washington Dulles International Airport",
  url: "https://www.dezeen.com/2022/07/28/america-most-influential-buildings-architects/" },
{ id: "a-lost", s: "architecture", src: "Smithsonian", t: "Five Architects on the One Building They Wish Had Been Preserved",
  d: "Lost landmarks, and what they could still teach us.", wi: "Pennsylvania Station (1910–1963)",
  url: "https://www.smithsonianmag.com/history/remembering-americas-lost-buildings-180964780/" },
{ id: "a-foster", s: "architecture", src: "Dezeen", t: "How Norman Foster became the most successful architect in history",
  d: "From humble Manchester beginnings to the Reichstag dome.", wi: "Reichstag building",
  url: "https://www.dezeen.com/2025/05/29/norman-foster-most-successful-architect/" },

// ---------- Broadway (news) ----------
{ id: "b-interalia", s: "broadway", src: "Playbill", by: "Margaret Hall", date: "2026-12-02", t: "Step Inside Inter Alia's Starry Broadway Opening With Hugh Dancy, Jennifer Nettles, More",
  d: "Rosamund Pike’s Broadway debut opened at the Music Box.", wi: "Music Box Theatre",
  url: "https://playbill.com/article/step-inside-inter-alias-starry-broadway-opening-with-hugh-dancy-jennifer-nettles-more" },
{ id: "b-interalia-reviews", s: "broadway", src: "Playbill", date: "2026-12-01", t: "Reviews: What Do the Critics Think of Inter Alia on Broadway?",
  d: "The critics weigh in on Suzie Miller’s new play.", wi: "Rosamund Pike",
  url: "https://playbill.com/article/reviews-what-do-the-critics-think-of-inter-alia-on-broadway" },
{ id: "b-bww-dec2", s: "broadway", src: "BroadwayWorld", date: "2026-12-02", t: "Wake Up With BroadwayWorld December 2, 2026: Thanksgiving Grosses Set New Record and More",
  d: "A record-setting holiday week at the box office.", wi: "Broadway theatre",
  url: "https://www.broadwayworld.com/article/Wake-Up-With-BroadwayWorld-December-2-2026--Thanksgiving-Grosses-Set-New-Record-and-More-20261202" },
{ id: "b-chicago", s: "broadway", src: "Playbill", date: "2026-12-01", t: "Jacqueline B. Arnold Sets Return to Broadway's Chicago; Joseph Aued, Brandon Leffler Will Join Cast",
  d: "New faces for the 30-year-old revival this month.", wi: "Ambassador Theatre (New York City)",
  url: "https://playbill.com/article/jacqueline-b-arnold-sets-return-to-broadways-chicago-joseph-aued-brandon-leffler-will-join-cast" },
{ id: "b-jimmydean", s: "broadway", src: "Playbill", date: "2026-12-01", t: "Come Back to the 5 & Dime Jimmy Dean Off-Broadway Musical Finds Cast",
  d: "The cult play becomes a musical at Classic Stage Company.", wi: "Come Back to the Five and Dime, Jimmy Dean, Jimmy Dean",
  url: "https://playbill.com/article/come-back-to-the-5-and-dime-jimmy-dean-off-broadway-musical-finds-cast" },
{ id: "b-playing", s: "broadway", src: "Playbill", t: "What’s Currently Playing on Broadway",
  d: "Every show running now, with theaters and run times.", wi: "Times Square",
  url: "https://playbill.com/article/whats-currently-playing-on-broadway" },

// ---------- Screen & Ads (smaller) ----------
{ id: "sc-sign", s: "screen", src: "Smithsonian", t: "The Hidden History of the Hollywood Sign",
  d: "It started as a real estate ad.", wi: "Hollywood Sign",
  url: "https://www.smithsonianmag.com/history/the-hidden-history-of-the-hollywood-sign-180982518/" },
{ id: "sc-snow", s: "screen", src: "Smithsonian", t: "The Crazy Tricks Early Filmmakers Used To Fake Snow",
  d: "Cornflakes, cotton, and other movie-set winters.", wi: "Special effect",
  url: "https://www.smithsonianmag.com/smart-news/crazy-tricks-early-filmmakers-used-fake-snow-180961522/" },
{ id: "sc-silent", s: "screen", src: "Smithsonian", t: "Why We Need to Keep Searching for Lost Silent Films",
  d: "Most silent films are gone, and some still turn up.", wi: "Silent film",
  url: "https://www.smithsonianmag.com/history/why-we-need-keep-searching-lost-silent-films-180971196/" },

// ---------- Science & Tech News ----------
{ id: "sci-webb", s: "sci", src: "ScienceDaily", date: "2026-11-27", t: "James Webb discovers a nearly pristine galaxy from 13 billion years ago",
  d: "A glimpse of a galaxy made of almost nothing but the universe’s first ingredients.", wi: "James Webb Space Telescope",
  url: "https://www.sciencedaily.com/releases/2026/11/261126063322.htm" },
{ id: "sci-dragonball", s: "sci", src: "ScienceDaily", date: "2026-11-29", t: "Scientists discover a microscopic \"dragon ball\" inside a mysterious deep-sea creature",
  d: "A tiny surprise hiding in a strange animal from the deep.", wi: "Deep sea",
  url: "https://www.sciencedaily.com/releases/2026/11/261128014301.htm" },
{ id: "sci-rock", s: "sci", src: "ScienceDaily", date: "2026-11-16", t: "Hidden ecosystem: Scientists discover 245 animals living inside a single deep-sea rock",
  d: "One rock, hundreds of residents.", wi: "Manganese nodule",
  url: "https://www.sciencedaily.com/releases/2026/11/261114202133.htm" },
{ id: "sci-ryugu", s: "sci", src: "ScienceDaily", date: "2026-11-03", t: "All 5 genetic \"letters\" of DNA and RNA discovered in a 4.5-billion-year-old asteroid",
  d: "Life’s alphabet, found on a space rock.", wi: "162173 Ryugu",
  url: "https://www.sciencedaily.com/releases/2026/11/261102075903.htm" },
{ id: "sci-redsea", s: "sci", src: "ScienceDaily", date: "2026-11-25", t: "Scientists discover mysterious lakes more than a mile beneath the Red Sea",
  d: "Lakes at the bottom of the sea, and what lives in them.", wi: "Brine pool",
  url: "https://www.sciencedaily.com/releases/2026/11/261125045259.htm" },
{ id: "sci-seapig", s: "sci", src: "ScienceDaily", date: "2026-11-19", t: "Something strange is living beneath the skin of deep-sea pigs",
  d: "The sea pig, it turns out, has a passenger.", wi: "Scotoplanes",
  url: "https://www.sciencedaily.com/releases/2026/11/261118065512.htm" },

// ---------- Good News (one per day; newest showing date wins the home tile) ----------
{ id: "g-week48", s: "good", day: "2026-12-01", date: "2026-11-27", src: "Positive News", by: "Gavin Haines", t: "What went right this week: the good news that matters",
  d: "A promising pancreatic cancer drug leads this week’s roundup.", wi: "Rotterdam",
  url: "https://www.positive.news/society/good-news-stories-from-week-48-of-2026/" },
{ id: "g-week47", s: "good", day: "2026-12-02", date: "2026-11-20", src: "Positive News", by: "Gavin Haines", t: "What went right this week: a leukaemia vaccine extended lives, plus more",
  d: "Plus wild oysters return to Scotland.", wi: "Oyster",
  url: "https://www.positive.news/society/good-news-stories-from-week-47-of-2026/" },
{ id: "g-otter", s: "good", day: "2026-12-03", date: "2025-11-29", src: "Good News Network", t: "Baby Otter He Rescued Jumps Into His Boat Every Time She Sees Him After He Returned Her to the Wild (WATCH)",
  d: "Released to the wild, she still stops by to say hello.", wi: "Sea otter",
  url: "https://www.goodnewsnetwork.org/baby-otter-he-rescued-jumps-into-his-boat-every-time-she-sees-him-after-he-returned-her-to-the-wild/" },
{ id: "g-week45", s: "good", day: "2026-12-04", date: "2026-11-06", src: "Positive News", by: "Robin Eveleigh", t: "What went right this week: the ‘unprecedented scale’ of nature restoration, plus more",
  d: "Nature is being restored faster than ever recorded.", wi: "Ecological restoration",
  url: "https://www.positive.news/society/good-news-stories-from-week-45-of-2026/" },
{ id: "g-dog", s: "good", day: "2026-12-05", date: "2025-10-18", src: "Good News Network", t: "Rescued Dog Becomes the Rescuer: Family Pup Saved from Shelter Guides Officer to Missing Grandmother",
  d: "A shelter dog returns the favor.", wi: "Dog",
  url: "https://www.goodnewsnetwork.org/rescued-dog-becomes-the-rescuer-family-pup-saved-from-shelter-guides-officer-to-missing-grandmother/" },
{ id: "g-dobby", s: "good", day: "2026-12-06", date: "2026-05-05", src: "Good News Network", t: "Rescued From Kitchen Cabinet, a Hairless Puppy Nicknamed ‘Dobby’ is Now Healthy, Happy and Free",
  d: "A rough start and a very happy ending.", wi: "Puppy",
  url: "https://www.goodnewsnetwork.org/rescued-from-a-kitchen-cabinet-hairless-puppy-named-dobby-is-now-healthy/" },
{ id: "g-dolphin", s: "good", day: "2026-12-07", date: "2023-11-19", src: "Good News Network", t: "Fishermen Rescue Young Dolphin While its Mother Held it Afloat as it was Trapped in Anchor Line-WATCH",
  d: "A mother dolphin keeps her calf afloat until help arrives.", wi: "Bottlenose dolphin",
  url: "https://www.goodnewsnetwork.org/fishermen-rescue-young-dolphin-while-its-mother-held-it-afloat-watch/" },
{ id: "g-week44", s: "good", day: "2026-12-08", date: "2026-10-30", src: "Positive News", by: "Robin Eveleigh", t: "What went right this week: renewed hope for the Brazilian Amazon, plus more",
  d: "Hope for the rainforest and a promising skin cancer vaccine.", wi: "Amazon rainforest",
  url: "https://www.positive.news/society/good-news-stories-from-week-44-of-2026/" }
]);
// being checked, not shown in the app:
// "https://www.smithsonianmag.com/history/jane-austens-pride-and-prejudice-was-initially-rejected-by-a-publisher-it-later-became-one-of-the-worlds-most-beloved-novels-180987807/"
// "https://www.smithsonianmag.com/history/what-was-inspiration-murder-orient-express-180967305/"
// "https://daily.jstor.org/agatha-christie-pharmacist/"
// "https://www.smithsonianmag.com/arts-culture/reading-original-frankenstein-200-years-180968473/"
// "https://www.smithsonianmag.com/arts-culture/will-the-real-great-gatsby-please-stand-up-53360554/"
// "https://daily.jstor.org/jane-austens-mock-history-book/"
// "https://www.smithsonianmag.com/arts-culture/take-trip-through-300-years-mens-fashion-180958430/"
// "https://www.smithsonianmag.com/history/trench-coat-made-its-mark-world-war-i-180955397/"
// "https://www.smithsonianmag.com/arts-culture/brief-history-zoot-suit-180958507/"
// "https://www.smithsonianmag.com/innovation/brief-history-americas-obsession-sneakers-180969116/"
// "https://daily.jstor.org/a-brief-history-of-men-showing-leg/"
// "https://daily.jstor.org/bowie-fin-de-siecle-dandies/"
// "https://aeon.co/ideas/why-the-dandy-is-a-subversive-work-of-public-art"
// "https://www.smithsonianmag.com/history/cache-of-19th-century-blue-jeans-discovered-in-abandoned-arizona-mineshaft-180981014/"
// "https://www.smithsonianmag.com/smart-news/first-time-you-can-purchase-gees-bend-quilt-online-180976911/"
// "https://www.smithsonianmag.com/history/how-enslaved-chefs-helped-shape-american-cuisine-180969697/"
// "https://www.smithsonianmag.com/travel/american-south-180971576/"
// "https://www.atlasobscura.com/articles/thanksgiving-pumpkin-pie-culture-war"
// "https://www.atlasobscura.com/foods/rc-cola-moonpie-festival"
// "https://www.atlasobscura.com/places/fame-studios"
// "https://www.atlasobscura.com/places/moonpie-general-store"
// "https://daily.jstor.org/william-goldman-and-the-mystery-of-screenwriting/"
// "https://www.smithsonianmag.com/smart-news/1919-manual-guides-screenwriters-through-37-basic-plots-180957140/"
// "https://aeon.co/essays/why-does-every-film-and-tv-series-seem-to-have-the-same-plot"
// "https://daily.jstor.org/william-faulkner-goes-to-hollywood/"
// "https://psyche.co/guides/how-to-tell-a-better-story-with-tips-from-a-pro-storyteller"
// "https://daily.jstor.org/7-pieces-of-expert-writing-advice-for-nanowrimo-and-beyond/"
// "https://www.smithsonianmag.com/arts-culture/a-precise-beautiful-machine-john-logan-on-writing-the-screenplay-for-hugo-107504379/"
// "https://daily.jstor.org/did-a-star-is-born-make-judy-garland-a-gay-icon/"
// "https://www.smithsonianmag.com/smart-news/zine-that-documented-drag-campy-coming-of-age-180980211/"
// "https://daily.jstor.org/mae-west-and-camp/"
// "https://daily.jstor.org/unspeakable-linguistics-camp/"
// "https://www.smithsonianmag.com/blogs/smithsonian-center-folklife-cultural-heritage/2021/06/29/are-you-friend-dorothy-folk-speech-lgbtq-community/"
// "https://www.smithsonianmag.com/smart-news/how-well-did-2019-met-gala-exemplify-camp-180972121/"
// "https://www.smithsonianmag.com/blogs/national-museum-american-history/2021/06/08/rainbow-flag/"
// "https://www.smithsonianmag.com/travel/12-secrets-new-yorks-central-park-180957937/"
// "https://www.smithsonianmag.com/smart-news/statue-liberty-arrived-350-pieces-180955920/"
// "https://www.atlasobscura.com/articles/the-hidden-bolts-that-drive-manhattans-infrastructure-nerds-nuts"
// "https://www.atlasobscura.com/articles/when-did-new-york-times-first-mention-pizza"
// "https://www.goodnewsnetwork.org/41-years-students-return-surprise-beloved-teacher-last-day/"
// "https://www.goodnewsnetwork.org/civil-rights-symbol-ruby-bridges-writes-love-letter-to-teacher-that-helped-her-through-tumultuous-first-grade/"
// "https://www.goodnewsnetwork.org/when-strangers-on-a-plane-hear-teacher-talk-about-her-students-everyone-opens-their-wallets/"
// "https://www.smithsonianmag.com/smithsonian-institution/how-one-museum-curator-bringing-burning-man-out-desert-180968614/"
// "https://www.smithsonianmag.com/blogs/smithsonian-american-art-museum/2019/10/02/burning-man-through-fire/"
// "https://www.nationalgeographic.com/travel/article/the_greening_of_burning_man"
