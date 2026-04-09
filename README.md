# Portfolio Template

A production-ready, full-stack portfolio website template.

**Frontend:** Next.js 14 · TypeScript · Tailwind CSS
**Backend:** FastAPI · Python

---

## Project Structure

```
iris-template-portfolio/
├── frontend/          # Next.js 14 app
│   ├── src/
│   │   ├── app/       # App Router pages (Home, About, Projects, Contact)
│   │   ├── components/  # Shared UI components
│   │   └── lib/       # Data & utility helpers
│   └── ...
└── backend/           # FastAPI service
    ├── main.py        # Single POST /contact endpoint
    └── requirements.txt
```

---

## Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/your-username/iris-template-portfolio.git
cd iris-template-portfolio
```

### 2. Backend

```bash
cd backend

# Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy and edit environment variables
cp .env.example .env

# Run the dev server
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.
Interactive docs: `http://localhost:8000/docs`

### 3. Frontend

Open a new terminal tab:

```bash
cd frontend

# Install dependencies
npm install

# Copy and edit environment variables
cp .env.example .env.local

# Run the dev server
npm run dev
```

The site will be available at `http://localhost:3000`.

---

## Customisation Guide

### Personal details
Edit `frontend/src/lib/data.ts` to replace the placeholder projects, skills, and experience entries with your own.

### Metadata & SEO
Update `name`, `description`, and `title` in `frontend/src/app/layout.tsx`.

### Colours
The brand colour palette lives in `frontend/tailwind.config.ts` under `theme.extend.colors.brand`. Change the hex values to match your personal brand.

### Avatar
Replace the initials placeholder in `frontend/src/app/about/page.tsx` with an `<Image>` tag pointing to your photo.

### Social links
Update `footer/Navbar` social `href` values in `frontend/src/components/Footer.tsx` and `frontend/src/app/contact/page.tsx`.

### Sending real emails (backend)
`backend/main.py` prints contact submissions to stdout by default. To send real emails, integrate an SMTP client or a service like [Resend](https://resend.com) / [SendGrid](https://sendgrid.com) inside the `/contact` handler and populate the relevant env vars in `backend/.env`.

---

## Environment Variables

### Frontend (`frontend/.env.local`)

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | URL of the FastAPI backend |

### Backend (`backend/.env`)

| Variable | Default | Description |
|---|---|---|
| `ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated list of allowed CORS origins |

---

## Deployment

| Layer | Recommended Host |
|---|---|
| Frontend | [Vercel](https://vercel.com) — `npm run build` output |
| Backend | [Railway](https://railway.app) / [Render](https://render.com) — `uvicorn main:app --host 0.0.0.0 --port $PORT` |

After deploying, set `NEXT_PUBLIC_API_URL` on Vercel to your production backend URL, and set `ALLOWED_ORIGINS` on the backend to your production frontend URL.

---

## License

MIT — free to use for personal and commercial projects.
