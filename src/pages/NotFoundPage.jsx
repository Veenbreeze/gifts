import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";

export default function NotFoundPage() {
  const { t } = useI18n();
  return (
    <div style={{ padding: "72px 0" }}>
      <div className="container" style={{ maxWidth: 700, textAlign: "center" }}>
        <div style={{ fontSize: "4rem", marginBottom: 16 }}>🎁</div>
        <h1 className="section-title" style={{ marginBottom: 16 }}>Page not found</h1>
        <p className="section-subtitle" style={{ margin: "0 auto 28px" }}>
          This page doesn't exist. But you can still create something beautiful for someone special.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn-secondary">{t("nav.home")}</Link>
          <Link to="/create" className="btn btn-primary">{t("nav.create")}</Link>
        </div>
      </div>
    </div>
  );
}
