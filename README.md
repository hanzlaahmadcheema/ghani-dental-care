# Ghani Dental Care — Preview Website

Preview website for **Ghani Dental Care** (Al-Murtaza Market, near Ittefaq
Hospital, Block R, Model Town, Lahore), built as a client preview: the clinic
reviews the site and tells us what to fix or add, then decides whether to
make it theirs.

- **Stack:** Next.js 15 (App Router, static export) + React 19 + Tailwind CSS 3
- **Deploy:** Vercel git route — repo `hanzlaahmadcheema/ghani-dental-care`
  → project `ghani-dental-care` → live at
  https://ghani-dental-care.vercel.app/
- **Design:** mobile-first, warm stone + deep teal + brass; Fraunces display
  type + Inter body; WhatsApp-first booking (wa.me link from the clinic's
  verified phone 0333 4984980)
- **Content:** verified from the clinic's own website (gdclahore.com) and
  Google listing (5.0★, 212 reviews); reviews are paraphrases, labelled as
  such on-page; no prices anywhere (first-outreach rule)

## Develop

```bash
npm install
npm run dev
```

## Build (static export)

```bash
npm run build   # output in out/
```

## Notes

- The booking form opens WhatsApp with the appointment details filled in —
  requests land directly in the clinic's WhatsApp (no backend, static
  export). Nothing is stored on this website.
- Photos are the clinic's own images from gdclahore.com (logo, gallery)
  plus Unsplash CDN for generic dental imagery (verified dental images, no
  fake portraits of the doctors — monogram blocks instead). If the clinic's
  site ever stops serving an image, the photo hides itself and the header
  falls back to the tooth mark.
- v3.1 (4 Dec 2026): real service descriptions from gdclahore.com, animated
  count-up stats (212 reviews, 5.0 rating, 5 dentists, 10 services),
  clinic photo gallery, 2 extra patient reviews, social links
  (Facebook/Instagram/LinkedIn/YouTube), floating WhatsApp button,
  form-to-WhatsApp.
- Disclaimer banner at the top says the site was built from public
  information; it is dismissible.
