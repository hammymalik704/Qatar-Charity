import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/common/scrolltotop";
import Navbar from "./components/common/navbar";
import Footer from "./components/common/footer";
import Home from "./components/mainpages/home";
import CampaignsPage from "./components/mainpages/campaigns";
import AboutPage from "./components/mainpages/about";
import DonorPage from "./components/mainpages/donor";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campaigns" element={<CampaignsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/donor" element={<DonorPage />} />
      </Routes>
      <Footer />
    </>
  );
}