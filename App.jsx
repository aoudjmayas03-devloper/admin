
import { HashRouter, NavLink, Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider, STAFF, useAuth } from "./auth.jsx";
import { LANGS, LangProvider, useI18n } from "./i18n.jsx";
import { Logo, Spinner } from "./ui.jsx";

import Login, { Enroll } from "./Login.jsx";
import Dashboard from "./Dashboard.jsx";
import PlantsList from "./PlantsList.jsx";
import PlantEdit from "./PlantEdit.jsx";
import Sources from "./Sources.jsx";
import Reports from "./Reports.jsx";
import AiStats from "./AiStats.jsx";
import Users from "./Users.jsx";
import Audit from "./Audit.jsx";

function Shell() {
  const { t, lang, setLang } = useI18n();
  const { user, ready, logout, can } = useAuth();

  if (!ready) return <Spinner />;
  if (!user) return <Login />;

  if (!STAFF.includes(user.role)) {
    return (
      <div className="center-page">
        <p className="error">{t("no_access")}</p>
        <button className="btn btn-ghost" onClick={logout}>
          {t("logout")}
        </button>
      </div>
    );
  }

  if (!user.two_factor) return <Enroll />;

  const cls = ({ isActive }) =>
    "side-link" + (isActive ? " active" : "");

  return (
    <div className="admin">
      <aside className="side">
        <div className="brand">
          <Logo size={30} />
          <span>GreenLens DZ</span>
        </div>

        <nav>
          <NavLink to="/" end className={cls}>
            {t("nav_dashboard")}
          </NavLink>

          <NavLink to="/plants" className={cls}>
            {t("nav_plants")}
          </NavLink>

          <NavLink to="/sources" className={cls}>
            {t("nav_sources")}
          </NavLink>

          <NavLink to="/reports" className={cls}>
            {t("nav_reports")}
          </NavLink>

          <NavLink to="/ai" className={cls}>
            {t("nav_ai")}
          </NavLink>

          {can("users") && (
            <NavLink to="/users" className={cls}>
              {t("nav_users")}
            </NavLink>
          )}

          {can("audit") && (
            <NavLink to="/audit" className={cls}>
              {t("nav_audit")}
            </NavLink>
          )}
        </nav>

        <div className="side-foot">
          <div className="langs">
            {LANGS.map((l) => (
              <button
                key={l}
                className={l === lang ? "on" : ""}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <p className="muted small" dir="ltr">
            {user.email} · {user.role}
          </p>

          <button
            className="btn btn-ghost btn-sm"
            onClick={logout}
          >
            {t("logout")}
          </button>
        </div>
      </aside>

      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/plants" element={<PlantsList />} />
          <Route path="/plants/:id" element={<PlantEdit />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/ai" element={<AiStats />} />

          <Route
            path="/users"
            element={can("users") ? <Users /> : <Navigate to="/" />}
          />

          <Route
            path="/audit"
            element={can("audit") ? <Audit /> : <Navigate to="/" />}
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <LangProvider>
        <AuthProvider>
          <Shell />
        </AuthProvider>
      </LangProvider>
    </HashRouter>
  );
}

