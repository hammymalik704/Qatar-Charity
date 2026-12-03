import { Routes, Route } from "react-router-dom";
import Navbar from "./components/common/navbar";
import Footer from "./components/common/footer";
import ScrollToTop from "./components/common/scrolltotop";
import Home from "./components/mainpages/home";
import CampaignsPage from "./components/mainpages/campaigns";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campaigns" element={<CampaignsPage />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;