# THINA RAJKUMAR R — 3D Developer Portfolio

Immersive 3D personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, and **GSAP**.

## Quick Start

```bash
npm install
npm run dev
```

## Customizing Profile Links & Real Contact Form Delivery

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to configure your personal contact links:

1. **Email & LinkedIn**:
   Set `email` and `linkedinUrl` inside `PORTFOLIO_PROFILE`.
2. **Real Email Form Delivery (Web3Forms or Formspree)**:
   - **Web3Forms**: Create a free access key at https://web3forms.com and set either `VITE_WEB3FORMS_ACCESS_KEY` in a `.env` file or `web3FormsAccessKey` in `src/data/portfolio.ts`.
   - **Formspree / Custom Endpoint**: Set `VITE_CONTACT_FORM_ENDPOINT` or `contactFormEndpoint` in `src/data/portfolio.ts`.

## Production Build

```bash
npm run build
npm run preview
```

## Design System

- **Palette**: Midnight Navy (`#0F2238`), Deep Navy (`#0A1A2A`), Steel Navy (`#17324A`), Metallic Gold (`#C9A24D`), Pure White (`#FFFFFF`), Luxury Black (`#040307`)
- **Projects**: SMARTKART, ARTIVA, TRAVELMIND AI, PEERLAND, FLOODWISE AI, STUDENT EVALUATION SYSTEM

## Backend, Deployment & Verification

- Production deployment guide: [DEPLOYMENT.md](DEPLOYMENT.md)
- Verification report & checklist: [VERIFICATION.md](VERIFICATION.md)
