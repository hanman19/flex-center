import { NextRequest, NextResponse } from "next/server";

const PROTECTED = ["/dashboard","/wms","/products","/platforms","/platform","/orders","/settlement","/shipping","/international","/admin","/weight"];
const OPERATIONS = "https://app.flexcentersync.com";
const prelaunch = process.env.FLEX_WEBSITE_LAUNCHED !== "true";

// Do not put customer credentials, account lists or a sign-in secret in this repository.
// The operations server verifies the existing approved login. This grant
// authorizes the marketing site only. It never replaces the operations session.
function privateResponse(response: NextResponse) {
  response.headers.set("Cache-Control", "private, no-store, max-age=0, must-revalidate");
  response.headers.set("CDN-Cache-Control", "no-store");
  response.headers.set("Vercel-CDN-Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

// Restore a pre-existing operations login without exposing any account data in the page.
// The browser hint only starts the redirect. Operations still verifies the user server-side.
const restoreLogin = `(async()=>{try{const k="flex-preview-return";if(Date.now()-Number(sessionStorage.getItem(k))<30000)return;const r=await fetch("https://app.flexcentersync.com/auth/session-status",{credentials:"include",cache:"no-store",redirect:"error"});if(r.ok&&(await r.json()).authenticated===true){sessionStorage.setItem(k,String(Date.now()));location.replace(document.getElementById("approved-signin").href)}}catch{}})()`;

function entry(req: NextRequest, unavailable = false) {
  const url = req.nextUrl;
  const path = url.pathname;
  const allowedPath = /^\/[a-zA-Z0-9/_\-.]*$/.test(path) && !path.startsWith("//") && path.length < 256;
  const destination = new URL(allowedPath ? path : "/", "https://www.flexcentersync.com");
  for (const key of ["lang","service","step"]) {
    const value = url.searchParams.get(key);
    if (value && /^[a-zA-Z0-9_-]{1,30}$/.test(value)) destination.searchParams.set(key, value);
  }
  const next = encodeURIComponent(destination.pathname + destination.search);
  const useKo = (url.searchParams.get("lang") || req.headers.get("accept-language") || "ko").toLowerCase().startsWith("ko");
  const headline = unavailable ? (useKo ? "접속을 확인할 수 없습니다" : "Access check unavailable")
    : (useKo ? "정식 오픈 준비 중입니다" : "Private preview");
  const message = unavailable
    ? (useKo ? "잠시 후 다시 시도해 주세요." : "Please try again shortly.")
    : (useKo ? "정식 오픈 전까지 기존에 승인된 계정으로만 로그인할 수 있습니다."
             : "Access is limited to previously approved FLEX accounts.");
  const action = useKo ? "승인 계정으로 로그인" : "Sign in to continue";
  const status = unavailable ? 503 : 403;
  const headers = {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": "default-src 'none'; script-src 'sha256-cbT0+moVNH0D6lMVa0N/XKYF0sbBSTVTieh1Y3wH8pA='; connect-src https://app.flexcentersync.com; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
  };
  const page = `<!doctype html><html lang="${useKo ? "ko" : "en"}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>FLEX CENTER · ${headline}</title>
<style>*{box-sizing:border-box}body{margin:0;background:#f8f8f7;color:#151515;min-height:100svh;display:grid;place-items:center;font:16px/1.7 "Malgun Gothic",system-ui,sans-serif}
main{width:min(500px,calc(100% - 36px));padding:clamp(26px,6vw,52px);background:#fff;border:1px solid #e1e1de;border-radius:8px}
strong{display:grid;width:max-content;font:900 26px/1 "Segoe UI",sans-serif}small{display:flex;justify-content:space-between;font-size:12px;margin-top:2px}
h1{margin:40px 0 14px;font-size:clamp(24px,4vw,32px);line-height:1.3;letter-spacing:-.055em;word-break:keep-all}p{color:#555;margin:0;word-break:keep-all}
a{display:block;text-align:center;background:#141414;color:#fff;font-weight:700;font-size:15px;margin-top:28px;padding:14px 12px;text-decoration:none;border-radius:5px}
a:focus-visible{outline:3px solid #bc902e;outline-offset:4px}</style></head>
<body><main><strong aria-label="FLEX CENTER">FLEX<small><span>C</span><span>E</span><span>N</span><span>T</span><span>E</span><span>R</span></small></strong>
<h1>${headline}</h1><p>${message}</p><a href="${OPERATIONS}/auth/website-preview?next=${next}" id="approved-signin">${action} →</a></main>${unavailable ? "" : `<script>${restoreLogin}</script>`}</body></html>`;
  return privateResponse(new NextResponse(req.method === "HEAD" ? null : page,{status, headers}));
}

async function authorizePreview(req: NextRequest) {
  const grant = req.cookies.get("__Secure-flex-preview")?.value;
  if (!grant || !/^[A-Za-z0-9_-]{43}$/.test(grant)) return entry(req);
  try {
    const response = await fetch(OPERATIONS + "/auth/preview-check", {
      method: "POST",
      headers: { Authorization: "Bearer " + grant, Accept: "application/json" },
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8500)
    });
    if (response.status === 200 && (await response.json())?.allowed === true) return null;
    return entry(req, response.status >= 500);
  } catch {
    return entry(req, true);
  }
}

// No matcher exclusions. Also protect raw HTML, scripts, language packs and films.
export async function proxy(req: NextRequest) {
  if (prelaunch) {
    const denied = await authorizePreview(req);
    if (denied) return denied;
  }
  const path = req.nextUrl.pathname;
  const next = () => prelaunch ? privateResponse(NextResponse.next()) : NextResponse.next();
  if (path === "/join" || path === "/join/") {
    const destination = new URL("/join", OPERATIONS);
    destination.search = req.nextUrl.search;
    return NextResponse.redirect(destination);
  }
  if (path === "/" || path.startsWith("/login") || path.startsWith("/logout") || path.startsWith("/api/") || path.startsWith("/_next") || path.includes(".")) {
    return next();
  }

  const isProtected = PROTECTED.some(p => path.startsWith(p));
  if (!isProtected) return next();
  if (req.cookies.get("logged_out")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const hasAuth = req.cookies.getAll().some(c => c.name.startsWith("sb-") || c.name.includes("supabase") || c.name === "flex-auth");
  if (!hasAuth) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  return next();
}

export default proxy;
