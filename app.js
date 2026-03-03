/* =========================================
   PAK TOUR GUIDE — app.js
   ========================================= */

/* =========================================
   DATA
   ========================================= */

const destinations = [
  {
    id:1, name:"Hunza Valley", region:"north", category:["north","adventure"],
    img:"https://picsum.photos/seed/hunzavalley/600/400",
    desc:"A breathtaking valley nestled between towering peaks, known for cherry blossoms, Rakaposhi views, and ancient Baltit Fort.",
    weather:"Cool • 5–25°C", bestTime:"May–October", budget:"PKR 35,000–70,000",
    safety:"High", safetyClass:"safety-high", badge:"⭐ Top Rated", badgeClass:"",
    duration:"4–6 Days", startingPrice:35000,
    attractions:["Baltit Fort","Altit Fort","Attabad Lake","Rakaposhi Base Camp","Passu Cones","Eagle's Nest"],
    description:"Hunza Valley is one of Pakistan's most treasured destinations. Situated in Gilgit-Baltistan at 2,438m altitude, it offers a perfect blend of adventure, culture, and natural beauty. The Hunza River carves through dramatic gorges while the ancient Silk Road passes through its fertile terraces.",
    routes:{Islamabad:"KKH via Besham & Chilas (~14 hrs drive)",Lahore:"Lahore → Islamabad → KKH (~18 hrs)",Karachi:"Fly to Islamabad, then drive KKH (~16 hrs total)"},
    transport:["Private Car/SUV (recommended)","NATCO Bus","Daewoo to Islamabad + local transport","Charter Flight to Gilgit"],
    distance:612,
    images:["https://picsum.photos/seed/hunza1/800/500","https://picsum.photos/seed/hunza2/400/260","https://picsum.photos/seed/hunza3/400/260"]
  },
  {
    id:2, name:"Skardu", region:"north", category:["north","adventure"],
    img:"https://picsum.photos/seed/skardupeak/600/400",
    desc:"Gateway to K2 and the world's highest peaks. Skardu offers glaciers, ancient forts, turquoise lakes, and raw Himalayan adventure.",
    weather:"Cold • -5–22°C", bestTime:"May–September", budget:"PKR 40,000–90,000",
    safety:"High", safetyClass:"safety-high", badge:"🏔 Adventure", badgeClass:"adventure",
    duration:"5–8 Days", startingPrice:40000,
    attractions:["Deosai Plains","Shangrila Resort","Upper Kachura Lake","Satpara Lake","Skardu Fort","Shigar Valley"],
    description:"Skardu is the crown jewel of adventure tourism in Pakistan. At 2,500m altitude, it serves as the base camp hub for expeditions to K2, Broad Peak, and Gasherbrum. Cold desert landscapes, ancient forts, and crystal-clear lakes create a surreal experience.",
    routes:{Islamabad:"Via KKH through Gilgit (~16–18 hrs)",Lahore:"Lahore → Islamabad → Skardu (~22 hrs)",Karachi:"Fly PIA/SereneAir to Skardu direct"},
    transport:["Private Jeep (mandatory for routes)","PIA/SereneAir Flight","NATCO Bus via Gilgit","Shared Jeep from Gilgit"],
    distance:680,
    images:["https://picsum.photos/seed/skardu1/800/500","https://picsum.photos/seed/skardu2/400/260","https://picsum.photos/seed/skardu3/400/260"]
  },
  {
    id:3, name:"Fairy Meadows", region:"north", category:["north","adventure"],
    img:"https://picsum.photos/seed/fairymeadow/600/400",
    desc:"A magical green plateau at the base of Nanga Parbat, the world's 9th highest mountain. Pure Himalayan wilderness.",
    weather:"Cool • 5–20°C", bestTime:"June–September", budget:"PKR 20,000–45,000",
    safety:"Moderate", safetyClass:"safety-moderate", badge:"🌿 Trekking", badgeClass:"adventure",
    duration:"3–4 Days", startingPrice:20000,
    attractions:["Nanga Parbat Base Camp","Nanga Parbat View","Beyal Camp","Trekking Trails","Raikot Valley"],
    description:"Fairy Meadows is a UNESCO-listed trekking route and one of the most scenic locations in Pakistan. The lush green meadow sits at 3,300m with unobstructed views of Nanga Parbat's towering 8,126m summit, often bathed in golden alpenglow at sunset.",
    routes:{Islamabad:"Via KKH to Raikot Bridge, 3-hr jeep + 3-hr trek",Lahore:"Via Islamabad route (+5 hrs)",Karachi:"Fly Islamabad + drive KKH"},
    transport:["Private Jeep to Raikot Bridge","4WD Jeep on dirt road","Trek on foot (last 3 km)","No public transport available"],
    distance:350,
    images:["https://picsum.photos/seed/fairy1/800/500","https://picsum.photos/seed/fairy2/400/260","https://picsum.photos/seed/fairy3/400/260"]
  },
  {
    id:4, name:"Naran Kaghan", region:"north", category:["north","adventure"],
    img:"https://picsum.photos/seed/naranvalley/600/400",
    desc:"The enchanting Kaghan Valley is home to Saif ul Malook Lake, lush pine forests, and the iconic Lulusar Lake.",
    weather:"Cool–Cold • 0–22°C", bestTime:"June–September", budget:"PKR 18,000–40,000",
    safety:"High", safetyClass:"safety-high", badge:"🏞 Valley", badgeClass:"",
    duration:"3–5 Days", startingPrice:18000,
    attractions:["Saif ul Malook Lake","Lulusar Lake","Ansoo Lake","Babusar Pass","Naran Bazaar","Lalazar Plateau"],
    description:"Naran Kaghan Valley runs along the Kunhar River through KPK's Mansehra district. Famous for glacial lakes, especially Saif ul Malook — a high-altitude gem surrounded by mountains with a legendary folk romance attached to it.",
    routes:{Islamabad:"Islamabad → Abbottabad → Mansehra → Naran (~5–6 hrs)",Lahore:"Via M2 Motorway → Abbottabad (~8 hrs)",Karachi:"Fly Islamabad, drive 6 hrs"},
    transport:["Private Car (recommended)","Public Mini-Bus from Mansehra","Jeep from Naran to lakes","Horses for Saif ul Malook in season"],
    distance:248,
    images:["https://picsum.photos/seed/naran1/800/500","https://picsum.photos/seed/naran2/400/260","https://picsum.photos/seed/naran3/400/260"]
  },
  {
    id:5, name:"Swat Valley", region:"north", category:["north","adventure"],
    img:"https://picsum.photos/seed/swatvalley/600/400",
    desc:"The 'Switzerland of Pakistan' — emerald hills, rivers, waterfalls, and ancient Buddhist sites make Swat an all-season destination.",
    weather:"Pleasant • 10–30°C", bestTime:"April–October", budget:"PKR 15,000–35,000",
    safety:"High", safetyClass:"safety-high", badge:"🇵🇰 Must Visit", badgeClass:"",
    duration:"3–5 Days", startingPrice:15000,
    attractions:["Kalam Valley","Malam Jabba Ski Resort","Mahodand Lake","Marghazar Palace","Udegram Ruins","Fizagat Park"],
    description:"Swat Valley has transformed into one of Pakistan's safest and most visited destinations. Known as the 'Switzerland of Pakistan', it features emerald meadows, rushing rivers, ski resorts, and rich Buddhist heritage spanning over 2,000 years.",
    routes:{Islamabad:"Via M1 Motorway → Swat Motorway (~3.5 hrs)",Lahore:"Via GT Road → Swat Motorway (~6 hrs)",Karachi:"Fly Islamabad or Peshawar, drive 3–4 hrs"},
    transport:["Private Car (easiest)","Daewoo Bus to Swat","Public coaches from Peshawar","Local vans for upper Swat"],
    distance:256,
    images:["https://picsum.photos/seed/swat1/800/500","https://picsum.photos/seed/swat2/400/260","https://picsum.photos/seed/swat3/400/260"]
  },
  {
    id:6, name:"Murree", region:"north", category:["north"],
    img:"https://picsum.photos/seed/murreehills/600/400",
    desc:"Pakistan's most beloved hill station. Pine-scented trails, colonial architecture, and cool mountain air just 70 km from Islamabad.",
    weather:"Cool • 0–25°C (Snow in winter)", bestTime:"Year-round", budget:"PKR 8,000–20,000",
    safety:"High", safetyClass:"safety-high", badge:"❄ Hill Station", badgeClass:"",
    duration:"2–3 Days", startingPrice:8000,
    attractions:["Mall Road","Pindi Point","Kashmir Point","Ayubia National Park","Nathia Gali","Mushkpuri Trek"],
    description:"Murree is Pakistan's oldest and most accessible hill station, established in 1851. Sitting at 2,290m, it offers a delightful escape from summer heat with Victorian-era buildings, chairlifts, pine forests, and spectacular views.",
    routes:{Islamabad:"Via M2 Motorway Exit (~1.5 hrs)",Lahore:"Via GT Road → M2 (~3.5 hrs)",Karachi:"Fly Islamabad, drive 1.5 hrs"},
    transport:["Private Car","PTDC buses from Rawalpindi","Daewoo to Pindi + local taxi","Online taxis (InDriver, Careem)"],
    distance:72,
    images:["https://picsum.photos/seed/murree1/800/500","https://picsum.photos/seed/murree2/400/260","https://picsum.photos/seed/murree3/400/260"]
  },
  {
    id:7, name:"Lahore", region:"central", category:["central","cultural"],
    img:"https://picsum.photos/seed/lahorecity/600/400",
    desc:"Pakistan's cultural capital and culinary paradise. Mughal masterpieces, vibrant bazaars, Punjabi hospitality, and legendary food.",
    weather:"Hot–Warm • 5–42°C", bestTime:"Oct–March", budget:"PKR 10,000–30,000",
    safety:"High", safetyClass:"safety-high", badge:"🏛 Culture", badgeClass:"cultural",
    duration:"2–4 Days", startingPrice:10000,
    attractions:["Lahore Fort","Badshahi Mosque","Shalimar Gardens","Walled City","Wagah Border","Anarkali Bazaar"],
    description:"Lahore — the heart of Pakistan. A city where Mughal grandeur meets modern ambition. Home to UNESCO World Heritage sites, the legendary food street, and the most vibrant cultural festivals, Lahore is a feast for all senses.",
    routes:{Islamabad:"Via M2 Motorway (~3.5 hrs)",Lahore:"Local city",Karachi:"Fly 1.5 hrs or Train 15 hrs"},
    transport:["Private Car","Daewoo Business Class","Pakistan Railways (Green Line)","PIA direct flight from all cities"],
    distance:0,
    images:["https://picsum.photos/seed/lahore1/800/500","https://picsum.photos/seed/lahore2/400/260","https://picsum.photos/seed/lahore3/400/260"]
  },
  {
    id:8, name:"Islamabad", region:"central", category:["central","cultural"],
    img:"https://picsum.photos/seed/islamabadcity/600/400",
    desc:"Pakistan's modern, planned capital. Faisal Mosque, Margalla Hills, diplomatic enclave, and the cleanest city in Pakistan.",
    weather:"Pleasant • 5–38°C", bestTime:"Oct–April", budget:"PKR 12,000–35,000",
    safety:"High", safetyClass:"safety-high", badge:"🏙 Capital", badgeClass:"cultural",
    duration:"1–3 Days", startingPrice:12000,
    attractions:["Faisal Mosque","Margalla Hills","Pakistan Monument","Rawal Lake","Lok Virsa Museum","Daman-e-Koh"],
    description:"Islamabad is Pakistan's capital city, purpose-built in the 1960s. With the Margalla Hills as its backdrop, it offers modern architecture, green spaces, diplomatic culture, and proximity to the best northern routes.",
    routes:{Islamabad:"Local city",Lahore:"Via M2 Motorway (~3.5 hrs)",Karachi:"Fly 1.5 hrs or overnight train"},
    transport:["Private Car","Metro Bus System","Online Taxis","PIA/AirSial flights from all cities"],
    distance:0,
    images:["https://picsum.photos/seed/islamabad1/800/500","https://picsum.photos/seed/islamabad2/400/260","https://picsum.photos/seed/islamabad3/400/260"]
  },
  {
    id:9, name:"Multan", region:"central", category:["central","cultural"],
    img:"https://picsum.photos/seed/multancity/600/400",
    desc:"The 'City of Saints' — ancient shrines, blue pottery, mango orchards, and centuries-old Sufi heritage make Multan mystical.",
    weather:"Hot–Warm • 8–48°C", bestTime:"Oct–March", budget:"PKR 8,000–22,000",
    safety:"High", safetyClass:"safety-high", badge:"☪ Heritage", badgeClass:"cultural",
    duration:"2–3 Days", startingPrice:8000,
    attractions:["Shrine of Bahauddin Zakariya","Multan Fort","Shah Rukn-e-Alam","Blue Pottery Workshops","Ghanta Ghar","Multan Museum"],
    description:"Multan is one of South Asia's oldest surviving cities, with a history spanning 5,000 years. Known as the City of Saints, it is home to magnificent Sufi shrines, vibrant blue-glazed pottery, silk weaving traditions, and the finest mangoes in Pakistan.",
    routes:{Islamabad:"Via M2 → Lahore → M5 Motorway (~6 hrs)",Lahore:"Via M5 Motorway (~3.5 hrs)",Karachi:"PIA flight ~1.5 hrs or Tezgam train"},
    transport:["Private Car via M5 Motorway","Pakistan Railways Tezgam/Khyber Mail","PIA/Airblue flights","Daewoo Bus from Lahore"],
    distance:340,
    images:["https://picsum.photos/seed/multan1/800/500","https://picsum.photos/seed/multan2/400/260","https://picsum.photos/seed/multan3/400/260"]
  },
  {
    id:10, name:"Gwadar", region:"south", category:["south","adventure"],
    img:"https://picsum.photos/seed/gwadarcoast/600/400",
    desc:"Pakistan's gem on the Arabian Sea. CPEC's crown jewel offers pristine beaches, fresh seafood, and dramatic cliffs on the Makran coast.",
    weather:"Warm • 20–40°C", bestTime:"Oct–March", budget:"PKR 25,000–55,000",
    safety:"Moderate", safetyClass:"safety-moderate", badge:"🌊 Coastal", badgeClass:"coastal",
    duration:"3–4 Days", startingPrice:25000,
    attractions:["Hammerhead Point","Gwadar Beach","Ormara Beaches","Kund Malir","CPEC Projects","Gwadar Fish Harbor"],
    description:"Gwadar is transforming from a quiet fishing village to an international deep-sea port city under CPEC. Stunning Makran Coastal Highway vistas, Hammerhead rock formations, and the freshest seafood in Pakistan make it an emerging destination unlike any other.",
    routes:{Islamabad:"Via Quetta or fly to Gwadar (~2 hrs flight)",Lahore:"Fly to Gwadar via Karachi",Karachi:"Via Makran Coastal Highway (~9 hrs scenic drive)"},
    transport:["Private Car via Makran Coastal Highway","PIA Flight from Karachi/Islamabad","Shared taxis locally","Boat tours available"],
    distance:690,
    images:["https://picsum.photos/seed/gwadar1/800/500","https://picsum.photos/seed/gwadar2/400/260","https://picsum.photos/seed/gwadar3/400/260"]
  },
  {
    id:11, name:"Karachi", region:"south", category:["south"],
    img:"https://picsum.photos/seed/karachicity/600/400",
    desc:"Pakistan's economic powerhouse. Clifton Beach, bustling bazaars, amazing cuisine, colonial heritage, and incredible city life.",
    weather:"Hot–Humid • 18–38°C", bestTime:"Oct–March", budget:"PKR 12,000–30,000",
    safety:"Moderate", safetyClass:"safety-moderate", badge:"🌆 Megacity", badgeClass:"",
    duration:"2–4 Days", startingPrice:12000,
    attractions:["Clifton Beach","Quaid-e-Azam Mausoleum","Pakistan Maritime Museum","Mohatta Palace","Saddar Bazaar","Hawks Bay"],
    description:"Karachi is Pakistan's biggest city and economic engine with a population of over 20 million. The City of Lights has beaches, colonial history, incredible food (especially biryani and karahi), vibrant arts scene, and is the gateway to Balochistan's coastal beauty.",
    routes:{Islamabad:"Fly 1.5 hrs or overnight train (Tezgam)",Lahore:"Fly 1.5 hrs or Lahore–Karachi Express",Karachi:"Local city"},
    transport:["Private Car","BRT/Metro Bus","Online Taxis (Careem, InDriver)","PIA flights from all cities"],
    distance:0,
    images:["https://picsum.photos/seed/karachi1/800/500","https://picsum.photos/seed/karachi2/400/260","https://picsum.photos/seed/karachi3/400/260"]
  },
  {
    id:12, name:"Cholistan Desert", region:"south", category:["south","adventure"],
    img:"https://picsum.photos/seed/cholistandesert/600/400",
    desc:"Pakistan's golden desert. Roam vast sand dunes, spot wildlife, witness Jeep Rally action, and visit the haunting Derawar Fort.",
    weather:"Hot–Cold • -2–50°C", bestTime:"Oct–February", budget:"PKR 15,000–35,000",
    safety:"Moderate", safetyClass:"safety-moderate", badge:"🏜 Desert", badgeClass:"adventure",
    duration:"2–3 Days", startingPrice:15000,
    attractions:["Derawar Fort","Sand Dunes Camping","Cholistan Jeep Rally","Marot Fort","Desert Wildlife","Camel Safari"],
    description:"Cholistan (Rohi) is Pakistan's great desert spanning 16,000 sq km in southern Punjab. The 30+ forts along the ancient Hakra River bed hint at a thriving Bronze Age civilization. Derawar Fort is perhaps the most photogenic fort in all of Pakistan.",
    routes:{Islamabad:"Via Lahore → Bahawalpur → Cholistan (~8 hrs)",Lahore:"Via Sahiwal → Bahawalpur → Cholistan (~4 hrs)",Karachi:"Via DG Khan or fly to Bahawalpur"},
    transport:["Private 4WD/Jeep (essential)","Daewoo to Bahawalpur + jeep hire","Private Car with experienced driver","Organized desert safari tours"],
    distance:420,
    images:["https://picsum.photos/seed/cholistan1/800/500","https://picsum.photos/seed/cholistan2/400/260","https://picsum.photos/seed/cholistan3/400/260"]
  }
];

const packages = [
  {
    id:1, title:"5 Days Hunza Deluxe Tour", type:"Northern Adventure",
    img:"https://picsum.photos/seed/pkg_hunza/600/380",
    price:45000, oldPrice:65000, discount:"31% OFF",
    duration:"5 Days / 4 Nights", includes:["Hotel","Transport","Guide","Meals"],
    features:[{icon:"fa-hotel",text:"4★ Hotel"},{icon:"fa-bus",text:"Private AC Coach"},{icon:"fa-user-tie",text:"Local Guide"}],
    desc:"Explore Hunza Valley with a luxurious 5-day itinerary covering Attabad Lake, Baltit Fort, Rakaposhi view, and Eagle's Nest."
  },
  {
    id:2, title:"7 Days Skardu Adventure", type:"Trekking & Peaks",
    img:"https://picsum.photos/seed/pkg_skardu/600/380",
    price:72000, oldPrice:95000, discount:"24% OFF",
    duration:"7 Days / 6 Nights", includes:["Hotel","Transport","Guide","Breakfast"],
    features:[{icon:"fa-hotel",text:"Mountain Lodge"},{icon:"fa-car",text:"4WD Jeep"},{icon:"fa-mountain",text:"Trekking Gear"}],
    desc:"Deosai Plains, Shangrila Resort, Upper Kachura, and Satpara Lake — the ultimate Skardu adventure for thrill-seekers."
  },
  {
    id:3, title:"3 Days Swat Family Tour", type:"Family & Leisure",
    img:"https://picsum.photos/seed/pkg_swat/600/380",
    price:22000, oldPrice:30000, discount:"27% OFF",
    duration:"3 Days / 2 Nights", includes:["Hotel","Transport","Guide"],
    features:[{icon:"fa-hotel",text:"Family Hotel"},{icon:"fa-bus",text:"AC Coaster"},{icon:"fa-child",text:"Kid Friendly"}],
    desc:"Kalam Valley, Mahodand Lake, and Malam Jabba ski resort — a complete family escape in the Switzerland of Pakistan."
  },
  {
    id:4, title:"2 Days Murree Quick Escape", type:"Weekend Getaway",
    img:"https://picsum.photos/seed/pkg_murree/600/380",
    price:12000, oldPrice:16000, discount:"25% OFF",
    duration:"2 Days / 1 Night", includes:["Hotel","Transport"],
    features:[{icon:"fa-hotel",text:"3★ Hotel"},{icon:"fa-car",text:"Sedan Car"},{icon:"fa-snowflake",text:"Winter Views"}],
    desc:"Mall Road, Pindi Point, Nathia Gali, and Ayubia chairlift — the perfect weekend escape from the city heat."
  },
  {
    id:5, title:"4 Days Lahore Heritage Tour", type:"Cultural Heritage",
    img:"https://picsum.photos/seed/pkg_lahore/600/380",
    price:28000, oldPrice:38000, discount:"26% OFF",
    duration:"4 Days / 3 Nights", includes:["Hotel","Transport","Guide","Dinner"],
    features:[{icon:"fa-hotel",text:"Heritage Hotel"},{icon:"fa-car",text:"Private Car"},{icon:"fa-landmark",text:"All Entry Fees"}],
    desc:"Lahore Fort, Badshahi Mosque, Shalimar Gardens, Wagah Border, and a legendary Food Street dinner — culture overload!"
  },
  {
    id:6, title:"3 Days Gwadar Coastal Trip", type:"Beach & Coastal",
    img:"https://picsum.photos/seed/pkg_gwadar/600/380",
    price:35000, oldPrice:48000, discount:"27% OFF",
    duration:"3 Days / 2 Nights", includes:["Hotel","Transport","Guide","Seafood Dinner"],
    features:[{icon:"fa-hotel",text:"Coastal Hotel"},{icon:"fa-car",text:"Private SUV"},{icon:"fa-fish",text:"Fresh Seafood"}],
    desc:"Hammerhead Point, Gwadar Beach, Ormara, and Kund Malir — the Makran coast like you've never seen before."
  }
];

const routesData = [
  {from:"Islamabad", to:"Hunza",    distance:"612 km",  time:"14–16 hrs", vehicle:"SUV / 4WD",        road:"Good",           roadClass:"road-good", safety:"High",     best:"May–October"},
  {from:"Lahore",    to:"Skardu",   distance:"950 km",  time:"20–22 hrs", vehicle:"4WD Jeep",          road:"Avg on KKH",     roadClass:"road-avg",  safety:"High",     best:"June–September"},
  {from:"Karachi",   to:"Gwadar",   distance:"690 km",  time:"8–10 hrs",  vehicle:"Private Car / SUV", road:"Good (MKH)",     roadClass:"road-good", safety:"Moderate", best:"Oct–March"},
  {from:"Lahore",    to:"Multan",   distance:"338 km",  time:"3.5–4 hrs", vehicle:"Any Vehicle",       road:"Excellent (M5)", roadClass:"road-good", safety:"High",     best:"Year-round"},
  {from:"Islamabad", to:"Swat",     distance:"256 km",  time:"3.5–4 hrs", vehicle:"Private Car",       road:"Excellent",      roadClass:"road-good", safety:"High",     best:"April–October"},
  {from:"Lahore",    to:"Naran",    distance:"400 km",  time:"7–8 hrs",   vehicle:"SUV / Car",         road:"Avg–Seasonal",   roadClass:"road-avg",  safety:"High",     best:"June–September"},
  {from:"Peshawar",  to:"Swat",     distance:"105 km",  time:"2–2.5 hrs", vehicle:"Private Car",       road:"Excellent",      roadClass:"road-good", safety:"High",     best:"April–October"},
  {from:"Peshawar",  to:"Hunza",    distance:"400 km",  time:"9–10 hrs",  vehicle:"SUV / 4WD",         road:"Good (KKH)",     roadClass:"road-good", safety:"High",     best:"May–October"},
  {from:"Quetta",    to:"Gwadar",   distance:"685 km",  time:"9–11 hrs",  vehicle:"Private Car / SUV", road:"Avg–Remote",     roadClass:"road-avg",  safety:"Moderate", best:"Oct–March"},
  {from:"Quetta",    to:"Multan",   distance:"620 km",  time:"8–9 hrs",   vehicle:"Any Vehicle",       road:"Good",           roadClass:"road-good", safety:"High",     best:"Year-round"}
];

const reviews = [
  {
    text:"Hunza Valley completely blew my mind. The PAK Tour Guide team arranged everything flawlessly — Baltit Fort at sunset, Attabad Lake sunrise, and the warmest hospitality. A must-do journey for every Pakistani!",
    author:"Ameer Ali Khan", city:"Lahore", rating:5,
    img:"https://picsum.photos/seed/rev1face/60/60"
  },
  {
    text:"The 7-day Skardu package was beyond worth it. Deosai Plains left us speechless — infinite skies, golden grasslands, and Himalayan brown bears in the wild. PAK Tour Guide handled every detail perfectly.",
    author:"Sara Malik", city:"Karachi", rating:5,
    img:"https://picsum.photos/seed/rev2face/60/60"
  },
  {
    text:"I was hesitant about the Cholistan Desert trip but it turned out to be the most unique experience of my life. Camping under the stars next to Derawar Fort, camel rides at dawn — pure magic.",
    author:"Usman Raza", city:"Islamabad", rating:5,
    img:"https://picsum.photos/seed/rev3face/60/60"
  },
  {
    text:"The Swat Family Tour was perfect for us with two young kids. The route was smooth, hotels were comfortable, and the guide was exceptionally knowledgeable. Mahodand Lake is out of this world!",
    author:"Fatima Shaukat", city:"Peshawar", rating:5,
    img:"https://picsum.photos/seed/rev4face/60/60"
  },
  {
    text:"Lahore Heritage Tour was an emotional journey through our history. Standing at Badshahi Mosque at Fajr time, then breakfast at Haveli Restaurant — PAK Tour Guide turned a city tour into a life experience.",
    author:"Hamid Mehmood", city:"Multan", rating:5,
    img:"https://picsum.photos/seed/rev5face/60/60"
  }
];

/* =========================================
   STATE
   ========================================= */
let cart = JSON.parse(localStorage.getItem('ptg_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('ptg_wishlist') || '[]');
let currentSlide = 0;
let progressTimer = null;
let progressVal = 0;
let currentReview = 0;
let reviewTimer = null;

/* =========================================
   INIT
   ========================================= */
document.addEventListener('DOMContentLoaded', function() {
  renderDestinations(destinations);
  renderRoutes();
  renderPackages();
  renderReviews();
  renderCart();
  updateCartCount();
  startHeroSlider();
  startCountdown();
  initScrollReveal();
  initFilterBtns();
  initNavScroll();
  initActiveNavLinks();
});

/* =========================================
   NAVBAR SCROLL
   ========================================= */
function initNavScroll() {
  var navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* =========================================
   MOBILE MENU
   ========================================= */
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

/* =========================================
   ACTIVE NAV LINK (BUG 14 FIX)
   ========================================= */
function initActiveNavLinks() {
  var sections = document.querySelectorAll('section[id], footer[id]');
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function(link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(function(s) { observer.observe(s); });
}

/* =========================================
   HERO SLIDER
   ========================================= */
function startHeroSlider() {
  progressVal = 0;
  clearInterval(progressTimer);
  progressTimer = setInterval(function() {
    progressVal += 0.33;
    document.getElementById('progressBar').style.width = progressVal + '%';
    if (progressVal >= 100) {
      progressVal = 0;
      changeSlide(1);
    }
  }, 16);
}

function changeSlide(dir) {
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  progressVal = 0;
  document.getElementById('progressBar').style.width = '0%';
}

function goToSlide(n) {
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = n;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  progressVal = 0;
  document.getElementById('progressBar').style.width = '0%';
}

/* =========================================
   COUNTDOWN
   ========================================= */
function startCountdown() {
  var target = new Date();
  target.setDate(target.getDate() + 3);
  target.setHours(23, 59, 59, 0);
  function tick() {
    var now = new Date();
    var diff = target - now;
    if (diff <= 0) {
      document.getElementById('countdown-timer').textContent = 'Offer Expired!';
      return;
    }
    var h = Math.floor(diff / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);
    document.getElementById('countdown-timer').textContent =
      '🔥 Deal Ends: ' + pad(h) + ':' + pad(m) + ':' + pad(s);
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  tick();
  setInterval(tick, 1000);
}

/* =========================================
   RENDER DESTINATIONS
   ========================================= */
function renderDestinations(list) {
  var grid = document.getElementById('destinationsGrid');
  grid.innerHTML = '';
  list.forEach(function(d) {
    var inWish = wishlist.indexOf(d.id) !== -1;
    var card = document.createElement('div');
    card.className = 'dest-card reveal';
    card.dataset.categories = d.category.join(',');
    card.innerHTML =
      '<div class="card-img">' +
        '<img src="' + d.img + '" alt="' + d.name + '" loading="lazy" />' +
        '<span class="card-badge ' + d.badgeClass + '">' + d.badge + '</span>' +
        '<button class="wishlist-btn' + (inWish ? ' active' : '') + '" onclick="toggleWishlist(' + d.id + ', this)">' +
          '<i class="fa' + (inWish ? 's' : 'r') + ' fa-heart"></i>' +
        '</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<h3>' + d.name + '</h3>' +
        '<p>' + d.desc + '</p>' +
        '<div class="card-meta">' +
          '<span><i class="fas fa-cloud-sun"></i>' + d.weather + '</span>' +
          '<span><i class="fas fa-calendar"></i>' + d.bestTime + '</span>' +
          '<span><i class="fas fa-clock"></i>' + d.duration + '</span>' +
        '</div>' +
        '<div class="card-footer-row">' +
          '<span class="card-budget">From <span>' + d.budget + '</span></span>' +
          '<span class="safety-badge ' + d.safetyClass + '">' + (d.safety === 'High' ? '✅' : d.safety === 'Moderate' ? '⚠️' : '❗') + ' ' + d.safety + ' Safety</span>' +
        '</div>' +
        '<button class="btn-view" onclick="openModal(' + d.id + ')">View Details <i class="fas fa-arrow-right"></i></button>' +
      '</div>';
    grid.appendChild(card);
  });
  initScrollReveal();
}

/* =========================================
   FILTER
   ========================================= */
function initFilterBtns() {
  document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      document.querySelectorAll('.dest-card').forEach(function(card) {
        var cats = card.dataset.categories || '';
        card.style.display = (f === 'all' || cats.indexOf(f) !== -1) ? '' : 'none';
      });
    });
  });
}

/* =========================================
   WISHLIST
   ========================================= */
function toggleWishlist(id, btn) {
  var idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.classList.add('active');
    btn.innerHTML = '<i class="fas fa-heart"></i>';
    showToast('❤️ Added to Wishlist!');
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove('active');
    btn.innerHTML = '<i class="far fa-heart"></i>';
    showToast('Removed from Wishlist');
  }
  localStorage.setItem('ptg_wishlist', JSON.stringify(wishlist));
}

/* =========================================
   DESTINATION MODAL
   ========================================= */
function openModal(id) {
  var d = destinations.find(function(x) { return x.id === id; });
  if (!d) return;

  document.getElementById('modalGallery').innerHTML =
    '<img src="' + d.images[0] + '" alt="' + d.name + '" />' +
    '<div class="modal-gallery-sub">' +
      '<img src="' + d.images[1] + '" alt="' + d.name + '" />' +
      '<img src="' + d.images[2] + '" alt="' + d.name + '" />' +
    '</div>';

  var transIcons = ['fa-car','fa-bus','fa-train','fa-plane'];
  var transportHTML = d.transport.map(function(t, i) {
    var parts = t.split(' (');
    return '<div class="transport-card">' +
      '<i class="fas ' + transIcons[i % transIcons.length] + '"></i>' +
      '<strong>' + parts[0] + '</strong>' +
      '<span>' + (parts[1] ? parts[1].replace(')','') : 'Available') + '</span>' +
    '</div>';
  }).join('');

  var routeRows = Object.entries(d.routes).map(function(entry) {
    return '<li><strong>' + entry[0] + ':</strong> ' + entry[1] + '</li>';
  }).join('');

  document.getElementById('modalBody').innerHTML =
    '<h2>' + d.name + '</h2>' +
    '<p>' + d.description + '</p>' +
    '<div class="modal-tags">' +
      '<span class="modal-tag"><i class="fas fa-clock"></i> ' + d.duration + '</span>' +
      '<span class="modal-tag"><i class="fas fa-calendar"></i> ' + d.bestTime + '</span>' +
      '<span class="modal-tag"><i class="fas fa-rupee-sign"></i> ' + d.budget + '</span>' +
      '<span class="modal-tag"><i class="fas fa-shield-alt"></i> ' + d.safety + ' Safety</span>' +
    '</div>' +
    '<div class="modal-grid">' +
      '<div class="modal-section"><h4><i class="fas fa-star"></i> Top Attractions</h4><ul>' +
        d.attractions.map(function(a) { return '<li>' + a + '</li>'; }).join('') +
      '</ul></div>' +
      '<div class="modal-section"><h4><i class="fas fa-route"></i> Routes from Cities</h4><ul>' + routeRows + '</ul></div>' +
    '</div>' +
    '<div class="modal-section" style="margin-bottom:20px;"><h4><i class="fas fa-car"></i> Transport Options</h4>' +
      '<div class="transport-grid">' + transportHTML + '</div>' +
    '</div>' +
    '<div class="fuel-calc">' +
      '<h4>⛽ Fuel Cost Estimator</h4>' +
      '<div class="fuel-row">' +
        '<label>Distance (km):</label>' +
        '<input type="number" id="fuelDist" value="' + (d.distance || 300) + '" oninput="calcFuel()" />' +
        '<label>Fuel Price (PKR/L):</label>' +
        '<input type="number" id="fuelPrice" value="320" oninput="calcFuel()" />' +
        '<label>Mileage (km/L):</label>' +
        '<input type="number" id="fuelMileage" value="12" oninput="calcFuel()" />' +
      '</div>' +
      '<div class="fuel-result" id="fuelResult"></div>' +
    '</div>' +
    '<div class="modal-book">' +
      '<button class="btn-primary" onclick="addToCart(\'' + d.name.replace(/'/g, "\\'") + ' Tour\', ' + (d.startingPrice || 45000) + ', \'' + d.images[0] + '\'); closeModalBtn();">' +
        '<i class="fas fa-shopping-bag"></i> Book This Tour' +
      '</button>' +
      '<button class="btn-secondary" onclick="closeModalBtn()">' +
        '<i class="fas fa-times"></i> Close' +
      '</button>' +
    '</div>';

  calcFuel();
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function calcFuel() {
  var dist = parseFloat(document.getElementById('fuelDist').value) || 0;
  var price = parseFloat(document.getElementById('fuelPrice').value) || 0;
  var mileage = parseFloat(document.getElementById('fuelMileage').value) || 1;
  var litres = dist / mileage;
  var cost = litres * price;
  document.getElementById('fuelResult').textContent =
    '🚗 Estimated Fuel Cost: PKR ' + Math.round(cost).toLocaleString() +
    ' (' + Math.round(litres) + ' litres for ' + dist + ' km)';
}

function closeModalBtn() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* =========================================
   ROUTES
   ========================================= */
function renderRoutes() {
  var grid = document.getElementById('routesGrid');
  routesData.forEach(function(r) {
    var card = document.createElement('div');
    card.className = 'route-card reveal';
    card.innerHTML =
      '<div class="route-card-header">' +
        '<span class="route-cities">' + r.from + ' <span>→</span> ' + r.to + '</span>' +
        '<span class="route-rating">⭐ ' + r.safety + '</span>' +
      '</div>' +
      '<div class="route-stats">' +
        '<div class="route-stat"><label>Distance</label><span class="route-value">' + r.distance + '</span></div>' +
        '<div class="route-stat"><label>Travel Time</label><span class="route-value">' + r.time + '</span></div>' +
        '<div class="route-stat"><label>Best Vehicle</label><span class="route-value">' + r.vehicle + '</span></div>' +
        '<div class="route-stat"><label>Best Season</label><span class="route-value">' + r.best + '</span></div>' +
      '</div>' +
      '<span class="road-status ' + r.roadClass + '"><i class="fas fa-road"></i> Road: ' + r.road + '</span>';
    grid.appendChild(card);
  });
}

function findRoute() {
  var from = document.getElementById('routeFrom').value;
  var to = document.getElementById('routeTo').value;
  if (!from || !to) { showToast('⚠️ Please select both From and To cities', 'error'); return; }

  var route = routesData.find(function(r) {
    return r.from.toLowerCase() === from.toLowerCase() && r.to.toLowerCase() === to.toLowerCase();
  });

  var el = document.getElementById('routeResult');
  el.classList.add('show');

  if (route) {
    el.innerHTML =
      '<h3>🗺️ Route: ' + route.from + ' → ' + route.to + '</h3>' +
      '<div class="route-info-grid">' +
        '<div class="route-info-item"><i class="fas fa-road"></i><strong>' + route.distance + '</strong><span>Distance</span></div>' +
        '<div class="route-info-item"><i class="fas fa-clock"></i><strong>' + route.time + '</strong><span>Travel Time</span></div>' +
        '<div class="route-info-item"><i class="fas fa-car"></i><strong>' + route.vehicle + '</strong><span>Recommended</span></div>' +
        '<div class="route-info-item"><i class="fas fa-shield-alt"></i><strong>' + route.safety + '</strong><span>Safety</span></div>' +
        '<div class="route-info-item"><i class="fas fa-calendar"></i><strong>' + route.best + '</strong><span>Best Season</span></div>' +
        '<div class="route-info-item"><i class="fas fa-flag"></i><strong>' + route.road + '</strong><span>Road Condition</span></div>' +
      '</div>';
  } else {
    el.innerHTML =
      '<h3>ℹ️ ' + from + ' → ' + to + '</h3>' +
      '<p style="color:rgba(255,255,255,0.7);margin-top:12px;">We recommend flying for this route or contact our team for a custom plan.<br/>📞 Call: 0800-PAKISTAN</p>';
  }
}

/* =========================================
   PACKAGES
   ========================================= */
function renderPackages() {
  var grid = document.getElementById('packagesGrid');
  packages.forEach(function(p) {
    var inWish = wishlist.indexOf('pkg_' + p.id) !== -1;
    var feats = p.features.map(function(f) {
      return '<span><i class="fas ' + f.icon + '"></i>' + f.text + '</span>';
    }).join('');
    var tags = p.includes.map(function(t) {
      return '<span class="pkg-tag">' + t + '</span>';
    }).join('');

    var card = document.createElement('div');
    card.className = 'pkg-card reveal';
    card.innerHTML =
      '<div class="pkg-img">' +
        '<img src="' + p.img + '" alt="' + p.title + '" loading="lazy" />' +
        '<span class="pkg-discount">' + p.discount + '</span>' +
        '<span class="pkg-type">' + p.type + '</span>' +
      '</div>' +
      '<div class="pkg-body">' +
        '<h3>' + p.title + '</h3>' +
        '<div class="pkg-features">' + feats + '</div>' +
        '<p class="pkg-desc">' + p.desc + '</p>' +
        '<div class="pkg-includes">' + tags + '</div>' +
        '<div class="pkg-footer">' +
          '<div class="pkg-price">' +
            '<span class="old">PKR ' + p.oldPrice.toLocaleString() + '</span>' +
            '<span class="current">PKR ' + p.price.toLocaleString() + '</span>' +
            '<span class="per">per person</span>' +
          '</div>' +
          '<div class="pkg-actions">' +
            '<button class="btn-wish' + (inWish ? ' active' : '') + '" onclick="togglePkgWish(' + p.id + ', this)">' +
              '<i class="fa' + (inWish ? 's' : 'r') + ' fa-heart"></i>' +
            '</button>' +
            '<button class="btn-cart-add" onclick="addToCart(\'' + p.title + '\', ' + p.price + ', \'' + p.img + '\')">' +
              '<i class="fas fa-shopping-bag"></i> Add' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    grid.appendChild(card);
  });
}

function togglePkgWish(id, btn) {
  var key = 'pkg_' + id;
  var idx = wishlist.indexOf(key);
  if (idx === -1) {
    wishlist.push(key);
    btn.classList.add('active');
    btn.innerHTML = '<i class="fas fa-heart"></i>';
    showToast('❤️ Added to Wishlist!');
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove('active');
    btn.innerHTML = '<i class="far fa-heart"></i>';
    showToast('Removed from Wishlist');
  }
  localStorage.setItem('ptg_wishlist', JSON.stringify(wishlist));
}

/* =========================================
   CART
   ========================================= */
function addToCart(name, price, img) {
  var existing = cart.find(function(c) { return c.name === name; });
  if (existing) {
    existing.qty++;
  } else {
    cart.push({name: name, price: price, img: img, qty: 1});
  }
  saveCart();
  renderCart();
  updateCartCount();
  showToast('✅ Tour Reserved! View in cart.', 'success');
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  saveCart(); renderCart(); updateCartCount();
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart(); renderCart(); updateCartCount();
}

function saveCart() {
  localStorage.setItem('ptg_cart', JSON.stringify(cart));
}

function updateCartCount() {
  var total = cart.reduce(function(a, c) { return a + c.qty; }, 0);
  document.getElementById('cartCount').textContent = total;
}

function renderCart() {
  var el = document.getElementById('cartItems');
  var totalEl = document.getElementById('cartTotal');
  if (cart.length === 0) {
    el.innerHTML = '<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Your cart is empty.<br/>Browse packages to add tours!</p></div>';
    totalEl.textContent = 'PKR 0';
    return;
  }
  var total = 0;
  el.innerHTML = '';
  cart.forEach(function(item, idx) {
    total += item.price * item.qty;
    var div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML =
      '<img src="' + item.img + '" alt="' + item.name + '" />' +
      '<div class="cart-item-info">' +
        '<h4>' + item.name + '</h4>' +
        '<p>PKR ' + item.price.toLocaleString() + ' per person</p>' +
        '<div class="cart-item-qty">' +
          '<button onclick="changeQty(' + idx + ', -1)">−</button>' +
          '<span>' + item.qty + '</span>' +
          '<button onclick="changeQty(' + idx + ', 1)">+</button>' +
          '<button class="btn-remove" onclick="removeFromCart(' + idx + ')"><i class="fas fa-trash"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="cart-item-price">PKR ' + (item.price * item.qty).toLocaleString() + '</div>';
    el.appendChild(div);
  });
  totalEl.textContent = 'PKR ' + total.toLocaleString();
}

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
  var isOpen = document.getElementById('cartDrawer').classList.contains('open');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function proceedBooking() {
  if (cart.length === 0) { showToast('⚠️ Cart is empty!', 'error'); return; }
  showToast('🎉 Booking Request Sent! Our team will contact you shortly.', 'success');
  cart = [];
  saveCart(); renderCart(); updateCartCount();
  setTimeout(toggleCart, 1500);
}

/* =========================================
   REVIEWS SLIDER
   ========================================= */
function renderReviews() {
  var track = document.getElementById('reviewsTrack');
  var dotsEl = document.getElementById('reviewDots');
  track.innerHTML = '';
  dotsEl.innerHTML = '';
  currentReview = 0;

  reviews.forEach(function(r, i) {
    var stars = '★★★★★'.slice(0, r.rating);
    var card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML =
      '<div class="review-stars">' + stars + '</div>' +
      '<p class="review-text">"' + r.text + '"</p>' +
      '<div class="review-author">' +
        '<img src="' + r.img + '" alt="' + r.author + '" class="review-avatar" />' +
        '<div class="review-info">' +
          '<strong>' + r.author + '</strong>' +
          '<span><i class="fas fa-map-marker-alt"></i> ' + r.city + '</span>' +
        '</div>' +
      '</div>';
    track.appendChild(card);

    var dot = document.createElement('span');
    dot.className = 'rev-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('data-index', i);
    dot.onclick = function() { goToReview(parseInt(this.getAttribute('data-index'))); };
    dotsEl.appendChild(dot);
  });

  document.getElementById('revPrev').onclick = function() { changeReview(-1); };
  document.getElementById('revNext').onclick = function() { changeReview(1); };

  clearInterval(reviewTimer);
  reviewTimer = setInterval(function() { changeReview(1); }, 5000);

  /* BUG 9 FIX: Use ResizeObserver so we always have correct width
     even if section wasn't visible when renderReviews() ran */
  var viewport = track.parentElement;
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(function() {
      /* Re-snap without animation on layout changes */
      track.style.transition = 'none';
      track.style.transform = 'translateX(-' + (currentReview * viewport.clientWidth) + 'px)';
      requestAnimationFrame(function() {
        track.style.transition = '';
      });
    });
    ro.observe(viewport);
  }
}

function changeReview(dir) {
  var total = reviews.length;
  goToReview((currentReview + dir + total) % total);
}

function goToReview(idx) {
  var track = document.getElementById('reviewsTrack');
  /* Each card is flex: 0 0 100%, so offset = idx * card width.
     Card width = track's parent (.reviews-viewport) clientWidth. */
  var viewport = track.parentElement;
  var cardWidth = viewport.clientWidth;

  track.style.transform = 'translateX(-' + (idx * cardWidth) + 'px)';

  /* Update dots */
  document.querySelectorAll('.rev-dot').forEach(function(dot, i) {
    dot.classList.toggle('active', i === idx);
  });

  currentReview = idx;
}

/* Re-snap on resize */
window.addEventListener('resize', function() {
  var track = document.getElementById('reviewsTrack');
  if (!track) return;
  var viewport = track.parentElement;
  var cardWidth = viewport.clientWidth;
  /* Disable transition briefly to avoid animated jump */
  track.style.transition = 'none';
  track.style.transform = 'translateX(-' + (currentReview * cardWidth) + 'px)';
  setTimeout(function() {
    track.style.transition = '';
  }, 50);
});

/* =========================================
   ACCORDION
   ========================================= */
function toggleAcc(btn) {
  var body = btn.nextElementSibling;
  var isOpen = body.classList.contains('open');
  document.querySelectorAll('.acc-body').forEach(function(b) { b.classList.remove('open'); });
  document.querySelectorAll('.acc-header').forEach(function(h) { h.classList.remove('open'); });
  if (!isOpen) {
    body.classList.add('open');
    btn.classList.add('open');
  }
}

/* =========================================
   SEARCH
   ========================================= */
function toggleSearch() {
  var overlay = document.getElementById('searchOverlay');
  overlay.classList.toggle('open');
  if (overlay.classList.contains('open')) {
    document.getElementById('searchInput').focus();
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').innerHTML = '';
  }
}

function liveSearch(query) {
  var el = document.getElementById('searchResults');
  if (!query.trim()) { el.innerHTML = ''; return; }
  var q = query.toLowerCase();
  var dRes = destinations.filter(function(d) {
    return d.name.toLowerCase().indexOf(q) !== -1 || d.desc.toLowerCase().indexOf(q) !== -1;
  });
  var pRes = packages.filter(function(p) {
    return p.title.toLowerCase().indexOf(q) !== -1;
  });
  el.innerHTML = '';
  if (!dRes.length && !pRes.length) {
    el.innerHTML = '<div class="search-result-item"><i class="fas fa-search-minus"></i> No results for "' + query + '"</div>';
    return;
  }
  dRes.forEach(function(d) {
    var div = document.createElement('div');
    div.className = 'search-result-item';
    div.innerHTML = '<i class="fas fa-map-marker-alt"></i> <strong>' + d.name + '</strong> — ' + d.desc.slice(0,65) + '...';
    div.onclick = function() { toggleSearch(); openModal(d.id); };
    el.appendChild(div);
  });
  pRes.forEach(function(p) {
    var div = document.createElement('div');
    div.className = 'search-result-item';
    div.innerHTML = '<i class="fas fa-suitcase"></i> <strong>' + p.title + '</strong> — PKR ' + p.price.toLocaleString();
    div.onclick = function() { toggleSearch(); document.getElementById('packages').scrollIntoView({behavior:'smooth'}); };
    el.appendChild(div);
  });
}

/* =========================================
   NEWSLETTER
   ========================================= */
function subscribeNewsletter() {
  var email = document.getElementById('nlEmail').value;
  if (!email || email.indexOf('@') === -1) { showToast('⚠️ Please enter a valid email', 'error'); return; }
  showToast('🎉 Subscribed! Welcome to PAK Tour Guide.', 'success');
  document.getElementById('nlEmail').value = '';
}

/* =========================================
   SCROLL REVEAL
   ========================================= */
function initScrollReveal() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.1});

  document.querySelectorAll('.reveal').forEach(function(el) {
    if (!el.classList.contains('visible')) observer.observe(el);
  });
}

/* =========================================
   TOAST
   ========================================= */
var toastTimeout;
function showToast(msg, type) {
  type = type || 'success';
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast ' + type + ' show';
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(function() { toast.classList.remove('show'); }, 3000);
}

/* =========================================
   SMOOTH SCROLL
   ========================================= */
document.addEventListener('click', function(e) {
  var link = e.target.closest('a[href^="#"]');
  if (!link) return;
  var target = document.querySelector(link.getAttribute('href'));
  if (target) {
    e.preventDefault();
    target.scrollIntoView({behavior: 'smooth', block: 'start'});
    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
  }
});

/* =========================================
   ESC KEY
   ========================================= */
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModalBtn();
    document.getElementById('searchOverlay').classList.remove('open');
    if (document.getElementById('cartDrawer').classList.contains('open')) toggleCart();
  }
});

/* Close modal when clicking overlay background */
document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModalBtn();
});
