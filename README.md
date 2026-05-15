# PDLC AI Accelerator

Turn user stories into sprint-ready PDLC artifacts (Acceptance Criteria, Test Cases, Compliance Checkpoints, Definition of Done) instantly via streaming AI.

Built for banking & financial services demos — 4 panels stream in parallel from one user story.

## Stack

- **Frontend**: React + Vite → Netlify
- **Backend**: Node.js + Express → Render
- **AI**: OpenAI gpt-4o, Server-Sent Events streaming

## Local development

```bash
# Backend (terminal 1)
cd backend
cp .env.example .env       # add OPENAI_API_KEY
npm install
npm run dev                # http://localhost:3001

# Frontend (terminal 2)
cd frontend
npm install
npm run dev                # http://localhost:5173
```

## Deployment

### Backend (Render)

1. Push this repo to GitHub
2. In Render dashboard → New → Blueprint → connect repo → it picks up `render.yaml`
3. Set env vars when prompted:
   - `OPENAI_API_KEY` = your OpenAI key
   - `FRONTEND_URL` = your Netlify URL (after step below)
4. Note the deployed URL (e.g. `https://pdlc-ai-backend.onrender.com`)

### Frontend (Netlify)

1. Netlify dashboard → Add new site → Import from Git → select this repo
2. Build settings are auto-detected from `netlify.toml`
3. Add env var: `VITE_API_URL` = your Render URL from above
4. Deploy. Update the Render backend's `FRONTEND_URL` to your Netlify URL for CORS.

## Project structure

```
.
├── frontend/              # Vite + React (Netlify)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/Panel.jsx
│   │   ├── hooks/useGenerate.js   # parallel SSE
│   │   ├── icons.jsx
│   │   ├── markdown.js
│   │   └── sampleStories.js
│   └── index.html
├── backend/               # Express (Render)
│   ├── src/
│   │   ├── index.js
│   │   ├── routes/generate.js     # POST /api/generate (SSE)
│   │   └── prompts/               # 4 panel system prompts
│   └── .env.example
├── netlify.toml
├── render.yaml
└── README.md
```

## Demo

1. Click **Load sample story →** (or paste your own)
2. Choose industry context (Banking & FS by default)
3. Click **Generate** — all 4 panels stream simultaneously
4. Copy individual panels or **Export all as Markdown**
