import { getSiteUrl } from "./seo";

export async function submitToIndexNow(urls: string[]): Promise<{
  ok: boolean;
  status?: number;
  submitted: number;
  reason?: string;
}> {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key || key.length < 8) {
    return {
      ok: false,
      submitted: 0,
      reason: "INDEXNOW_KEY environment variable is not configured (requires 8-128 hex/alphanumeric characters).",
    };
  }

  const baseUrl = getSiteUrl();
  if (baseUrl.startsWith("http://localhost")) {
    return {
      ok: false,
      submitted: 0,
      reason: "NEXT_PUBLIC_SITE_URL must be your live HTTPS domain before submitting to IndexNow.",
    };
  }

  const host = new URL(baseUrl).host;
  const keyLocation = `${baseUrl}/indexnow-key.txt`;
  const urlList = Array.from(new Set(urls.filter((u) => u.startsWith(baseUrl)))).slice(0, 10000);

  if (urlList.length === 0) {
    return { ok: false, submitted: 0, reason: "No valid URLs matching site host." };
  }

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation,
        urlList,
      }),
    });

    return {
      ok: res.ok || res.status === 202,
      status: res.status,
      submitted: res.ok || res.status === 202 ? urlList.length : 0,
      ...(res.ok || res.status === 202 ? {} : { reason: `IndexNow returned HTTP ${res.status}` }),
    };
  } catch (err) {
    return {
      ok: false,
      submitted: 0,
      reason: err instanceof Error ? err.message : "Network error submitting to IndexNow",
    };
  }
}
