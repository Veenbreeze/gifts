import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useI18n } from "../i18n/I18nContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { loadGift } from "../services/giftStore.js";
import { getBookTheme } from "../data/bookThemes.js";
import { buildAnswersMessage, buildWhatsAppUrl, copyToClipboard } from "../utils/share.js";
import { normalizeWhatsAppNumber } from "../utils/validation.js";
import { playChime, playPageTurn, startMusic, stopMusic } from "../utils/bookAudio.js";
import { GiftEnvelope } from "../components/book/GiftEnvelope.jsx";
import { BookCover } from "../components/book/BookCover.jsx";
import { FlipBook } from "../components/book/FlipBook.jsx";
import RecipientActions from "../components/book/RecipientActions.jsx";
import "./GiftPage.css";

const ANSWERS_KEY = (id) => `vtg_answers_${id}`;

export default function GiftPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { t } = useI18n();
  const { setTheme } = useTheme();
  const reduce = useReducedMotion();

  const [gift, setGift] = useState(null);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("envelope"); // envelope | cover-opening | cover | book
  const [answers, setAnswers] = useState({});
  const [copied, setCopied] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [bookCompleted, setBookCompleted] = useState(false);
  const [motionOn, setMotionOn] = useState(() => {
    try {
      const saved = localStorage.getItem("vtg_motion");
      if (saved === "off") return false;
      if (saved === "on") return true;
    } catch { /* ignore */ }
    return !reduce;
  });
  const envelopeTimer = useRef(0);

  useEffect(() => {
    let alive = true;
    const d = searchParams.get("d");
    loadGift({ id, encoded: d })
      .then(({ gift: loaded }) => {
        if (!alive) return;
        setGift(loaded);
        if (loaded.design) setTheme(loaded.design);
        try {
          const saved = sessionStorage.getItem(ANSWERS_KEY(loaded.id || id));
          if (saved) setAnswers(JSON.parse(saved));
        } catch { /* ignore */ }
      })
      .catch((e) => {
        if (!alive) return;
        console.error(e);
        setError(e?.message === "not_found" ? "not_found" : "invalid");
      });
    return () => { alive = false; };
  }, [id, searchParams, setTheme]);

  useEffect(() => () => {
    clearTimeout(envelopeTimer.current);
    stopMusic();
  }, []);

  const animated = motionOn && !reduce;

  const toggleMotion = () => {
    setMotionOn((prev) => {
      const next = !prev;
      try { localStorage.setItem("vtg_motion", next ? "on" : "off"); } catch { /* ignore */ }
      return next;
    });
  };

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) playChime();
      return next;
    });
  };

  const toggleMusic = () => {
    setMusicOn((prev) => {
      const next = !prev;
      if (next) startMusic();
      else stopMusic();
      return next;
    });
  };

  const playTurnSound = useCallback(() => {
    if (soundOn) playPageTurn();
  }, [soundOn]);

  const playRevealSound = useCallback(() => {
    if (soundOn) playChime();
  }, [soundOn]);

  const setAnswer = useCallback((qid, value) => {
    setAnswers((prev) => {
      const next = { ...prev, [qid]: value };
      try { sessionStorage.setItem(ANSWERS_KEY(id), JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, [id]);

  const openEnvelope = () => {
    if (phase !== "envelope") return;
    playRevealSound();
    setPhase("cover-opening");
    clearTimeout(envelopeTimer.current);
    envelopeTimer.current = setTimeout(() => setPhase("cover"), animated ? 1050 : 260);
  };

  const openCover = () => {
    if (phase !== "cover") return;
    playRevealSound();
    setPhase("book-opening");
    clearTimeout(envelopeTimer.current);
    envelopeTimer.current = setTimeout(() => setPhase("book"), animated ? 1450 : 320);
  };

  const answersMessage = useMemo(() => gift ? buildAnswersMessage({ gift, answers, t }) : "", [gift, answers, t]);
  const canSendWhatsApp = !!normalizeWhatsAppNumber(gift?.senderWhatsApp);

  const sendWhatsApp = () => {
    if (!gift || !canSendWhatsApp) return;
    const digits = normalizeWhatsAppNumber(gift.senderWhatsApp);
    window.open(buildWhatsAppUrl(digits, answersMessage), "_blank", "noopener,noreferrer");
  };

  const doCopyAnswers = async () => {
    try {
      await copyToClipboard(answersMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  if (error) {
    return (
      <div className="gift-page gift-error-page">
        <div className="container gift-error-inner">
          <div className="gift-error-card card">
            <div className="gift-error-icon">🎁</div>
            <h1 className="gift-error-title">{t("gift.invalidTitle")}</h1>
            <p className="gift-error-desc">{error === "not_found" ? t("gift.notFoundDesc") : t("gift.invalidDesc")}</p>
            <div className="gift-error-actions">
              <Link to="/" className="btn btn-primary">{t("gift.home")}</Link>
              <Link to="/create" className="btn btn-secondary">{t("gift.makeYourOwn")}</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!gift) {
    return <div className="gift-page"><div className="container" style={{ padding: "80px 0", textAlign: "center", color: "var(--text-muted)" }}>{t("loading")}</div></div>;
  }

  const theme = getBookTheme(gift.category, gift.cardDesign);

  return (
    <div className={`gift-page book-experience gift-theme-${gift.design} book-phase-${phase}`}>
      <div className="book-backdrop" aria-hidden="true">
        <span className="bk-orb bk-orb-1" />
        <span className="bk-orb bk-orb-2" />
        <span className="bk-orb bk-orb-3" />
        <div className="book-backdrop-grain" />
      </div>

      <div className="book-topbar">
        <Link to="/" className="book-topbar-brand">{t("brand.name")}</Link>
        <div className="book-topbar-controls">
          <button type="button" className={`tool-btn ${motionOn ? "active" : ""}`} onClick={toggleMotion} aria-pressed={motionOn}>
            {motionOn ? "✦" : "○"} <span>{motionOn ? t("gift.motionOn") : t("gift.motionOff")}</span>
          </button>
        </div>
      </div>

      <main className="book-main">
        <AnimatePresence mode="wait">
          {phase === "envelope" && (
            <motion.div
              key="envelope"
              className="book-stage book-stage-envelope"
              initial={{ opacity: 0, scale: animated ? 0.96 : 1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: animated ? -28 : 0 }}
              transition={{ duration: animated ? 0.55 : 0.2 }}
            >
              <p className="book-stage-eyebrow">{t("brand.product")}</p>
              <GiftEnvelope gift={gift} theme={theme} t={t} onOpen={openEnvelope} opening={false} animated={animated} />
              <p className="book-stage-footer">{t("gift.privacyInline")}</p>
            </motion.div>
          )}

          {(phase === "cover-opening" || phase === "cover" || phase === "book-opening") && (
            <motion.div
              key="cover"
              className="book-stage book-stage-cover"
              initial={{ opacity: 0, scale: animated ? 0.9 : 1, y: animated ? 26 : 0 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: animated ? 0.75 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="book-stage-eyebrow">{t(`cat.${gift.category}`) || t("cat.custom")}</p>
              <BookCover
                gift={gift}
                theme={theme}
                t={t}
                onOpen={openCover}
                opening={phase === "book-opening"}
                animated={animated}
              />
              <p className="book-stage-footer">{t("book.giftTitle")}</p>
            </motion.div>
          )}

          {phase === "book" && (
            <motion.div
              key="book"
              className="book-stage book-stage-reading"
              initial={{ opacity: 0, scale: animated ? 0.96 : 1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: animated ? 0.55 : 0.2 }}
            >
              <FlipBook
                gift={gift}
                theme={theme}
                t={t}
                answers={answers}
                onAnswer={setAnswer}
                onSendAnswers={sendWhatsApp}
                onCopyAnswers={doCopyAnswers}
                onTurnSound={playTurnSound}
                soundOn={soundOn}
                musicOn={musicOn}
                onToggleSound={toggleSound}
                onToggleMusic={toggleMusic}
                onComplete={() => setBookCompleted(true)}
              />
              {bookCompleted && <RecipientActions gift={gift} />}
              <div className="book-reading-footer">
                {copied && <span className="book-copy-toast">{t("gift.answersCopied")}</span>}
                <Link to="/create" className="book-footer-link">{t("gift.makeYourOwn")}</Link>
                <span className="book-footer-dot">•</span>
                <span className="book-footer-privacy">{t("gift.privacyInline")}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
