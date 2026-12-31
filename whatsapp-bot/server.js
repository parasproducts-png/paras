import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import makeWASocket, {
  DisconnectReason,
  fetchLatestBaileysVersion,
  useMultiFileAuthState,
} from "@whiskeysockets/baileys";
import pino from "pino";
import QRCode from "qrcode";

const PORT = Number(process.env.PORT || 2785);
const AUTH_DIR = path.resolve(process.env.AUTH_DIR || "./auth_info");
const API_KEY = (process.env.API_KEY || process.env.OPENWA_API_KEY || "").trim();

function normalizeDigits(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  return digits.length === 10 ? `91${digits}` : digits;
}

function getTargetDigits(overrideRaw) {
  // Priority: explicit payload -> OWNER_WHATSAPP_NUMBER -> NEXT_PUBLIC_WHATSAPP_NUMBER
  const candidate =
    overrideRaw ||
    process.env.OWNER_WHATSAPP_NUMBER ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    "";
  return normalizeDigits(candidate);
}

function toJid(raw) {
  const str = String(raw || "").trim();
  if (str.endsWith("@g.us") || str.endsWith("@lid") || str.endsWith("@s.whatsapp.net")) {
    return str;
  }
  const stripped = str.replace(/@c\.us$/i, "");
  const digits = normalizeDigits(stripped);
  return digits ? `${digits}@s.whatsapp.net` : "";
}

function safeEqual(a, b) {
  const ab = Buffer.from(String(a || ""), "utf8");
  const bb = Buffer.from(String(b || ""), "utf8");
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

function extractKey(req, url) {
  const headerKey = req.headers["x-api-key"];
  if (typeof headerKey === "string" && headerKey.trim()) return headerKey.trim();
  const auth = req.headers.authorization;
  if (typeof auth === "string" && auth.startsWith("Bearer ")) {
    return auth.slice(7).trim();
  }
  return url.searchParams.get("key")?.trim() || "";
}

function isAuthorized(req, url) {
  if (!API_KEY) return true; // Warn on boot; strongly recommended to set API_KEY in Render
  return safeEqual(extractKey(req, url), API_KEY);
}

const logger = pino({ level: process.env.LOG_LEVEL || "warn" });

let sock = null;
let connected = false;
let linkedNumber = "";
let lastQrDataUrl = "";
let statusText = "Initializing WhatsApp socket...";
let reconnectTimer = null;

async function startSocket() {
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  fs.mkdirSync(AUTH_DIR, { recursive: true });
  const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);

  let version;
  try {
    const fetched = await fetchLatestBaileysVersion();
    version = fetched.version;
  } catch {
    // Use bundled default version if lookup fails
  }

  sock = makeWASocket({
    ...(version ? { version } : {}),
    auth: state,
    logger,
    browser: ["Paras Products Bot", "Chrome", "1.0.0"],
    printQRInTerminal: false,
    markOnlineOnConnect: false,
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      connected = false;
      statusText = "Scan this QR code with WhatsApp → Linked Devices";
      try {
        lastQrDataUrl = await QRCode.toDataURL(qr, { margin: 2, width: 320 });
      } catch (err) {
        console.error("[wa] QR render failed:", err?.message || err);
      }
    }

    if (connection === "open") {
      connected = true;
      lastQrDataUrl = "";
      linkedNumber = (sock.user?.id || "").split(":")[0].split("@")[0];
      statusText = linkedNumber
        ? `Connected as +${linkedNumber}`
        : "Connected to WhatsApp";
      console.log(`[wa] ${statusText}`);
    }

    if (connection === "close") {
      connected = false;
      const statusCode = lastDisconnect?.error?.output?.statusCode;
      const loggedOut = statusCode === DisconnectReason.loggedOut;

      if (loggedOut) {
        linkedNumber = "";
        statusText = "Logged out — clearing session and generating a new QR...";
        console.warn("[wa] Session logged out; resetting auth directory.");
        try {
          fs.rmSync(AUTH_DIR, { recursive: true, force: true });
        } catch {
          // Ignore cleanup errors
        }
        reconnectTimer = setTimeout(() => startSocket().catch(console.error), 1500);
      } else {
        statusText = "Reconnecting to WhatsApp...";
        console.warn(`[wa] Connection closed (code=${statusCode}). Reconnecting in 3s...`);
        reconnectTimer = setTimeout(() => startSocket().catch(console.error), 3000);
      }
    }
  });
}

function sendJson(res, code, body) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 100_000) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderDashboardHtml(authRequired) {
  const defaultTarget = getTargetDigits("");
  const autoRefresh = !authRequired && !connected ? '<meta http-equiv="refresh" content="4">' : "";

  if (authRequired) {
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Paras WhatsApp Relay</title>
  <style>
    body{font-family:system-ui,-apple-system,sans-serif;background:#f5f3ff;color:#160e34;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px}
    .card{background:#fff;border:1px solid #e2dcf5;border-radius:16px;padding:32px;max-width:420px;width:100%;text-align:center;box-shadow:0 12px 32px rgba(22,14,52,.08)}
    input,button{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:10px;font-size:15px}
    input{border:1px solid #c9c1e5;margin:14px 0 12px}
    button{background:#5b21b6;color:#fff;border:0;font-weight:600;cursor:pointer}
  </style>
</head>
<body>
  <div class="card">
    <h1 style="margin:0 0 8px;font-size:22px">Paras WhatsApp Relay</h1>
    <p style="margin:0;color:#524b6b;font-size:14px">Enter your <code>API_KEY</code> to view status or scan the QR code.</p>
    <form method="GET" action="/">
      <input type="password" name="key" placeholder="API_KEY" required />
      <button type="submit">Open Dashboard</button>
    </form>
  </div>
</body>
</html>`;
  }

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  ${autoRefresh}
  <title>Paras WhatsApp Relay — Status</title>
  <style>
    body{font-family:system-ui,-apple-system,sans-serif;background:#f5f3ff;color:#160e34;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px}
    .card{background:#fff;border:1px solid #e2dcf5;border-radius:18px;padding:32px;max-width:440px;width:100%;text-align:center;box-shadow:0 14px 36px rgba(22,14,52,.09)}
    .pill{display:inline-block;padding:6px 12px;border-radius:999px;font-size:13px;font-weight:600;margin-bottom:14px;background:${connected ? "#dcfce7" : "#fef3c7"};color:${connected ? "#166534" : "#92400e"}}
    img{width:280px;height:280px;border-radius:12px;border:1px solid #e2dcf5;margin:14px auto;display:block}
    .meta{font-size:13px;color:#524b6b;margin-top:16px;padding-top:14px;border-top:1px solid #ede9fe;line-height:1.6}
    code{background:#f3f0ff;padding:2px 6px;border-radius:6px;font-size:12px}
  </style>
</head>
<body>
  <div class="card">
    <div class="pill">${connected ? "Connected" : "Waiting to link"}</div>
    <h1 style="margin:0 0 8px;font-size:22px">Paras Products WhatsApp</h1>
    <p style="margin:0;color:#47405f;font-size:14px">${escapeHtml(statusText)}</p>
    ${
      lastQrDataUrl && !connected
        ? `<img src="${lastQrDataUrl}" alt="WhatsApp QR Code" /><p style="font-size:12.5px;color:#645c7d;margin:0">Open WhatsApp &rarr; <strong>Linked Devices</strong> &rarr; <strong>Link a Device</strong>. Page refreshes every 4 seconds.</p>`
        : ""
    }
    <div class="meta">
      <div><strong>Linked Sender:</strong> ${linkedNumber ? `+${escapeHtml(linkedNumber)}` : "Not linked yet"}</div>
      <div><strong>Default Recipient (Env):</strong> ${defaultTarget ? `+${escapeHtml(defaultTarget)}` : "Not set (passed by website)"}</div>
      <div><strong>Send Endpoint:</strong> <code>POST /send-text</code></div>
    </div>
  </div>
</body>
</html>`;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  if (req.method === "GET" && pathname === "/health") {
    return sendJson(res, 200, {
      ok: true,
      connected,
      linkedNumber: linkedNumber || null,
      defaultRecipient: getTargetDigits("") || null,
      status: statusText,
    });
  }

  if (req.method === "GET" && pathname === "/") {
    const allowed = isAuthorized(req, url);
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(renderDashboardHtml(!allowed));
  }

  // Compatible with BOTH simple POST /send-text AND OpenWA-style POST /api/sessions/:id/messages/send-text
  const isSendRoute =
    req.method === "POST" &&
    (pathname === "/send-text" ||
      /^\/api\/sessions\/[^/]+\/messages\/send-text$/.test(pathname));

  if (isSendRoute) {
    if (!isAuthorized(req, url)) {
      return sendJson(res, 401, { ok: false, error: "Invalid or missing API key." });
    }
    if (!connected || !sock) {
      return sendJson(res, 503, {
        ok: false,
        error: "WhatsApp is not linked yet. Open the service URL and scan the QR code.",
      });
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err?.message || "Invalid JSON" });
    }

    const text = String(body.text || body.message || "").trim();
    if (!text) {
      return sendJson(res, 400, { ok: false, error: "Field `text` is required." });
    }

    // Prefer explicit recipient from payload (synced with Vercel env), else fallback to Render env
    const targetRaw = body.chatId || body.to || getTargetDigits("");
    const jid = toJid(targetRaw);
    if (!jid) {
      return sendJson(res, 400, {
        ok: false,
        error: "No recipient WhatsApp number provided or configured in env vars.",
      });
    }

    try {
      const sent = await sock.sendMessage(jid, { text });
      return sendJson(res, 200, {
        ok: true,
        messageId: sent?.key?.id || null,
        to: jid,
      });
    } catch (err) {
      console.error("[wa] sendMessage failed:", err?.message || err);
      return sendJson(res, 500, {
        ok: false,
        error: err?.message || "Failed to send WhatsApp message.",
      });
    }
  }

  return sendJson(res, 404, { ok: false, error: "Not found" });
});

server.listen(PORT, () => {
  console.log(`[wa] Paras WhatsApp Relay listening on port ${PORT}`);
  if (!API_KEY) {
    console.warn("[wa] WARNING: API_KEY is not set! Set API_KEY in Render Environment Variables.");
  }
  startSocket().catch((err) => {
    statusText = `Startup error: ${err?.message || err}`;
    console.error("[wa] Failed to start WhatsApp socket:", err);
  });
});
