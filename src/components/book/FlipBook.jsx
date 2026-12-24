import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { buildSpreads, paginateBook } from "../../data/bookPagination.js";
import { BookPageContent, PhotoLightbox } from "./BookPages.jsx";
import { BookEffects, SparkleBurst } from "./BookEffects.jsx";
import "./FlipBook.css";

function useIsMobile() {
  const [mobile, setMobile] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 860px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const onChange = (e) => setMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return mobile;
}

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function FlipBook({
  gift,
  theme,
  t,
  answers,
  onAnswer,
  onSendAnswers,
  onCopyAnswers,
  onTurnSound,
  soundOn,
  musicOn,
  onToggleSound,
  onToggleMusic,
  onComplete,
}) {
  const isMobile = useIsMobile();
  const reduce = useReducedMotion();
  const animated = !reduce;
  const allPages = useMemo(() => paginateBook(gift), [gift]);

  const spreads = useMemo(() => buildSpreads(allPages), [allPages]);
  const maxIndex = isMobile ? allPages.length - 1 : spreads.length - 1;
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(null); // { dir, progress, from }
  const [sparkle, setSparkle] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const rafRef = useRef(0);
  const dragRef = useRef(null);
  const stageRef = useRef(null);
  const previousMobileRef = useRef(isMobile);
  const viewIndex = Math.min(index, maxIndex);

  useEffect(() => {
    if (previousMobileRef.current === isMobile) return;
    previousMobileRef.current = isMobile;
    cancelAnimationFrame(rafRef.current);
    setTurn(null);
    setIndex((current) => Math.min(isMobile ? current * 2 : Math.floor(current / 2), maxIndex));
  }, [isMobile, maxIndex]);

  const turnRef = useRef(turn);
  useLayoutEffect(() => { turnRef.current = turn; }, [turn]);

  const finishTurn = useCallback((from, dir, progress) => {
    const canGo = dir === "next" ? from < maxIndex : from > 0;
    if (canGo && progress > 0.28) {
      const target = dir === "next" ? from + 1 : from - 1;
      const chapterAt = (position) => isMobile
        ? allPages[position]?.chapter
        : (spreads[position]?.right || spreads[position]?.left)?.chapter;
      setIndex(target);
      if (target >= maxIndex) onComplete?.();
      if (chapterAt(from) !== chapterAt(target)) setSparkle(true);
      onTurnSound?.();
    }
    setTurn(null);
  }, [maxIndex, onTurnSound, isMobile, allPages, spreads, onComplete]);

  const animateTurn = useCallback((dir) => {
    if (turnRef.current) return;
    const from = index;
    if (dir === "next" && from >= maxIndex) return;
    if (dir === "prev" && from <= 0) return;
    const duration = animated ? 760 : 220;
    const start = performance.now();
    setTurn({ dir, progress: 0.001, from });
    const step = (now) => {
      const raw = Math.min(1, (now - start) / duration);
      const p = easeInOut(raw);
      setTurn({ dir, progress: p, from });
      if (raw < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        const target = dir === "next" ? from + 1 : from - 1;
        const chapterAt = (position) => isMobile
          ? allPages[position]?.chapter
          : (spreads[position]?.right || spreads[position]?.left)?.chapter;
        setIndex(target);
        if (target >= maxIndex) onComplete?.();
        setTurn(null);
        if (chapterAt(from) !== chapterAt(target)) setSparkle(true);
        onTurnSound?.();
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [index, maxIndex, animated, onTurnSound, isMobile, allPages, spreads, onComplete]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && lightbox) { setLightbox(null); return; }
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") { e.preventDefault(); animateTurn("next"); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); animateTurn("prev"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [animateTurn, lightbox]);

  const onPointerDown = (e) => {
    if (turn || e.button !== 0) return;
    if (e.target.closest("button, a, input, textarea, select, label")) return;
    dragRef.current = { x: e.clientX, y: e.clientY, dir: null, moved: false };
    stageRef.current?.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d || turn) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.abs(dx) < 12) return;
    if (Math.abs(dy) > Math.abs(dx) * 1.4 && !d.moved) return;
    d.moved = true;
    const dir = dx < 0 ? "next" : "prev";
    if ((dir === "next" && index >= maxIndex) || (dir === "prev" && index <= 0)) return;
    d.dir = dir;
    const width = Math.max(120, (stageRef.current?.clientWidth || 600) / (isMobile ? 1 : 2));
    const progress = Math.min(1, Math.abs(dx) / (width * 0.72));
    setTurn({ dir, progress, from: index, dragging: true });
  };

  const onPointerUp = () => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d?.moved || !d.dir) return;
    finishTurn(d.from, d.dir, turnRef.current?.progress || 0);
  };

  const renderPage = (page, number) => page ? (
    <BookPageContent
      page={page}
      pageNumber={number}
      gift={gift}
      t={t}
      answers={answers}
      onAnswer={onAnswer}
      onLightbox={(src, name) => setLightbox({ src, name })}
      onSendAnswers={onSendAnswers}
      onCopyAnswers={onCopyAnswers}
      animated={animated}
      onSound={onTurnSound}
    />
  ) : null;

  const vars = {
    "--book-foil": theme.foil,
    "--book-foil-dark": theme.foilDark,
    "--book-label": theme.label,
    "--book-ink": theme.ink,
    "--book-ink-soft": theme.inkSoft,
    "--book-paper": theme.paperBg,
    "--book-display": theme.displayFont,
    "--book-endpaper": theme.endpaper,
    "--book-accent": theme.accent,
  };

  const activeChapter = isMobile
    ? allPages[viewIndex]?.chapter
    : (spreads[viewIndex]?.right || spreads[viewIndex]?.left)?.chapter;
  const chapterLabel = activeChapter === "endpaper" ? t("brand.name") : t(`book.chapter.${activeChapter}`);

  // Compute visible spread state
  let baseLeft = null, baseRight = null, leaf = null;
  if (isMobile) {
    const page = allPages[viewIndex];
    if (turn?.dir === "next") {
      baseLeft = allPages[Math.min(viewIndex + 1, allPages.length - 1)];
      leaf = { front: page, back: null, origin: "left", progress: turn.progress };
    } else if (turn?.dir === "prev") {
      baseLeft = allPages[Math.max(viewIndex - 1, 0)];
      leaf = { front: page, back: null, origin: "right", progress: turn.progress };
    } else {
      baseLeft = page;
    }
  } else if (turn?.dir === "next") {
    const next = spreads[Math.min(viewIndex + 1, spreads.length - 1)];
    baseLeft = spreads[viewIndex].left;
    baseRight = next.right;
    leaf = { front: spreads[index].right, back: next.left, origin: "left", progress: turn.progress };
  } else if (turn?.dir === "prev") {
    const prev = spreads[Math.max(viewIndex - 1, 0)];
    baseLeft = prev.left;
    baseRight = spreads[viewIndex].right;
    leaf = { front: spreads[viewIndex].left, back: prev.right, origin: "right", progress: turn.progress };
  } else {
    baseLeft = spreads[viewIndex].left;
    baseRight = spreads[viewIndex].right;
  }

  return (
    <div className={`flipbook-root ${isMobile ? "is-mobile" : "is-desktop"}`} style={vars}>
      <div className="book-toolbar">
        <span className="toolbar-chapter">{chapterLabel}</span>
        <div className="toolbar-actions">
          <button type="button" className={`tool-btn ${soundOn ? "active" : ""}`} onClick={onToggleSound} aria-pressed={soundOn} title={t("book.sound")}>
            {soundOn ? "🔊" : "🔇"} <span>{t("book.sound")}</span>
          </button>
          <button type="button" className={`tool-btn ${musicOn ? "active" : ""}`} onClick={onToggleMusic} aria-pressed={musicOn} title={t("book.music")}>
            {musicOn ? "🎵" : "🎶"} <span>{t("book.music")}</span>
          </button>
        </div>
      </div>

      <div
        className={`flipbook-stage ${turn ? "is-turning" : ""}`}
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="book-surface">
          <div className="book-under-shadow" aria-hidden="true" />
          <div className="book-page-stack" aria-hidden="true">
            <span /><span /><span />
          </div>

          <div className={`book-spread ${leaf?.origin === "right" ? "leaf-right" : ""}`}>
            {isMobile ? (
              <div className="page-slot page-slot-single">
                {renderPage(baseLeft, viewIndex + 1)}
              </div>
            ) : (
              <>
                <div className="page-slot page-slot-left">
                  {renderPage(baseLeft, viewIndex * 2 + 1)}
                </div>
                <div className="book-gutter" aria-hidden="true" />
                <div className="page-slot page-slot-right">
                  {renderPage(baseRight, viewIndex * 2 + 2)}
                </div>
              </>
            )}

            {leaf && (
              <div
                className={`flip-leaf leaf-${leaf.origin}`}
                style={{ "--turn": leaf.progress }}
              >
                <div className="flip-leaf-thickness" aria-hidden="true" />
                <div className={`flip-face flip-front ${leaf.origin === "left" ? "page-slot-right" : "page-slot-left"}`}>
                  {renderPage(leaf.front, isMobile ? viewIndex + 1 : leaf.origin === "left" ? viewIndex * 2 + 2 : viewIndex * 2 + 1)}
                </div>
                <div className={`flip-face flip-back ${leaf.origin === "left" ? "page-slot-left" : "page-slot-right"}`}>
                  {leaf.back
                    ? renderPage(leaf.back, leaf.origin === "left" ? (viewIndex + 1) * 2 + 1 : viewIndex * 2)
                    : <div className="page-back-blank" aria-hidden="true"><span>✦</span></div>}
                </div>
              </div>
            )}

            {turn && <div className={`turn-cast-shadow cast-${turn.dir}`} style={{ "--turn": turn.progress }} aria-hidden="true" />}
          </div>
        </div>
        {sparkle && <SparkleBurst active onDone={() => setSparkle(false)} />}
        {animated && <BookEffects effects={theme.effects.filter((fx) => fx === "glow")} animated />}
      </div>

      <div className="flipbook-controls">
        <button type="button" className="nav-btn" onClick={() => animateTurn("prev")} disabled={index <= 0 || Boolean(turn)}>
          ← {t("book.prev")}
        </button>
        <div className="page-indicator" aria-live="polite">
          <span>{isMobile ? `${viewIndex + 1} / ${allPages.length}` : `${viewIndex + 1} / ${spreads.length}`}</span>
          <div className="indicator-dots">
            {(isMobile ? allPages : spreads).map((_, i) => (
            <i key={i} className={i === viewIndex ? "active" : ""} />
            ))}
          </div>
        </div>
        <button type="button" className="nav-btn" onClick={() => animateTurn("next")} disabled={index >= maxIndex || Boolean(turn)}>
          {t("book.next")} →
        </button>
      </div>
      <p className="book-swipe-hint">{t("book.swipeHint")}</p>

      {lightbox && <PhotoLightbox src={lightbox.src} name={lightbox.name} t={t} onClose={() => setLightbox(null)} />}
    </div>
  );
}
