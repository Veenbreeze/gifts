const ROUTE_ORIGIN = "https://github-pages.invalid";

export function getGitHubPagesRestoreTarget(location, baseUrl = "/") {
  const basePath = `/${String(baseUrl || "/").split("/").filter(Boolean).join("/")}`.replace(/\/$/, "") || "/";
  const baseRoot = basePath === "/" ? "/" : `${basePath}/`;
  if (location.pathname !== baseRoot && location.pathname !== basePath) return null;

  const params = new URLSearchParams(location.search || "");
  if (!params.has("p")) return null;

  const payload = params.get("p");
  if (!payload) return null;
  const restored = payload.replace(/~and~/g, "&");
  const route = restored.startsWith("/") ? restored : `/${restored}`;
  if (route.startsWith("//")) return null;

  const target = new URL(`${basePath === "/" ? "" : basePath}${route}`, ROUTE_ORIGIN);
  if (basePath !== "/" && target.pathname !== basePath && !target.pathname.startsWith(baseRoot)) return null;
  if (location.hash && !target.hash) target.hash = location.hash;
  return `${target.pathname}${target.search}${target.hash}`;
}

export function restoreGitHubPagesRoute(location, history, baseUrl = "/") {
  const target = getGitHubPagesRestoreTarget(location, baseUrl);
  if (!target) return false;
  history.replaceState(null, "", target);
  return true;
}
