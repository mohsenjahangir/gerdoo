import { BenefitsSection, HeroSection, ProductsSection, QualitySection, SiteFooter, SiteHeader, StorySection } from "@/components/home-sections";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf8f3] text-[#352719]">
      <SiteHeader />
      <HeroSection />
      <BenefitsSection />
      <ProductsSection />
      <QualitySection />
      <StorySection />
      <SiteFooter />
    </main>
  );
}
