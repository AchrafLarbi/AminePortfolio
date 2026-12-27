import { useEffect } from "react";
import AcceuilPage from "../components/AcceuilPage";
import FeedbackForm from "../components/FeedbackForm";
import Quote from "../components/Quote";
import Services from "../components/Services";
import WeddingOffers from "../components/WeddingOffers";
import Biographie from "../components/home/Biographie";
import PhotoLinks from "../components/home/PhotoLinks";
import PortfolioBand from "../components/home/PortfolioBand";
import Seances from "../components/home/Seances";

export default function LandingPage() {
  useEffect(() => {
    document.title = "Captured By Amine";
  }, []);

  return (
    <>
      <AcceuilPage />
      <PhotoLinks />
      <Services />
      <PortfolioBand />
      <Biographie />
      <Quote />
      <Seances />
      <WeddingOffers />
      <FeedbackForm />
    </>
  );
}
