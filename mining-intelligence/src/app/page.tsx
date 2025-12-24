import { ContactSection } from "@/components/contact-section";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { InsightsGrid } from "@/components/insights-grid";
import { OptimizerPanel } from "@/components/optimizer-panel";
import { OperationsFeed } from "@/components/operations-feed";
import { PageFooter } from "@/components/page-footer";
import { SustainabilitySection } from "@/components/sustainability-section";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-transparent">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(77,175,255,0.18),transparent_65%)]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_bottom_left,rgba(144,255,220,0.14),transparent_70%)]" />
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-5 pb-16 pt-8 sm:px-8 lg:px-12">
        <Header />
        <main className="flex flex-col gap-10 pb-10">
          <Hero />
          <OptimizerPanel />
          <InsightsGrid />
          <OperationsFeed />
          <SustainabilitySection />
          <ContactSection />
        </main>
        <PageFooter />
      </div>
    </div>
  );
}
