import Cta from "@/components/cta";
import Faq from "@/components/faq";
import Features from "@/components/features";
import Footer from "@/components/footer";
import Hero from "@/components/hero"
import HowItWork from "@/components/howItWork";
import MainHeader from "@/components/mainHeader";
import Testimonials from "@/components/testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      {/* <MainHeader/> */}
      <Hero/>
      <Features/>
      {/* 
      <HowItWork/>
      <Faq/>
      <Testimonials/>
      <Cta/>
      <Footer/> */}
    </div>
  );
}
