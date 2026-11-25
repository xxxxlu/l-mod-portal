/**
 * Plain 404 for paths this site does not serve.
 *
 * Without a Function, Cloudflare Pages answers unknown paths with index.html (200) because of the
 * SPA fallback in public/_redirects. The routes that import this answer 404 instead.
 */
export function notFound() {
  return new Response('Not Found', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }
  });
}
