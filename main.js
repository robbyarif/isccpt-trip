

// ==========================================
// 🚨 USER ACTION REQUIRED: ADD YOUR MAPBOX TOKEN HERE
// ==========================================
mapboxgl.accessToken = 'pk.eyJ1Ijoicm9iYnlhcmlmIiwiYSI6ImNtbXBiYzVzODBqdjAzMXNkM3MyMHVnbG8ifQ.yt0vy3di1OYL7j-4DuODXw'; // Replace with your token locally or add it via Github Actions later.

// Create the map instance
const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/dark-v11', // Mapbox beautiful dark theme
  center: [121.355, 25.071], // Overview center between Taoyuan and Tamsui
  zoom: 10,
  pitch: 20,
  bearing: 0,
  interactive: false // Typically story maps disable scrolling/panning to keep focus
});

// Define story chapters and their corresponding coordinates
const chapters = {
  'intro': {
    center: [121.355, 25.071], // Overview center spanning all locations
    zoom: 10,
    pitch: 20,
    bearing: 0
  },
  'ncu-campus': {
    center: [121.19278, 24.96833], // Coordinates for National Central University
    zoom: 15.5,
    pitch: 55,
    bearing: -10
  },
  'nanmen-market': {
    center: [121.5180, 25.0324], // Coordinates for Nanmen Market on Roosevelt Rd
    zoom: 16,
    pitch: 60,
    bearing: 45
  },
  'halal-beef-noodle': {
    center: [121.51078664410169, 25.04564779881576], // Coordinates for Halal Chinese Beef Noodles on Yanji St
    zoom: 16.5,
    pitch: 50,
    bearing: 90
  },
  'fort-san-domingo': {
    center: [121.43296371016267, 25.17551102303724], // Coordinates for Fort San Domingo in Tamsui
    zoom: 16,
    pitch: 65,
    bearing: -30
  },
  'outro': {
    center: [121.5, 25.1],
    zoom: 11,
    pitch: 20,
    bearing: 0
  }
};

// Add pin point markers for the specific locations
['ncu-campus', 'nanmen-market', 'halal-beef-noodle', 'fort-san-domingo'].forEach(chapterId => {
  new mapboxgl.Marker({ color: '#fbbc04' }) // Use the accent color we set in CSS
    .setLngLat(chapters[chapterId].center)
    .addTo(map);
});

let activeChapterName = 'intro';

function setActiveChapter(chapterName) {
  if (chapterName === activeChapterName) return;

  const config = chapters[chapterName];

  map.flyTo({
    ...config,
    duration: 3000,
    essential: true // Ensures the animation completes even if prefers-reduced-motion is on
  });

  document.getElementById(chapterName).classList.add('active');
  document.getElementById(activeChapterName).classList.remove('active');

  activeChapterName = chapterName;
}

// Intersection Observer Setup
const chapterElements = document.querySelectorAll('.chapter');
const observerOptions = {
  root: null, // Viewport
  rootMargin: '0px 0px -50% 0px', // Trigger when element hits center of viewport
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setActiveChapter(entry.target.id);
    }
  });
}, observerOptions);

chapterElements.forEach(el => observer.observe(el));
