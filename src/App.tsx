import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ResumeBuilder from "./pages/ResumeBuilder";
import PortfolioCreator from "./pages/PortfolioCreator";
import Templates from "./pages/Templates";
import MyResumes from "./pages/MyResumes";
import MyPortfolios from "./pages/MyPortfolios";
import SmartEditor from "./pages/SmartEditor";
import MyCollection from "./pages/MyCollection";
import Account from "./pages/Account";
import Settings from "./pages/Settings";
import { ThemeProvider } from "./components/ThemeProvider";
import { AuthProvider } from "./contexts/AuthContext";
import Auth from "./pages/Auth";
import ProtectedRoute from "./components/ProtectedRoute";
import BlogPost from "./pages/BlogPost";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const AppRoutes = () => (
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

const App = () => {
  useEffect(() => {
    // Apply settings from localStorage on load
    const root = window.document.documentElement;

    const font = localStorage.getItem('app-font') || 'inter';
    root.classList.add(`font-${font}`);

    const colorTheme = localStorage.getItem('app-color-theme') || 'violet';
    root.classList.add(`theme-${colorTheme}`);

    const fontSize = localStorage.getItem('app-font-size') || '2';
    const sizes = ['text-sm', 'text-base', 'text-lg', 'text-xl'];
    root.classList.add(sizes[parseInt(fontSize) - 1]);

    if (localStorage.getItem('app-high-contrast') === 'true') {
      root.classList.add('high-contrast');
    }
    if (localStorage.getItem('app-reduce-motion') === 'true') {
      root.classList.add('reduce-motion');
    }
    if (localStorage.getItem('app-screen-reader-mode') === 'true') {
      root.classList.add('sr-mode');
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
              <Routes>
                <Route path="/auth" element={<Auth />} />
                <Route path="/*" element={<AppRoutes />} />
              </Routes>
            </AuthProvider>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
