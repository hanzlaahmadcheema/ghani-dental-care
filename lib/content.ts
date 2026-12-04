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
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923334984980?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Ghani%20Dental%20Care.",
  email: "dr.usmanghani@live.com",
  // VERIFIED (gdclahore.com): Al-Murtaza Market, near Ittefaq Hospital,
  // Block-R Model Town, Lahore
  address: "Al-Murtaza Market, near Ittefaq Hospital, Block R, Model Town, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ghani+Dental+Care+Model+Town+Lahore",
  // VERIFIED (Google listing): 5.0 stars, 212 reviews
  rating: "5.0",
  reviewCount: 212,
  // VERIFIED (gdclahore.com footer, 4 Dec 2026): the clinic's own social
  // profiles, linked from its website.
  social: {
    facebook: "https://www.facebook.com/gdc.Lhr/",
    instagram: "https://www.instagram.com/gdc.lhr",
    linkedin: "https://www.linkedin.com/in/ghani-dental-care-7b5799323/",
    youtube: "https://www.youtube.com/@Ghanidentalcare",
  },
  // VERIFIED (gdclahore.com): the clinic's own logo.
  logoUrl:
    "https://gdclahore.com/wp-content/uploads/2025/05/logo_Ghani-Dental-Care_GDC-Lahore.png",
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
  /** True when the image is the clinic's own photo (gdclahore.com). */
  imageOwn?: boolean;
};

// Service descriptions below are the clinic's own words from gdclahore.com
// (fetched 4 Dec 2026) — factual definitions, not marketing copy invented here.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Braces & Orthodontics",
    blurb:
      "Dental braces are devices used by dentists or orthodontists to straighten and align teeth. Braces can correct a wide range of dental issues, including crooked, gapped, rotated or crowded teeth.",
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
      "Scaling and polishing is a professional dental cleaning procedure that removes plaque, tartar (calculus), and surface stains from your teeth — above and below the gum line. Cavity protection refers to the practices and treatments used to prevent or minimize tooth decay and the formation of cavities.",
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
      "Teeth whitening is a cosmetic dental procedure used to lighten the color of your teeth and remove stains and discoloration.",
    items: [
      "Professional teeth whitening",
      "Stain removal",
      "Smile makeovers",
    ],
  },
  {
    title: "Implants & Missing Teeth",
    blurb:
      "Artificial tooth roots, typically made of titanium, that are surgically placed into the jawbone to provide a stable foundation for replacement teeth.",
    items: [
      "Dental implants",
      "Bridges & dentures, including Maryland bridges",
      "Implant-supported crowns",
      "Oral surgery",
    ],
    image:
      "https://gdclahore.com/wp-content/uploads/2025/07/IMG-20250710-WA0023-686x500.jpg",
    imageAlt: "Dental implant treatment at Ghani Dental Care",
    imageOwn: true,
  },
  {
    title: "Fillings & Root Canal",
    blurb:
      "Root canal treatment (also called endodontic therapy) is a dental procedure used to treat infection or damage inside a tooth — and save it instead of removing it. A filling is a restorative material used to fill a cavity or repair a chipped or damaged tooth.",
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
    image:
      "https://gdclahore.com/wp-content/uploads/2018/12/about1.jpg",
    imageAlt: "A young patient learning to brush with a tooth model",
    imageOwn: true,
  },
];

// VERIFIED numbers only — Google rating/reviews, team size, and the count of
// services on the clinic's own services list (whitening, braces, root canal,
// scaling & polishing, cavity protection, implants, fillings, oral surgery,
// cosmetic dentistry, general dentistry = 10).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 212, label: "Google reviews", sub: "From real patients" },
  { value: 5.0, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 5, label: "Dentists on the team", sub: "Orthodontics, surgery & general" },
  { value: 10, label: "Services under one roof", sub: "Braces to implants" },
];

// Photos from the clinic's own website gallery (gdclahore.com, Photo
// Showcase) — real clinic photos, not stock. WA0022's large version returns
// 404 on their site, so it is not used.
export const gallery: { src: string; alt: string; caption: string }[] = [
  {
    src: "https://gdclahore.com/wp-content/uploads/2018/12/about1.jpg",
    alt: "A young patient learning to brush with a tooth model",
    caption: "Gentle care for children",
  },
  {
    src: "https://gdclahore.com/wp-content/uploads/2025/07/IMG-20250710-WA0023-686x500.jpg",
    alt: "Dental implant treatment at the clinic",
    caption: "Implant treatment at the clinic",
  },
  {
    src: "https://gdclahore.com/wp-content/uploads/2025/07/IMG-20250710-WA0027-686x500.jpg",
    alt: "Dental treatment in progress at the clinic",
    caption: "Care in progress at the clinic",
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
      "Whitening, scaling and regular check-ups — outstanding, every time. I trust Dr. Usman Ghani with my whole family's dental care.",
    note: "Paraphrase of a patient review posted on the clinic's website — Ali Raza.",
  },
  {
    quote:
      "Outclass treatment and very friendly staff. Dr. Usman Ghani is competent and kind, and the work on my teeth was done really well.",
    note: "Paraphrase of a patient review posted on the clinic's website — Salman Khan.",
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
