# Forever Together — Digital Wedding Invitation

A luxury, cinematic South Indian digital wedding invitation website for **Sri Naga Sai Pratapa & Sarat Chandra Karthik Bhamidipati**, featuring bespoke animated spectacles bride and groom illustrations, traditional jasmine garlands, mango leaf torans, live IST countdown, venue directions, and configurable RSVP integration.

## Confirmed Wedding Details

- **Bride:** Sri Naga Sai Pratapa
- **Groom:** Sarat Chandra Karthik Bhamidipati
- **Families:** Pratapa & Bhamidipati Families
- **Wedding Celebration:** 20 February 2027
- **Wedding Muhurtham:** 21 February 2027 at 12:25 AM (Early Morning, IST)
- **Venue:** Aahwan Convention, 1st Ward, Sai Balaji Nagar, 1-23/1, 1st Lane, Ajit Singh Nagar, PNT Colony, Payikapuram, Vijayawada, Andhra Pradesh 520012.

---

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

---

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To create and preview a production build:

```bash
npm run build
npm run preview
```

---

## Central Configuration (`src/config/weddingConfig.js`)

All wedding details—names, dates, event timings, reception placeholders, venue address, Google Maps URL, story chapters, music URL, and theme palette—live in `src/config/weddingConfig.js`. Update that single file to customize any text or placeholder.

---

## Configuring the RSVP Backend (Free Options)

Copy `.env.example` to `.env` and configure one of the free providers:

1. **Web3Forms** (Recommended, free):
   - Create a free public access key at [web3forms.com](https://web3forms.com).
   - Set `VITE_RSVP_PROVIDER=web3forms` and `VITE_WEB3FORMS_ACCESS_KEY=your_key`.
2. **Formspree**:
   - Create a form at [formspree.io](https://formspree.io).
   - Set `VITE_RSVP_PROVIDER=formspree` and `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_id`.
3. **Google Forms**:
   - Set `VITE_RSVP_PROVIDER=google_forms` along with your form's `formResponse` URL and `entry.*` field IDs.

---

## Adding Custom Background Music

By default, the site includes a gentle built-in Web Audio API Indian classical instrumental chime melody that starts only after guest interaction. To use your own instrumental MP3/WAV file:

1. Place your audio file in `public/music/wedding-instrumental.mp3`.
2. Set `music.url: '/music/wedding-instrumental.mp3'` in `src/config/weddingConfig.js`.

---

## Deploying to Vercel (Free)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework preset is automatically detected as **Vite** (`npm run build`, output directory `dist`).
4. Add your `VITE_RSVP_*` environment variables in Vercel Project Settings if using RSVP.
5. Click **Deploy**. `vercel.json` is already included for clean routing.
