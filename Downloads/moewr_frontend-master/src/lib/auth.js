const EVENT = "jubaland-auth";
export function decodeToken(token) {
  try {
    const p = token.split(".");
    if (p.length !== 3) return null;
    return JSON.parse(atob(p[1].replace(/-/g, "+").replace(/_/g, "/")));
  } catch {
    return null;
  }
}
export function tokenExpired(token) {
  const exp = decodeToken(token)?.exp;
  return !Number.isFinite(exp) || exp * 1000 <= Date.now();
}
export function getStoredAuth() {
  try {
    const a = JSON.parse(localStorage.getItem("admin"));
    if (
      !a ||
      typeof a.token !== "string" ||
      !a.user ||
      typeof a.user !== "object" ||
      Array.isArray(a.user) ||
      (!a.user.id && !a.user._id) ||
      typeof a.role !== "string" ||
      !a.role.trim() ||
      tokenExpired(a.token)
    )
      return null;
    return { ...a, role: a.role.toLowerCase() };
  } catch {
    return null;
  }
}
export const getAccessToken = () => getStoredAuth()?.token || null;
export const getCurrentUser = () => getStoredAuth()?.user || null;
export const getCurrentRole = () => getStoredAuth()?.role || null;
export const isAuthenticated = () => Boolean(getStoredAuth());
export function clearAuth() {
  try {
    localStorage.removeItem("admin");
    localStorage.removeItem("token");
  } catch {
    /* unavailable */
  }
  window.dispatchEvent(new Event(EVENT));
}
export function saveAuth(a) {
  localStorage.setItem("admin", JSON.stringify(a));
  localStorage.removeItem("token");
  if (!getStoredAuth()) {
    clearAuth();
    throw new Error("Invalid session");
  }
  window.dispatchEvent(new Event(EVENT));
}
export function subscribeAuth(fn) {
  window.addEventListener(EVENT, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(EVENT, fn);
    window.removeEventListener("storage", fn);
  };
}
export function unauthorized() {
  clearAuth();
  if (window.location.pathname !== "/AdminLogin")
    window.location.replace("/AdminLogin");
}
