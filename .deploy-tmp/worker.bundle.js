// worker/api/security.js
var ALLOWED_ORIGINS = /* @__PURE__ */ new Set([
  "https://a1pslandscape.com",
  "https://www.a1pslandscape.com",
  // Local static preview (serve / wrangler dev)
  "http://127.0.0.1:3000",
  "http://localhost:3000",
  "http://127.0.0.1:4177",
  "http://localhost:4177",
  "http://127.0.0.1:8787",
  "http://localhost:8787"
]);
function corsHeadersFor(request, allowMethods = "GET, POST, OPTIONS") {
  const origin = request.headers.get("Origin");
  const headers = {
    "Access-Control-Allow-Methods": allowMethods,
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    Vary: "Origin"
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}
function timingSafeEqualString(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const encoder = new TextEncoder();
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  const len = Math.max(left.length, right.length);
  let mismatch = left.length === right.length ? 0 : 1;
  for (let i = 0; i < len; i++) {
    mismatch |= (left[i] ?? 0) ^ (right[i] ?? 0);
  }
  return mismatch === 0;
}
var rateBuckets = /* @__PURE__ */ new Map();
function checkRateLimit(key, { limit, windowMs }) {
  const now = Date.now();
  let bucket = rateBuckets.get(key);
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + windowMs };
    rateBuckets.set(key, bucket);
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    return { ok: false, retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1e3)) };
  }
  if (rateBuckets.size > 5e3) {
    for (const [k, v] of rateBuckets) {
      if (now >= v.resetAt) rateBuckets.delete(k);
    }
  }
  return { ok: true };
}
function clientIp(request) {
  return request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}
function assertContentLengthWithin(request, maxBytes) {
  const raw = request.headers.get("content-length");
  if (!raw) return { ok: true };
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return { ok: false, message: "Invalid Content-Length." };
  if (n > maxBytes) return { ok: false, message: "Request body too large." };
  return { ok: true };
}

// worker/api/contact.js
var SERVICE_LABELS = {
  "retaining-walls": "Retaining Walls",
  "paver-patio": "Paver Patios",
  "paver-patios": "Paver Patios",
  "landscape-installation": "Landscape Installation",
  "lawn-care": "Lawn Care & Mowing",
  "tree-service": "Tree Service",
  "ponds-water-features": "Water Features & Ponds",
  "water-features": "Water Features & Ponds",
  hydroseeding: "Hydroseeding",
  "snow-removal": "Snow Removal",
  "landscape-maintenance": "Landscape Maintenance",
  "preservation-restoration": "Landscape Preservation & Restoration",
  "outdoor-living": "Outdoor Living Spaces",
  drainage: "Drainage Solutions",
  excavation: "Excavation",
  "rock-landscaping": "Rock Landscaping",
  mulching: "Mulching",
  "landscape-design": "Landscape Design",
  "residential-landscaping": "Residential Landscaping",
  "commercial-landscaping": "Commercial Landscaping",
  "shrub-installation": "Shrub Installation",
  "sod-installation": "Sod Installation",
  "tree-planting": "Tree Planting",
  grading: "Grading & Leveling",
  "grading-leveling": "Grading & Leveling",
  other: "Other"
};
var DEFAULT_TO_EMAIL = "a1propertyservices0219@gmail.com";
var DEFAULT_FROM_EMAIL = "quotes@a1pslandscape.com";
var MAX_BODY_BYTES = 8 * 1024;
var MAX_NAME = 120;
var MAX_PHONE = 40;
var MAX_CITY = 80;
var MAX_EMAIL = 254;
var MAX_DETAILS = 4e3;
function getRecipientEmails(env) {
  const raw = env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  return raw.split(",").map((email) => email.trim()).filter(Boolean);
}
function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function normalizePhone(phone) {
  return phone.replace(/\D/g, "");
}
function validatePayload(body) {
  if (!body || typeof body !== "object") {
    return { ok: false, message: "Invalid request body." };
  }
  if (typeof body._honey === "string" && body._honey.trim()) {
    return { ok: true, honeypot: true };
  }
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const city = typeof body.city === "string" ? body.city.trim() : "";
  const service = typeof body.service === "string" ? body.service.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  if (name.length < 2 || name.length > MAX_NAME) {
    return { ok: false, message: "Please enter your full name." };
  }
  if (normalizePhone(phone).length < 10 || phone.length > MAX_PHONE) {
    return { ok: false, message: "Please enter a valid phone number." };
  }
  if (city.length < 2 || city.length > MAX_CITY) {
    return { ok: false, message: "Please enter your city." };
  }
  if (!SERVICE_LABELS[service]) {
    return { ok: false, message: "Please select a service." };
  }
  if (email.length > MAX_EMAIL || email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  if (details.length > MAX_DETAILS) {
    return { ok: false, message: "Project details are too long." };
  }
  return {
    ok: true,
    data: { name, phone, city, service, email, details }
  };
}
function buildEmailHtml(data) {
  const serviceLabel = SERVICE_LABELS[data.service] ?? data.service;
  const rows = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["City", data.city],
    ["Service", serviceLabel],
    ["Email", data.email || "Not provided"],
    ["Project Details", data.details || "Not provided"]
  ];
  const tableRows = rows.map(
    ([label, value]) => `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb;">${escapeHtml(label)}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${escapeHtml(value)}</td></tr>`
  ).join("");
  return `
    <div style="font-family:Arial,sans-serif;color:#111827;line-height:1.5;">
      <h2 style="margin:0 0 16px;">New Quote Request</h2>
      <p style="margin:0 0 16px;">A visitor submitted the contact form on a1pslandscape.com.</p>
      <table style="border-collapse:collapse;width:100%;max-width:640px;">${tableRows}</table>
    </div>
  `.trim();
}
function buildEmailText(data) {
  const serviceLabel = SERVICE_LABELS[data.service] ?? data.service;
  return [
    "New Quote Request",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `City: ${data.city}`,
    `Service: ${serviceLabel}`,
    `Email: ${data.email || "Not provided"}`,
    `Project Details: ${data.details || "Not provided"}`
  ].join("\n");
}
async function sendViaCloudflareEmail(env, data) {
  if (!env.EMAIL) {
    return { ok: false, status: 503, message: "Contact form is not configured yet. Please call us directly." };
  }
  const toEmails = getRecipientEmails(env);
  const fromEmail = env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const serviceLabel = SERVICE_LABELS[data.service] ?? data.service;
  const message = {
    to: toEmails.length === 1 ? toEmails[0] : toEmails,
    from: { email: fromEmail, name: "A1 Property Services" },
    subject: `New Quote Request - ${data.name} (${serviceLabel})`,
    html: buildEmailHtml(data),
    text: buildEmailText(data)
  };
  if (data.email) {
    message.replyTo = data.email;
  }
  try {
    await env.EMAIL.send(message);
    return { ok: true };
  } catch (error) {
    const messageText = typeof error?.message === "string" ? error.message : "Unable to send your request right now.";
    return { ok: false, status: 502, message: messageText };
  }
}
async function handleContact(request, env) {
  const cors = corsHeadersFor(request, "POST, OPTIONS");
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: cors });
  }
  if (request.method !== "POST") {
    return Response.json(
      { success: false, message: "Method not allowed." },
      { status: 405, headers: cors }
    );
  }
  const sizeCheck = assertContentLengthWithin(request, MAX_BODY_BYTES);
  if (!sizeCheck.ok) {
    return Response.json(
      { success: false, message: sizeCheck.message },
      { status: 413, headers: cors }
    );
  }
  const ip = clientIp(request);
  const rate = checkRateLimit(`contact:${ip}`, { limit: 8, windowMs: 60 * 60 * 1e3 });
  if (!rate.ok) {
    return Response.json(
      { success: false, message: "Too many requests. Please try again later or call us." },
      {
        status: 429,
        headers: { ...cors, "Retry-After": String(rate.retryAfterSec) }
      }
    );
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, message: "Invalid request body." },
      { status: 400, headers: cors }
    );
  }
  const validation = validatePayload(body);
  if (!validation.ok) {
    return Response.json(
      { success: false, message: validation.message },
      { status: 400, headers: cors }
    );
  }
  if (validation.honeypot) {
    return Response.json({ success: true }, { headers: cors });
  }
  const delivery = await sendViaCloudflareEmail(env, validation.data);
  if (!delivery.ok) {
    return Response.json(
      { success: false, message: delivery.message },
      { status: delivery.status ?? 502, headers: cors }
    );
  }
  return Response.json({ success: true }, { headers: cors });
}

// worker/api/reindex.js
var ALLOWED_HOSTS = /* @__PURE__ */ new Set(["a1pslandscape.com", "www.a1pslandscape.com"]);
async function getSitemapUrls(env) {
  const res = await env.ASSETS.fetch(new Request("https://a1pslandscape.com/sitemap.xml"));
  if (!res.ok) {
    throw new Error(`Failed to read sitemap.xml from assets: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const urls = [];
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    urls.push(m[1]);
  }
  if (urls.length === 0) {
    throw new Error("sitemap.xml contained no <loc> URLs");
  }
  return urls;
}
function filterAllowedUrls(urls) {
  const out = [];
  for (const raw of urls) {
    if (typeof raw !== "string") continue;
    try {
      const u = new URL(raw);
      if (u.protocol !== "https:") continue;
      if (!ALLOWED_HOSTS.has(u.hostname)) continue;
      out.push(u.toString());
    } catch {
    }
  }
  return out;
}
async function submitToIndexNow(host, key, urlList) {
  const keyLocation = `https://${host}/${key}.txt`;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList })
  });
  const text = await res.text();
  return {
    ok: res.ok || res.status === 202,
    status: res.status,
    rateLimited: res.status === 429,
    results: [{ status: res.status, ok: res.ok, count: urlList.length, message: text }],
    batchCount: 1
  };
}
async function handleReindex(request, env) {
  const cors = corsHeadersFor(request, "POST, OPTIONS");
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: cors });
  }
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });
  }
  const secret = env.REINDEX_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json({ error: "Reindex webhook is not configured" }, { status: 503, headers: cors });
  }
  const auth = request.headers.get("authorization") || "";
  const expected = `Bearer ${secret}`;
  if (!timingSafeEqualString(auth, expected)) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: cors });
  }
  const rate = checkRateLimit(`reindex:${clientIp(request)}`, {
    limit: 6,
    windowMs: 60 * 60 * 1e3
  });
  if (!rate.ok) {
    return Response.json(
      { error: "Too many requests" },
      { status: 429, headers: { ...cors, "Retry-After": String(rate.retryAfterSec) } }
    );
  }
  const key = env.INDEXNOW_KEY;
  if (!key) {
    return Response.json({ error: "INDEXNOW_KEY is not configured" }, { status: 503, headers: cors });
  }
  let urls;
  try {
    const body = await request.json().catch(() => null);
    if (body?.urls && Array.isArray(body.urls)) {
      urls = filterAllowedUrls(body.urls);
      if (urls.length === 0) {
        return Response.json(
          { error: "No valid https://a1pslandscape.com URLs provided" },
          { status: 400, headers: cors }
        );
      }
    }
  } catch {
  }
  const host = "a1pslandscape.com";
  const urlList = urls ?? await getSitemapUrls(env);
  const submission = await submitToIndexNow(host, key, urlList);
  const lastResult = submission.results?.at(-1);
  return Response.json(
    {
      ok: submission.ok,
      status: submission.status,
      engine: "indexnow",
      urlCount: urlList.length,
      batchCount: submission.batchCount ?? submission.results?.length ?? 1,
      rateLimited: submission.rateLimited ?? false,
      message: lastResult?.message || (submission.ok ? "URLs submitted to IndexNow" : "IndexNow rejected the request")
    },
    { status: submission.ok ? 200 : 502, headers: cors }
  );
}

// worker/api/reviews.js
function redactOwnerName(text) {
  return String(text || "").replace(/\bMac and his team\b/gi, "The crew").replace(/\bMac\b/g, "the crew").replace(/^the crew/i, "The crew");
}
var staticFallback = {
  rating: 5,
  totalCount: 5,
  source: "config",
  reviews: [
    { author: "Ashley K.", rating: 5, text: "We got multiple estimates from different companies and settled on A1, and we could not have been happier with our decision!", relativeTime: "3 weeks ago" },
    { author: "Peggy G.", rating: 5, text: "A valuable resource over the years. Everything from demolition of a basement, planting trees, roofing and lawn care.", relativeTime: "2 years ago" },
    { author: "John D.", rating: 5, text: "The crew did an outstanding job on my retaining wall. I was very pleased with the fast and reliable services.", relativeTime: "3 years ago" }
  ]
};
async function handleReviews(request, env) {
  const cors = corsHeadersFor(request, "GET, OPTIONS");
  if (request.method === "OPTIONS") {
    return new Response(null, { headers: cors });
  }
  if (request.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });
  }
  const apiKey = env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return Response.json(staticFallback, { headers: cors });
  }
  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/ChIJx1yIuk9V5YcRMqQd-z4_YIE?fields=rating,userRatingCount,reviews`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "Content-Type": "application/json"
        }
      }
    );
    if (!res.ok) throw new Error(`Google Places API returned ${res.status}`);
    const data = await res.json();
    const reviews = (data.reviews ?? []).map((r) => ({
      author: r.authorAttribution?.displayName ?? "Google User",
      rating: r.rating ?? 5,
      text: redactOwnerName(r.text?.text ?? ""),
      relativeTime: r.relativePublishTimeDescription ?? ""
    }));
    return Response.json(
      { rating: data.rating ?? staticFallback.rating, totalCount: data.userRatingCount ?? staticFallback.totalCount, reviews, source: "google-places" },
      { headers: { ...cors, "Cache-Control": "public, max-age=3600, s-maxage=3600" } }
    );
  } catch {
    return Response.json(staticFallback, { headers: cors });
  }
}

// lib/migration-redirects.mjs
var CITY_SLUGS = [
  "cedar-falls",
  "waterloo",
  "hudson",
  "evansdale",
  "waverly",
  "denver",
  "jesup",
  "parkersburg",
  "la-porte-city",
  "dike",
  "elk-run-heights",
  "dunkerton"
];
var RANKING_SERVICE_REDIRECTS = {
  "retaining-walls": "/retaining-wall-in-cedar-falls",
  "paver-patio": "/paver-patio-installation",
  "paver-driveway": "/paver-driveway-cedar-falls",
  "ponds-water-features": "/cedar-falls-water-features"
};
var rankingDuplicateRedirects = Object.entries(RANKING_SERVICE_REDIRECTS).flatMap(
  ([serviceSlug, to]) => [
    {
      from: `/services/${serviceSlug}`,
      to,
      reason: "Service index URL duplicates ranking landing page"
    },
    ...CITY_SLUGS.map((city) => ({
      from: `/${city}/${serviceSlug}`,
      to,
      reason: "City\xD7service URL duplicates ranking landing page"
    }))
  ]
);
var migrationRedirects = [
  {
    from: "/our-landscaping-company-cedar-falls",
    to: "/about",
    reason: "WordPress About page slug"
  },
  {
    from: "/contact-landscaping-property-maintenance-cedar-falls",
    to: "/contact",
    reason: "WordPress Contact page slug"
  },
  {
    from: "/professional-landscaping-services-cedar-falls",
    to: "/services",
    reason: "Legacy services overview page"
  },
  {
    from: "/cedar-valley-landscaping-blog",
    to: "/blog",
    reason: "WordPress blog index slug"
  },
  {
    from: "/cedar-falls-lawn-care-tips",
    to: "/blog/lawn-mowing-tips-iowa",
    reason: "Closest match: lawn care tips article"
  },
  {
    from: "/cedar-falls-landscaping-design-tips",
    to: "/blog/landscape-design-principles-iowa",
    reason: "Closest match: landscape design article"
  },
  {
    from: "/cedar-valley-lawn-care-guide",
    to: "/blog/seasonal-lawn-care-tips-iowa",
    reason: "Closest match: year-round lawn care guide"
  },
  {
    from: "/category/blog",
    to: "/blog",
    reason: "WordPress blog category archive"
  },
  {
    from: "/feed",
    to: "/feed.xml",
    reason: "WordPress RSS feed"
  },
  {
    from: "/comments/feed",
    to: "/feed.xml",
    reason: "WordPress comments RSS feed"
  },
  {
    from: "/amp",
    to: "/",
    reason: "WordPress AMP homepage variant"
  },
  {
    from: "/sitemap_index.xml",
    to: "/sitemap.xml",
    reason: "WordPress Rank Math sitemap index"
  },
  {
    from: "/page-sitemap.xml",
    to: "/sitemap.xml",
    reason: "WordPress page sitemap"
  },
  {
    from: "/post-sitemap.xml",
    to: "/sitemap.xml",
    reason: "WordPress post sitemap"
  },
  {
    from: "/category-sitemap.xml",
    to: "/sitemap.xml",
    reason: "WordPress category sitemap"
  },
  // Legacy WordPress flat service URLs (no /services/ prefix)
  {
    from: "/landscape-installation",
    to: "/services/landscape-installation",
    reason: "WordPress service page slug"
  },
  {
    from: "/lawn-care",
    to: "/services/lawn-care",
    reason: "WordPress service page slug"
  },
  {
    from: "/tree-service",
    to: "/services/tree-service",
    reason: "WordPress service page slug"
  },
  {
    from: "/landscape-maintenance",
    to: "/services/landscape-maintenance",
    reason: "WordPress service page slug"
  },
  {
    from: "/landscape-preservation",
    to: "/services/preservation-restoration",
    reason: "WordPress preservation service slug"
  },
  {
    from: "/sod-installation",
    to: "/services/sod-installation",
    reason: "WordPress service page slug"
  },
  {
    from: "/snow-removal",
    to: "/services/snow-removal",
    reason: "WordPress service page slug"
  },
  {
    from: "/ponds-and-water-gardens",
    to: "/cedar-falls-water-features",
    reason: "WordPress ponds & water gardens slug"
  },
  {
    from: "/ponds",
    to: "/cedar-falls-water-features",
    reason: "WordPress short ponds slug"
  },
  {
    from: "/landscaping-property-maintenance-cedar-falls",
    to: "/landscaping-services-in-cedar-falls",
    reason: "Legacy landscaping hub slug variant"
  },
  {
    from: "/gallery/backyard-lawn-mowing-cedar-falls",
    to: "/gallery/overgrown-front-yard-mowing-cedar-falls",
    reason: "Mislabeled backyard mowing case study is a front yard"
  },
  {
    from: "/blog/excavation-prep-landscaping",
    to: "/services/excavation",
    reason: "Blog post duplicates excavation service page"
  },
  ...rankingDuplicateRedirects
];
function normalizeRedirectPath(path) {
  const trimmed = path.trim();
  if (!trimmed.startsWith("/")) {
    throw new Error(`Redirect path must start with /: ${path}`);
  }
  return trimmed.replace(/\/+$/, "") || "/";
}
function buildRedirectMap(redirects) {
  const map = {};
  for (const { from, to } of redirects) {
    const source = normalizeRedirectPath(from);
    const destination = normalizeRedirectPath(to);
    if (source === destination) {
      throw new Error(`Redirect source and destination are identical: ${source}`);
    }
    if (map[source]) {
      throw new Error(`Duplicate redirect source: ${source}`);
    }
    map[source] = destination;
  }
  return map;
}
function stripAmpPath(path) {
  const normalized = normalizeRedirectPath(path);
  if (normalized === "/amp") return "/";
  if (normalized.endsWith("/amp")) {
    return normalized.slice(0, -"/amp".length) || "/";
  }
  return normalized;
}
function resolveRedirectDestination(path) {
  let current = stripAmpPath(path);
  let hops = 0;
  while (hops < 5) {
    const stripped = stripAmpPath(current);
    if (stripped !== current) {
      current = stripped;
      hops++;
      continue;
    }
    break;
  }
  const map = buildRedirectMap(migrationRedirects);
  hops = 0;
  while (map[current] && hops < 10) {
    current = stripAmpPath(map[current]);
    hops++;
  }
  return current;
}

// lib/robots-policy.mjs
var ROBOTS_DISALLOW = ["/api/", "/thank-you", "/?s="];
var AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "Google-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "Amazonbot",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "FacebookBot",
  "Cohere-ai",
  "Diffbot",
  "AI2Bot",
  "Bingbot",
  "Google-CloudVertexBot",
  "DuckAssistBot"
];
function robotsSitemapUrl(origin) {
  return `${origin.replace(/\/$/, "")}/sitemap.xml`;
}
function formatRobotsTxt(origin) {
  const disallowBlock = ROBOTS_DISALLOW.map((path) => `Disallow: ${path}`).join("\n");
  const aiAgents = AI_CRAWLERS.map((ua) => `User-agent: ${ua}`).join("\n");
  return `# Keep AI search and training crawlers on the same allow policy.
# Cloudflare managed robots.txt (if still prepended) is also disabled via
# npm run cf:sync-ai-crawlers when a token with Bot Management Write is available.

User-agent: *
Allow: /
${disallowBlock}

${aiAgents}
Allow: /
${disallowBlock}

Sitemap: ${robotsSitemapUrl(origin)}
`;
}

// worker/index.js
var CACHE_IMMUTABLE = "public, max-age=31536000, immutable";
var CACHE_HTML = "public, max-age=600, stale-while-revalidate=86400, stale-if-error=86400";
var SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "Cross-Origin-Opener-Policy": "same-origin"
};
var APEX_HOST = "a1pslandscape.com";
var WWW_HOST = "www.a1pslandscape.com";
var CANONICAL_ORIGIN = `https://${APEX_HOST}`;
var FEED_PATHS = /* @__PURE__ */ new Set(["/feed", "/comments/feed"]);
var SITEMAP_ALIAS_PATHS = /* @__PURE__ */ new Set([
  "/sitemap_index.xml",
  "/page-sitemap.xml",
  "/post-sitemap.xml",
  "/category-sitemap.xml"
]);
function mimeTypeForPath(pathname) {
  if (pathname.endsWith(".avif")) return "image/avif";
  if (pathname.endsWith(".webp")) return "image/webp";
  if (pathname.endsWith(".woff2")) return "font/woff2";
  return null;
}
function applyEdgeHeaders(headers, pathname) {
  headers.set("Cache-Control", cacheControlForPath(pathname));
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }
  const mime = mimeTypeForPath(pathname);
  if (mime) headers.set("Content-Type", mime);
}
function cacheControlForPath(pathname) {
  if (pathname.startsWith("/_next/static/") || pathname.startsWith("/images/") || /\.(?:avif|webp|jpe?g|png|gif|svg|ico|woff2?|ttf|eot|mp4|webm|txt)$/i.test(pathname)) {
    return CACHE_IMMUTABLE;
  }
  return CACHE_HTML;
}
function rscAliasPath(pathname) {
  const slash = pathname.lastIndexOf("/");
  if (slash < 0) return null;
  const file = pathname.slice(slash + 1);
  const match = file.match(/^(__next\.[^/]+)\.(__.+)\.txt$/);
  if (!match) return null;
  return `${pathname.slice(0, slash)}/${match[1]}/${match[2]}.txt`;
}
function serveAsset(request, env, pathname) {
  const assetUrl = new URL(request.url);
  assetUrl.hostname = APEX_HOST;
  assetUrl.protocol = "https:";
  assetUrl.pathname = pathname;
  return env.ASSETS.fetch(new Request(assetUrl.toString(), request)).then((response) => {
    if (!response.ok) return response;
    const headers = new Headers(response.headers);
    applyEdgeHeaders(headers, pathname);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  });
}
function htmlAliasDestination(pathname) {
  if (pathname === "/404.html" || pathname === "/500.html") return null;
  if (pathname === "/index.html" || pathname === "/index.htm") return "/";
  if (pathname.endsWith("/index.html")) {
    const trimmed = pathname.slice(0, -"/index.html".length);
    return trimmed || "/";
  }
  if (pathname.endsWith(".html")) {
    return pathname.slice(0, -".html".length) || "/";
  }
  if (pathname.endsWith(".htm")) {
    return pathname.slice(0, -".htm".length) || "/";
  }
  return null;
}
function isHttpRequest(request, url) {
  if (url.protocol === "http:") return true;
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (forwardedProto === "http") return true;
  try {
    const cf = request.headers.get("cf-visitor");
    if (cf) return JSON.parse(cf).scheme === "http";
  } catch {
  }
  return false;
}
function canonicalRedirectLocation(url, path, normalizedPath) {
  const hadSearchQuery = url.searchParams.has("s");
  const params = new URLSearchParams(url.searchParams);
  params.delete("s");
  params.delete("amp");
  let destPath = normalizedPath === "/*" ? "/" : resolveRedirectDestination(normalizedPath);
  if (hadSearchQuery && (normalizedPath === "/" || normalizedPath === "/*")) destPath = "/";
  const destSearch = params.toString() ? `?${params.toString()}` : "";
  const destHash = url.hash;
  const destination = `${destPath}${destSearch}${destHash}`;
  const current = `${path}${url.search}${url.hash}`;
  if (destination === current) return null;
  return `${CANONICAL_ORIGIN}${destination}`;
}
var index_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (url.hostname === "preview.a1pslandscape.com") {
      return new Response("Preview environment disabled. Visit https://a1pslandscape.com/", {
        status: 410,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
    const needsApex = url.hostname === WWW_HOST;
    const needsHttps = isHttpRequest(request, url);
    if (needsApex || needsHttps) {
      return Response.redirect(`${CANONICAL_ORIGIN}${path}${url.search}${url.hash}`, 301);
    }
    const normalizedPath = path.length > 1 ? path.replace(/\/+$/, "") : path;
    if (SITEMAP_ALIAS_PATHS.has(normalizedPath)) {
      return Response.redirect(`${CANONICAL_ORIGIN}/sitemap.xml`, 301);
    }
    if (FEED_PATHS.has(normalizedPath)) {
      return serveAsset(request, env, "/feed.xml");
    }
    const htmlAlias = htmlAliasDestination(normalizedPath);
    if (htmlAlias) {
      return Response.redirect(`${CANONICAL_ORIGIN}${htmlAlias}${url.search}${url.hash}`, 301);
    }
    const destPath = normalizedPath === "/*" ? "/" : resolveRedirectDestination(normalizedPath);
    const isTrailingSlashAlias = path !== normalizedPath && destPath === normalizedPath && !url.searchParams.has("s") && !url.searchParams.has("amp");
    if (isTrailingSlashAlias) {
      return Response.redirect(`${CANONICAL_ORIGIN}${normalizedPath}${url.search}${url.hash}`, 301);
    }
    if (normalizedPath === "/404" || normalizedPath === "/404.html") {
      const notFound = await serveAsset(request, env, "/404");
      const headers = new Headers(notFound.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      headers.set("Cache-Control", "private, no-store");
      return new Response(notFound.body, { status: 404, headers });
    }
    const canonicalRedirect = canonicalRedirectLocation(url, path, normalizedPath);
    if (canonicalRedirect) {
      return Response.redirect(canonicalRedirect, 301);
    }
    if (path === "/robots.txt") {
      const headers = new Headers({
        "Content-Type": "text/plain; charset=utf-8"
      });
      applyEdgeHeaders(headers, path);
      return new Response(formatRobotsTxt(CANONICAL_ORIGIN), { status: 200, headers });
    }
    if (path === "/api/reindex") {
      return handleReindex(request, env);
    }
    if (path === "/api/reviews") {
      return handleReviews(request, env);
    }
    if (path === "/api/contact") {
      return handleContact(request, env);
    }
    const response = await env.ASSETS.fetch(request);
    if (response.ok) {
      const headers = new Headers(response.headers);
      applyEdgeHeaders(headers, path);
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    }
    const rscPath = rscAliasPath(path);
    if (rscPath) {
      return serveAsset(request, env, rscPath);
    }
    return response;
  }
};
export {
  index_default as default
};
