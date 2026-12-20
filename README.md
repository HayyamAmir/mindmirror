# MindMirror — Reflect · Think · Grow

A personality test website for the **ADBMS PBL project**.
Node.js + Express + **MongoDB** (Mongoose), with an optional Google Gemini AI insight.

- 20 questions per test: **10 core** (always asked) + **10 rotating** (picked at random with MongoDB `$sample`), mixed every time
- 15 types: 5 main types (Introvert, Extrovert, Ambivert, Omnivert, Otrovert) + 10 styles
- 4 languages: English (US), English (UK), Español, Italiano
- Dark / light mode, PDF report, history, profile, admin statistics (7 aggregation reports) and question manager

---

## 1. What you need (install once)

| Program | Where to get it |
|---|---|
| **Node.js 20 or newer** (LTS) | https://nodejs.org |
| **MongoDB Community Server** | https://www.mongodb.com/try/download/community (tick "Install MongoDB as a Service") |
| **MongoDB Compass** (to see the data) | comes with the server installer, or https://www.mongodb.com/products/compass |
| **mongosh** (for the `db/` scripts) | https://www.mongodb.com/try/download/shell |
| **VS Code** | https://code.visualstudio.com |

Check in a terminal: `node -v` and `mongosh --version`.

## 2. Open the project in VS Code

1. Unzip `MindMirror.zip`.
2. VS Code → **File → Open Folder…** → choose the `MindMirror` folder (the one with `server.js`).
3. **Terminal → New Terminal**.

## 3. Install the packages

```bash
npm install
```

This creates the `node_modules` folder (express, mongoose, bcryptjs, dotenv, @google/genai).

## 4. Make the `.env` file

Copy `.env.example` and rename the copy to **`.env`** (same folder as `server.js`).
Change `AUTH_SECRET` to any long text. Add your Gemini key if you have one (optional).

## 5. Connect the database

1. Make sure MongoDB is running (Windows: it runs as a service after install; or open **Services → MongoDB Server → Start**).
2. Open **MongoDB Compass** → connection string `mongodb://127.0.0.1:27017` → **Connect**.
   (The same address is in `MONGODB_URI` in `.env`.)

You do **not** need to create the database by hand. When the server starts the first time it creates
`mindmirror_db` with 4 collections (`users`, `personality_types`, `questions`, `results`),
their validation rules, all indexes, the 15 types, 33 questions (with translations) and the admin account.

> Using MongoDB Atlas (cloud) instead? Put your Atlas connection string in `MONGODB_URI`, e.g.
> `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/mindmirror_db`

## 6. Start

```bash
npm start
```

You should see `Connected to MongoDB` and `MindMirror is running at http://localhost:5000`.
Open **http://localhost:5000** in the browser. Refresh Compass to see `mindmirror_db`.

- Admin login: `admin@mindmirror.com` / `admin123` (from `.env`)
- `npm run dev` restarts the server automatically when you save a file.

## 7. Database scripts (for the report / viva)

Run from the project folder:

| Command | What it shows |
|---|---|
| `mongosh "mongodb://127.0.0.1:27017" db/01_setup.js` | creates collections, `$jsonSchema` validation, indexes |
| `npm run seed:small` (or `npm run seed`) | adds 500 (or 5,000) sample users × 10 tests |
| `mongosh "mongodb://127.0.0.1:27017" db/03_crud.js` | Create / Read / Update / Delete |
| `mongosh "mongodb://127.0.0.1:27017" db/04_queries.js` | advanced queries ($lookup, $expr, $elemMatch, text search…) |
| `mongosh "mongodb://127.0.0.1:27017" db/05_reports.js` | aggregation pipelines R1–R7 |
| `mongosh "mongodb://127.0.0.1:27017" db/06_performance.js` | `explain()` — COLLSCAN vs IXSCAN |
| `mongosh "mongodb://127.0.0.1:27017" db/07_tests.js` | test cases TC-01 … TC-12 |
| `npm run seed:clear` | removes the sample data again |

## 8. Folder structure

```
MindMirror/
├─ server.js            Express server (starts everything)
├─ .env.example         settings template → copy to .env
├─ models/              Mongoose schemas: User, PersonalityType, Question, Result
├─ routes/              API: auth, content (types + questions), results, admin
├─ lib/                 validators ($jsonSchema), setup (seed), auth (bcrypt + token), insight (Gemini), errors
├─ db/                  mongosh / node scripts 01–07
└─ public/              the website
   ├─ *.html            10 pages: index, about, login, test, result, types, history, profile, stats, admin
   ├─ css/style.css
   ├─ img/logo-mark.png
   └─ js/               data, scoring, i18n (4 languages), icons, common, pdf, lang-content, lang-questions
```

## API

| Method | Route | |
|---|---|---|
| POST | `/api/auth/signup`, `/api/auth/login` | account |
| GET / PATCH | `/api/auth/me` | my account / change name |
| PATCH | `/api/auth/password` | change password |
| GET | `/api/types` | 15 types |
| GET | `/api/questions` | a new 20-question test |
| POST | `/api/results` | submit answers → result |
| GET | `/api/results/me?limit&skip` | my history |
| GET / DELETE | `/api/results/:id` | one result |
| GET | `/api/admin/reports` | statistics (admin) |
| GET / POST / PUT / DELETE | `/api/admin/questions[/:code]`, PATCH `/:code/toggle` | question manager (admin) |

## Problems?

- **`Could not connect to MongoDB`** → MongoDB is not running, or `MONGODB_URI` is wrong.
- **`npm` is not recognized** → install Node.js and reopen VS Code.
- **Port 5000 in use** → change `PORT=5001` in `.env`.
- **AI text says "built-in rules"** → no Gemini key, or the AI was busy. The result is still saved.

MindMirror is for self-discovery only — it is not a medical or clinical test.
