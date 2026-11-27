import StorefrontShell from "@/components/StorefrontShell";
import HeroBanner from "@/components/home/HeroBanner";
import CategoriesSection from "@/components/home/CategoriesSection";
import BestSellersSection from "@/components/home/BestSellersSection";
import FeaturesBanner from "@/components/home/FeaturesBanner";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <StorefrontShell>
      <HeroBanner />
      <CategoriesSection />
      <BestSellersSection />
      <FeaturesBanner />
      <NewsletterSection />
    </StorefrontShell>
  );
}
