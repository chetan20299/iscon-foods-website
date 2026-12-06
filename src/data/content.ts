/**
 * ISCON PANIPURI — single source of truth for all site content.
 *
 * Edit this file to change text, add cart models, menu items, locations,
 * reviews or FAQs. No component needs changing for content updates.
 *
 * Every list record has `active` (show/hide) and `order` (sort ascending).
 * To move to a CMS later, replace the exports below with fetched data of the
 * same shape (see README > "Moving content to a CMS").
 */

export const WHATSAPP_NUMBER = '919998050731'

export const brand = {
  name: 'ISCON PANIPURI',
  slogan: 'Street Food, Elevated to a Premium Experience.',
  statement: 'Traditional Indian Taste. Uncompromising Hygiene. A Better Street Food Experience.',
  mission:
    'To transform traditional Indian street food into a clean, standardized, organized and scalable food business.',
  vision:
    'To establish a recognized Indian street-food franchise network with modern cart infrastructure, consistent food quality, hygiene standards and excellent customer experiences.',
  intro:
    'ISCON PANIPURI is a hygiene-first panipuri cart and franchise brand. We keep the taste people grew up with and add a cart, a process and a standard that make every plate cleaner and more consistent.',
  values: [
    'Hygiene and cleanliness',
    'Food quality and consistency',
    'Customer satisfaction',
    'Transparency and trust',
    'Professional operations',
    'Affordable premium experience',
    'Innovation and expansion',
  ],
}

export const contact = {
  whatsappDisplay: '+91 99980 50731',
  phone: '+919998050731',
  /** Set to your official email, e.g. 'franchise@yourdomain.com'. Hidden while null. */
  email: null as string | null,
}

export const social = {
  /** Set to the official profile URL, e.g. 'https://www.instagram.com/isconpanipuri'. */
  instagram: null as string | null,
  instagramHandle: null as string | null,
}

/** Prefilled WhatsApp messages, by context. */
export const waMessages = {
  general: 'Hello ISCON PANIPURI, I would like to know more about your brand.',
  franchise: 'Hello ISCON PANIPURI, I would like to know more about your franchise opportunity.',
  carts: 'Hello ISCON PANIPURI, I would like to enquire about your cart models.',
  locations: 'Hello ISCON PANIPURI, I would like to know about your locations.',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'carts', label: 'Cart Models' },
  { id: 'franchise', label: 'Franchise' },
  { id: 'locations', label: 'Locations' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
]

/* ------------------------------------------------------------------ */
/* Cart models                                                         */
/* ------------------------------------------------------------------ */

export type CartModel = {
  id: string
  number: string
  name: string
  tagline: string
  description: string
  /** Paths under /public, e.g. '/images/carts/kart-01-front.webp'. Empty = illustration. */
  images: string[]
  /** Optional manufacturing / spec sheet image under /public, shown in the detail view. */
  specSheet: string | null
  /** Key measurements and materials, shown as a table in the detail view. */
  specs: { label: string; value: string }[]
  features: string[]
  equipment: string[]
  operatingConcept: string
  spaceRequirement: string
  /** Leave null until commercial terms are final; UI shows a clear placeholder. */
  investment: string | null
  franchiseAvailable: boolean
  active: boolean
  order: number
}

export const cartModels: CartModel[] = [
  {
    id: 'iscon-panipuri-kart',
    number: 'MODEL 01',
    name: 'ISCON PANIPURI KART',
    tagline: 'Our flagship panipuri cart',
    description:
      'Our specialized panipuri cart designed for hygienic preparation, organized serving, attractive presentation and efficient daily operations.',
    images: [],
    specSheet: '/images/carts/kart-01-spec-sheet.jpg',
    specs: [
      { label: 'Total height', value: '2100 mm (82.7 in)' },
      { label: 'Top canopy', value: 'Ø 1200 mm, 300 mm high, LED ring' },
      { label: 'Counter top', value: 'Ø 1100 mm, SS 304, at 850 mm height' },
      { label: 'Base body', value: 'Ø 1100 mm, 700 mm high, fluted wood finish' },
      { label: 'Pillar height', value: '1300 mm' },
      { label: 'Structure', value: 'SS 304 pipe, 1.5 in dia, 16 SWG' },
      { label: 'Canopy and tops', value: 'SS 304 sheet, 1 mm' },
      { label: 'Puri display', value: 'Toughened glass cylinder, 8 mm' },
      { label: 'Hanging discs', value: 'Ø 300 mm, wood / ACP 12 mm' },
      { label: 'Lighting', value: '12 V DC warm-white LED strip, 3 W top spotlights' },
      { label: 'Mobility', value: 'Concealed rear 2-wheel chassis (about 850 mm wide) and front bicycle steering' },
    ],
    features: [
      'Premium round design with an illuminated LED canopy and base',
      'SS 304 stainless steel for all food-contact surfaces',
      'Toughened glass cylinder keeps puris covered and on display',
      'Rounded edges and waterproof LED wiring for safe daily use',
      'Mobile: wheels are hidden inside the base, steered by a front bicycle',
    ],
    equipment: [
      'Stainless steel pani dispenser with tap',
      'Glass puri display cylinder',
      'Steel bowls for pani, chutneys and fillings',
      'Side shelves for serving plates and display plants',
      'Two branded hanging discs and a front logo disc',
    ],
    operatingConcept:
      'One trained operator serves from a fixed, standardized layout. Ingredients are prepared to a set recipe, stored covered and served in a consistent order, so every plate tastes and looks the same.',
    spaceRequirement:
      'The base is 1100 mm across, plus the front bicycle assembly. Allow room around it for the operator and customers. Final placement is confirmed by the ISCON PANIPURI team during location assessment.',
    investment: null,
    franchiseAvailable: true,
    active: true,
    order: 1,
  },
  // Future models: copy the block above, change the fields, set active: true.
  // {
  //   id: 'vada-pav-dabeli-puff-kart', number: 'MODEL 02', name: 'VADA PAV / DABELI / PUFF KART', ...
  //   active: false, order: 2,
  // },
  // {
  //   id: 'dal-pakwan-kart', number: 'MODEL 03', name: 'DAL PAKWAN KART', ...
  //   active: false, order: 3,
  // },
]

/* ------------------------------------------------------------------ */
/* Menu                                                                */
/* ------------------------------------------------------------------ */

export type MenuItem = {
  id: string
  name: string
  description: string
  category: 'Panipuri' | 'Pani'
  /** e.g. '₹40 / plate'. null shows "Price at the cart". */
  price: string | null
  image: string | null
  available: boolean
  featured: boolean
  active: boolean
  order: number
}

export const menu: MenuItem[] = [
  {
    id: 'classic-panipuri',
    name: 'Classic Panipuri',
    description: 'Crisp puris, spiced potato and chickpea filling, and our signature pani.',
    category: 'Panipuri',
    price: null,
    image: null,
    available: true,
    featured: true,
    active: true,
    order: 1,
  },
  {
    id: 'masala-panipuri',
    name: 'Masala Panipuri',
    description: 'A fuller filling with onion, sev and a house masala blend.',
    category: 'Panipuri',
    price: null,
    image: null,
    available: true,
    featured: false,
    active: true,
    order: 2,
  },
  {
    id: 'spicy-pani',
    name: 'Spicy Pani',
    description: 'Mint, green chilli and black salt for those who like the heat.',
    category: 'Pani',
    price: null,
    image: null,
    available: true,
    featured: false,
    active: true,
    order: 3,
  },
  {
    id: 'sweet-pani',
    name: 'Sweet Pani',
    description: 'Tamarind and jaggery, tangy and mellow.',
    category: 'Pani',
    price: null,
    image: null,
    available: true,
    featured: false,
    active: true,
    order: 4,
  },
  {
    id: 'special-pani',
    name: 'Special Pani',
    description: 'Our house recipe. Ask at the cart for today’s blend.',
    category: 'Pani',
    price: null,
    image: null,
    available: true,
    featured: true,
    active: true,
    order: 5,
  },
]

/* ------------------------------------------------------------------ */
/* Locations — VERIFIED ADDRESSES ONLY                                 */
/* ------------------------------------------------------------------ */

export type Location = {
  id: string
  name: string
  address: string
  city: string
  state: string
  pin: string
  /** Copy from Google Maps: right-click the exact spot > first line shows "lat, lng". */
  lat: number
  lng: number
  hours: string
  phone: string
  cartModelId: string
  photos: string[]
  active: boolean
  order: number
}

/**
 * Add your real outlets here. Never add an address you have not verified.
 * Example shape (do not uncomment as-is; the values are not real):
 * {
 *   id: 'outlet-1', name: 'ISCON PANIPURI — <Area>', address: '<street address>',
 *   city: '<City>', state: '<State>', pin: '<PIN>', lat: 0, lng: 0,
 *   hours: '5:00 PM – 11:00 PM', phone: '+919998050731',
 *   cartModelId: 'iscon-panipuri-kart', photos: [], active: true, order: 1,
 * }
 */
export const locations: Location[] = []

/* ------------------------------------------------------------------ */
/* Reviews — REAL, APPROVED REVIEWS ONLY                               */
/* ------------------------------------------------------------------ */

export type Review = {
  id: string
  name: string
  /** Only with the customer's written permission. */
  photo: string | null
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  date: string // YYYY-MM-DD
  locationId: string | null
  verified: boolean
  /** Approval workflow: feedback lands in the sheet as PENDING; copy approved ones here. */
  approved: boolean
  order: number
}

export const reviews: Review[] = []

/* ------------------------------------------------------------------ */
/* Franchise                                                           */
/* ------------------------------------------------------------------ */

export const franchise = {
  heading: 'Own Your Business. Grow With Our Brand.',
  intro:
    'You buy a ready ISCON PANIPURI cart and run it as your own business. We supply every product you sell, so the taste and quality are the same on every cart, and we train you and stay with you after launch.',
  /** Commercial terms. Leave null until finalised: the site shows "Shared on enquiry". */
  terms: {
    cartCost: null as string | null,
    productRates: null as string | null,
    totalInvestment: null as string | null,
    agreementTerm: null as string | null,
  },
  /** Options for the "Investment Budget" dropdown in the franchise form. */
  budgetOptions: ['Under ₹2 lakh', '₹2 – 5 lakh', '₹5 – 10 lakh', 'Above ₹10 lakh', 'Not sure yet'],
  timelineOptions: ['Within 1 month', '1 – 3 months', '3 – 6 months', 'After 6 months', 'Just exploring'],
  topics: [
    {
      title: 'The business concept',
      body: 'A compact panipuri cart business built around hygiene, a fixed recipe and a consistent serving routine. Low space needs, quick service and a product people buy every day.',
    },
    {
      title: 'Cart models',
      body: 'Start with the ISCON PANIPURI KART. More cart models for other street foods are planned, and partners can add them as they launch.',
    },
    {
      title: 'How the model works',
      body: 'You purchase the cart from ISCON PANIPURI. After that, you buy all your products from us and sell them from your cart. Cart price and product rates are shared in writing in your first discussion. We do not promise fixed earnings or returns.',
    },
    {
      title: 'Product supply',
      body: 'All products used on the cart, such as puris, pani masala, chutneys, fillings and serving material, are purchased only from ISCON PANIPURI. This keeps the recipe, quality and hygiene the same on every cart.',
    },
    {
      title: 'Equipment and cart support',
      body: 'Your branded cart comes fitted with the containers, dispensers and storage the routine needs.',
    },
    {
      title: 'Branding and marketing',
      body: 'Cart branding, uniforms, menu boards and launch material, plus listing on this website once your outlet is live.',
    },
    {
      title: 'Staff training',
      body: 'Hands-on training for you and your operator on preparation, serving, hygiene and daily cleaning.',
    },
    {
      title: 'Standard operating procedures',
      body: 'Written routines for opening, preparation, service, cleaning and closing, so the cart runs the same way every day.',
    },
    {
      title: 'Food and quality guidelines',
      body: 'Recipes, portion sizes, storage rules and freshness checks that keep taste and quality consistent across carts.',
    },
    {
      title: 'Location selection',
      body: 'We help you assess footfall, visibility, access and local permissions for the spot you have in mind, or help you find one.',
    },
    {
      title: 'Ongoing support',
      body: 'A point of contact after launch for regular product orders, operations questions and new menu updates.',
    },
    {
      title: 'Your responsibilities',
      body: 'Buy all products only from ISCON PANIPURI, follow the hygiene and recipe standards, maintain the cart, obtain local licences and permissions, manage staff and serve customers well.',
    },
  ],
  steps: [
    { title: 'Submit enquiry', body: 'Fill in the franchise form or message us on WhatsApp.' },
    { title: 'Initial discussion', body: 'We call you to understand your goals and explain the model and costs.' },
    { title: 'Business model selection', body: 'Choose the cart model that suits your location and budget.' },
    { title: 'Location assessment', body: 'We review your proposed spot together.' },
    { title: 'Agreement and documentation', body: 'Cart purchase and product supply terms are put in writing and signed by both sides.' },
    { title: 'Cart delivery and training', body: 'Your cart is delivered with your first product stock, and you and your team are trained.' },
    { title: 'Launch', body: 'Open your ISCON PANIPURI cart with launch support from our team.' },
  ],
}

/* ------------------------------------------------------------------ */
/* About / Hygiene                                                     */
/* ------------------------------------------------------------------ */

export const about = {
  whyWeStarted:
    'Panipuri is one of India’s most loved foods, yet buying it often means wondering how it was made. We started ISCON PANIPURI to keep the taste and fix the doubt.',
  problems: [
    'Open ingredients exposed to dust and flies',
    'Unclear water source for pani',
    'Bare-hand serving and no hand-wash point',
    'Taste and portions change from cart to cart',
  ],
  approach: [
    'Covered, food-grade storage at every stage',
    'Clean water for preparation and hand hygiene',
    'A fixed recipe and serving routine',
    'Trained operators in clean uniforms',
  ],
  journey: [
    { title: 'Traditional street food', body: 'Loved taste, uncertain hygiene, every cart different.' },
    { title: 'Organized street food', body: 'Standard cart layout, written routines, covered storage.' },
    { title: 'Premium customer experience', body: 'The same trusted taste, served clean and consistent, every time.' },
  ],
  franchiseVision:
    'Our goal is a network of ISCON PANIPURI carts across India, each run by a local partner and held to the same standard.',
}

export const hygiene = [
  { title: 'Clean, organized preparation area', body: 'A fixed layout with separate preparation and serving zones.' },
  { title: 'Food-grade serving containers', body: 'Containers and dispensers made for food contact.' },
  { title: 'Covered ingredient storage', body: 'Puris, fillings and pani stay covered until served.' },
  { title: 'Clean drinking and preparation water', body: 'Pani is made only with clean drinking water.' },
  { title: 'Hand hygiene', body: 'Hand-wash point on the cart and regular hand washing during service.' },
  { title: 'Clean uniforms and gloves', body: 'Operators wear clean uniforms, and gloves where appropriate.' },
  { title: 'Regular cart cleaning', body: 'Cleaning before opening, during quiet periods and after closing.' },
  { title: 'Proper waste disposal', body: 'Lidded bins, emptied and cleaned every day.' },
  { title: 'Freshness and storage checks', body: 'Ingredients are checked and rotated so nothing is served past its best.' },
  { title: 'Standardized preparation', body: 'Every batch follows the same written recipe and steps.' },
]

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const faqs = [
  {
    q: 'What is ISCON PANIPURI?',
    a: 'ISCON PANIPURI is a panipuri cart and franchise brand focused on hygienic preparation, standardized recipes and a consistent customer experience.',
  },
  {
    q: 'How does the franchise model work?',
    a: 'You buy an ISCON PANIPURI cart and run it in your area. All products you sell are purchased only from ISCON PANIPURI. We also provide training, operating routines and ongoing support. You follow the brand standards and manage the day-to-day business.',
  },
  {
    q: 'Can I buy ingredients from my own suppliers?',
    a: 'No. Every product used on an ISCON PANIPURI cart is purchased from ISCON PANIPURI. This is how we keep the taste, quality and hygiene the same at every cart.',
  },
  {
    q: 'What cart models are available?',
    a: 'The ISCON PANIPURI KART is available now. Further models for other Indian street foods are planned and will be listed here when launched.',
  },
  {
    q: 'What is the investment requirement?',
    a: 'Your main investment is the cart, plus your regular product purchases. We share the cart price and product rates in writing during your initial discussion. We do not promise fixed earnings or returns.',
  },
  {
    q: 'What support does the company provide?',
    a: 'The branded cart and equipment, regular product supply, staff training, written operating procedures, recipe and quality guidelines, location assessment and ongoing operational support.',
  },
  {
    q: 'Is previous business experience required?',
    a: 'No. Experience helps, but our training and routines are designed for first-time business owners too.',
  },
  {
    q: 'Can I suggest my own business location?',
    a: 'Yes. Tell us about your location in the enquiry form and we will assess it with you.',
  },
  {
    q: 'How can I become a franchise partner?',
    a: 'Submit the franchise enquiry form on this page or message us on WhatsApp at +91 99980 50731. Our team will contact you.',
  },
  {
    q: 'How are hygiene standards maintained?',
    a: 'Through the cart design (covered storage, separate zones, hand-wash point), written cleaning and preparation routines, operator training and regular checks.',
  },
  {
    q: 'Can I operate the cart in my city?',
    a: 'We are open to enquiries from across India. Share your city in the form and we will tell you about availability.',
  },
]

export const legal = {
  privacyUrl: '/privacy.html',
  termsUrl: '/terms.html',
}
