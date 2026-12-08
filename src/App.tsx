import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const CasesPage = lazy(() => import('./pages/CasesPage').then((m) => ({ default: m.CasesPage })));
const DesignProjectsPage = lazy(() => import('./pages/DesignProjectsPage').then((m) => ({ default: m.DesignProjectsPage })));
const PricingPage = lazy(() => import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })));
const HowWeWorkPage = lazy(() => import('./pages/HowWeWorkPage').then((m) => ({ default: m.HowWeWorkPage })));
const TechnologiesPage = lazy(() => import('./pages/TechnologiesPage').then((m) => ({ default: m.TechnologiesPage })));
const ExpertisePage = lazy(() => import('./pages/ExpertisePage').then((m) => ({ default: m.ExpertisePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Header />
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServicesPage />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/cases/:slug" element={<CasesPage />} />
            <Route path="/design-projects" element={<DesignProjectsPage />} />
            <Route path="/design-projects/:slug" element={<DesignProjectsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/how-we-work" element={<HowWeWorkPage />} />
            <Route path="/analytics" element={<HowWeWorkPage isAnalytics />} />
            <Route path="/technologies" element={<TechnologiesPage />} />
            <Route path="/technologies/:slug" element={<TechnologiesPage />} />
            <Route path="/expertise" element={<ExpertisePage />} />
            <Route path="/expertise/:slug" element={<ExpertisePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/offer" element={<LegalPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
