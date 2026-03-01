# Gatwick-GO (Developer Version)

plane spotting & boarding pass game for Gatwick Airport. Ayush Gupta's is the customer version, while this is the developer version.

## Quick Start

```bash
git clone https://github.com/jickzx/Gatwick-GO.git
cd Gatwick-GO/gatwick-go
bash setup.sh
npm run dev
```

That's it — `setup.sh` installs all dependencies and creates your `.env.local` automatically.

## Manual Setup

If you prefer doing it step by step:

```bash
npm install
cp .env.example .env.local   # then edit if needed
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run setup` | Install deps + create .env.local |
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Tech Stack

- **Next.js 16** (React 19, Turbopack)
- **Supabase** (Auth + Database)
- **Tailwind CSS 4**
- **Tesseract.js** (OCR for boarding passes)
- **html5-qrcode / jsqr** (QR scanning)
- **qrcode.react** (QR code generation)
- **TypeScript**
