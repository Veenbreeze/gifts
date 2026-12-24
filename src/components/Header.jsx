import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import "./Header.css";

export default function Header() {
  const { t, lang, setLang, languages } = useI18n();
  const { theme, setTheme, colorMode, setColorMode } = useTheme();
  const [openAtLocation, setOpenAtLocation] = useState(null);
  const [scrolled, setScrolled] = useState(() => typeof window !== "undefined" && window.scrollY > 24);
  const location = useLocation();
  const open = openAtLocation === location.key;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => { if (event.key === "Escape") setOpenAtLocation(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpenAtLocation(null);
  const onHome = location.pathname === "/";

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-visible" : ""}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close} aria-label={`${t("brand.name")} ${t("brand.product")}`}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#1E5FFF"/><stop offset="100%" stopColor="#4f8fff"/></linearGradient></defs>
              <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#bm)"/>
              <path d="M10 12.5h12v9a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-9Z" fill="white" fillOpacity=".95"/>
              <path d="M9 10.5h14v2.5a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1v-2.5Z" fill="#FFD36A"/>
              <rect x="15" y="10.5" width="2" height="13" rx=".5" fill="#1E5FFF"/>
              <path d="M16 10.5c-1.2-2.8-4.8-4.5-6.5-2.8-1.3 1.3-.5 3.6 1.8 4.1 1.8.4 3.6-.3 4.7-1.3Zm0 0c1.2-2.8 4.8-4.5 6.5-2.8 1.3 1.3.5 3.6-1.8 4.1-1.8.4-3.6-.3-4.7-1.3Z" fill="#FF8FB7"/>
            </svg>
          </span>
          <span className="brand-name">
            <span className="brand-name-main">Victor Tech</span>
            <span className="brand-name-sub">Digital Gifts</span>
          </span>
        </Link>

        <button
          className={`menu-toggle ${open ? "is-open" : ""}`}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpenAtLocation(open ? null : location.key)}
        >
          <span/><span/>
        </button>

        <div className={`header-right ${open ? "is-open" : ""}`} id="main-nav">
          <nav className="main-nav" aria-label="Primary navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} onClick={close}>{t("nav.home")}</NavLink>
            <Link to={onHome ? "#how-it-works" : "/#how-it-works"} className="nav-link" onClick={close}>{t("nav.how")}</Link>
            <Link to={onHome ? "#gift-ideas" : "/#gift-ideas"} className="nav-link" onClick={close}>{t("nav.ideas")}</Link>
          </nav>

          <div className="header-controls">
            <label className="header-select-wrap">
              <span className="control-label">{t("design.preview")}</span>
              <select className="lang-select theme-select" value={theme} onChange={(event) => setTheme(event.target.value)} aria-label={t("design.preview")}>
                <option value="premium">{t("design.premium.name")}</option>
                <option value="playful">{t("design.playful.name")}</option>
                <option value="minimal">{t("design.minimal.name")}</option>
              </select>
            </label>
            <label className="header-select-wrap">
              <span className="control-label">{t("nav.language")}</span>
              <select className="lang-select" value={lang} onChange={(event) => setLang(event.target.value)} aria-label={t("nav.language")}>
                {languages.map((item) => <option key={item.code} value={item.code}>{item.native}</option>)}
              </select>
            </label>
            <button
              className="mode-toggle"
              type="button"
              onClick={() => setColorMode(colorMode === "dark" ? "light" : "dark")}
              aria-label={t(colorMode === "dark" ? "theme.switchLight" : "theme.switchDark")}
              title={t(colorMode === "dark" ? "theme.switchLight" : "theme.switchDark")}
            >
              <span aria-hidden="true">{colorMode === "dark" ? "☼" : "☾"}</span>
              <span className="mode-toggle-text">{t(colorMode === "dark" ? "theme.light" : "theme.dark")}</span>
            </button>
          </div>
          <Link to="/create" className="header-cta" onClick={close}>{t("hero.cta.create")} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <svg className="header-wave" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true">
        <path className="header-wave-fill" d="M0 17C180 33 285 3 480 15S775 30 960 15 1260 0 1440 15V36H0Z"/>
        <path className="header-wave-line wave-line-one" d="M0 18C180 34 285 4 480 16S775 31 960 16 1260 1 1440 16"/>
        <path className="header-wave-line wave-line-two" d="M0 22C190 5 310 35 510 20S820 6 1010 20 1280 32 1440 18"/>
      </svg>
    </header>
  );
}
