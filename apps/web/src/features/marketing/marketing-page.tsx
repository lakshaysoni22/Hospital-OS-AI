import { AgentConstellation } from "./components/agent-constellation";
import { CallToAction } from "./components/call-to-action";
import { DigitalTwinPreview } from "./components/digital-twin-preview";
import { EnterpriseArchitecture } from "./components/enterprise-architecture";
import { FeatureGrid } from "./components/feature-grid";
import { Hero } from "./components/hero";
import { Navbar } from "./components/navbar";
import { ProductPhilosophy } from "./components/product-philosophy";
import { SiteFooter } from "./components/site-footer";

export function MarketingPage() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <Hero />
      <DigitalTwinPreview />
      <FeatureGrid />
      <AgentConstellation />
      <ProductPhilosophy />
      <EnterpriseArchitecture />
      <CallToAction />
      <SiteFooter />
    </main>
  );
}

