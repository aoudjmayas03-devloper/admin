import { useState } from "react";
import { useI18n } from "./i18n.jsx";

export function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M3 32C13 14 24 10 32 10s19 4 29 22C51 50 40 54 32 54S13 50 3 32z" fill="none" stroke="var(--lichen)" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="15" fill="none" stroke="var(--lichen)" strokeWidth="1.8" opacity=".6" />
      <g transform="rotate(-45 32 32)">
        <path d="M21 32Q32 21 43 32Q32 43 21 32z" fill="var(--lichen)" />
        <path d="M21 32L14.5 32" stroke="var(--lichen)" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M21 32L39 32" stroke="var(--bg)" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Spinner() {
  return <div className="spinner" role="status" aria-label="loading" />;
}

// Exécute une action API en gérant occupé/erreur/succès.
export function useRun() {
  const { et, t } = useI18n();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  async function run(fn, okMsg) {
    setBusy(true); setErr(""); setOk("");
    try {
      const r = await fn();
      if (okMsg) setOk(t(okMsg));
      setBusy(false);
      return r ?? true;
    } catch (e) {
      setErr(e.code === "publish_blocked" ? t("err_publish_blocked") : et(e));
      setBusy(false);
      return false;
    }
  }
  return { run, busy, err, ok, setErr };
}

export const Msg = ({ err, ok }) => (
  <>
    {err && <p className="error" role="alert">{err}</p>}
    {ok && <p className="ok" role="status">{ok}</p>}
  </>
);
