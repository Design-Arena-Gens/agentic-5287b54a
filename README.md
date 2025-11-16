# PropBhiwani · The Bhiwani Property Guru

PropBhiwani is a hyperlocal property intelligence portal focused on Bhiwani (127021), curating residential, commercial, and agricultural inventory with geo-intelligence and an embedded AI concierge.

## ✨ Highlights
- Interactive explorer with granular filters for budget, locality, property class, area, and signature features.
- Live geospatial map powered by MapLibre showcasing curated assets across Bhiwani growth corridors.
- Market radar containing absorption trends, category mix, hotspot analysis, and infrastructure pipeline.
- Conversational **Property Guru** agent that synthesises bespoke recommendations using the curated dataset.
- Fully responsive Tailwind 4 design with dark mode friendly palette and premium UI polish.

## 🧱 Tech Stack
- [Next.js 16 (App Router)](https://nextjs.org/)
- [React 19](https://react.dev/)
- [Tailwind CSS v4 preview](https://tailwindcss.com/)
- [MapLibre GL JS](https://maplibre.org/) for map visualisation
- [Recharts](https://recharts.org/) for insight charts
- [Fuse.js](https://fusejs.io/) for fuzzy search
- Edge API routes for the AI agent

## 🚀 Local Development
```bash
npm install
npm run dev
```
Visit `http://localhost:3000` to explore the portal.

## 🧠 Property Guru API
The conversational agent lives at `POST /api/guru`. Send `{ "message": "Need EV-ready villas in Sector 23", "history": [...] }` and it will respond with curated guidance.

## 📦 Production Build
```bash
npm run build
npm start
```

## 📜 License
MIT — free to adapt for your own Bhiwani property ventures.
