import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "../i18n/I18nContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { CATEGORIES } from "../data/constants.js";
import { getDefaultCardDesign } from "../data/cardDesigns.js";
import { getBookTheme } from "../data/bookThemes.js";
import { CardArtwork } from "../components/decor/CardArtwork.jsx";
import { BookCover } from "../components/book/BookCover.jsx";
import { FlipBook } from "../components/book/FlipBook.jsx";
import { buildAnswersMessage, copyToClipboard } from "../utils/share.js";
import { playPageTurn, startMusic, stopMusic } from "../utils/bookAudio.js";
import "./HomePage.css";

const revealVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .64, ease: [.2,.8,.2,1] } },
};

function Reveal({ children, className = "", delay = 0, ...props }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className} {...props}>{children}</div>;
  return (
    <motion.div
      className={className}
      {...props}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: .16, margin: "0px 0px -35px 0px" }}
      variants={revealVariants}
      transition={{ delay }}
    >{children}</motion.div>
  );
}

function WaveDivider({ kind = "soft", className = "" }) {
  const paths = {
    soft: "M0 55C174 17 254 18 399 42s235 47 383 20 250-44 381-20 186 25 277 5v53H0Z",
    high: "M0 71C165 67 263 11 427 23s263 56 419 41 264-50 405-37 126 28 189 18v55H0Z",
    twin: "M0 53C139 12 263 10 390 38s235 48 369 23 244-44 373-18 202 27 308 4v53H0Z",
  };
  return (
    <svg className={`section-wave ${className}`} viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
      <path d={paths[kind] || paths.soft}/>
      <path className="section-wave-stroke" d={paths[kind].replace(/v53H0Z$/, "").replace(/v55H0Z$/, "")}/>
    </svg>
  );
}

function HeroBook({ t }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const category = "love";
  const cardDesign = getDefaultCardDesign(category);
  const theme = getBookTheme(category, cardDesign);
  const gift = { recipientName: t("preview.sampleName"), senderName: t("preview.sampleSender"), category, cardDesign };
  return (
    <div
      className="hero-book-scene"
      aria-hidden="true"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        setParallax({
          x: ((event.clientX - rect.left) / rect.width - .5) * 10,
          y: ((event.clientY - rect.top) / rect.height - .5) * 10,
        });
      }}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
    >
      <div className="hero-orbit hero-orbit-a" aria-hidden="true"/>
      <div className="hero-orbit hero-orbit-b" aria-hidden="true"/>
      <span className="hero-flower hero-flower-one" aria-hidden="true">✿</span>
      <span className="hero-flower hero-flower-two" aria-hidden="true">✿</span>
      <span className="hero-spark hero-spark-one" aria-hidden="true">✧</span>
      <span className="hero-spark hero-spark-two" aria-hidden="true">✦</span>
      <div className="hero-book-ground" aria-hidden="true"/>
      <div className="hero-book-wrap" style={{ "--parallax-x": `${parallax.x}px`, "--parallax-y": `${parallax.y}px` }}>
        <BookCover gift={gift} theme={theme} t={t} compact animated/>
      </div>
      <div className="hero-book-caption"><span>01</span><i/>{t("book.chapter.welcome")}</div>
    </div>
  );
}

function CategoryArtwork({ category }) {
  const cardDesign = getDefaultCardDesign(category);
  return <CardArtwork category={category} cardDesign={cardDesign} animated={false} fit="xMidYMid slice"/>;
}

function DesignExperience({ mode, category, t, index }) {
  const cardDesign = getDefaultCardDesign(category);
  const theme = getBookTheme(category, cardDesign);
  const gift = { recipientName: t("preview.sampleName"), senderName: t("preview.sampleSender"), category, cardDesign };
  return (
    <Link to={`/create?design=${mode}&category=${category}`} className={`experience-item experience-${mode}`}>
      <div className="experience-art">
        <span className="experience-index">0{index + 1}</span>
        <span className="experience-flower" aria-hidden="true">✿</span>
        <span aria-hidden="true"><BookCover gift={gift} theme={theme} t={t} compact animated/></span>
        <span className="experience-open" aria-hidden="true">↗</span>
      </div>
      <div className="experience-copy">
        <h3>{t(`design.${mode}.name`)}</h3>
        <p>{t(`design.${mode}.desc`)}</p>
        <span className="text-link">{t("hero.cta.create")} <i aria-hidden="true">→</i></span>
      </div>
    </Link>
  );
}

function HowStep({ number, title, desc, icon }) {
  return (
    <div className="journey-step">
      <span className="journey-step-num">{number}</span>
      <span className="journey-step-icon" aria-hidden="true">{icon}</span>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

function MemoryStory({ t }) {
  return (
    <section className="story-section section" aria-labelledby="story-title">
      <div className="container story-layout">
        <Reveal className="story-copy">
          <p className="eyebrow">{t("step.photos.title")}</p>
          <h2 className="section-title" id="story-title">{t("book.chapter.message")} <em>&amp;</em> {t("book.chapter.gallery")}</h2>
          <p className="section-subtitle">{t("step.photos.desc", { max: 12 })}</p>
          <div className="story-points">
            <span><i>01</i>{t("book.chapter.message")}</span>
            <span><i>02</i>{t("book.chapter.gallery")}</span>
            <span><i>03</i>{t("book.chapter.surprise")}</span>
          </div>
          <Link className="text-link" to="/create">{t("hero.cta.create")} <span aria-hidden="true">↗</span></Link>
        </Reveal>
        <Reveal className="memory-composition" delay={.12}>
          <div className="memory-art memory-art-large"><CategoryArtwork category="birthday"/><span className="memory-art-label">A moment worth keeping</span></div>
          <div className="memory-art memory-art-small"><CategoryArtwork category="friendship"/><span className="memory-stamp">for you</span></div>
          <span className="memory-orbit memory-orbit-a" aria-hidden="true"/>
          <span className="memory-orbit memory-orbit-b" aria-hidden="true"/>
          <span className="memory-leaf" aria-hidden="true">❧</span>
        </Reveal>
      </div>
    </section>
  );
}

function QuestionStory({ t }) {
  return (
    <section className="question-story section" aria-labelledby="question-story-title">
      <div className="container question-story-layout">
        <Reveal className="question-booklet" aria-hidden="true">
          <div className="question-page-back"/>
          <div className="question-page-front">
            <span className="question-page-flower">✿</span>
            <span className="question-page-kicker">{t("book.chapter.questions")}</span>
            <span className="question-page-number">01</span>
            <span className="question-page-line long"/><span className="question-page-line"/><span className="question-page-line short"/>
            <span className="question-choice"><i/> {t("gift.yes")}</span>
            <span className="question-choice"><i/> {t("gift.no")}</span>
            <span className="question-page-foot">✦　✦　✦</span>
          </div>
        </Reveal>
        <Reveal className="story-copy" delay={.1}>
          <p className="eyebrow">{t("step.questions.title")}</p>
          <h2 className="section-title" id="question-story-title">{t("book.chapter.questions")}, with room for a real answer.</h2>
          <p className="section-subtitle">{t("step.questions.desc", { max: 10 })}</p>
          <p className="question-privacy">{t("privacy.line3")}</p>
          <Link className="text-link" to="/create">{t("hero.cta.create")} <span aria-hidden="true">↗</span></Link>
        </Reveal>
      </div>
    </section>
  );
}

function BookDemonstration({ t, design }) {
  const [answers, setAnswers] = useState({});
  const [soundOn, setSoundOn] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const cardDesign = getDefaultCardDesign("love");
  const gift = useMemo(() => ({
    id: "sample-book",
    category: "love",
    design,
    cardDesign,
    chapters: ["welcome", "questions", "message", "gallery", "surprise", "closing"],
    recipientName: t("preview.sampleName"),
    senderName: t("preview.sampleSender"),
    senderWhatsApp: "",
    message: t("preview.sampleMessage"),
    photos: [],
    questions: [
      { id: "demo-q1", type: "yesno", prompt: t("questions.template.love.1"), choices: [] },
      { id: "demo-q2", type: "text", prompt: t("questions.template.love.2"), choices: [] },
    ],
    createdAt: "2026-01-01T00:00:00.000Z",
  }), [cardDesign, design, t]);
  const theme = useMemo(() => getBookTheme(gift.category, gift.cardDesign), [gift.category, gift.cardDesign]);

  useEffect(() => () => stopMusic(), []);

  const updateAnswer = (id, value) => setAnswers((current) => ({ ...current, [id]: value }));
  const copyAnswers = async () => {
    await copyToClipboard(buildAnswersMessage({ gift, answers, t }));
  };
  const toggleMusic = () => {
    setMusicOn((current) => {
      if (current) stopMusic(); else startMusic();
      return !current;
    });
  };

  return (
    <div className="demo-book-shell">
      <div className="demo-book-intro">
        <span>{t("book.giftTitle")}</span>
        <span className="demo-book-key">{t("book.swipeHint")}</span>
      </div>
      <FlipBook
        gift={gift}
        theme={theme}
        t={t}
        answers={answers}
        onAnswer={updateAnswer}
        onSendAnswers={() => {}}
        onCopyAnswers={copyAnswers}
        onTurnSound={() => { if (soundOn) playPageTurn(); }}
        soundOn={soundOn}
        musicOn={musicOn}
        onToggleSound={() => setSoundOn((current) => !current)}
        onToggleMusic={toggleMusic}
      />
    </div>
  );
}

export default function HomePage() {
  const { t } = useI18n();
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const designs = [
    { mode: "premium", category: "christmas" },
    { mode: "playful", category: "birthday" },
    { mode: "minimal", category: "appreciation" },
  ];

  return (
    <div className={`home theme-${theme}`}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-atmosphere" aria-hidden="true"><span/><span/><span/><i/><i/><i/></div>
        <div className="container hero-inner">
          <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: [.2,.8,.2,1] }}>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="hero-title" id="hero-title">{t("hero.title")}</h1>
            <p className="hero-subtitle">{t("hero.subtitle")}</p>
            <div className="hero-actions">
              <Link to="/create" className="btn btn-primary hero-primary">{t("hero.cta.create")} <span aria-hidden="true">↗</span></Link>
              <Link to="#gift-ideas" className="hero-secondary">{t("hero.cta.ideas")} <span aria-hidden="true">↓</span></Link>
            </div>
            <div className="hero-footnote"><span className="hero-footnote-line"/><span>{t("hero.note")}</span></div>
          </motion.div>
          <motion.div className="hero-visual" initial={reduce ? false : { opacity: 0, x: 24, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: .9, delay: .08, ease: [.2,.8,.2,1] }}>
            <HeroBook t={t}/>
          </motion.div>
        </div>
        <WaveDivider kind="soft" className="hero-wave"/>
        <span className="hero-side-note" aria-hidden="true">MADE TO BE REMEMBERED</span>
      </section>

      <section className="intro-section section">
        <div className="container intro-layout">
          <Reveal className="intro-mark"><span>VT</span><i aria-hidden="true">✦</i></Reveal>
          <Reveal className="intro-copy" delay={.08}>
            <p className="eyebrow">{t("brand.product")}</p>
            <h2 className="section-title">{t("home.storyTitle")}</h2>
            <p className="section-subtitle">{t("hero.subtitle")}</p>
          </Reveal>
          <Reveal className="intro-aside" delay={.16}><span>01—09</span><p>{t("categories.subtitle")}</p><Link to="/create" aria-label={t("hero.cta.create")}>↗</Link></Reveal>
        </div>
      </section>

      <section className="designs-section section" aria-labelledby="designs-title">
        <div className="container">
          <Reveal className="section-heading designs-heading">
            <div><p className="eyebrow">{t("design.preview")}</p><h2 className="section-title" id="designs-title">{t("designs.title")}</h2></div>
            <p className="section-subtitle">{t("designs.subtitle")}</p>
          </Reveal>
          <div className="design-experiences">
            {designs.map((item, index) => <Reveal key={item.mode} delay={index * .08}><DesignExperience {...item} index={index} t={t}/></Reveal>)}
          </div>
        </div>
        <WaveDivider kind="high" className="designs-wave"/>
      </section>

      <section className="categories-section section" id="gift-ideas" aria-labelledby="categories-title">
        <div className="container">
          <Reveal className="section-heading category-heading">
            <div><p className="eyebrow">{t("nav.ideas")}</p><h2 className="section-title" id="categories-title">{t("categories.title")}</h2></div>
            <p className="section-subtitle">{t("categories.subtitle")}</p>
          </Reveal>
          <div className="category-editorial-grid">
            {CATEGORIES.map((category, index) => (
              <Reveal key={category.id} delay={(index % 3) * .06}>
                <Link to={`/create?category=${category.id}`} className={`category-editorial category-editorial-${index + 1}`} style={{ "--category-accent": category.accent }}>
                  <span className="category-visual"><CategoryArtwork category={category.id}/></span>
                  <span className="category-count">{String(index + 1).padStart(2, "0")}</span>
                  <span className="category-label">{t(`cat.${category.id}`)}</span>
                  <span className="category-go" aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MemoryStory t={t}/>

      <section className="book-demo-section section" aria-labelledby="demo-title">
        <div className="container">
          <Reveal className="demo-heading">
            <p className="eyebrow">{t("book.chapter.welcome")}</p>
            <h2 className="section-title" id="demo-title">{t("home.demoTitle")}</h2>
            <p className="section-subtitle">{t("book.welcomeText", { category: t("cat.love") })}</p>
          </Reveal>
          <Reveal className="demo-book-frame" delay={.08}><BookDemonstration t={t} design={theme}/></Reveal>
          <Reveal className="demo-footnote"><span>✦</span>{t("book.chapter.questions")} <i>·</i> {t("book.chapter.message")} <i>·</i> {t("book.chapter.surprise")}<span>✦</span></Reveal>
        </div>
      </section>

      <QuestionStory t={t}/>

      <section className="journey-section section" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <Reveal className="section-heading journey-heading">
            <div><p className="eyebrow">{t("nav.how")}</p><h2 className="section-title" id="how-title">{t("how.title")}</h2></div>
            <p className="section-subtitle">{t("how.subtitle")}</p>
          </Reveal>
          <div className="journey-steps">
            <Reveal><HowStep number="01" icon="✎" title={t("how.step1.title")} desc={t("how.step1.desc")}/></Reveal>
            <Reveal delay={.08}><HowStep number="02" icon="↗" title={t("how.step2.title")} desc={t("how.step2.desc")}/></Reveal>
            <Reveal delay={.16}><HowStep number="03" icon="✦" title={t("how.step3.title")} desc={t("how.step3.desc")}/></Reveal>
          </div>
        </div>
      </section>

      <section className="bottom-cta section">
        <div className="bottom-cta-glow" aria-hidden="true"/>
        <Reveal className="container bottom-cta-inner">
          <p className="eyebrow">{t("brand.name")}</p>
          <h2 className="section-title">{t("brand.tagline")}</h2>
          <p className="section-subtitle">{t("hero.note")}</p>
          <Link to="/create" className="btn btn-primary bottom-cta-button">{t("hero.cta.create")} <span aria-hidden="true">↗</span></Link>
        </Reveal>
        <WaveDivider kind="twin" className="bottom-cta-wave"/>
      </section>
    </div>
  );
}
