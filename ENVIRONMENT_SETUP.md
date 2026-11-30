# ⚙️ Environment Configuration Reference

This guide details all environment variables across Local Development, Render Backend, and Vercel Frontend.

---

## 1. Local Development (`.env` files)

### `backend/.env`
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=sakthimurugan_jwt_secret_dev_erode_2026
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

# Optional: leave blank for automatic embedded MongoDB
MONGODB_URI=
```

### `frontend/.env` (Optional in development)
```env
# Optional: defaults to Vite proxy '/api' when running locally
VITE_API_URL=http://localhost:5000/api
```

---

## 2. Production (Render Backend)
Configure these in your **Render Web Service Dashboard** under the **Environment** tab:

| Variable | Description | Recommended Production Value |
| :--- | :--- | :--- |
| `NODE_ENV` | Node runtime mode | `production` |
| `PORT` | Listening server port | `5000` (Render dynamically assigns this) |
| `JWT_SECRET` | Secret key for signing authorization tokens | `generate_a_random_32_char_string` |
| `JWT_EXPIRES_IN` | Token lifespan | `7d` |
| `CLIENT_URL` | Allowed frontend origin for CORS | `https://your-frontend-name.vercel.app` |
| `MONGODB_URI` | Cloud MongoDB Connection String | `mongodb+srv://<user>:<password>@cluster0.mongodb.net/sakthimurugan?retryWrites=true&w=majority` *(or leave blank for embedded memory engine)* |

---

## 3. Production (Vercel Frontend)
Configure these in your **Vercel Project Dashboard** under **Settings → Environment Variables**:

| Variable | Description | Recommended Value |
| :--- | :--- | :--- |
| `VITE_API_URL` | Render backend API endpoint | `https://your-backend-name.onrender.com/api` |

---

## 💡 How to obtain a Free MongoDB Atlas Database (Optional)
If you wish to persist orders across Render container restarts:
1. Visit [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Create a free **M0 Sandbox** cluster (Select AWS / Mumbai or Singapore).
3. Under **Database Access**, create a user (e.g. `smm_admin` / password).
4. Under **Network Access**, click **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`).
5. Click **Connect** → **Drivers** → Copy connection string.
6. Paste into Render as `MONGODB_URI`.
