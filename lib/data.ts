// ─────────────────────────────────────────────────────────────
// EDIT ME: all the personal content for the site lives here.
// Swap text, add more gallery photos, or change the timeline
// without touching any component code.
// ─────────────────────────────────────────────────────────────

export const NAME_FULL = "OLUWAFUNMIBI MOROLA AYINKE ELEBUTE";
export const NAME_SHORT = "Morola";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#our-story" },
  { label: "Memories", href: "#memories" },
  { label: "Letters", href: "#letters" },
  { label: "You", href: "#you" },
  { label: "Together", href: "#together" },
  { label: "Surprise", href: "#surprise" },
];

export const STORY_TITLE = "When We Laughed Together";
export const STORY_SUBTITLE = "From Roommates to Best Friends ❤️";

export const STORY_LETTER = `Happy Birthday ${NAME_FULL} 🥹❤️

It's funny how life brought us together as roommates, and somehow you became family. Looking back at all our memories, the endless laughter, random gists, serious study sessions that turned into jokes, and the moments we were simply there for each other.

Thank you for being the kind of friend who loves genuinely, encourages effortlessly, and shows up when it matters. 🥹💗

Distance may have changed how often we talk, but it has never changed what you mean to me. 😌

You'll always be one of my favorite people. 🥹❤️`;

export const ENCOURAGING_LETTER = `One thing I'll never stop appreciating about you is how much you believe in me.

You constantly encourage me to do more, dream bigger, and never settle for less.

You celebrate my wins like they're your own, and I'll never forget the times you've even sent me money just because I did well. 🥹

Thank you for always pushing me to become the best version of myself.

I love and appreciate you more than words can say. 🤍🥹`;

export const THINGS_I_LOVE = [
  { text: "Your kindness", rotate: -4 },
  { text: "Your smile", rotate: 3 },
  { text: "Your resilience", rotate: -2 },
  { text: "Your sense of humor", rotate: 5 },
  { text: "The way you always listen", rotate: -3 },
];

// Adult memory gallery — drop files into /public/gallery and list them here.
// Falls back to soft placeholder tiles if a src is missing.
export const GALLERY_IMAGES = [
  { src: "/gallery/photo-1.jpg", caption: "I love you ❤️" },
  { src: "/gallery/photo-2.jpg", caption: "On Our Matriculation Day" },
  { src: "/gallery/photo-3.jpg", caption: "The laughter I'll never forget 😂" },
  { src: "/gallery/photo-4.jpg", caption: "Just us being ourselves 💜" },
  { src: "/gallery/photo-5.jpg", caption: "More memories to create together ✨" },
];

// Baby photos — hidden until the surprise button is clicked.
// Drop files into /public/baby and list them here.
export const BABY_IMAGES = [
  { src: "/baby/baby-1.jpg", caption: "The beginning of a beautiful story 🤍" },
  { src: "/baby/baby-2.jpg", caption: "Still the same beautiful smile 🥹" },
  { src: "/baby/baby-3.jpg", caption: "Some things never change 💜" },
];

export const FUTURE_TIMELINE = [
  { icon: "✈️", label: "Travel", desc: "New cities, new gist, same energy." },
  { icon: "🎓", label: "Graduation", desc: "Watching you receive that certificate." },
  { icon: "💼", label: "Start a Business", desc: "Building something of our own." },
  { icon: "🎵", label: "Attend Concerts", desc: "Losing our voices singing along." },
  { icon: "❤️", label: "Grow Old Together", desc: "Still best friends, decades from now." },
];

export const FINAL_LETTER = `Thank you for every laugh, every tear, every prayer, every late-night conversation, and every memory. 🥺

No matter where life takes us, you'll always have a special place in my heart.

I love you endlessly. 🥹😝`;

// Audio — drop your files into /public/music and /public/audio
export const BACKGROUND_MUSIC_SRC = "/audio/background.mp3";
export const VOICE_NOTE_SRC = "/audio/voice-note.mp3";

// Hero portrait — drop into /public/images
export const HERO_PORTRAIT_SRC = "/images/portrait.jpg";
