import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Layout from "./components/Layout.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const CreatePage = lazy(() => import("./pages/CreatePage.jsx"));
const GiftPage = lazy(() => import("./pages/GiftPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

export default function App() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const page = (content) => (
    <motion.div
      className="route-transition"
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 1 } : { opacity: 0, y: -7 }}
      transition={{ duration: reduce ? 0 : .24, ease: "easeOut" }}
    >
      <Suspense fallback={<div className="page-loading" aria-live="polite"/>}>{content}</Suspense>
    </motion.div>
  );

  return (
    <ErrorBoundary>
      <Layout>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={page(<HomePage />)} />
            <Route path="/create" element={page(<CreatePage />)} />
            <Route path="/gift/:id" element={page(<GiftPage />)} />
            <Route path="*" element={page(<NotFoundPage />)} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </ErrorBoundary>
  );
}
