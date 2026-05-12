import AmbientCode from "@/components/AmbientCode";
import Hero from "@/components/Hero";
import QuemSou from "@/components/QuemSou";
import Modules from "@/components/Modules";
import Bonus from "@/components/Bonus";
import Depoimentos from "@/components/Depoimentos";
import Pricing from "@/components/Pricing";
import Garantia from "@/components/Garantia";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AmbientCode />
      <Hero />
      <QuemSou />
      <Modules />
      <Bonus />
      <Depoimentos />
      <Pricing />
      <Garantia />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}
