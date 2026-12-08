import { useState } from "react";
import { Link } from "react-router-dom";
import { FiHelpCircle, FiChevronDown } from "react-icons/fi";
import Reveal from "../../common/reveal";

const tabs = [
  { id: "general", label: "General Questions", icon: "📋" },
  { id: "donors", label: "For Donors", icon: "🤲" },
  { id: "charities", label: "For Charities", icon: "🏛️" },
  { id: "support", label: "Technical Support", icon: "🔧" },
];

const faqs = {
  general: [
    {
      q: "What is the Qatar Charity Platform?",
      a: "The Qatar Charity Platform is a comprehensive digital system for managing, monitoring, and regulating charitable donations and campaigns in Qatar. It integrates with the Sandi platform to ensure transparency, compliance, and efficient distribution of aid.",
    },
    {
      q: "How does the platform ensure transparency?",
      a: "Every donation and expenditure is recorded with blockchain technology, so donors and RACA can follow funds in real time from the donor to the beneficiary.",
    },
    {
      q: "Is my personal information secure?",
      a: "Yes. We use strong encryption and strict access controls, and we follow Qatar's data protection regulations to keep your information safe.",
    },
    {
      q: "What languages are supported?",
      a: "The platform is available in both Arabic and English on the web and on mobile.",
    },
  ],
  donors: [
    {
      q: "How do I make a donation?",
      a: "Choose a verified campaign, enter your amount, and pay by card, bank transfer, QR code, or digital wallet. You receive an instant confirmation.",
    },
    {
      q: "Can I track where my donation goes?",
      a: "Yes. You receive real-time updates on how your donation is being used, along with impact reports from the charity.",
    },
    {
      q: "Are my donations tax-deductible?",
      a: "Donations to RACA-approved charities are tax-deductible in Qatar, and receipts are available in your donor account.",
    },
    {
      q: "How do I know a charity is legitimate?",
      a: "Every charity on the platform is approved and monitored by RACA, and its licenses and legal documents are verified before it can run campaigns.",
    },
  ],
  charities: [
    {
      q: "How do I register my charity?",
      a: "Create an account, submit your organization details and legal documents, and RACA will review your application.",
    },
    {
      q: "Which documents are required?",
      a: "You will need your official license, registration documents, and other legal papers requested during verification.",
    },
    {
      q: "How do I manage my campaigns?",
      a: "Use your dashboard to create campaigns, set goals, track donations, and post updates with photos, videos, and beneficiary stories.",
    },
    {
      q: "How does Sandi integration help my charity?",
      a: "Sandi integration syncs beneficiary data so aid is coordinated across organizations and duplicate assistance is prevented.",
    },
  ],
  support: [
    {
      q: "I forgot my password. What should I do?",
      a: "Use the forgot password link on the login page and follow the instructions sent to your registered email.",
    },
    {
      q: "Which browsers and devices are supported?",
      a: "The platform works on all modern browsers and is available as a mobile app for easy access on the go.",
    },
    {
      q: "My payment failed. What can I do?",
      a: "Check your payment details and try again, or use another payment method. If you were charged, contact our support team.",
    },
    {
      q: "How can I contact technical support?",
      a: "Use the Contact page to reach our support team. We will get back to you as soon as possible.",
    },
  ],
};

const Faq = () => {
  const [tab, setTab] = useState("general");
  const [openIndex, setOpenIndex] = useState(0);

  const changeTab = (id) => {
    setTab(id);
    setOpenIndex(0);
  };

  const toggle = (index) => setOpenIndex(openIndex === index ? -1 : index);

  return (
    <section id="faq" className="scroll-mt-20 overflow-x-clip bg-white px-4 pb-16 pt-24">
      <div className="mx-auto w-full max-w-[1600px] text-center">
        <Reveal animation="zoom" className="flex justify-center">
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gradient-to-br from-[#8b1538] to-[#b52d5c] text-white shadow-xl shadow-[#8b1538]/30 transition-transform duration-300 hover:scale-110">
            <FiHelpCircle size={34} />
          </div>
        </Reveal>

        <Reveal animation="up" delay={100}>
          <h2 className="mt-6 text-3xl font-bold text-[#111827] sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
        </Reveal>

        <Reveal animation="up" delay={200}>
          <p className="mx-auto mt-2 max-w-3xl text-base leading-relaxed text-[#4b5563] sm:text-xl">
            Find answers to common questions about Qatar's premier charity management platform
          </p>
        </Reveal>

        <Reveal animation="up" delay={250} className="mt-16">
          <div className="flex flex-wrap justify-center gap-4">
            {tabs.map((item) => (
              <button
                key={item.id}
                onClick={() => changeTab(item.id)}
                className={`flex items-center gap-3 rounded-2xl px-6 py-[18px] text-base font-semibold transition-all duration-300 sm:text-[17px] ${
                  tab === item.id
                    ? "bg-gradient-to-r from-[#8b1538] to-[#b82e5d] text-white shadow-lg shadow-[#8b1538]/30"
                    : "bg-white text-[#1e293b] shadow-[0_6px_20px_rgba(0,0,0,0.07)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
                }`}
              >
                <span className="text-xl sm:text-2xl leading-none">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal animation="up" delay={300} className="mx-auto mt-16 max-w-[1160px] text-start">
          <div
            key={tab}
            className="animate-[cardin_0.45s_ease-out_backwards] overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
          >
            {faqs[tab].map((item, index) => {
              const open = openIndex === index;
              return (
                <div
                  key={item.q}
                  className={`border-t border-[#eef0f3] transition-colors duration-300 first:border-t-0 ${
                    open ? "bg-[#f8f9fb]" : "bg-white hover:bg-[#fafbfc]"
                  }`}
                >
                  <button
                    onClick={() => toggle(index)}
                    className={`flex w-full items-center justify-between gap-4 px-5 pt-6 text-start transition-[padding] duration-300 sm:px-8 sm:pt-7 ${
                      open ? "pb-5" : "pb-6 sm:pb-7"
                    }`}
                  >
                    <span
                      className={`text-lg font-medium transition-colors duration-300 sm:text-xl ${
                        open ? "text-[#8b1538]" : "text-[#1e293b]"
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        open ? "bg-[#8b1538] text-white" : "bg-[#f1f3f5] text-[#1e293b]"
                      }`}
                    >
                      <FiChevronDown size={18} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-8 text-base leading-[26px] text-[#4b5563] sm:px-8 sm:text-[17px]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal animation="up" className="mx-auto mt-16 max-w-[1160px]">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#821439] to-[#b82e5d] px-6 py-14 text-center shadow-[0_30px_60px_rgba(139,21,56,0.25)]">
            <div className="pointer-events-none absolute -right-[73px] -top-[73px] h-[146px] w-[146px] rounded-full bg-white/15" />
            <div className="pointer-events-none absolute -bottom-16 -start-16 h-32 w-32 rounded-full bg-white/10" />

            <div className="relative">
              <h3 className="text-2xl font-bold text-white sm:text-3xl">Still have questions?</h3>
              <p className="mx-auto mt-4 max-w-[700px] text-base leading-7 text-white/90 sm:text-lg">
                Our support team is ready to help you with any additional questions you might have about the platform.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-block rounded-xl bg-white px-5 sm:px-8 py-3 sm:py-4 text-[17px] font-semibold text-[#8b1538] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Faq;