import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, tokenStore } from "./api.js";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

// Miroir de l'affichage seulement : le serveur applique les vraies permissions.
const PERMS = {
  superadmin: ["read", "write", "review", "users", "roles", "audit"],
  admin: ["read", "write", "review", "users", "audit"],
  editor: ["read", "write"],
  reviewer: ["read", "review"],
};
export const STAFF = Object.keys(PERMS);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async () => {
    if (!tokenStore.get()) { setUser(null); setReady(true); return; }
    try { setUser(await api("/auth/me")); } catch { setUser(null); }
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
    const off = () => setUser(null);
    window.addEventListener("gl-logout", off);
    return () => window.removeEventListener("gl-logout", off);
  }, [refresh]);

  const finish = async (tok) => { tokenStore.set(tok.access_token); await refresh(); };
  const logout = async () => {
    try { await api("/auth/logout", { method: "POST" }); } catch { /* déjà invalide */ }
    tokenStore.clear();
    setUser(null);
  };
  const can = (p) => !!user && (PERMS[user.role] || []).includes(p);

  return <Ctx.Provider value={{ user, ready, refresh, finish, logout, can }}>{children}</Ctx.Provider>;
}
