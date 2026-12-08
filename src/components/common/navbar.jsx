import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiUsers, FiMenu, FiX } from "react-icons/fi";
import { useLang } from "./language";

const links = [
  { name: "Home", path: "/" },
  { name: "Campaigns", path: "/campaigns" },
  { name: "About", path: "/about" },
  { name: "Donor", path: "/donor" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const { lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed start-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled || open ? "bg-[#6f1030]/95 shadow-lg backdrop-blur" : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#b3204f] to-[#8e1540] text-white shadow-lg">
            <FiUsers size={22} />
          </span>
          <span className="text-lg sm:text-xl font-bold text-white">Qatar Charity</span>
        </Link>

        <nav className="hidden items-center gap-12 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className="text-[15px] font-medium text-white transition hover:text-white/70"
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link to="/login" className="px-4 py-2 text-[15px] font-medium text-white transition hover:text-white/70">
            Log in
          </Link>
          <Link
            to="/campaigns"
            className="rounded-lg bg-gradient-to-r from-[#a01b48] to-[#c0295a] px-4 py-2 text-[15px] font-medium text-white shadow-lg transition hover:brightness-110"
          >
            Donate Now
          </Link>
          <Link
            to="/dashboard"
            className="rounded-lg bg-gradient-to-r from-[#3fb950] to-[#7ed957] px-4 py-2 text-[15px] font-medium text-white shadow-lg transition hover:brightness-110"
          >
            Dashboard
          </Link>
          <button
            type="button"
            onClick={toggle}
            data-notranslate
            aria-label={lang === "ur" ? "Switch to English" : "اردو میں تبدیل کریں"}
            className="rounded-md border border-white/80 px-3 py-1 text-[15px] font-medium text-white transition hover:bg-white/10"
          >
            {lang === "ur" ? "EN" : "اردو"}
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 text-white lg:hidden"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <div
        className={`overflow-y-auto transition-all duration-300 lg:hidden ${
          open ? "max-h-[calc(100vh-80px)] border-t border-white/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-white hover:bg-white/10"
            >
              {link.name}
            </NavLink>
          ))}
          <Link to="/login" onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-base font-medium text-white hover:bg-white/10">
            Log in
          </Link>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link to="/campaigns" onClick={() => setOpen(false)} className="flex-1 rounded-lg bg-gradient-to-r from-[#a01b48] to-[#c0295a] px-5 py-3 text-center font-medium text-white">
              Donate Now
            </Link>
            <Link to="/dashboard" onClick={() => setOpen(false)} className="flex-1 rounded-lg bg-gradient-to-r from-[#3fb950] to-[#7ed957] px-5 py-3 text-center font-medium text-white">
              Dashboard
            </Link>
            <button
              type="button"
              onClick={toggle}
              data-notranslate
              aria-label={lang === "ur" ? "Switch to English" : "اردو میں تبدیل کریں"}
              className="rounded-md border border-white/80 px-4 py-3 font-medium text-white"
            >
              {lang === "ur" ? "EN" : "اردو"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;