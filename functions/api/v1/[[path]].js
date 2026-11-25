/**
 * Unknown /api/v1/* paths answer a JSON 404.
 *
 * Every real endpoint has its own file and wins over this catch-all; without it, Cloudflare Pages would
 * answer unknown API paths with index.html (200) through the SPA fallback in public/_redirects.
 * Runs behind functions/api/v1/_middleware.js, which adds the CORS / security headers.
 */
export function onRequest(context) {
  const path = new URL(context.request.url).pathname;
  return new Response(
    JSON.stringify({ code: 40400, message: 'API endpoint not found.', error_type: 'NOT_FOUND', path }),
    { status: 404, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }
  );
}
