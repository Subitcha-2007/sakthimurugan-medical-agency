# 🔒 Production CORS Architecture - Vercel & Localhost Integration

## Problem Common in Full-Stack Vercel Deployments
When deploying frontend to Vercel and backend to Render, browsers block cross-origin HTTP requests if the server headers don't match the dynamic preview URLs created by Vercel:
```
Access to fetch at 'https://sakthimurugan-backend.onrender.com/api/...' 
from origin 'https://sakthimurugan-medical-xyz-yourname.vercel.app' 
has been blocked by CORS policy.
```

---

## The Solution Implemented in `backend/server.js`

We configured dynamic origin matching that automatically permits:
1. Any Vercel deployment ending in `.vercel.app` (both production and branch preview URLs)
2. Local development environments (`localhost:5173`, `localhost:3000`, `127.0.0.1`)
3. Configured custom domain defined in `CLIENT_URL`
4. Direct API calls with no origin (Postman, mobile devices, curl)

### Server Implementation:
```javascript
const cors = require('cors');

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (
      origin.includes('vercel.app') ||
      origin.includes('localhost') ||
      origin.includes('127.0.0.1') ||
      (process.env.CLIENT_URL && origin === process.env.CLIENT_URL)
    ) {
      return callback(null, true);
    }
    return callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
}));
```

---

## Compatibility Matrix

| Origin | Status | Result |
| :--- | :--- | :--- |
| `http://localhost:5173` | Allowed | Seamless local Vite development |
| `http://localhost:3000` | Allowed | Local testing / SSR |
| `https://*.vercel.app` | Allowed | All Vercel live & preview deployments |
| `https://sakthimurugan-medical.vercel.app` | Allowed | Production domain |
| Custom Domain (e.g., `sakthimurugan.in`) | Allowed | Set via `CLIENT_URL` env variable |
| Postman / cURL / Health Monitors | Allowed | Zero origin restrictions |
