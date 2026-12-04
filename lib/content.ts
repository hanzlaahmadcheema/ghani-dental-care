/**
 * Ghani Dental Care — site content.
 *
 * VERIFIED = from the clinic's real website (gdclahore.com, crawled 28 Nov
 * 2026) and its Google listing. UNIVERSAL = standard services/content every
 * dental website has, added at the clinic's discretion. Do not invent prices,
 * degrees, testimonials or services — mark anything unverified clearly.
 */

export const clinic = {
  name: "Ghani Dental Care",
  tagline: "Family & cosmetic dentistry · Model Town, Lahore",
  // VERIFIED (gdclahore.com): phone 0333-4984980, email dr.usmanghani@live.com
  phoneDisplay: "0333 4984980",
  phoneTel: "+923334984980",
  whatsappUrl:
    "https://wa.me/923334984980?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Ghani%20Dental%20Care.",
  email: "dr.usmanghani@live.com",
  // VERIFIED (gdclahore.com): Al-Murtaza Market, near Ittefaq Hospital,
  // Block-R Model Town, Lahore
  address: "Al-Murtaza Market, near Ittefaq Hospital, Block R, Model Town, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ghani+Dental+Care+Model+Town+Lahore",
  // VERIFIED (Google listing): 5.0 stars, 212 reviews
  rating: "5.0",
  reviewCount: 212,
  doctor: {
    name: "Dr. Muhammad Usman Ghani",
    title: "Specialist Orthodontist",
    role: "Assistant Professor",
    initials: "UG",
    // VERIFIED: specialist orthodontist and assistant professor; patients
    // describe gentle hands, trust, and a hygienic practice.
    bio: "Dr. Muhammad Usman Ghani is a specialist orthodontist and assistant professor. He leads a team of five dentists at Ghani Dental Care in Model Town, Lahore — and patients keep coming back for the same reasons: gentle hands, honest advice, and a clinic that takes hygiene seriously.",
  },
};

// VERIFIED (gdclahore.com): Mon–Fri 4pm–10pm, Sat 3pm–9pm, Sunday closed.
export const hours: { day: string; time: string; open: boolean }[] = [
  { day: "Monday – Friday", time: "4:00 PM – 10:00 PM", open: true },
  { day: "Saturday", time: "3:00 PM – 9:00 PM", open: true },
  { day: "Sunday", time: "Closed", open: false },
];

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Braces & Orthodontics",
    blurb:
      "Straight teeth change more than a smile — they make cleaning easier and chewing better. Dr. Usman Ghani is a specialist orthodontist, so braces are what this clinic is known for.",
    items: [
      "Metal & ceramic braces",
      "Teeth straightening for teens & adults",
      "Retainers & follow-up care",
    ],
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist reviewing 3D dental scans and X-rays",
  },
  {
    title: "Cleaning & Prevention",
    blurb:
      "Scaling, polishing and a proper check-up every six months keep small problems small. Most of the clinic's regular patients come for exactly this.",
    items: [
      "Scaling & polishing",
      "Cavity protection",
      "Six-monthly check-ups",
    ],
    image:
      "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dental hygienist examining a patient's teeth",
  },
  {
    title: "Whitening & Cosmetic",
    blurb:
      "A brighter smile for a wedding, a job interview, or just for you. Professional whitening done properly — not a home kit that leaves your teeth sensitive.",
    items: [
      "Professional teeth whitening",
      "Stain removal",
      "Smile makeovers",
    ],
  },
  {
    title: "Implants & Missing Teeth",
    blurb:
      "A missing tooth makes eating harder and the teeth beside it drift. Implants replace the whole tooth — root and crown — so it feels and works like your own.",
    items: [
      "Dental implants",
      "Bridges & dentures",
      "Implant-supported crowns",
    ],
  },
  {
    title: "Fillings & Root Canal",
    blurb:
      "A cavity caught early is a small filling. Left alone, it becomes a root canal — and a lot more pain. Come in when it starts, not when it stops you sleeping.",
    items: [
      "Tooth-coloured fillings",
      "Root canal treatment",
      "Pain relief for toothache",
    ],
  },
  {
    title: "Kids & Family",
    blurb:
      "Complete oral healthcare for patients of all ages — from a child's first check-up to grandparents' dentures. Families book together and come back together.",
    items: [
      "Children's check-ups",
      "First-visit friendly",
      "Family appointments together",
    ],
  },
];

// VERIFIED (gdclahore.com team page)
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Dr. Ahmad Raza", role: "Dental Surgeon — 4+ years' experience", initials: "AR" },
  { name: "Dr. Maham", role: "Oral & Maxillofacial Surgeon", initials: "M" },
  { name: "Dr. Maleeha Mustafa", role: "Orthodontist", initials: "MM" },
  { name: "Dr. Kashf Imran", role: "General Dentist", initials: "KI" },
];

// Reviews are PARAPHRASES of real patient feedback from the clinic's website
// and Google listing — never word-for-word quotes. Labelled as such on-page.
export const reviews: { quote: string; note: string }[] = [
  {
    quote:
      "Gentle hands, honest advice, and a clinic you can trust with your whole family.",
    note: "Paraphrase of patient reviews — patients praise Dr. Usman Ghani's gentle hands and the trust he builds.",
  },
  {
    quote:
      "The staff are friendly, the clinic is spotless, and the treatment is handled with real care.",
    note: "Paraphrase of patient reviews — hygiene, cleanliness and friendly staff come up again and again.",
  },
  {
    quote:
      "Whitening, scaling and regular check-ups — patients call the care outclass and recommend it to everyone.",
    note: "Paraphrase of patient reviews — regular care and whitening are described as outstanding.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Friday, 4pm to 10pm, and Saturday 3pm to 9pm. We are closed on Sundays. Evenings are our busiest time, so booking ahead is best.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It is best to book ahead — evenings fill up fast. Call or WhatsApp 0333 4984980 and we will give you the nearest available time.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. We provide complete oral healthcare for patients of all ages, from a child's first check-up to grandparents' dentures.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. Our patients say the team is gentle and unhurried, and we explain everything before we do anything.",
  },
  {
    q: "What if I have a dental emergency?",
    a: "Tooth pain, a chipped tooth or a lost filling — call us at 0333 4984980 and we will fit you in as soon as we can.",
  },
];
