import DonorHero from "../pages/donor/hero";
import Sponsorship from "../pages/donor/sponsorship";
import Payment from "../pages/donor/payment";
import ActiveCampaigns from "../pages/donor/active";
import DonationProcess from "../pages/donor/process";
import Videos from "../pages/donor/videos";
import WhyChooseUs from "../pages/donor/why";

export default function DonorPage() {
  return (
    <main>
      <DonorHero />
      <Sponsorship />
      <Payment />
      <ActiveCampaigns />
      <DonationProcess />
      <Videos />
      <WhyChooseUs />
    </main>
  );
}