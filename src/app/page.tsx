import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import TopicRows from "@/components/TopicRows";
import FeatureBands from "@/components/FeatureBands";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import ClosingCta from "@/components/ClosingCta";
import SiteFooter from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <TopicRows />
        <FeatureBands />
        <Testimonials />
        <Faq />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
