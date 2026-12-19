# THINA.DEV — Backend & Full-Stack Verification Summary

## Automated Backend API & Security Checks (`npm run test:api`)

- **MongoDB Disconnected Handling**: `GET /api/health` returns `200` (`database: "disconnected"`); `POST /api/contact` returns `503` without crashing.
- **Input Validation**: Invalid emails, empty messages, and messages over `5000` characters return `400`.
- **Payload Size Limit**: Requests exceeding `16 KB` return `413 Payload Too Large`.
- **Rate Limiting**: Exceeding `5` submissions per 15 minutes on `POST /api/contact` returns `429 Too Many Requests`.
- **Admin Authorization**: Unauthenticated `GET`, `PATCH`, and `DELETE` requests to `/api/admin/messages` return `401`.
- **Admin JWT Login**: Invalid password returns `401`; valid bcrypt password returns `200` with an 8-hour signed JWT.

## Production Build & Browser QA

- **Frontend Build**: `tsc -b && vite build` passes with zero errors (`AdminDashboard` lazy-loaded separately on `/admin`).
- **Browser QA**: Verified desktop (`1280×800`), mobile (`390×844`), and `/admin` with zero console errors, zero broken images, and zero horizontal overflow.

## Live Atlas Activation Checklist

1. Configure `MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, and `JWT_SECRET` in `backend/.env` (never committed).
2. Run `npm run test:db` inside `backend/` to verify live insertion and retrieval in `thina_portfolio.contacts`.
