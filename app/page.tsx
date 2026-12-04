import {
  ShieldCheckIcon,
  UserGroupIcon,
  SparklesIcon,
  SunIcon,
  PuzzlePieceIcon,
  WrenchScrewdriverIcon,
  CheckCircleIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  StarIcon,
  BoltIcon,
  ChatBubbleLeftRightIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
import { clinic, hours, serviceGroups, team, reviews, faqs, gallery } from "@/lib/content";
import { BookForm } from "@/components/BookForm";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/Stats";
import { ClinicPhoto } from "@/components/ClinicPhoto";

const GROUP_ICONS = [
  SparklesIcon,
  ShieldCheckIcon,
  SunIcon,
  PuzzlePieceIcon,
  WrenchScrewdriverIcon,
  UserGroupIcon,
];

function SectionHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function HomePage() {
  const featured = serviceGroups.filter((g) => g.image);
  const rest = serviceGroups.filter((g) => !g.image);

  return (
    <div id="top">
      {/* ---------- HERO (photo-led) ---------- */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-ivory to-sand"
        aria-labelledby="hero-heading"
      >
        <div className="container-responsive py-10 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <p className="inline-flex animate-hero items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-teal-800 shadow-sm">
                <span className="text-gold" aria-hidden="true">
                  ★★★★★
                </span>
                {clinic.rating} out of 5 · {clinic.reviewCount} Google reviews
              </p>
              <h1
                id="hero-heading"
                className="mt-5 animate-hero animate-hero-delay-1 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
              >
                A calm, gentle dental clinic in the heart of Model Town.
              </h1>
              <div className="mt-5 animate-hero-photo animate-hero-delay-2 md:hidden">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80"
                  alt="Bright, modern dental treatment room at Ghani Dental Care"
                  width={1600}
                  height={1067}
                  className="h-auto w-full rounded-2xl shadow-xl"
                />
              </div>
              <p className="mt-5 animate-hero animate-hero-delay-2 max-w-prose text-lg leading-relaxed text-muted">
                Family and cosmetic dentistry in Model Town, Lahore, led by{" "}
                {clinic.doctor.name}, {clinic.doctor.title.toLowerCase()}.
                Braces, implants, whitening and family dentistry — with
                evening hours till 10pm, so you never have to take a day off
                work.
              </p>
              <div className="mt-7 flex animate-hero animate-hero-delay-3 flex-col gap-3 sm:flex-row">
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 font-bold text-white shadow-lg shadow-brass/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brass-dark hover:shadow-xl"
                >
                  <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                  WhatsApp to book
                </a>
                <a
                  href={`tel:${clinic.phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-teal-800 px-7 py-3 font-bold text-teal-800 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-50"
                >
                  <PhoneIcon className="h-5 w-5" aria-hidden="true" />
                  Call {clinic.phoneDisplay}
                </a>
              </div>
              <div className="mt-8 flex animate-hero animate-hero-delay-4 flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  Open till 10pm
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  {clinic.reviewCount} five-star reviews
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  Team of 5 dentists
                </span>
              </div>
            </div>
            <div className="relative hidden animate-hero-photo animate-hero-delay-2 md:block">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80"
                  alt="Bright, modern dental treatment room at Ghani Dental Care"
                  width={1600}
                  height={1067}
                  className="h-[480px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
                <p className="flex items-center gap-1.5 text-lg font-extrabold text-ink">
                  <StarIcon className="h-5 w-5 fill-gold text-gold" aria-hidden="true" />
                  {clinic.rating} / 5
                </p>
                <p className="text-sm text-muted">
                  {clinic.reviewCount} patient reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STATS — animated counters, verified numbers only ---------- */}
      <Stats />

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="services-heading">
        <div className="container-responsive">
          <Reveal>
          <SectionHeading
            title="Everything your smile needs, in one place"
            intro="At Ghani Dental Care, we believe every smile tells a story — and we're here to make yours shine with health, confidence, and beauty."
          />
          </Reveal>

          {/* Featured services — alternating image/text rows */}
          <div className="mt-12 space-y-12">
            {featured.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} variant={i % 2 === 0 ? "left" : "right"}>
                <article className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
                  <div className={`overflow-hidden rounded-2xl shadow-lg ${i % 2 === 1 ? "md:order-2" : ""}`}>
                    {group.imageOwn ? (
                      <ClinicPhoto
                        src={group.image!}
                        alt={group.imageAlt ?? ""}
                        width={686}
                        height={500}
                        className="h-64 w-full object-cover md:h-80"
                      />
                    ) : (
                      <img
                        src={group.image}
                        alt={group.imageAlt ?? ""}
                        width={1600}
                        height={1067}
                        loading="lazy"
                        className="h-64 w-full object-cover md:h-80"
                      />
                    )}
                    {group.imageOwn && (
                      <p className="bg-white px-4 py-2 text-xs text-muted">
                        Photo from the clinic&apos;s own website
                      </p>
                    )}
                  </div>
                  <div className={i % 2 === 1 ? "md:order-1" : ""}>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-lg leading-relaxed text-muted">{group.blurb}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                          <CheckCircleIcon
                            className="mt-0.5 h-5 w-5 shrink-0 text-teal-600"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={clinic.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center font-bold text-teal-800 underline-offset-4 hover:underline"
                    >
                      WhatsApp to book
                    </a>
                  </div>
                </article>
                </Reveal>
              );
            })}
          </div>

          {/* Remaining services — compact cards */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((group, i) => {
              const Icon = GROUP_ICONS[serviceGroups.indexOf(group)];
              return (
                <Reveal key={group.title} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{group.blurb}</p>
                  <ul className="mt-4 space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[0.95rem] text-ink">
                        <CheckCircleIcon
                          className="mt-0.5 h-5 w-5 shrink-0 text-teal-600"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- WHY US (dark band) ---------- */}
      <section id="why" className="scroll-mt-24 bg-teal-900 py-16 md:py-24" aria-labelledby="why-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
          <div>
            <h2 id="why-heading" className="font-serif text-3xl font-semibold tracking-tight text-white md:text-4xl">
              The difference is how the visit feels
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-teal-100">
              Most of our patients tell us the same thing: they used to dread
              the dentist. Here is what changes that.
            </p>
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brass-dark"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
              WhatsApp to book
            </a>
          </div>
          </Reveal>
          <ul className="space-y-5">
            {[
              {
                title: "Unhurried appointments",
                body: "We take our time with you — the visit is yours, not a slot on a conveyor belt. Evening hours till 10pm mean no rushing after work.",
              },
              {
                title: "Gentle hands",
                body: "Patients' own words: gentle hands, honest advice, and a team that explains everything before doing anything.",
              },
              {
                title: "Hygiene you can see",
                body: "Cleanliness comes up in review after review. A spotless clinic is the least you should expect — and here it is the standard.",
              },
              {
                title: "Clear prices, before we start",
                body: "We tell you exactly what a visit costs before any work begins. No surprises at the desk.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
              <li className="flex gap-4">
                <CheckCircleIcon
                  className="mt-1 h-6 w-6 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-white">{item.title}</p>
                  <p className="mt-1 leading-relaxed text-teal-100">{item.body}</p>
                </div>
              </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- MEET DR. GHANI + TEAM ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="doctor-heading">
        <div className="container-responsive">
          <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
            <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-teal-800 font-serif text-6xl font-semibold text-white shadow-xl md:h-52 md:w-52">
              {clinic.doctor.initials}
            </div>
            <div>
              <h2 id="doctor-heading" className="font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                Meet {clinic.doctor.name}, {clinic.doctor.title}
              </h2>
              <p className="mt-2 font-semibold text-teal-700">
                {clinic.doctor.role}
              </p>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
                {clinic.doctor.bio}
              </p>
            </div>
          </div>
          </Reveal>
          <div className="mt-12">
            <Reveal>
            <h3 className="text-xl font-bold text-ink">Meet the team</h3>
            <p className="mt-1 text-muted">
              Five dentists under one roof — so most treatments happen here, not at a referral.
            </p>
            </Reveal>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member, i) => (
                <Reveal key={member.name} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-800 font-serif text-lg font-semibold text-white">
                    {member.initials}
                  </span>
                  <p className="mt-3 font-bold text-ink">{member.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{member.role}</p>
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section id="reviews" className="scroll-mt-24 border-y border-teal-100 bg-teal-50 py-16 md:py-24" aria-labelledby="reviews-heading">
        <div className="container-responsive">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
            <SectionHeading
              title="What patients say"
              intro={`Rated ${clinic.rating} out of 5 across ${clinic.reviewCount} reviews. The words below are paraphrases of real patient reviews, not word-for-word quotes.`}
            />
            </Reveal>
            <div className="shrink-0 rounded-2xl bg-white px-6 py-5 shadow-sm">
              <p className="flex items-center gap-2 text-3xl font-extrabold text-ink">
                <StarIcon className="h-7 w-7 fill-gold text-gold" aria-hidden="true" />
                {clinic.rating} / 5
              </p>
              <p className="mt-1 text-sm text-muted">
                {clinic.reviewCount} Google reviews
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.quote.slice(0, 24)} delay={(i % 3) as 0 | 1 | 2 | 3}>
              <figure className="rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-gold" aria-hidden="true">
                  ★★★★★
                </p>
                <blockquote className="mt-3 font-serif text-xl font-medium leading-snug text-teal-800">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  {r.note}
                </figcaption>
              </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FROM THE CLINIC — the clinic's own photos ---------- */}
      <section id="gallery" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="gallery-heading">
        <div className="container-responsive">
          <Reveal>
          <SectionHeading
            title="From the clinic"
            intro="Photos from the clinic's own website gallery — real treatment, real patients, real care."
          />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {gallery.map((photo, i) => (
              <Reveal key={photo.src} delay={(i % 3) as 0 | 1 | 2 | 3}>
              <figure className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="overflow-hidden">
                  <ClinicPhoto
                    src={photo.src}
                    alt={photo.alt}
                    width={686}
                    height={500}
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-60"
                  />
                </div>
                <figcaption className="px-5 py-4 font-semibold text-ink">
                  {photo.caption}
                </figcaption>
              </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEES ---------- */}
      <section id="fees" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="fees-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
            <SectionHeading
              title="Fees, explained plainly"
              intro="No hidden charges, no surprises at the desk. We tell you what a visit will cost before any work begins."
            />
            </Reveal>
            <p className="mt-5 leading-relaxed text-muted">
              Every mouth is different, so there is no one price list that
              fits everyone. Call or WhatsApp us, tell us what you need, and
              we will give you a clear price before you book.
            </p>
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-teal-800 px-6 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-900"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
              Ask about fees — {clinic.phoneDisplay}
            </a>
          </div>
          <Reveal variant="right">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <h3 className="text-xl font-bold text-ink">Before any work starts, we tell you</h3>
            <ul className="mt-4 space-y-3">
              {[
                "What it will cost — in full, before we begin",
                "How many visits it will take",
                "What to expect during and after treatment",
                "What you can do at home to keep it fixed",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-muted">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              For longer treatments like braces and implants, ask us about
              paying in stages when you book.
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- EMERGENCY ---------- */}
      <section className="bg-brass-light py-14 md:py-20" aria-labelledby="emergency-heading">
        <Reveal>
        <div className="container-responsive flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-bold text-brass-dark">
              <BoltIcon className="h-6 w-6" aria-hidden="true" />
              Dental emergency?
            </p>
            <h2 id="emergency-heading" className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              In pain right now? Call us — we fit emergencies in as soon as we can.
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Toothache, chipped tooth, lost filling or crown. Call as soon as
              we open and we will find you a time.
            </p>
          </div>
          <a
            href={`tel:${clinic.phoneTel}`}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-brass px-7 py-3 font-bold text-white shadow-lg shadow-brass/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brass-dark hover:shadow-xl"
          >
            <PhoneIcon className="h-5 w-5" aria-hidden="true" />
            Call {clinic.phoneDisplay}
          </a>
        </div>
        </Reveal>
      </section>

      {/* ---------- NEW PATIENTS ---------- */}
      <section className="py-16 md:py-24" aria-labelledby="new-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
            <SectionHeading
              title="New here? Your first visit, step by step"
              intro="Three simple steps — and you will know exactly what to expect before you walk in."
            />
            </Reveal>
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "WhatsApp or call",
                  body: "Tell us what you need — a cleaning, a toothache, or just a check-up. We will offer you the nearest times, including evenings till 10pm.",
                },
                {
                  title: "We confirm your time",
                  body: "We call you back to confirm, and tell you what to bring and what it will cost.",
                },
                {
                  title: "First visit: exam, X-rays, plan",
                  body: "A cleaning and exam, digital X-rays if needed, and a plain-English plan for anything we find.",
                },
              ].map((step, i) => (
                <Reveal key={step.title} delay={(i % 3) as 0 | 1 | 2 | 3}>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-800 text-lg font-extrabold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold text-ink">{step.title}</p>
                    <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal variant="right">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <h3 className="text-xl font-bold text-ink">What to bring</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Your photo ID",
                "A list of medicines you take",
                "Your last dental X-rays, if you have them",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-muted">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="group mt-6 overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80"
                alt="Dentist explaining an X-ray to a patient"
                width={1600}
                height={1067}
                loading="lazy"
                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-sm text-muted">
              Digital X-rays and 3D imaging help us see the full picture — and
              explain it to you in plain English.
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- BOOK ---------- */}
      <section id="book" className="scroll-mt-24 border-y border-teal-100 bg-teal-50 py-16 md:py-24" aria-labelledby="book-heading">
        <div className="container-responsive grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal variant="left">
          <div>
            <Reveal>
            <SectionHeading
              title="Book a visit"
              intro="Fill in the form and it lands directly in the clinic's WhatsApp — no waiting for a call-back, no email queue. Prefer to talk now? WhatsApp or call us directly."
            />
            </Reveal>
            <p className="mt-6 flex items-center gap-3 text-lg font-bold text-teal-800">
              <ChatBubbleLeftRightIcon className="h-6 w-6" aria-hidden="true" />
              <a href={clinic.whatsappUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                WhatsApp {clinic.phoneDisplay}
              </a>
            </p>
            <p className="mt-3 flex items-center gap-3 text-lg font-bold text-teal-800">
              <PhoneIcon className="h-6 w-6" aria-hidden="true" />
              <a href={`tel:${clinic.phoneTel}`} className="underline-offset-4 hover:underline">
                {clinic.phoneDisplay}
              </a>
            </p>
            <p className="mt-3 flex items-start gap-3 text-muted">
              <EnvelopeIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <a href={`mailto:${clinic.email}`} className="underline-offset-4 hover:underline">
                {clinic.email}
              </a>
            </p>
            <p className="mt-3 flex items-start gap-3 text-muted">
              <ClockIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              Open Monday – Friday 4–10pm, Saturday 3–9pm. Closed Sundays.
            </p>
            <p className="mt-3 flex items-start gap-3 text-muted">
              <MapPinIcon className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              {clinic.address}
            </p>
            <div className="mt-6 border-t border-teal-100 pt-5">
              <p className="text-sm font-bold uppercase tracking-wide text-teal-800">
                Follow the clinic
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {[
                  { label: "Facebook", href: clinic.social.facebook },
                  { label: "Instagram", href: clinic.social.instagram },
                  { label: "LinkedIn", href: clinic.social.linkedin },
                  { label: "YouTube", href: clinic.social.youtube },
                ].map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center font-bold text-teal-800 underline-offset-4 hover:underline"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </Reveal>
          <Reveal variant="right">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <BookForm />
          </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="container-responsive max-w-3xl">
          <Reveal>
          <SectionHeading
            title="Questions patients ask"
            intro="Answers from the practice's public information. Anything else — call or WhatsApp and ask."
          />
          </Reveal>
          <div className="mt-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) as 0 | 1}>
              <details className="group border-t border-slate-200 py-5 last:border-b">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl font-normal text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-prose leading-relaxed text-muted">{f.a}</p>
              </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- VISIT ---------- */}
      <section id="visit" className="scroll-mt-24 border-t border-slate-200 py-16 md:py-24" aria-labelledby="visit-heading">
        <div className="container-responsive grid gap-10 md:grid-cols-2">
          <Reveal variant="left">
          <div>
            <Reveal>
            <SectionHeading
              title="Visit us"
              intro="Near Ittefaq Hospital in Block R, Model Town — easy to find, in the heart of Lahore's Model Town."
            />
            </Reveal>
            <table className="mt-8 w-full border-collapse">
              <thead>
                <tr>
                  <th scope="col" className="border-b-2 border-teal-800 pb-2.5 text-left font-bold">
                    Day
                  </th>
                  <th scope="col" className="border-b-2 border-teal-800 pb-2.5 text-right font-bold">
                    Hours
                  </th>
                </tr>
              </thead>
              <tbody>
                {hours.map((h) => (
                  <tr key={h.day} className="border-b border-slate-200">
                    <td className="py-3">{h.day}</td>
                    <td
                      className={`py-3 text-right tabular-nums ${
                        h.open ? "font-bold" : "text-muted"
                      }`}
                    >
                      {h.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </Reveal>
          <Reveal variant="right">
          <div className="rounded-2xl bg-teal-800 p-6 text-white shadow-xl sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <h3 className="text-xl font-bold">Getting here</h3>
            <p className="mt-3 leading-relaxed text-teal-100">
              {clinic.address}. Near Ittefaq Hospital, in Block R of Model
              Town — ask anyone in the market and they will point you here.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={clinic.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-teal-900 transition-colors hover:bg-teal-50"
              >
                <MapPinIcon className="h-5 w-5" aria-hidden="true" />
                Get directions
              </a>
              <a
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-teal-100">
              Email us at {clinic.email} — or WhatsApp {clinic.phoneDisplay},
              the fastest way to reach us.
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="bg-teal-900 py-16 md:py-20" aria-labelledby="closing-heading">
        <Reveal>
        <div className="container-responsive max-w-3xl text-center md:text-left">
          <h2 id="closing-heading" className="font-serif text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Ready to book?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-teal-100 md:mx-0">
            WhatsApp us and we will find a time that suits you — including
            evenings till 10pm. If you are a new patient, tell us when you
            message and we will explain what to bring.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-start md:justify-start">
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brass-dark"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5" aria-hidden="true" />
              WhatsApp {clinic.phoneDisplay}
            </a>
            <a
              href="#book"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/60 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
            >
              Request an appointment
            </a>
          </div>
        </div>
        </Reveal>
      </section>
    </div>
  );
}
