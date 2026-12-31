# Paras Products — Standalone WhatsApp Relay (Render)

Single-file pure JavaScript WhatsApp relay (`server.js`) with a live QR-code linking page. No Docker, no Chromium, no `better-sqlite3`, works directly on Render's **Node** runtime.

## Deploy on Render
1. Push this repo (with `whatsapp-bot/`) to GitHub.
2. In **Render → New → Web Service**:
   - **Root Directory:** `whatsapp-bot`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add **Environment Variables** on Render:
   - `API_KEY` = strong random secret (copy the same value into Vercel `OPENWA_API_KEY`)
   - `OWNER_WHATSAPP_NUMBER` = `917587653077` *(sync with Vercel `NEXT_PUBLIC_WHATSAPP_NUMBER`)*
   - `AUTH_DIR` = `/var/data/auth_info` *(only if you attach a Persistent Disk mounted at `/var/data`)*
4. Open your Render URL (`https://<service>.onrender.com`), enter `API_KEY`, and **scan the QR code** via WhatsApp → **Linked Devices**.
5. Set in **Vercel → Project Settings → Environment Variables** and redeploy `parasink`:
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=917587653077`
   - `OPENWA_URL=https://<service>.onrender.com`
   - `OPENWA_SESSION_ID=default`
   - `OPENWA_API_KEY=<same secret as Render API_KEY>`

## Dynamic Number Sync
- Whenever you change `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel (or `OWNER_WHATSAPP_NUMBER` in Render), every WhatsApp link on the website **and** the automated quotation recipient update automatically — no code edits required.

## Notes
- Use a **dedicated WhatsApp number** for linking (unofficial WebSocket clients always carry a non-zero ban risk).
- On Render's free tier, instances sleep when idle and lack persistent disks (you will need to re-scan the QR after restarts). A paid Starter instance with a Persistent Disk at `/var/data` keeps the session linked permanently.
- Every quotation is **always saved first in Neon Postgres** (`/admin` → **Enquiries**), even if the WhatsApp relay is offline.
