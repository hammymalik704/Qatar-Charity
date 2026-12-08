import { Link } from "react-router-dom";
import { FiZap, FiSearch } from "react-icons/fi";
import { LuCreditCard, LuShieldCheck } from "react-icons/lu";
import { FaCheckCircle } from "react-icons/fa";
import Reveal from "../../common/reveal";

const steps = [
  {
    number: 1,
    icon: FiSearch,
    title: "Choose a Verified Campaign",
    text: "Browse RACA-approved campaigns from trusted charities in Qatar",
    bg: "from-[#8b1538] to-[#6d1030]",
    shadow: "shadow-[#8b1538]/30",
  },
  {
    number: 2,
    icon: LuCreditCard,
    title: "Donate Securely",
    text: "Give easily via card, bank transfer, or digital wallet with encryption",
    bg: "from-[#5a3b2a] to-[#3e2a1f]",
    shadow: "shadow-[#4e3427]/30",
  },
  {
    number: 3,
    icon: LuShieldCheck,
    title: "Track Your Impact",
    text: "Receive real-time updates on how your donation is being used",
    bg: "from-[#8b1538] to-[#6d1030]",
    shadow: "shadow-[#8b1538]/30",
  },
];

const points = [
  "Integrated with Sandi to prevent duplicate aid distribution",
  "RACA approved and monitored campaigns with full oversight",
  "Regular impact reports with photos, videos, and beneficiary stories",
  "Blockchain-verified transaction records for complete auditability",
];

const Process = () => {
  return (
    <section className="overflow-x-clip bg-gradient-to-b from-white to-[#f7f3ef] pb-14 pt-16">
      <div className="mx-auto w-full max-w-[1600px] px-4">
        <Reveal animation="down" className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#f3e4e8] px-4 py-1.5 text-sm font-medium text-[#8b1538]">
            <FiZap size={16} />
            <span>Transparent Process</span>
          </div>
        </Reveal>

        <Reveal animation="up" delay={100}>
          <h2 className="mt-7 text-center text-3xl font-bold text-[#4e3427] sm:text-4xl">
            How Your Donation Makes an Impact
          </h2>
        </Reveal>

        <Reveal animation="up" delay={200}>
          <p className="mx-auto mt-4 max-w-3xl text-center text-base text-[#7a6558] sm:text-lg">
            Our platform ensures complete transparency from donation to distribution, with full integration to Qatar's Sandi system
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-0">
          {steps.map((step, index) => (
            <Reveal key={step.number} animation="up" delay={index * 150}>
              <div className="group flex cursor-default flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5">
                <div className="relative">
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-shadow duration-300 group-hover:shadow-2xl ${step.bg} ${step.shadow}`}
                  >
                    <step.icon size={32} />
                  </div>
                  <span className="absolute -start-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#8b1538] bg-white text-sm font-bold text-[#8b1538] shadow-md transition-transform duration-300 group-hover:scale-110">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg sm:text-xl font-semibold text-[#4e3427]">{step.title}</h3>
                <p className="mt-2 px-2 text-[15px] text-[#7a6558]">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal animation="up" className="mt-16">
          <div className="grid items-center gap-10 rounded-3xl border border-black/5 bg-white p-8 shadow-[0_8px_30px_rgba(90,50,40,0.08)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(90,50,40,0.14)] lg:grid-cols-3 lg:gap-12 lg:p-12">
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold text-[#4e3427] sm:text-2xl">
                Complete Transparency with Sandi Integration
              </h3>
              <p className="mt-4 text-base leading-normal text-[#7a6558] sm:text-[17px]">
                Our platform uses blockchain technology to create an immutable record of every transaction, ensuring complete transparency from donor to beneficiary while integrating with Qatar's national Sandi platform.
              </p>

              <div className="mt-5 space-y-3.5">
                {points.map((item, index) => (
                  <Reveal key={item} animation="right" delay={index * 120}>
                    <div className="flex w-fit items-center gap-2.5 text-base text-[#4e3427] transition-transform duration-300 ltr:hover:translate-x-1.5 rtl:hover:-translate-x-1.5 sm:text-[17px]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f3e4e8]">
                        <FaCheckCircle size={14} className="text-[#8b1538]" />
                      </span>
                      <span>{item}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal animation="zoom" delay={200} className="flex justify-center">
              <div className="flex h-[260px] w-[260px] flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#8b1538] to-[#543a2c] px-6 text-center text-white shadow-xl shadow-[#8b1538]/25 transition-transform duration-300 hover:scale-105">
                <p className="text-3xl sm:text-5xl font-bold leading-none">100%</p>
                <p className="mt-2 text-lg sm:text-xl font-semibold leading-7">Transparent Donation Tracking</p>
                <p className="mt-2 text-[15px] text-white/80">From donor to beneficiary</p>
              </div>
            </Reveal>
          </div>
        </Reveal>

        <Reveal animation="up" className="mt-12 flex flex-col items-center text-center">
          <Link
            to="/campaigns"
            className="rounded-xl bg-[#8b1538] px-6 sm:px-10 py-3 text-[17px] font-semibold text-white shadow-lg shadow-[#8b1538]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a01b48] hover:shadow-xl"
          >
            Start Donating Now
          </Link>
          <p className="mt-4 text-sm text-[#8a7769]">
            All donations are processed securely and are tax-deductible in Qatar
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Process;