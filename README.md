# 🏥 SAKTHI MURUGAN MEDICAL AGENCY
### Professional B2B Wholesale Medicine E-Commerce & Distribution Management Platform

[![Live Website](https://img.shields.io/badge/Live_Website-GitHub_Pages-success?style=for-the-badge&logo=github)](https://subitcha-2007.github.io/sakthimurugan-medical-agency/)
[![GitHub Repo](https://img.shields.io/badge/GitHub_Repo-Subitcha--2007-blue?style=for-the-badge&logo=github)](https://github.com/Subitcha-2007/sakthimurugan-medical-agency)

🌐 **Live Deployed Website:** [https://subitcha-2007.github.io/sakthimurugan-medical-agency/](https://subitcha-2007.github.io/sakthimurugan-medical-agency/)  
📂 **Official GitHub Repository:** [https://github.com/Subitcha-2007/sakthimurugan-medical-agency](https://github.com/Subitcha-2007/sakthimurugan-medical-agency)

> **Location:** 50, 1st Floor, Kamaraj Street, Erode, Tamil Nadu  
> **Contact:** +91 99944 46994 / +91 98657 30150  
> **Business Focus:** Authorized B2B pharmaceutical wholesale distributor supplying retail pharmacies, clinics, and nursing homes across Erode, Perundurai, Bhavani, Gobichettipalayam, and Sathyamangalam.

---

## 🚀 Live Demo & Access

You can open the website directly on **any mobile phone, laptop, computer, or WhatsApp link**:
- **Official Live Website:** [https://subitcha-2007.github.io/sakthimurugan-medical-agency/](https://subitcha-2007.github.io/sakthimurugan-medical-agency/)
- **1-Click Demo Accounts:** Switch between Wholesale Admin, Warehouse Staff, and Retail Client directly from the top navigation bar or the Login page!

```
┌──────────────────────────────────────────────┐           ┌───────────────────────────────────┐
│        GitHub Pages (Static Frontend)        │           │     Render (Optional Backend)     │
│  subitcha-2007.github.io/sakthimurugan-...   │ ────────► │ https://<backend>.onrender.com/api│
│  - React 18 + Vite + HashRouter + 404.html   │  HTTPS    │ - Express REST API                │
│  - Built-in Standalone B2B Fallback Engine   │  + JWT    │ - Dynamic CORS                    │
│  - Zero 403/404, Mobile & WhatsApp Ready     │           │ - Automated Database Seeder       │
└──────────────────────────────────────────────┘           └─────────────────┬─────────────────┘
                                                                             │
                                                                             ▼
                                                           ┌───────────────────────────────────┐
                                                           │      MongoDB Cloud Database       │
                                                           │ - Atlas Cluster / Embedded Engine │
                                                           │ - Drug License & KYC Records      │
                                                           │ - Wholesale Orders & Invoices     │
                                                           └───────────────────────────────────┘
```

---

## ⚡ Quick Start (Localhost)

### 1. Clone & Run in 1 Command:
```bash
# Clone the repository
git clone https://github.com/YOUR_GITHUB_USERNAME/sakthimurugan-medical-agency.git
cd sakthimurugan-medical-agency

# Install all dependencies (Frontend + Backend)
npm run install:all

# Launch both Backend (port 5000) and Frontend (port 5173) concurrently:
npm run dev
```

- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🔑 Demo Accounts (Pre-Seeded)

The application automatically loads demo credentials for testing all user roles:

| Role | Email | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **Wholesale Admin** | `admin@sakthimurugan.com` | `Admin@123` | Complete administration, license approvals, order dispatches, price master |
| **Warehouse Staff** | `staff@sakthimurugan.com` | `Staff@123` | Batch picking, cold-chain temperature verification, delivery van allocation |
| **Approved Retailer** | `client@muruganpharmacy.com` | `Client@123` | Bulk catalog browsing, box/strip purchase, 30-day wholesale credit, GST invoices |
| **Pending KYC Retailer** | `pending@kaverimedicals.com` | `Pending@123` | Account pending verification view |

---

## 📦 Key Capabilities

1. **Wholesale Medicine Catalog:**
   - Multi-tier pricing: Box Price, Strip Price, PTR, MRP
   - Real-time stock status (In Stock, Low Stock, Out of Stock)
   - Category filtering (Tablets & Capsules, Pediatric Syrups, Injections, Cold Chain, Surgical Supplies)
   - Batch numbers and Expiry Date tracking

2. **Retailer Business Verification (KYC):**
   - Mandatory Drug License 20B/21B and GSTIN upload
   - Admin approval workflow before credit accounts are granted

3. **B2B Checkout & Credit Management:**
   - 30-day approved wholesale credit limit verification
   - Cash on Delivery & Direct Bank NEFT/RTGS options
   - Erode Local Door Delivery vs Counter Self-Pickup

4. **Tax Compliance & GST Invoicing:**
   - HSN Code `3004` compliance
   - Split CGST (6%) and SGST (6%) automated calculation
   - Instant printable / downloadable PDF GST invoices

5. **Live Order Tracking:**
   - Multi-step timeline: `Pending` → `Confirmed` → `Processing` → `Dispatched` → `Delivered`
   - Cold chain temperature logging for vaccines and biologics

---

## 🌐 Production Deployment

Refer to the included step-by-step guides:
- [DEPLOY_NOW.md](./DEPLOY_NOW.md) — 5-minute deployment guide for Vercel + Render
- [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) — Pre-flight and post-flight checklists
- [CORS_FIX.md](./CORS_FIX.md) — Cross-origin resource sharing guide for Vercel
- [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) — Environment variables reference

---

## 📄 License
© Sakthimurugan Medical Agencies, Erode, Tamil Nadu. All Rights Reserved.
