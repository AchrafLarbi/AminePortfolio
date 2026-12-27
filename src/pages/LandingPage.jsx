import { useEffect } from "react";
import AcceuilPage from "../components/AcceuilPage";
import Avis from "../components/Avis";
import FeedbackForm from "../components/FeedbackForm";
import Quote from "../components/Quote";
import Services from "../components/Services";
import WeddingOffers from "../components/WeddingOffers";
import Biographie from "../components/home/Biographie";
import PhotoLinks from "../components/home/PhotoLinks";
import PortfolioBand from "../components/home/PortfolioBand";
import Seances from "../components/home/Seances";
import { avis } from "../data/avis";
import { seo } from "../data/seo";

export default function LandingPage() {
  useEffect(() => {
    document.title = seo.home.title;
  }, []);

  return (
    <>
      <AcceuilPage />
      <PhotoLinks />
      <Services />
      <PortfolioBand />
      <Biographie />
      {avis.length > 0 ? <Avis /> : <Quote />}
      <Seances />
      <WeddingOffers />
      <FeedbackForm />
    </>
  );
}
