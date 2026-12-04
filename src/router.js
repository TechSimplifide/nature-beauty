export function normalizePath(pathname) {
  const cleaned = decodeURI(pathname).replace(/\/+$/, "");
  return cleaned || "/";
}

export function resolveRoute(pathname) {
  const path = normalizePath(pathname);
  const routes = {
    "/": "home",
    "/gallery": "gallery",
    "/about": "about",
    "/contact": "contact"
  };
  return routes[path] || "not-found";
}

