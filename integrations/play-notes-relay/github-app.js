// The private app is installed only on Villacana. Also scope every short-lived
// installation token to that repository, even if another repo is added later.
const repo = "daveyboyc/villacana-venture";
const encode = bytes => btoa(String.fromCharCode(...bytes))
  .replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const part = obj => encode(new TextEncoder().encode(JSON.stringify(obj)));

export async function installationToken(env, send = fetch) {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = part({ alg: "RS256", typ: "JWT" }) + "." +
    part({ iat: now - 60, exp: now + 300, iss: env.APP_ID });
  const key = await crypto.subtle.importKey("pkcs8",
    Uint8Array.from(atob(env.APP_KEY), c => c.charCodeAt(0)),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned));
  const headers = {
    Authorization: "Bearer " + unsigned + "." + encode(new Uint8Array(signature)),
    Accept: "application/vnd.github+json", "User-Agent": "villacana-play-notes",
    "Content-Type": "application/json"
  };
  const api = async (path, body) => {
    const res = await send("https://api.github.com" + path, {
      headers, redirect: "manual", method: body ? "POST" : "GET",
      body: JSON.stringify(body), signal: AbortSignal.timeout(12000)
    });
    if (!res.ok) throw Error("GitHub App HTTP " + res.status);
    return res.json();
  };
  const { id } = await api("/repos/" + repo + "/installation");
  const result = await api("/app/installations/" + id + "/access_tokens", {
    repositories: ["villacana-venture"], permissions: { contents: "write" }
  });
  if (!result.token || result.permissions?.contents !== "write") throw Error("App needs Contents write access");
  return result.token;
}
