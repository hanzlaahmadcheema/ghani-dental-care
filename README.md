# Ghani Dental Care — Preview Website

Preview website for **Ghani Dental Care** (Al-Murtaza Market, near Ittefaq
Hospital, Block R, Model Town, Lahore), built as a client preview: the clinic
reviews the site and tells us what to fix or add, then decides whether to
make it theirs.

- **Stack:** Next.js 15 (App Router, static export) + React 19 + Tailwind CSS 3
- **Deploy:** Cloudflare Pages (direct upload of `out/`) — URL to be added
  after deploy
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

- The booking form is a preview: submissions show a success state and send
  nothing. In the live site, requests go straight to the clinic.
- Photos are Unsplash CDN (verified dental images, no fake portraits of the
  doctors — monogram blocks instead).
- Disclaimer banner at the top says the site was built from public
  information; it is dismissible.
