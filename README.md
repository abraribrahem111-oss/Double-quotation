# Double Quotation: ICPC HUB SUPERS

AI-powered platform for ICPC team formation and collaborative training.

```
frontend/   React 19 + Vite + Tailwind
backend/    FastAPI + SQLAlchemy + PostgreSQL
```

## What works

1. **Register / log in** (JWT).
2. **Onboarding** (4 steps): country, university, year, level, solo or team, language, weekly hours, Codeforces name. Can be edited later.
3. **Placement test**: 22 questions over 11 topics. Gives a score per topic, a suggested level and the weakest topics.
4. **Dashboard**: your skills as balloons and bars, your profile, Codeforces rating sync.
5. **Teams**: create a team (code to share, 3 members max), join with a code, leave, and see suggested teammates ranked by how well they cover your weak topics.

## Run it locally

Terminal 1, the API (needs Python 3.11+):
```bash
cd backend
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
cp .env.example .env
uvicorn app.main:app --reload                          # http://localhost:8000/docs
```
Or with PostgreSQL: `cd backend && docker compose up --build`.

Terminal 2, the website (needs Node 20+):
```bash
cd frontend
npm install
npm run dev                                            # http://localhost:5173
```

## Tests

```bash
cd backend  && pytest                                  # 18 API tests
cd frontend && npm run lint && npm test                # 33 UI tests
# Also check the frontend against a running API:
cd frontend && VITE_API_URL=http://localhost:8000 npm test
```

More details: [backend/README.md](backend/README.md).
