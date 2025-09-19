import Cta from "@/components/cta";
import Faq from "@/components/faq";
import Features from "@/components/features";
import Footer from "@/components/footer";
import Hero from "@/components/hero"
import HowItWork from "@/components/howItWork";
import Testimonials from "@/components/testimonials";

export default function Home() {
  return (
    <div className="w-full">
      {/* <MainHeader/> */}
      <Hero/>
      <Features/>
      <HowItWork/>
      <Faq/>
      <Testimonials/>
      <Cta/>       
      <Footer/>
    </div>
  );
}
