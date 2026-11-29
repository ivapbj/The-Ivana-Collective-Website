import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import ProjectModal from "./components/ProjectModal";
import BlogModal from "./components/BlogModal";
import PageBackground from "./components/PageBackground";

// Pages
import Home from "./pages/Home";
import ServicesOverview from "./pages/ServicesOverview";
import WebDesign from "./pages/WebDesign";
import SeoService from "./pages/SeoService";
import ContentGrowth from "./pages/ContentGrowth";
import SocialMediaPage from "./pages/SocialMediaPage";
import WorkPage from "./pages/WorkPage";
import PricingPage from "./pages/PricingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ConciseHome from "./pages/ConciseHome";
import WebsiteGeneratorPage from "./pages/WebsiteGeneratorPage";
import WebsiteCheckPage from "./pages/WebsiteCheckPage";
import NotFoundPage from "./pages/NotFoundPage";
import IndustrySolutionsPage from "./pages/IndustrySolutionsPage";
import OngoingServicesPage from "./pages/OngoingServicesPage";
import SystemsServicesPage from "./pages/SystemsServicesPage";
import CommerceWellnessPage from "./pages/CommerceWellnessPage";
import RegionalServicePage from "./pages/RegionalServicePage";
import LocalIntentPage from "./pages/LocalIntentPage";
import TownWebDesignPage from "./pages/TownWebDesignPage";
import WordPressComparisonGuide from "./pages/WordPressComparisonGuide";
import CaseStudyPage from "./pages/CaseStudyPage";

// Navigation
import { NavigationProvider, useNavigation } from "./context/NavigationContext";
import { Project, InsightArticle } from "./types";

function AppContent() {
  const { currentPath, navigate } = useNavigation();

  // Modal states
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingBusinessName, setBookingBusinessName] = useState("");
  const [bookingWebsiteUrl, setBookingWebsiteUrl] = useState("");

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  // Growth System active stage
  const [activeStageId, setActiveStageId] = useState<string>("found");

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactBusiness, setContactBusiness] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState<string | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Cookie Consent banner state
  const [showCookieConsent, setShowCookieConsent] = useState(true);

  // Active highlighted key on the keyboard
  const [activeKey, setActiveKey] = useState<string>("ivana-collective");

  // Callback when user clicks on a keycap
  const handleKeycapClick = (target: string) => {
    setActiveKey(target);

    switch (target) {
      case "ivana-collective":
        navigate("/");
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      case "web-design":
        navigate("/services/web-design");
        break;
      case "seo":
      case "seo-visibility":
      case "ai-search":
        navigate("/services/seo");
        break;
      case "social-media":
        navigate("/services/social-media");
        break;
      case "content-growth":
        navigate("/services/content-growth");
        break;
      case "strategy":
      case "build":
      case "optimize":
        navigate("/services");
        break;
      case "pricing":
        navigate("/pricing");
        break;
      case "grow":
        navigate("/pricing");
        break;
      case "arrow-cta":
        window.open("https://calendar.app.google/KYrg1R1surXjfRbn7", "_blank");
        break;
      default:
        console.log(`Key ${target} clicked.`);
        break;
    }
  };

  // Open booking calendar in new tab or with prefilled data
  const handleScheduleWithAuditData = (business: string, webUrl: string) => {
    window.open("https://calendar.app.google/KYrg1R1surXjfRbn7", "_blank");
  };

  // Open Google booking calendar directly in a new tab
  const handleScheduleGeneral = () => {
    window.open("https://calendar.app.google/KYrg1R1surXjfRbn7", "_blank");
  };

  // Contact form handler
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) {
      setContactError("Please complete all required fields (Name, Email, Message).");
      return;
    }

    setContactLoading(true);
    setContactError(null);
    setContactSuccess(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          businessName: contactBusiness,
          message: contactMessage
        })
      });

      if (!res.ok) {
        throw new Error("Failed to dispatch email submission. Please check connection.");
      }

      let data: any = {};
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      }
      setContactSuccess(data.message || "Thank you! Your message has been received.");
      setContactName("");
      setContactEmail("");
      setContactBusiness("");
      setContactMessage("");
    } catch (err: any) {
      setContactError(err.message || "An unexpected error occurred.");
    } finally {
      setContactLoading(false);
    }
  };

  // Newsletter handler
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setNewsletterEmail("");
    setTimeout(() => setNewsletterSuccess(false), 5000);
  };

  return (
    <div className="relative isolate z-[1] min-h-screen selection:bg-[#B9D8CE]/20 selection:text-[#F4F5F1] text-[#F4F5F1]">
      <PageBackground path={currentPath} />
      {/* Fine grain layout overlay */}
      <div className="fine-grain-overlay" />

      {/* Sticky Top Header */}
      <Header onScheduleCall={handleScheduleGeneral} />

      {/* Conditional router screen */}
      <main className="min-h-screen route-content"><div className="route-content__page">
        {(() => {
          switch (currentPath) {
            case "/":
              return <ConciseHome onScheduleCall={handleScheduleGeneral} />;
            case "/website-generator":
              return <WebsiteGeneratorPage onScheduleCall={handleScheduleGeneral} />;
            case "/website-check":
              return <WebsiteCheckPage />;
            case "/services":
              return <ServicesOverview onScheduleCall={handleScheduleGeneral} />;
            case "/services/web-design":
              return <WebDesign onScheduleCall={handleScheduleGeneral} />;
            case "/services/seo":
              return <SeoService onScheduleCall={handleScheduleGeneral} />;
            case "/services/content-growth":
              return <ContentGrowth onScheduleCall={handleScheduleGeneral} />;
            case "/services/social-media":
              return <SocialMediaPage onScheduleCall={handleScheduleGeneral} />;
            case "/services/website-redesign":
              return <OngoingServicesPage offering="website-redesign" onScheduleCall={handleScheduleGeneral} />;
            case "/services/website-maintenance":
              return <OngoingServicesPage offering="website-maintenance" onScheduleCall={handleScheduleGeneral} />;
            case "/services/custom-business-systems":
              return <SystemsServicesPage offering="custom-business-systems" onScheduleCall={handleScheduleGeneral} />;
            case "/services/business-automation":
              return <SystemsServicesPage offering="business-automation" onScheduleCall={handleScheduleGeneral} />;
            case "/services/wordpress-development":
              return <CommerceWellnessPage topic="wordpress-development" onScheduleCall={handleScheduleGeneral} />;
            case "/services/woocommerce-development":
              return <CommerceWellnessPage topic="woocommerce-development" onScheduleCall={handleScheduleGeneral} />;
            case "/services/ecommerce-websites":
              return <CommerceWellnessPage topic="ecommerce-websites" onScheduleCall={handleScheduleGeneral} />;
            case "/industries/beauty-wellness":
              return <CommerceWellnessPage topic="beauty-wellness-websites" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/massachusetts":
              return <RegionalServicePage region="massachusetts" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/connecticut":
              return <RegionalServicePage region="connecticut" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/new-england":
              return <RegionalServicePage region="new-england" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/springfield-ma-web-design":
              return <LocalIntentPage focus="springfield-web-design" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/western-ma-wordpress-developer":
              return <LocalIntentPage focus="western-ma-wordpress" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/wilbraham-ma-web-design":
              return <TownWebDesignPage town="wilbraham" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/east-longmeadow-ma-web-design":
              return <TownWebDesignPage town="east-longmeadow" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/longmeadow-ma-web-design":
              return <TownWebDesignPage town="longmeadow" onScheduleCall={handleScheduleGeneral} />;
            case "/locations/enfield-ct-web-design":
              return <TownWebDesignPage town="enfield" onScheduleCall={handleScheduleGeneral} />;
            case "/guides/wordpress-vs-custom-website":
              return <WordPressComparisonGuide onScheduleCall={handleScheduleGeneral} />;
            case "/industries/property-management":
              return <IndustrySolutionsPage industry="property-management" onScheduleCall={handleScheduleGeneral} />;
            case "/industries/auction-platforms":
              return <IndustrySolutionsPage industry="auction-platforms" onScheduleCall={handleScheduleGeneral} />;
            case "/work":
            case "/portfolio":
              return (
                <WorkPage
                  onSelectProject={setSelectedProject}
                  onScheduleCall={handleScheduleGeneral}
                />
              );
            case "/pricing":
            case "/method":
              return <PricingPage onScheduleCall={handleScheduleGeneral} />;
            case "/about":
              return <AboutPage onScheduleCall={handleScheduleGeneral} />;
            case "/contact":
              return (
                <ContactPage
                  contactName={contactName}
                  setContactName={setContactName}
                  contactEmail={contactEmail}
                  setContactEmail={setContactEmail}
                  contactBusiness={contactBusiness}
                  setContactBusiness={setContactBusiness}
                  contactMessage={contactMessage}
                  setContactMessage={setContactMessage}
                  contactLoading={contactLoading}
                  contactSuccess={contactSuccess}
                  setContactSuccess={setContactSuccess}
                  contactError={contactError}
                  onContactSubmit={handleContactSubmit}
                />
              );
            case "/case-studies/rebar-and-rose":
              return <CaseStudyPage slug="rebar-and-rose" onScheduleCall={handleScheduleGeneral} />;
            case "/case-studies/laboy-properties":
              return <CaseStudyPage slug="laboy-properties" onScheduleCall={handleScheduleGeneral} />;
            case "/case-studies/llanos-electrolysis":
              return <CaseStudyPage slug="llanos-electrolysis" onScheduleCall={handleScheduleGeneral} />;
            case "/case-studies/foreclosurebuyhomes":
              return <CaseStudyPage slug="foreclosurebuyhomes" onScheduleCall={handleScheduleGeneral} />;
            default:
              return <NotFoundPage />;
          }
        })()}
      </div></main>

      {/* Footer component */}
      <Footer onScheduleCall={handleScheduleGeneral} />

      {/* Modals & Overlays */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)}
        prefillBusinessName={bookingBusinessName}
        prefillWebsiteUrl={bookingWebsiteUrl}
      />

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      <BlogModal 
        article={selectedArticle} 
        onClose={() => setSelectedArticle(null)} 
      />

      {/* Cookie Consent banner (high fidelity compliance detail) */}
      {showCookieConsent && (
        <div 
          id="cookie-consent-bar"
          className="
            fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-[80] 
            bg-[#0D2623] border border-white/10 rounded-2xl p-3 sm:p-4 shadow-2xl flex items-center gap-3 text-left
            animate-in slide-in-from-bottom-8 duration-500
          "
        >
          <div className="space-y-1">
            <h5 className="font-mono text-[9px] tracking-wider text-[#7CA99B] uppercase font-bold">DIGITAL PRIVACY MARKUP</h5>
            <p className="text-[11px] text-[#B8C6C1] leading-relaxed">
              We leverage cookies to benchmark custom SEO strategies and compile organic interface audits securely.
            </p>
          </div>
          <div className="flex shrink-0 justify-end">
            <button 
              onClick={() => setShowCookieConsent(false)}
              className="min-h-11 px-3 rounded bg-[#F4F5F1] text-[#061C1A] hover:bg-[#B9D8CE] font-mono text-[9px] uppercase tracking-wider font-semibold cursor-pointer transition-colors"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App({ initialPath = "/" }: { initialPath?: string }) {
  return (
    <NavigationProvider initialPath={initialPath}>
      <AppContent />
    </NavigationProvider>
  );
}
