# 🎯 Sakthimurugan Medical Agency - Production Deployment Guide

Deploy your B2B wholesale platform just like **Jaihind Sports** (`https://jaihind-sports.vercel.app/`):
- **Frontend:** Hosted on **Vercel** (Global Edge CDN, Automatic SSL, Instant Updates)
- **Backend:** Hosted on **Render.com** (Free Node.js Web Service)
- **Database:** MongoDB Atlas (Cloud) or Automatic Embedded Engine
- **GitHub:** Monorepo with automated deployment triggers

---

## ⚡ 5-Minute Quick Deployment Steps

### STEP 1: Push Code to Your GitHub
1. Create a new repository on GitHub:
   - Go to [https://github.com/new](https://github.com/new)
   - Repository Name: `sakthimurugan-medical-agency` (or any name you choose)
   - Visibility: **Public**
   - Do **NOT** initialize with README or .gitignore
   - Click **Create repository**

2. Run these commands in your project terminal:
   ```bash
   git init -b main
   git add .
   git commit -m "feat: complete Sakthimurugan Medical Agency B2B platform"
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/sakthimurugan-medical-agency.git
   git push -u origin main
   ```

---

### STEP 2: Deploy Backend to Render (2 Minutes)
1. Sign in to [Render.com](https://render.com) (Log in with GitHub).
2. Click **New +** → **Web Service**.
3. Select your repository `sakthimurugan-medical-agency`.
4. Configure the settings:
   | Setting | Value |
   | :--- | :--- |
   | **Name** | `sakthimurugan-backend` |
   | **Region** | Singapore / Frankfurt / Oregon |
   | **Branch** | `main` |
   | **Root Directory** | `backend` |
   | **Runtime** | `Node` |
   | **Build Command** | `npm install` |
   | **Start Command** | `node server.js` |
   | **Instance Type** | `Free` |

5. Add **Environment Variables** in the Environment tab:
   | Variable | Value | Notes |
   | :--- | :--- | :--- |
   | `NODE_ENV` | `production` | Production optimizations |
   | `PORT` | `5000` | (Render automatically sets port) |
   | `JWT_SECRET` | `sakthimurugan_jwt_secure_key_erode_2026` | Any strong secret |
   | `MONGODB_URI` | *Optional (leave empty for auto memory DB, or paste MongoDB Atlas URL)* | Free Atlas cluster |
   | `CLIENT_URL` | `https://sakthimurugan-medical.vercel.app` | Your Vercel frontend URL |

6. Click **Deploy Web Service**.
7. Once deployed, copy your Render URL (e.g., `https://sakthimurugan-backend.onrender.com`).
8. Verify it works: open `https://sakthimurugan-backend.onrender.com/api/health` in your browser. You will see:
   ```json
   { "status": "online", "service": "Sakthimurugan Medical Agency B2B Wholesale API" }
   ```

---

### STEP 3: Deploy Frontend to Vercel (1 Minute)
1. Sign in to [Vercel.com](https://vercel.com) (Log in with GitHub).
2. Click **Add New...** → **Project**.
3. Import your `sakthimurugan-medical-agency` repository.
4. Configure the Project:
   - **Framework Preset:** `Vite`
   - **Root Directory:** Click `Edit` and select `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Expand **Environment Variables** and add:
   | Key | Value |
   | :--- | :--- |
   | `VITE_API_URL` | `https://sakthimurugan-backend.onrender.com/api` *(Your Render backend URL from Step 2)* |

6. Click **Deploy**.
7. 🎉 In ~30 seconds, your site will be live at:
   `https://sakthimurugan-medical.vercel.app` (or your chosen project name)!

---

## 🔄 Automatic Environment Detection (How It Works)

Just like the Jaihind Sports architecture:

### 🏠 When Running Locally (`http://localhost:5173`):
```
Frontend (Port 5173) ──[Vite Proxy: /api]──► Backend (Port 5000)
```
- No configuration required.
- Embedded MongoDB engine runs automatically without external software.

### 🌐 When Running on Production (`https://*.vercel.app`):
```
Vercel Frontend ──[Direct HTTPS + JWT]──► Render Backend (Port 5000) ──► MongoDB Atlas
```
- Protected by dynamic CORS allowing all `*.vercel.app` domains.
- Full B2B wholesale ordering, drug license verification, and invoicing active.

---

## 👥 Seeded Live Demo Accounts

| Role | Email | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **Wholesale Admin** | `admin@sakthimurugan.com` | `Admin@123` | Full dashboard, retailer verification, catalog CRUD, orders, dispatch assignment |
| **Warehouse Staff** | `staff@sakthimurugan.com` | `Staff@123` | Order packing, cold-chain checks, batch tracking, van dispatches |
| **Approved Retailer** | `client@muruganpharmacy.com` | `Client@123` | Wholesale catalog, box/strip bulk orders, 30-day credit limit, GST invoices |
| **Pending Retailer** | `pending@kaverimedicals.com` | `Pending@123` | Demo for KYC review & license verification flow |
