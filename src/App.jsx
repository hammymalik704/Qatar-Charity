import { useEffect, useState } from "react";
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

const exitTime = 220;

export default function App() {
  const location = useLocation();
  const [displayed, setDisplayed] = useState(location);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (location === displayed) return undefined;
    if (location.pathname === displayed.pathname) {
      setDisplayed(location);
      return undefined;
    }
    setLeaving(true);
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      setDisplayed(location);
      setLeaving(false);
    }, exitTime);
    return () => clearTimeout(timer);
  }, [location, displayed]);

  const standalone = displayed.pathname === "/dashboard";

  return (
    <>
      <ScrollToTop location={displayed} />
      {!standalone && <Navbar />}
      <div key={displayed.pathname} className={leaving ? "page-leave" : "page-enter"}>
        <Routes location={displayed}>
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
      </div>
    </>
  );
}
