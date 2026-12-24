import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";
import { CATEGORIES } from "../data/constants.js";
import "./Footer.css";

export default function Footer() {
  const { t, lang, setLang, languages } = useI18n();
  return (
    <footer className="site-footer">
      <svg className="footer-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 58C150 16 280 14 420 46s260 57 390 25 260-52 390-27 160 24 240 2v54H0Z"/>
        <path className="footer-wave-line" d="M0 58C150 16 280 14 420 46s260 57 390 25 260-52 390-27 160 24 240 2"/>
      </svg>
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="Victor Tech Digital Gifts home">
            <span className="footer-logo-mark" aria-hidden="true">v</span>
            <span><strong>Victor Tech</strong><small>Digital Gifts</small></span>
          </Link>
          <p className="footer-tagline">{t("footer.about")}</p>
          <p className="footer-vision">{t("brand.vision")}</p>
          <div className="footer-language">
            <label htmlFor="footer-language-select">{t("nav.language")}</label>
            <select id="footer-language-select" value={lang} onChange={(event) => setLang(event.target.value)}>
              {languages.map((item) => <option key={item.code} value={item.code}>{item.native}</option>)}
            </select>
          </div>
        </div>

        <div className="footer-column">
          <h2 className="footer-heading">{t("brand.product")}</h2>
          <Link to="/create" className="footer-link">{t("footer.create")}</Link>
          <Link to="/#how-it-works" className="footer-link">{t("nav.how")}</Link>
          <Link to="/#gift-ideas" className="footer-link">{t("nav.ideas")}</Link>
          <p className="footer-subheading">{t("nav.ideas")}</p>
          <div className="footer-category-links">
            {CATEGORIES.map((category) => (
              <Link key={category.id} to={`/create?category=${category.id}`} className="footer-link">{t(`cat.${category.id}`)}</Link>
            ))}
          </div>
        </div>

        <div className="footer-column footer-contact-column">
          <h2 className="footer-heading">{t("footer.privacy")}</h2>
          <p className="footer-note">{t("privacy.line1")}</p>
          <a className="footer-whatsapp" href="https://wa.me/255616527246" target="_blank" rel="noreferrer">
            <span className="whatsapp-icon" aria-hidden="true">↗</span>
            <span><strong>Need Help? Chat with us on WhatsApp.</strong><small>0616524726</small></span>
          </a>
          <Link to="/create" className="footer-cta">{t("hero.cta.create")} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span className="footer-made">{t("brand.madeWith")}</span>
        <span className="footer-markline" aria-hidden="true">{t("brand.name")} <i>·</i> {t("brand.product")}</span>
      </div>
    </footer>
  );
}
