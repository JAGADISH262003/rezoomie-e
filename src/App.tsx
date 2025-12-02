import React, { Suspense, useLayoutEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import { ThemeProvider } from "./components/ThemeProvider";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

/**
 * Lazy-loaded pages to reduce initial bundle weight (code-splitting).
 */
const Home = React.lazy(() => import("./pages/Home"));
const ResumeBuilder = React.lazy(() => import("./pages/ResumeBuilder"));
const PortfolioCreator = React.lazy(() => import("./pages/PortfolioCreator"));
const Templates = React.lazy(() => import("./pages/Templates"));
const MyResumes = React.lazy(() => import("./pages/MyResumes"));
const MyPortfolios = React.lazy(() => import("./pages/MyPortfolios"));
const SmartEditor = React.lazy(() => import("./pages/SmartEditor"));
const MyCollection = React.lazy(() => import("./pages/MyCollection"));
const Account = React.lazy(() => import("./pages/Account"));
const Settings = React.lazy(() => import("./pages/Settings"));
const Auth = React.lazy(() => import("./pages/Auth"));
const BlogPost = React.lazy(() => import("./pages/BlogPost"));
const About = React.lazy(() => import("./pages/About"));
const PrivacyPolicy = React.lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = React.lazy(() => import("./pages/TermsOfService"));
const Contact = React.lazy(() => import("./pages/Contact"));

/**
 * QueryClient is module-scoped so it won't be recreated on every render.
 * Conservative defaults reduce unnecessary network/CPU work.
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2,        // 2 minutes
      cacheTime: 1000 * 60 * 10,       // 10 minutes
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: 1,
    },
    mutations: {
      retry: false,
    },
  },
});

const AppRoutes = React.memo(function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/contact" element={<Contact />} />

        <Route element={<ProtectedRoute />}> 
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/portfolio-creator" element={<PortfolioCreator />} />
          <Route path="/my-resumes" element={<MyResumes />} />
          <Route path="/my-portfolios" element={<MyPortfolios />} />
          <Route path="/editor" element={<SmartEditor />} />
          <Route path="/collection" element={<MyCollection />} />
          <Route path="/account" element={<Account />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
});

/**
 * Apply saved UI settings before paint to avoid flicker.
 * useLayoutEffect batches DOM reads/writes and reads localStorage only once.
 */
const App: React.FC = () => {
  useLayoutEffect(() => {
    try {
      const root = document.documentElement;

      // Read values once, sanitize and bound-check.
      const font = (localStorage.getItem("app-font") || "system").trim();
      const colorTheme = (localStorage.getItem("app-color-theme") || "violet").trim();
      const fontSizeRaw = localStorage.getItem("app-font-size") || "2";
      const fontSize = Math.max(1, Math.min(4, parseInt(fontSizeRaw, 10) || 2));
      const highContrast = localStorage.getItem("app-high-contrast") === "true";
      const reduceMotion = localStorage.getItem("app-reduce-motion") === "true";
      const srMode = localStorage.getItem("app-screen-reader-mode") === "true";

      const sizes = ["text-sm", "text-base", "text-lg", "text-xl"];
      const classesToAdd: string[] = [
        `font-${font}`,
        `theme-${colorTheme}`,
        sizes[fontSize - 1],
      ];
      if (highContrast) classesToAdd.push("high-contrast");
      if (reduceMotion) classesToAdd.push("reduce-motion");
      if (srMode) classesToAdd.push("sr-mode");

      // Remove stale classes matching our patterns quickly.
      const removePatterns = [/^font-/, /^theme-/, /^text-(sm|base|lg|xl)$/, /^high-contrast$/, /^reduce-motion$/, /^sr-mode$/];
      root.classList.forEach((c) => {
        for (const re of removePatterns) {
          if (re.test(c)) { root.classList.remove(c); break; }
        }
      });

      if (classesToAdd.length) root.classList.add(...classesToAdd);
    } catch (e) {
      if (process.env.NODE_ENV === "development") console.warn("Failed to apply app settings", e);
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AuthProvider>
              <Suspense fallback={<div aria-live="polite">Loading…</div>}>
                <AppRoutes />
              </Suspense>
            </AuthProvider>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
