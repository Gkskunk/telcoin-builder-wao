import markup from "./index.html";
import brief from "./brief.js.txt";
import formatter from "./brief-format.mjs" with {type: "text"};

// Wrangler imports the two browser assets as text. The tenant gateway handles authentication.
export function serveSite(request) {
  if (!["GET", "HEAD"].includes(request.method)) {
    return new Response(null, {status: 405, headers: {Allow: "GET, HEAD"}});
  }
  const path = new URL(request.url).pathname;
  if (path !== "/" && path !== "/brief.js" && path !== "/brief-format.mjs") return new Response(null, {status: 404});
  const isPage = path === "/";
  const body = isPage ? markup : path === "/brief.js" ? brief : formatter;
  return new Response(request.method === "HEAD" ? null : body, {
    headers: {"Content-Type": isPage ? "text/html; charset=utf-8" : "text/javascript; charset=utf-8"},
  });
}
