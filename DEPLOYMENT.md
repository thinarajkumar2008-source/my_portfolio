# THINA.DEV — Production Deployment Guide

This guide covers deploying your **React + Vite** frontend, **Node.js + Express** backend, and **MongoDB Atlas** database securely.

---

## 1. MongoDB Atlas Setup

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a cluster (M0 Free Tier works well).
2. Under **Database Access**, create a dedicated database user with **Read and write to any database** (or scoped to `thina_portfolio`). Store the username and strong password safely.
3. Under **Network Access**, allow your backend host IP (or `0.0.0.0/0` if using dynamic cloud IPs on Render/Railway).
4. Click **Connect → Drivers → Node.js** and copy your connection string:
   ```text
   mongodb+srv://<username>:<password>@<cluster-url>/thina_portfolio?retryWrites=true&w=majority
   ```

---

## 2. Backend Hosting (Render / Railway)

Deploy the `backend/` subdirectory as a Node.js Web Service:

- **Root Directory**: `backend`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Health Check Path**: `/api/health`

Generate your bcrypt admin password hash locally first (never commit passwords):
```bash
cd backend
npm run hash-password -- "YourStrongAdminPassword"
```

Set these **Environment Variables** in your backend hosting dashboard:

| Variable | Example / Value |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `5000` (or host-assigned port) |
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `MONGODB_DB_NAME` | `thina_portfolio` |
| `CORS_ORIGIN` | `https://codekathai.vercel.app` (comma-separate multiple domains if needed) |
| `ADMIN_EMAIL` | Your administrator login email |
| `ADMIN_PASSWORD_HASH` | Output from `npm run hash-password` |
| `JWT_SECRET` | A long random 32+ character secret |
| `SMTP_HOST` | *(Optional)* `smtp.gmail.com` |
| `SMTP_PORT` | *(Optional)* `465` |
| `SMTP_USER` | *(Optional)* Your Gmail address |
| `SMTP_PASS` | *(Optional)* Gmail App Password |
| `NOTIFY_EMAIL` | *(Optional)* Destination email for alerts |

Verify after deploy:
```text
GET https://<your-backend-domain>/api/health
```
Confirm `"database": "connected"` and HTTP `200`.

---

## 3. Frontend Hosting (Vercel)

Deploy the repository root (`.`):

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Routing**: Handled automatically by `vercel.json` so `/admin` loads directly on refresh.

Set this **Environment Variable** in Vercel:

| Variable | Value |
|---|---|
| `VITE_API_BASE_URL` | `https://<your-backend-domain>` (no trailing slash) |

Redeploy the frontend so Vite bakes `VITE_API_BASE_URL` into the production bundle.

---

## 4. Post-Deploy Verification

1. Open your deployed site (`https://codekathai.vercel.app`) and submit a test message in **Contact**.
2. Confirm HTTP `201` from `POST https://<your-backend-domain>/api/contact` and verify the success banner.
3. Visit `https://codekathai.vercel.app/admin`, sign in with `ADMIN_EMAIL` and your password, and confirm the test message appears in your inbox.
