import { Routes, Route, useLocation } from "react-router-dom";
import ScrollToTop from "./components/common/scrolltotop";
import Navbar from "./components/common/navbar";
import Footer from "./components/common/footer";
import Home from "./components/mainpages/home";
import CampaignsPage from "./components/mainpages/campaigns";
import AboutPage from "./components/mainpages/about";
import DonorPage from "./components/mainpages/donor";
import ContactPage from "./components/mainpages/contact";
import LoginPage from "./components/mainpages/login";
import SignupPage from "./components/mainpages/signup";
import DashboardPage from "./components/mainpages/dashboard";
import ComingSoonPage from "./components/mainpages/comingsoon";

export default function App() {
  const { pathname } = useLocation();
  const standalone = pathname === "/dashboard";

  return (
    <>
      <ScrollToTop />
      {!standalone && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campaigns" element={<CampaignsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/donor" element={<DonorPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="*" element={<ComingSoonPage />} />
      </Routes>
      {!standalone && <Footer />}
    </>
  );
}