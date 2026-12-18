import { createPortal } from "react-dom";
import { origin, pages, pharmacy, servicesCollection, notFound, thankYou, servicePages } from "./seo/pages.js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "./components/ui/toaster.tsx";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import Services from "./pages/Services.tsx";
import Career from "./pages/Career.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
import Complaint from "./pages/Complaint.tsx";
import License from "./pages/PharmacyLicence.tsx";
import Team from "./pages/Team.tsx";
import ThankYou from "./pages/ThankYou.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";

import ServiceDetail from "./pages/ServiceDetail";

const queryClient = new QueryClient();

function RouteHead() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const indexable = Object.hasOwn(pages, path);
  const meta = indexable ? pages[path as keyof typeof pages] : path === "/thank-you" ? thankYou : notFound;
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      {indexable && <meta property="og:url" content={origin + path} />}
      {path === "/services" && createPortal(<script type="application/ld+json">{JSON.stringify(servicesCollection)}</script>, document.head)}
      {indexable && <link rel="canonical" href={origin + path} />}
      {(indexable || path === "/thank-you") && !Object.hasOwn(servicePages, path) && (
        <meta name="keywords" content="Olympic Park Community Pharmacy, pharmacy, prescription refill, Calgary pharmacy, medication review" />
      )}
      {createPortal(<script type="application/ld+json">{JSON.stringify(pharmacy)}</script>, document.head)}
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <RouteHead />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/prescription-transfer" element={<ServiceDetail page="TransferPage" />} />
          <Route path="/services/prescription-delivery" element={<ServiceDetail page="DeliveryPage" />} />
          <Route path="/services/travel-vaccines" element={<ServiceDetail page="TravelPage" />} />
          <Route path="/services/flu-shots" element={<ServiceDetail page="FluShotPage" />} />
          <Route path="/services/rsv-vaccine" element={<ServiceDetail page="RsvPage" />} />
          <Route path="/services/shingles-vaccine" element={<ServiceDetail page="ShinglesPage" />} />
          <Route path="/services/compounding" element={<ServiceDetail page="CompoundingPage" />} />
          <Route path="/services/blister-packs" element={<ServiceDetail page="BlisterPage" />} />
          <Route path="/careers" element={<Career />} />
          <Route path="/license" element={<License />} />
          <Route path="/complaint" element={<Complaint />} />
          <Route path="/team" element={<Team />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/thank-you" element={<ThankYou />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;