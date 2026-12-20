# MindMirror — AI Personality Test (ADBMS PBL Project)

**Stack:** HTML · CSS · JavaScript · Node.js · Express · MongoDB (Mongoose) · Google Gemini

## Project ki files

```
mindmirror_full/
├── public/                  ← website (har page ki alag file)
│   ├── index.html           1. Home
│   ├── login.html           2. Login / Sign up
│   ├── test.html            3. Take Test (35 sawal)
│   ├── result.html          4. Result
│   ├── types.html           5. Personality Types (19)
│   ├── history.html         6. My Results
│   ├── stats.html           7. Statistics (admin)
│   ├── admin.html           8. Manage Questions (admin)
│   ├── css/style.css        sab pages ka design (dark + light mode)
│   └── js/
│       ├── data.js          traits, 19 types, 35 default sawal
│       ├── scoring.js       result nikalne ke rules (browser aur server dono use karte hain)
│       └── common.js        header, footer, login session, API calls, theme, back-to-top
├── models/                  MongoDB collections (Mongoose)
│   ├── User.js  PersonalityType.js  Question.js  Result.js
├── routes/                  server API
│   ├── auth.js              /api/auth   signup, login
│   ├── content.js           /api/types, /api/questions
│   ├── results.js           /api/results  test jama karna, history, delete
│   └── admin.js             /api/admin    sawalon ka CRUD + reports (aggregation)
├── lib/
│   ├── validators.js        $jsonSchema validation (database level)
│   ├── setup.js             pehli dafa: validation, indexes, 19 types, 35 sawal, admin account
│   ├── auth.js              password hashing (bcrypt) + login token
│   ├── insight.js           Gemini AI insight (key na ho to rules wala text)
│   └── errors.js            errors ko saaf message mein badalna
├── db/                      report ke liye scripts
│   ├── 01_setup.js          (mongosh) collections + validation + indexes
│   ├── 02_seed.js           (node)    sample data: 5,000 users, 50,000 results
│   ├── 03_crud.js           (mongosh) CRUD
│   ├── 04_queries.js        (mongosh) advanced queries AQ-1 … AQ-10
│   ├── 05_reports.js        (mongosh) aggregation reports R1 … R7
│   ├── 06_performance.js    (mongosh) explain(): index se pehle aur baad
│   └── 07_tests.js          (mongosh) test cases TC-01 … TC-12
├── server.js                server start
├── package.json
├── .env.example             settings ka namoona
└── .gitignore
```

## Chalane ka tareeqa

1. **Zip extract** karein aur VS Code mein **File → Open Folder → mindmirror_full** kholein.
2. Terminal kholein (**Terminal → New Terminal**) aur likhein:
   ```
   npm install
   ```
3. **.env banayein:** `.env.example` ko copy karke naam `.env` rakhein. Phir:
   - `GEMINI_API_KEY=` ke aage apni key daalein.
   - `GEMINI_MODEL=gemini-3.8-flash` rehne dein.
   - Chahein to `ADMIN_PASSWORD` badal lein.
4. Server chalayein:
   ```
   npm start
   ```
   Ye lines aayengi:
   ```
   ✅ Connected to MongoDB: mindmirror_db
      Added 19 personality types
      Added 35 questions
      Created admin account: admin@mindmirror.com
   🚀 MindMirror is running at http://localhost:5000
   ```
5. Browser mein **http://localhost:5000** kholein.
   - **Sign up** karke test dein.
   - **Admin:** `admin@mindmirror.com` / `admin123` (ya jo `.env` mein rakha ho). Is se Statistics aur Questions wale pages khulte hain.
6. **Compass** mein `mindmirror_db` dekhein. Us mein 4 collections hongi: users, personality_types, questions, results.

> Server wala terminal band na karein. Baqi commands **+** daba kar naye terminal mein chalayein.

## Report ke scripts (naye terminal mein)

```
mongosh "mongodb://127.0.0.1:27017" db/01_setup.js
node db/02_seed.js             # 50,000 results (1–2 minute). Kam chahiye: node db/02_seed.js 500
mongosh "mongodb://127.0.0.1:27017" db/03_crud.js
mongosh "mongodb://127.0.0.1:27017" db/04_queries.js
mongosh "mongodb://127.0.0.1:27017" db/05_reports.js
mongosh "mongodb://127.0.0.1:27017" db/06_performance.js
mongosh "mongodb://127.0.0.1:27017" db/07_tests.js
node db/02_seed.js --clear     # sample data hata dein
```

Har script ke output ka screenshot report mein lagayein. `06_performance.js` aakhir mein ek summary deta hai, us ke numbers report ke table mein likhein.

## Aam masle

| Masla | Hal |
|---|---|
| `ECONNREFUSED 127.0.0.1:27017` | MongoDB band hai. Services kholein → MongoDB Server → Start |
| `Cannot find module` | `npm install` dobara chalayein |
| `EADDRINUSE :5000` | Server pehle se chal raha hai, ya `.env` mein `PORT=5001` kar dein |
| Result mein "Written by MindMirror rules" | Gemini key nahi lagi, ya AI busy tha. Result phir bhi save hota hai |
| `mongosh` not recognized | MongoDB Shell install karein |
| Pages mein "Cannot reach the server" | Terminal mein `npm start` chal raha hona chahiye. Page **localhost:5000** se kholein |
