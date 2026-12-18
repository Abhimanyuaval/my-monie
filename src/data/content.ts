export const LETTER_PARAGRAPHS = [
  'There is something I really want you to know.',
  "You're not my rebound. You're not someone who came into my life just to fill an empty space.",
  "You're genuinely special to me.",
  "I don't know how you do it but you have this beautiful way of making my ordinary days feel extraordinary. You bring a smile to my face even when I have had the longest or worst day.",
  'You make me feel things that I cannot always put into words.',
  "I know I'm not perfect. Sometimes I behave silly, sometimes I overthink and sometimes my mood gets the better of me. I'm genuinely sorry for every moment when my behaviour has made you feel bad or less appreciated.",
  'I never want my actions to make you question your importance in my life.',
  "I don't want you to feel that you have to compete with anyone or prove anything to me.",
  'I want to understand you, support you, respect you and make you feel safe being yourself.',
  'I love your smile, your little tantrums, your craziness, your beautiful heart and all those little things that make you YOU.',
  'And honestly, I love how you make me feel special without even trying.',
  "I don't know what tomorrow holds, but I know that what I feel for you is genuine.",
  "I don't want to just tell you that you're special. I want to show you through my actions every single day.",
  'Thank you for being you.',
  'Thank you for bringing so much light into my life.',
  "You're not just someone I met. You're someone I'm genuinely happy I got to know.",
  'And Monie...',
  'I LOVE YOU. ❤️',
  'Always a little more than yesterday.',
  'Forever your Abby. 🌹',
]

export const UNIVERSE_QUOTE = {
  line1:
    'Out of all the stars in this endless universe, somehow my eyes found you.',
  line2:
    "And now even the ordinary days feel a little more magical because you're in them.",
}

export const CLICKABLE_STAR_MESSAGES = [
  'Your smile is my favourite view.',
  'You make ordinary moments beautiful.',
  "You're my favourite notification.",
  'You make my world brighter.',
]

/** Approximate star positions (0–1) for constellation lines spelling “Monie” */
export const CONSTELLATION_POINTS: { x: number; y: number }[] = [
  { x: 0.12, y: 0.55 },
  { x: 0.18, y: 0.38 },
  { x: 0.24, y: 0.52 },
  { x: 0.3, y: 0.35 },
  { x: 0.36, y: 0.48 },
  { x: 0.42, y: 0.32 },
  { x: 0.48, y: 0.5 },
  { x: 0.54, y: 0.28 },
  { x: 0.6, y: 0.45 },
  { x: 0.66, y: 0.3 },
  { x: 0.72, y: 0.42 },
  { x: 0.78, y: 0.35 },
  { x: 0.84, y: 0.48 },
  { x: 0.9, y: 0.4 },
]

export const CONSTELLATION_LINES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [12, 13],
]

export const GALLERY_PHOTOS = [
  { src: '/moments/1.jpeg', alt: 'A moment with you' },
  { src: '/moments/2.jpeg', alt: 'Another beautiful memory' },
  { src: '/moments/3.jpeg', alt: 'Together' },
  { src: '/today-14/eyes.jpeg', alt: 'Your eyes' },
  { src: '/today-14/1.jpeg', alt: 'Today with you' },
  { src: '/today-14/2.jpeg', alt: 'Our day' },
]

export const TODAY_PHOTOS = [
  { src: '/today-14/3.jpeg', alt: 'December 14' },
  { src: '/today-14/4.jpeg', alt: 'With you today' },
]

export const TODAY_VIDEOS = [
  { src: '/today-14/5.mp4' },
  { src: '/today-14/6.mp4' },
  { src: '/today-14/7.mp4' },
  { src: '/today-14/8.mp4' },
  { src: '/today-14/9.mp4' },
]

export const SCRAPBOOK_CARDS = [
  { id: '01', text: 'Your smile can fix my worst days.' },
  { id: '02', text: 'Your little tantrums are so you.' },
  { id: '03', text: 'I love listening to your random stories.' },
  { id: '04', text: 'You make me feel wanted and special.' },
  {
    id: '05',
    text: "You're beautiful even when you don't realise it.",
  },
  { id: '06', text: 'Your presence makes everything better.' },
  {
    id: '07',
    text: 'I love the little things you do without noticing.',
  },
  { id: '08', text: "I'm grateful that you're part of my life." },
]

export const MUSIC_TRACK = {
  title: 'Love Me',
  artist: 'JMSN',
  src: '/music/love-me.mp3',
}

export const PRELOAD_URLS = [
  '/rose.png',
  ...GALLERY_PHOTOS.map((p) => p.src),
  ...TODAY_PHOTOS.map((p) => p.src),
  MUSIC_TRACK.src,
  '/moments/4.jpeg',
]