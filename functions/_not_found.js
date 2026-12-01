/**
 * Plain 404 for paths this site does not serve.
 *
 * Unknown static paths already get public/404.html with a 404 (there is no SPA catch-all in
 * public/_redirects since 2026-12). The Function routes that import this (the retired admin paths,
 * unknown /api/v1/* paths) answer a plain-text 404 so they never fall through to a page.
 */
export function notFound() {
  return new Response('Not Found', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }
  });
}
