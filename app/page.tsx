import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BenefitsSection, HeroSection, ProductsSection, QualitySection, StorySection } from "@/components/home-sections";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="min-h-screen bg-[#faf8f3] text-[#352719]">
        <HeroSection />
        <BenefitsSection />
        <ProductsSection />
        <QualitySection />
        <StorySection />
      </main>
      <SiteFooter />
    </>
  );
}
