import { useEffect, useState } from "react";
import { clearAuth, decodeToken, getStoredAuth, subscribeAuth } from "./auth";
export default function useAuth() {
  const [auth, setAuth] = useState(getStoredAuth);
  useEffect(() => subscribeAuth(() => setAuth(getStoredAuth())), []);
  useEffect(() => {
    if (!auth) return;
    const timer = setTimeout(
      () => {
        if (!getStoredAuth()) clearAuth();
        else setAuth(getStoredAuth());
      },
      Math.max(
        0,
        Math.min(decodeToken(auth.token).exp * 1000 - Date.now(), 2147483647),
      ),
    );
    return () => clearTimeout(timer);
  }, [auth]);
  return auth && getStoredAuth() ? auth : null;
}
