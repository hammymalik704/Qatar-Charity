import { useEffect, useState } from "react";
import {
  LuTarget,
  LuEye,
  LuLightbulb,
  LuUsers,
  LuHeartHandshake,
  LuShieldCheck,
  LuFileCheck,
  LuActivity,
  LuClipboardCheck,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import Reveal from "../../common/reveal";

const values = [
  {
    icon: LuTarget,
    title: "Compliance",
    text: "Strictly aligned with RACA regulations to ensure all donations are legitimate and ethical.",
    gradient: "from-[#8b1538] via-[#b82e5d] to-[#d4698a]",
  },
  {
    icon: LuEye,
    title: "Transparency",
    text: "Donors, charities, and regulators enjoy complete visibility into donation flows.",
    gradient: "from-[#8b1538] via-[#6b1a2b] to-[#c04560]",
  },
  {
    icon: LuLightbulb,
    title: "Innovation",
    text: "Integrating Blockchain, AI, and AR/VR to redefine digital giving in Qatar.",
    gradient: "from-[#8b1538] via-[#5a0f24] to-[#8b2a40]",
  },
];

const steps = [
  {
    icon: LuUsers,
    title: "Donor",
    text: "Chooses a campaign and makes a secure donation.",
  },
  {
    icon: LuHeartHandshake,
    title: "Charity",
    text: "Receives funds and manages aid distribution.",
  },
  {
    icon: LuShieldCheck,
    title: "Sandi Sync",
    text: "Ensures no duplicate beneficiaries.",
  },
  {
    icon: LuEye,
    title: "Authority (RACA)",
    text: "Monitors donations in real-time.",
  },
];

const slides = [
  {
    icon: LuFileCheck,
    title: "Campaign Approval",
    text: "Every campaign is reviewed and verified by RACA before launch.",
    image: "/images/value1.jpg",
  },
  {
    icon: LuActivity,
    title: "Real-Time Monitoring",
    text: "Every donation is tracked live so nothing goes unnoticed.",
    image: "/images/value2.jpg",
  },
  {
    icon: LuClipboardCheck,
    title: "Audit & Reporting",
    text: "Regular audits and clear reports keep every organization accountable.",
    image: "/images/value3.jpg",
  },
];

function Oversight() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((c) => (c + 1) % total), 5000);
    return () => clearInterval(id);
  }, [paused, total]);

  const go = (dir) => setActive((c) => (c + dir + total) % total);

  const position = (i) => {
    const offset = (i - active + total) % total;
    if (offset === 0) return "z-20 scale-100 opacity-100 shadow-2xl";
    if (offset === 1)
      return "z-10 translate-x-[23.3%] scale-[0.68] opacity-60 shadow-lg cursor-pointer";
    if (offset === total - 1)
      return "z-10 -translate-x-[23.3%] scale-[0.68] opacity-60 shadow-lg cursor-pointer";
    return "z-0 scale-50 opacity-0 pointer-events-none";
  };

  return (
    <section id="oversight" className="scroll-mt-20 overflow-x-clip bg-linear-to-b from-white to-[#f9fafb] pb-16 pt-20">
      <div className="mx-auto max-w-[1168px] px-4 text-center">
        <Reveal animation="down">
          <h2 className="text-3xl font-bold text-[#8b1538] sm:text-4xl">
            Oversight & Compliance
          </h2>
        </Reveal>
      </div>

      <Reveal animation="zoom" delay={150}>
        <div
          className="relative mt-11"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous"
            className="absolute left-3 top-1/2 z-30 flex size-[52px] -translate-y-1/2 items-center justify-center rounded-full bg-[#8b1538] text-white shadow-lg transition duration-300 hover:scale-110 hover:bg-[#a01b48] hover:shadow-xl sm:left-10 lg:left-14"
          >
            <LuChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next"
            className="absolute right-3 top-1/2 z-30 flex size-[52px] -translate-y-1/2 items-center justify-center rounded-full bg-[#8b1538] text-white shadow-lg transition duration-300 hover:scale-110 hover:bg-[#a01b48] hover:shadow-xl sm:right-10 lg:right-14"
          >
            <LuChevronRight className="size-6" />
          </button>

          <div className="relative mx-auto h-[380px] w-[72%] max-w-[589px] sm:h-[424px] sm:w-[80%]">
            {slides.map((slide, i) => {
              const Icon = slide.icon;
              return (
                <div
                  key={slide.title}
                  onClick={() => setActive(i)}
                  className={`absolute inset-0 overflow-hidden rounded-3xl transition-all duration-700 ease-out ${position(i)}`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-b from-[#8b1538]/30 via-[#722f37]/40 to-[#3b1020]/60" />
                  <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white sm:px-12">
                    <Icon className="mb-6 size-16" />
                    <h3 className="mb-3 text-xl sm:text-2xl font-bold">{slide.title}</h3>
                    <p className="text-base leading-relaxed text-white/95 sm:text-lg">
                      {slide.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      <Reveal animation="up" delay={200}>
        <p className="mx-auto mt-11 max-w-2xl px-4 text-center text-base text-[#6b7280] sm:text-lg">
          Ensuring accountability, compliance, and trust at every step.
        </p>
      </Reveal>
    </section>
  );
}

export default function Values() {
  return (
    <>
      <section className="overflow-x-clip bg-[#f9fafb] pb-24 pt-20">
        <div className="mx-auto max-w-[1168px] px-4">
          <div className="text-center">
            <Reveal animation="down">
              <h2 className="text-4xl font-bold text-[#8b1538] sm:text-5xl">
                Mission, Vision & Values
              </h2>
            </Reveal>
            <Reveal animation="up" delay={150}>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#4b5563] sm:text-lg">
                Guided by integrity, innovation, and compliance, we're building
                Qatar's most trusted and impactful digital donation ecosystem.
              </p>
            </Reveal>
          </div>

          <div className="mx-auto mt-14 grid max-w-[1035px] grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            <Reveal animation="left" className="h-full">
              <div className="h-full cursor-default rounded-3xl bg-white p-8 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <h3 className="mb-3 text-xl sm:text-2xl font-semibold text-[#8b1538]">
                  Mission
                </h3>
                <p className="text-base leading-relaxed text-[#4b5563]">
                  To provide a secure, transparent, and efficient digital
                  donation system that ensures fairness and accountability
                  across Qatar.
                </p>
              </div>
            </Reveal>
            <Reveal animation="right" delay={150} className="h-full">
              <div className="h-full cursor-default rounded-3xl bg-white p-8 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <h3 className="mb-3 text-xl sm:text-2xl font-semibold text-[#8b1538]">
                  Vision
                </h3>
                <p className="text-base leading-relaxed text-[#4b5563]">
                  To create a future where every donation is traceable,
                  impactful, and trusted — driving social progress in Qatar and
                  beyond.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  animation="up"
                  delay={index * 150}
                  className="h-full"
                >
                  <div
                    className={`flex h-full cursor-default flex-col items-center rounded-3xl bg-linear-to-br ${item.gradient} p-8 text-center text-white shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl`}
                  >
                    <Icon className="mb-5 size-14 animate-bounce" />
                    <h3 className="mb-2 text-xl sm:text-2xl font-bold">{item.title}</h3>
                    <p className="text-base leading-relaxed text-white/90">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-32 text-center lg:mt-40">
            <Reveal animation="down">
              <h2 className="text-3xl font-bold text-[#8b1538] sm:text-4xl">
                How It Works
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} animation="up" delay={index * 150}>
                  <div className="group flex cursor-default flex-col items-center text-center">
                    <div className="flex size-20 items-center justify-center rounded-full border-[3px] border-[#8b1538] bg-[#8b1538]/10 text-[#8b1538] shadow-lg transition duration-300 group-hover:-translate-y-2 group-hover:bg-[#8b1538] group-hover:text-white group-hover:shadow-xl">
                      <Icon className="size-10" />
                    </div>
                    <h3 className="mt-6 text-lg sm:text-xl font-semibold text-[#1e293b]">
                      {step.title}
                    </h3>
                    <p className="mt-3 px-2 text-base leading-normal text-[#4b5563]">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Oversight />
    </>
  );
}