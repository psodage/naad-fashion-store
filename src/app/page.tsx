import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { TrustStrip } from "@/components/home/trust-strip";
import { ShopByCategory } from "@/components/home/shop-by-category";
import { TrendingProducts } from "@/components/home/trending-products";
import { NewArrivals } from "@/components/home/new-arrivals";
import { FlashSale } from "@/components/home/flash-sale";
import { BestSellers } from "@/components/home/best-sellers";
import { WhyShop } from "@/components/home/why-shop";
import { PromoBanner } from "@/components/home/promo-banner";
import { CustomerReviews } from "@/components/home/customer-reviews";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <HeroSection />
        <TrustStrip />
        <ShopByCategory />
        <TrendingProducts />
        <NewArrivals />
        <FlashSale />
        <BestSellers />
        <WhyShop />
        <PromoBanner />
        <CustomerReviews />
        <InstagramGallery />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
