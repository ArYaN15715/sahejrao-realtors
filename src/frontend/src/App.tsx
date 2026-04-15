import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { Layout } from "./components/Layout";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { AboutSection } from "./sections/AboutSection";
import { HeroSection } from "./sections/HeroSection";
import { InvestmentSection } from "./sections/InvestmentSection";
import { LeadFormSection } from "./sections/LeadFormSection";
import { PropertySection } from "./sections/PropertySection";
import { ServicesSection } from "./sections/ServicesSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { TrustStrip } from "./sections/TrustStrip";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <HeroSection />
        <TrustStrip />
        <PropertySection />
        <InvestmentSection />
        <AboutSection />
        <ServicesSection />
        <TestimonialsSection />
        <LeadFormSection />
      </Layout>
      <WhatsAppButton />
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}
