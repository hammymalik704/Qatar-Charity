import DonorHero from "../pages/donor/hero";
import Sponsorship from "../pages/donor/sponsorship";
import Payment from "../pages/donor/payment";
import ActiveCampaigns from "../pages/donor/active";

export default function DonorPage() {
  return (
    <main>
      <DonorHero />
      <Sponsorship />
      <Payment />
      <ActiveCampaigns />
    </main>
  );
}