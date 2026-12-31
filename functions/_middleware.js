// Sends anyone who opens the Cloudflare pages.dev address to the real
// address, so the team login on clients.kaizenagency.org can't be skipped.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname.endsWith(".pages.dev")) {
    url.hostname = "clients.kaizenagency.org";
    return Response.redirect(url.toString(), 302);
  }
  return context.next();
}
