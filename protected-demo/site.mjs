import markup from "./index.html";
import brief from "./brief.js.txt";

// Wrangler imports the two browser assets as text. The tenant gateway handles authentication.
export function serveSite(request) {
  if (!["GET", "HEAD"].includes(request.method)) {
    return new Response(null, {status: 405, headers: {Allow: "GET, HEAD"}});
  }
  const path = new URL(request.url).pathname;
  if (path !== "/" && path !== "/brief.js") return new Response(null, {status: 404});
  const isPage = path === "/";
  return new Response(request.method === "HEAD" ? null : (isPage ? markup : brief), {
    headers: {"Content-Type": isPage ? "text/html; charset=utf-8" : "text/javascript; charset=utf-8"},
  });
}
