import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../common/language";
import {
  FiHome,
  FiHeart,
  FiUsers,
  FiFileText,
  FiBarChart2,
  FiDatabase,
  FiSettings,
  FiBell,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { LuHeartHandshake } from "react-icons/lu";
import Reveal from "../common/reveal";
import Overview from "../pages/dashboard/overview";
import Donations from "../pages/dashboard/donations";
import Donors from "../pages/dashboard/donors";
import Charities from "../pages/dashboard/charities";
import Campaigns from "../pages/dashboard/campaigns";
import Authority from "../pages/dashboard/authority";
import Beneficiaries from "../pages/dashboard/beneficiaries";
import Reports from "../pages/dashboard/reports";
import Settings from "../pages/dashboard/settings";

const nav = [
  { name: "Overview", icon: FiHome },
  { name: "Donations", icon: FiHeart },
  { name: "Donors", icon: LuHeartHandshake },
  { name: "Charities", icon: FiUsers },
  { name: "Campaigns", icon: FiFileText },
  { name: "Authority", icon: FiBarChart2 },
  { name: "Beneficiaries", icon: FiDatabase },
  { name: "Reports", icon: FiFileText },
  { name: "Settings", icon: FiSettings },
];

const views = {
  Overview,
  Donations,
  Donors,
  Charities,
  Campaigns,
  Authority,
  Beneficiaries,
  Reports,
  Settings,
};

export default function DashboardPage() {
  const { lang, rtl, toggle } = useLang();
  const [active, setActive] = useState("Overview");
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(true);

  const View = views[active];

  const choose = (name) => {
    setActive(name);
    setOpen(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f3efec]">
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-black/40 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 start-0 z-40 w-[306px] overflow-y-auto bg-[#722f37] pb-8 ps-[22px] pe-6 pt-[27px] transition-transform duration-300 ${
          open ? "translate-x-0" : rtl ? "translate-x-full" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-bold leading-8 text-white transition duration-300 hover:text-white/80"
          >
            Dashboard
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="text-white transition duration-300 hover:rotate-90 lg:hidden"
          >
            <FiX className="size-6" />
          </button>
        </div>

        <nav className="mt-10 flex flex-col gap-4">
          {nav.map((item, index) => {
            const Icon = item.icon;
            const current = active === item.name;
            return (
              <Reveal key={item.name} animation="left" delay={index * 70}>
                <button
                  type="button"
                  onClick={() => choose(item.name)}
                  className={`flex h-12 w-full items-center gap-3 rounded-lg px-3 text-lg transition duration-300 ${
                    current
                      ? "bg-white text-[#722f37] shadow-md"
                      : "text-white/90 ltr:hover:translate-x-1 rtl:hover:-translate-x-1 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="size-5 shrink-0" />
                  <span>{item.name}</span>
                </button>
              </Reveal>
            );
          })}
        </nav>
      </aside>

      <div className="lg:ps-[306px]">
        <header className="sticky top-0 z-20 flex h-[70px] items-center justify-between bg-white px-4 shadow-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="text-[#4e3427] transition duration-300 hover:scale-110 hover:text-[#722f37] lg:hidden"
            >
              <FiMenu className="size-6" />
            </button>
            <h1 className="text-xl font-semibold text-[#4e3427]">Dashboard</h1>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={toggle}
              data-notranslate
              aria-label={lang === "ur" ? "Switch to English" : "اردو میں تبدیل کریں"}
              className="flex h-[29px] items-center justify-center rounded-lg border border-[#111827] px-2.5 text-base font-medium text-[#111827] transition duration-300 hover:bg-[#111827] hover:text-white"
            >
              {lang === "ur" ? "EN" : "اردو"}
            </button>
            <button
              type="button"
              onClick={() => setUnread(false)}
              aria-label="Notifications"
              className="relative text-[#722f37] transition duration-300 hover:scale-110 hover:text-[#8b1538]"
            >
              <FiBell className="size-[22px]" />
              <span
                className={`absolute -end-0.5 -top-1 size-2.5 rounded-full bg-red-500 transition-all duration-300 ${
                  unread ? "scale-100 opacity-100" : "scale-0 opacity-0"
                }`}
              />
            </button>
            <div className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#722f37] text-base font-bold text-white transition duration-300 hover:scale-110 hover:bg-[#8b1538] hover:shadow-lg">
              A
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6">
          {View ? (
            <View key={active} />
          ) : (
            <Reveal key={active} animation="zoom">
              <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-md">
                <h2 className="text-2xl font-semibold text-[#4e3427]">
                  {active}
                </h2>
                <p className="mt-2 text-base text-[#6b7280]">
                  This section is coming soon.
                </p>
              </div>
            </Reveal>
          )}
        </main>
      </div>
    </div>
  );
}