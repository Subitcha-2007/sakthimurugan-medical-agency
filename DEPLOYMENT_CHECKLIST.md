# 📋 Production Deployment Checklist

Use this checklist before and after deploying **Sakthimurugan Medical Agency**:

## 1. Pre-Deployment (Local Machine)
- [x] Backend dependencies installed (`cd backend && npm install`)
- [x] Frontend dependencies installed (`cd frontend && npm install`)
- [x] Frontend compiles cleanly (`cd frontend && npm run build` -> `dist/`)
- [x] Backend starts and seeds demo data (`node backend/server.js`)
- [x] Health check responds with HTTP 200 at `http://localhost:5000/api/health`
- [x] Frontend dev server opens at `http://localhost:5173`
- [x] Git repository clean and committed

---

## 2. GitHub Setup
- [ ] Create repository on GitHub: `https://github.com/new`
- [ ] Push local `main` branch to GitHub:
  ```bash
  git push -u origin main
  ```
- [ ] Verify repository contents:
  - `backend/` directory visible
  - `frontend/` directory visible
  - `package.json`, `vercel.json`, `render.yaml` visible

---

## 3. Backend Deployment (Render.com)
- [ ] Create **New Web Service** pointing to your GitHub repo
- [ ] Root Directory set to `backend`
- [ ] Build Command: `npm install`
- [ ] Start Command: `node server.js`
- [ ] Add Environment Variables:
  - `NODE_ENV=production`
  - `JWT_SECRET=your_secure_secret`
  - `CLIENT_URL=https://<your-app>.vercel.app`
- [ ] Click **Deploy**
- [ ] Verify: Open `https://<backend-url>.onrender.com/api/health` in browser

---

## 4. Frontend Deployment (Vercel.com)
- [ ] Import GitHub repo in Vercel
- [ ] Framework: **Vite**
- [ ] Root Directory: **`frontend`**
- [ ] Output Directory: **`dist`**
- [ ] Add Environment Variable:
  - `VITE_API_URL=https://<your-backend-url>.onrender.com/api`
- [ ] Click **Deploy**
- [ ] Verify: Open `https://<your-app>.vercel.app` in browser

---

## 5. Post-Deployment Smoke Test
- [ ] Home Page loads with hero, categories, and wholesale medicine showcase
- [ ] Login works with demo admin (`admin@sakthimurugan.com` / `Admin@123`)
- [ ] Login works with demo client (`client@muruganpharmacy.com` / `Client@123`)
- [ ] Catalog filters by category (Tablets, Syrups, Injections, Cold Chain)
- [ ] Add to Cart works
- [ ] Checkout creates order and shows order tracking & printable GST invoice
- [ ] Admin dashboard displays live statistics and pending client applications
