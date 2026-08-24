import { HomeHero } from "@/components/sections/HomeHero";
import { TrustBar } from "@/components/sections/TrustBar";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { ContentGuide } from "@/components/sections/ContentGuide";
import { BrandProof } from "@/components/sections/BrandProof";
import { BrandStory } from "@/components/sections/BrandStory";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustBar />
      <CategoryGrid />
      <FeaturedProducts />
      <ContentGuide />
      <BrandProof />
      <BrandStory />
      <Newsletter />
    </>
  );
}
