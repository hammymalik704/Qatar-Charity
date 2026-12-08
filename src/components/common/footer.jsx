import { useState } from "react";
import { Link } from "react-router-dom";
import { LuUsersRound } from "react-icons/lu";
import Reveal from "./reveal";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Campaigns", path: "/campaigns" },
  { name: "Donor", path: "/donor" },
  { name: "Contact", path: "/contact" },
];

const resources = [
  { name: "FAQ", path: "/faq" },
  { name: "Blog & News", path: "/blog" },
  { name: "Documentation", path: "/docs" },
  { name: "Support Center", path: "/support" },
  { name: "Community", path: "/community" },
];

const policies = [
  { name: "Privacy Policy", path: "/privacy" },
  { name: "Terms of Service", path: "/terms" },
  { name: "Cookie Policy", path: "/cookies" },
];

const linkClass =
  "inline-block text-[17px] leading-7 text-[#cbd5e1] transition-all duration-300 ltr:hover:translate-x-1 rtl:hover:-translate-x-1 hover:text-white";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setEmail("");
    setSent(true);
  };

  return (
    <footer className="overflow-x-clip bg-gradient-to-b from-[#111827] to-[#1e293b] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal animation="up">
            <Link to="/" className="group flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#8b1538] to-[#b82e5d] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                <LuUsersRound size={26} />
              </span>
              <span className="text-2xl font-bold">Qatar Charity</span>
            </Link>
            <p className="mt-6 max-w-[290px] text-base leading-relaxed text-[#cbd5e1]">
              Connecting generosity with need through transparency and technology. Making charitable giving more impactful in Qatar and beyond.
            </p>
          </Reveal>

          <Reveal animation="up" delay={120}>
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="mt-5 space-y-2">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal animation="up" delay={240}>
            <h4 className="text-lg font-semibold">Resources</h4>
            <ul className="mt-5 space-y-2">
              {resources.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal animation="up" delay={360}>
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="mt-6 space-y-4 text-[17px] leading-6 text-[#cbd5e1]">
              <p>
                Doha, Qatar
                <br />
                West Bay, Diplomatic Area
              </p>
              <p>
                <a href="tel:+97444944444" className="transition-colors duration-300 hover:text-white">
                  +974 4494 4444
                </a>
              </p>
              <p>
                <a href="mailto:info@qcharity.org" className="transition-colors duration-300 hover:text-white">
                  info@qcharity.org
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 pb-8 pt-12">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-0">
            <Reveal animation="right">
              <h3 className="text-xl font-semibold">Stay Updated with Our Initiatives</h3>
              <p className="mt-4 max-w-md text-base leading-6 text-[#9ca3af]">
                Subscribe to our newsletter to receive updates on our campaigns, impact stories, and ways to help.
              </p>
            </Reveal>

            <Reveal animation="left" delay={150}>
              <form onSubmit={submit} className="flex w-full flex-col gap-4 py-1 sm:flex-row sm:py-0">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSent(false);
                  }}
                  placeholder="Your email address"
                  className="h-[54px] w-full shrink-0 rounded-xl border border-white/10 bg-[#384357] px-6 py-3 text-[17px] text-white transition-all duration-300 placeholder:text-[#9ca3af] focus:border-[#b82e5d] focus:outline-none focus:ring-2 focus:ring-[#b82e5d]/30 sm:h-[50px] sm:flex-1 sm:px-5 sm:py-0"
                />
                <button
                  type="submit"
                  className="h-[54px] w-full shrink-0 rounded-xl bg-gradient-to-r from-[#8b1538] to-[#b82e5d] px-6 text-[17px] font-semibold text-white shadow-lg shadow-[#8b1538]/30 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:h-[50px] sm:w-auto"
                >
                  Subscribe
                </button>
              </form>
              {sent && <p className="mt-3 text-sm text-[#86efac]">Thank you for subscribing.</p>}
            </Reveal>
          </div>

          <Reveal animation="fade" className="mt-16 flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-[15px] text-[#9ca3af]">
              © {new Date().getFullYear()} Qatar Charity Platform. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {policies.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-[15px] text-[#9ca3af] transition-colors duration-300 hover:text-white"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
};

export default Footer;