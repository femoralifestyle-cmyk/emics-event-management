export const BRAND = {
  name: 'Emics Event Management',
  short: 'Emics',
  tagline: 'Celebrate Your Special Moments With Us...',
  phonePrimary: '9207 978 924',
  phonePrimaryHref: 'tel:+919207978924',
  phoneSecondary: '9446 101 095',
  phoneSecondaryHref: 'tel:+919446101095',
  whatsapp: '919207978924',
  email: 'eventemics@gmail.com',
  emailHref: 'mailto:eventemics@gmail.com',
  address: 'Po Kodinhi, Malappuram, Kerala, India',
  instagram: 'https://www.instagram.com/emics_events/',
  instagramHandle: '@emics_events',
  mapQuery: 'Po+Kodinhi,+Malappuram,+Kerala,+India',
}

export const waLink = (text) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    text || 'Hello Emics Event Management, I would like to plan an event.',
  )}`

export const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const SERVICES = [
  {
    id: 'catering',
    title: 'Catering',
    desc: 'Live counters, curated menus and polished service, styled to suit your occasion.',
    image: '/images/catering.jpg',
    span: 'lg:col-span-7',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'wedding-planning',
    title: 'Wedding Planning',
    desc: 'Full planning and on-day coordination for a calm, beautifully run wedding.',
    image: '/images/mandap.jpg',
    span: 'lg:col-span-5',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 'sound',
    title: 'Sound Systems',
    desc: 'Crisp audio, wireless microphones and balanced sound for every venue.',
    image: '/images/lighting.jpg',
    span: 'lg:col-span-4',
    ratio: 'aspect-square',
  },
  {
    id: 'lighting',
    title: 'Lighting',
    desc: 'Warm ambience and dramatic stage light, designed around your mood.',
    image: '/images/sangeet.jpg',
    span: 'lg:col-span-4',
    ratio: 'aspect-square',
  },
  {
    id: 'inauguration',
    title: 'Inauguration Events',
    desc: 'Traditional openings with elegant staging and ceremonial detail.',
    image: '/images/inauguration.jpg',
    span: 'lg:col-span-4',
    ratio: 'aspect-square',
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    desc: 'Conferences, product launches and annual days with polished production.',
    image: '/images/corporate.jpg',
    span: 'lg:col-span-7',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'stage-shows',
    title: 'Stage Shows',
    desc: 'Artist coordination, staging and production for shows people remember.',
    image: '/images/hero-wedding.jpg',
    span: 'lg:col-span-5',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 'bridal',
    title: 'All Bridal Events',
    desc: 'Mehndi, sangeet, haldi and every ritual, planned with care.',
    image: '/images/bride.jpg',
    span: 'lg:col-span-4',
    ratio: 'aspect-square',
  },
  {
    id: 'birthday',
    title: 'Birthday Celebrations',
    desc: 'Playful themes and refined styling for every age and every milestone.',
    image: '/images/birthday.jpg',
    span: 'lg:col-span-5',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'makeup',
    title: 'Makeup & Makeover',
    desc: 'Bridal and party looks by artists who understand light and camera.',
    image: '/images/makeup.jpg',
    span: 'lg:col-span-3',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 'mehndi',
    title: 'Mehndi',
    desc: 'Intricate henna artistry for brides, family and guests.',
    image: '/images/mehndi.jpg',
    span: 'lg:col-span-4',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'photography',
    title: 'Photography',
    desc: 'Candid and classic photography that keeps the feeling alive.',
    image: '/images/photography.jpg',
    span: 'lg:col-span-4',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'videography',
    title: 'Videography',
    desc: 'Cinematic films, teasers and full coverage, edited with care.',
    image: '/images/videography.jpg',
    span: 'lg:col-span-4',
    ratio: 'aspect-[4/3]',
  },
]

export const WORK_FILTERS = [
  'All',
  'Wedding Celebrations',
  'Stage Decorations',
  'Birthday Events',
  'Corporate Events',
  'Catering Arrangements',
  'Bridal Events',
]

export const WORK = [
  {
    id: 1,
    title: 'Emerald & Ivory Mandap',
    category: 'Wedding Celebrations',
    image: '/images/mandap.jpg',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 2,
    title: 'Sangeet Night Stage',
    category: 'Stage Decorations',
    image: '/images/sangeet.jpg',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 3,
    title: 'Golden Birthday Suite',
    category: 'Birthday Events',
    image: '/images/birthday.jpg',
    ratio: 'aspect-square',
  },
  {
    id: 4,
    title: 'Annual Day Production',
    category: 'Corporate Events',
    image: '/images/corporate.jpg',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 5,
    title: 'Fine Dining Buffet',
    category: 'Catering Arrangements',
    image: '/images/catering.jpg',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 6,
    title: 'Bridal Portrait Session',
    category: 'Bridal Events',
    image: '/images/bride.jpg',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 7,
    title: 'Table Detail, Green & Gold',
    category: 'Catering Arrangements',
    image: '/images/detail.jpg',
    ratio: 'aspect-square',
  },
  {
    id: 8,
    title: 'Lighting Design in Haze',
    category: 'Stage Decorations',
    image: '/images/lighting.jpg',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 9,
    title: 'Lamp Lighting Ceremony',
    category: 'Corporate Events',
    image: '/images/inauguration.jpg',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 10,
    title: 'Henna Evening',
    category: 'Bridal Events',
    image: '/images/mehndi.jpg',
    ratio: 'aspect-square',
  },
]

export const WHY = [
  {
    title: 'Creative Event Concepts',
    desc: 'Every celebration starts with an idea made only for you, never a template.',
  },
  {
    title: 'Professional Event Management',
    desc: 'One team handles planning, vendors and timing, so you can be present.',
  },
  {
    title: 'Attention to Every Detail',
    desc: 'From the first welcome to the last light, small details get full care.',
  },
  {
    title: 'Customized Event Experiences',
    desc: 'Themes, colours, menus and staging shaped around your taste and budget.',
  },
  {
    title: 'Complete Event Solutions',
    desc: 'Catering, decor, sound, lighting, bridal services and coverage in one place.',
  },
  {
    title: 'Memorable Celebrations',
    desc: 'We design moments that your guests talk about long after the day ends.',
  },
]

export const GALLERY = [
  { image: '/images/mandap.jpg', label: 'Floral mandap' },
  { image: '/images/detail.jpg', label: 'Table styling' },
  { image: '/images/birthday.jpg', label: 'Birthday decor' },
  { image: '/images/mehndi.jpg', label: 'Mehndi detail' },
  { image: '/images/sangeet.jpg', label: 'Sangeet stage' },
  { image: '/images/bride.jpg', label: 'Bridal portrait' },
]

export const EVENT_TYPES = [
  ...SERVICES.map((s) => s.title),
  'Other Celebration',
]

export const MARQUEE = [
  'Weddings',
  'Birthdays',
  'Corporate Events',
  'Stage Shows',
  'Bridal Events',
  'Inaugurations',
  'Catering',
  'Lighting',
]
