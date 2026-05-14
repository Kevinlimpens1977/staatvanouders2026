# DaCapo College – Digitale Vaardigheden & AI-Geletterdheid

Professionele landingpage voor videopresentatie over digitale vaardigheden, AI-geletterdheid en technologiebeleid, gebaseerd op "De Staat van de Ouder 2026".

## Over dit project

Deze landingpage bundelt kerninzichten uit het rapport en presenteert een korte videopresentatie, speciaal voor het MT en schoolleiders van DaCapo College.

## Technologie

- **Vite** – blazing fast build tool
- **React 18** – UI library
- **TypeScript** – type-safe JavaScript
- **CSS** – modern, responsive styling

## Lokaal werken

### Installatie

```bash
npm install
```

### Development server

```bash
npm run dev
```

Dit opent automatisch `http://localhost:5173` in je browser.

### Production build

```bash
npm run build
```

Output gaat naar `dist/`.

### Preview production build

```bash
npm run preview
```

## Projectstructuur

```
.
├── public/
│   └── video/
│       └── De_Staat_van_de_Ouder_2026.mp4  (44 MB)
├── src/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Deployment naar Vercel

1. Push het project naar GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: DaCapo digitale vaardigheden landingpage"
   git remote add origin <je-github-repo>
   git push -u origin main
   ```

2. Ga naar https://vercel.com

3. Klik "Add New Project"

4. Selecteer je GitHub-repository

5. Vercel detecteert Vite automatisch. Controleer:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

6. Klik "Deploy"

### Let op: Video-bestand

Het videobestand (44 MB) wordt opgenomen in de Vercel-deployment. Dit is technisch geen probleem, maar:
- Initiële laadtijd kan op tragere verbindingen wat langer zijn
- Controleer dat het mp4-bestand goed gecomprimeerd is

## Inhoud

### Secties op de pagina

1. **Hero** – Titel, subtitel, introductie
2. **Video** – HTML5 video-player met controls
3. **Kernboodschap** – Centrale stelling over digitalisering
4. **Drie thema's** – Digitale vaardigheden, AI-geletterdheid, Technologiebeleid
5. **Beleidsvragen** – 7 vragen voor het MT
6. **Rapportlink** – CTA naar volledig rapport
7. **Footer** – Disclaimer

## Styling

- Rustige, professionele design
- Responsive (mobile, tablet, desktop)
- Paars/blauwe accentkleur (#667eea, #764ba2)
- Subtiele hover-effecten
- Duidelijke typografische hiërarchie

## SEO

- Title: "Digitale vaardigheden & AI-geletterdheid | DaCapo College"
- Meta description: opgenomen in `index.html`
- OpenGraph-tags kunnen later worden toegevoegd

## Browser-ondersteuning

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Video-fallback tekst voor oude browsers
- Responsive design tot 320px

## Vragen?

Voor technische vragen of wijzigingen, contact via je development team.
