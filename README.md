# Satyam Kathait — Portfolio

Personal portfolio website showcasing AI/ML and fullstack development projects.

🌐 **Live**: [satyam-kathait.vercel.app](https://satyam-kathait.vercel.app)  
🐙 **GitHub**: [github.com/satyam1024](https://github.com/satyam1024)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS, shadcn/ui |
| Animations | Framer Motion |
| Routing | React Router v6 |
| Theme | next-themes (dark/light) |
| Backend | Node.js, Express |
| Email | Nodemailer (Gmail SMTP) |

---

## Run Locally

### Prerequisites
- Node.js 18+
- [Vercel CLI](https://vercel.com/docs/cli): `npm i -g vercel`

### 1. Install dependencies

```sh
npm install
```

### 2. Set up environment variables

```sh
copy .env.example .env.local
# Edit .env.local — add your Gmail App Password
```

> **Gmail App Password**: Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords), select "Mail", generate a 16-char password, and paste it as `EMAIL_PASS`.

### 3. Run locally (frontend + serverless functions)

```sh
vercel dev
# → http://localhost:3000
# Both the React app AND /api/contact run together
```

> Alternatively, `npm run dev` starts the frontend only (contact form submissions will fail without `vercel dev`).

### 4. Build for Production

```sh
npm run build   # → /dist
```

---

## Project Structure

```
portfolio/
├── api/
│   └── contact.js         # Vercel serverless function (POST /api/contact)
├── src/
│   ├── components/        # Page sections (Hero, About, Projects, Contact …)
│   │   └── ui/            # shadcn/ui base components
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   └── pages/             # Route-level pages
├── public/                # Static assets
├── vercel.json            # Vercel deployment config
└── index.html             # HTML entry with SEO meta tags
```

---

## Environment Variables

Copy `server/.env.example` → `server/.env` and fill in values. **Never commit `.env` files.**

```
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-16-char-app-password
EMAIL_TO=satyamkathait.s.k@gmail.com
PORT=3001
```

---

## Deployment

**One-project deploy** — push to GitHub, import into Vercel. No separate backend infrastructure needed.

1. Push to GitHub  
2. Import repo at [vercel.com/new](https://vercel.com/new)  
3. Add environment variables in Vercel dashboard:
   - `EMAIL_USER` — your Gmail address  
   - `EMAIL_PASS` — Gmail App Password  
   - `EMAIL_TO` — recipient address  
4. Deploy — Vercel builds frontend + wires up `api/contact.js` automatically

