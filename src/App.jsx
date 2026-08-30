import { lazy, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import { useBootstrapFirestore } from "./hooks/useBootstrapFirestore";

const Home = lazy(() => import("./pages/Home"));
const Checklist = lazy(() => import("./pages/Checklist"));
const Profile = lazy(() => import("./pages/Profile"));
const Blog = lazy(() => import("./pages/Blog"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Timeline = lazy(() => import("./pages/Timeline"));
const Focus = lazy(() => import("./pages/Focus"));

function AppRoutes() {
  const location = useLocation();
  const { loading: bootstrapLoading, error: bootstrapError } = useBootstrapFirestore();

  return (
    <div className="min-h-screen text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="ambient-orb orb-one" />
        <div className="ambient-orb orb-two" />
        <div className="ambient-orb orb-three" />
        <div className="cosmic-grid absolute inset-0 opacity-50" />
      </div>

      <div className="relative mx-auto max-w-450 px-4 py-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6">
          <Sidebar />

          <main className="glass-panel relative min-h-[calc(100vh-2rem)] overflow-hidden rounded-4xl p-4 sm:p-6 lg:p-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_70%)]" />
            {bootstrapLoading ? (
              <div className="mb-4 inline-flex rounded-full border border-cyan-200/15 bg-cyan-300/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-cyan-100">
                Syncing Firestore schema
              </div>
            ) : null}
            {bootstrapError ? (
              <div className="mb-4 rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                Firestore bootstrap error: {bootstrapError}
              </div>
            ) : null}

            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative"
              >
                <Suspense
                  fallback={
                    <div className="flex min-h-[60vh] items-center justify-center">
                      <div className="rounded-3xl border border-white/10 bg-black/20 px-6 py-4 text-sm uppercase tracking-[0.35em] text-cyan-100">
                        Loading module
                      </div>
                    </div>
                  }
                >
                  <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/checklist" element={<Checklist />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/timeline" element={<Timeline />} />
                    <Route path="/focus" element={<Focus />} />
                  </Routes>
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;

