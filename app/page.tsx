import Header from "@/components/Header";
import HeroBento from "@/components/HeroBento";
import SupportingBento from "@/components/SupportingBento";
import TrustStrip from "@/components/TrustStrip";
import CategoryCards from "@/components/CategoryCards";
import ProductGrid from "@/components/ProductGrid";
import PromoBanner from "@/components/PromoBanner";
import FeaturedCollections from "@/components/FeaturedCollections";
import AIInputBox from "@/components/AIInputBox";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen" style={{ paddingTop: '180px' }}>
        <HeroBento />
        <SupportingBento />
        <TrustStrip />
        <CategoryCards />
        <ProductGrid />
        <PromoBanner />
        <FeaturedCollections />
        <AIInputBox />
        <Footer />
      </main>
    </>
  );
}
