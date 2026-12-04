import { useEffect, useRef, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { MdVerifiedUser } from "react-icons/md";
import { LuShieldCheck } from "react-icons/lu";
import { FiZap, FiCheck } from "react-icons/fi";
import Reveal from "../../common/reveal";

const partners = [
  { short: "RACA", label: "Regulatory Body", bg: "from-[#8b1538] to-[#a8204a]" },
  { short: "SANDI", label: "National Platform", bg: "from-[#5c3b29] to-[#3e2a1f]" },
];

const stats = [
  { end: 42, suffix: "+", label: "Verified Charities" },
  { end: 12.4, decimals: 1, suffix: "M+", label: "Donations Raised" },
  { end: 5241, suffix: "+", label: "Families Helped" },
  { end: 100, suffix: "%", label: "Compliance" },
];

const trust = [
  { icon: MdVerifiedUser, label: "Secure" },
  { icon: LuShieldCheck, label: "Verified" },
  { icon: FiZap, label: "Transparent" },
  { icon: FiCheck, label: "Compliant" },
];

const CountUp = ({ end, decimals = 0, suffix = "" }) => {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 1800;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(end * eased);
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
};

const Card = ({ title, children }) => (
  <div className="group h-full rounded-2xl border border-black/5 bg-white px-4 pb-5 pt-6 shadow-[0_8px_30px_rgba(90,50,40,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(90,50,40,0.16)]">
    <h3 className="text-center text-base font-medium text-[#4e3427]">{title}</h3>
    <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-[#8b1538] transition-all duration-300 group-hover:w-20" />
    {children}
  </div>
);

const Trusted = () => {
  return (
    <section className="overflow-x-clip bg-[#f5f2ee] pb-16 pt-18">
      <div className="mx-auto w-full max-w-[1600px] px-4">
        <Reveal animation="up">
          <h2 className="text-center text-2xl font-bold text-[#4e3427] sm:text-3xl">
            Trusted by Qatar's Charitable Community
          </h2>
        </Reveal>
        <Reveal animation="up" delay={150}>
          <p className="mt-3 text-center text-[15px] font-medium text-[#8b1538]">
            Fully integrated with Sandi for transparent, regulated charitable giving
          </p>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-[18px] lg:grid-cols-3">
          <Reveal animation="right" className="h-full">
            <Card title="Official Partnerships">
              <div className="mt-9 flex items-start justify-center gap-6">
                {partners.map((item, index) => (
                  <div key={item.short} className="flex items-start gap-6">
                    {index === 1 && <span className="mt-5 h-12 w-px bg-[#e3d9d2]" />}
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-[13px] font-bold text-white shadow-md transition-transform duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-xl ${item.bg}`}
                      >
                        {item.short}
                      </div>
                      <p className="mt-2 text-sm text-[#4e3427]">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal animation="up" delay={150} className="h-full">
            <Card title="Our Impact">
              <div className="mt-6 grid grid-cols-2 gap-y-3.5">
                {stats.map((item) => (
                  <div key={item.label} className="text-center transition-transform duration-300 hover:scale-105">
                    <p className="text-3xl sm:text-4xl font-bold leading-none text-[#8b1538]">
                      <CountUp end={item.end} decimals={item.decimals} suffix={item.suffix} />
                    </p>
                    <p className="mt-1 text-sm text-[#4e3427]">{item.label}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal animation="left" delay={300} className="h-full">
            <Card title="Security & Trust">
              <div className="mt-5 grid grid-cols-2 gap-y-3.5">
                {trust.map((item) => (
                  <div key={item.label} className="group/item flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#eadfd8] bg-[#f7f2ee] text-[#8b1538] shadow-sm transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-[#8b1538] group-hover/item:text-white">
                      <item.icon size={22} />
                    </div>
                    <p className="mt-2 text-sm text-[#4e3427]">{item.label}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal animation="up">
          <div className="mt-10 h-px bg-[#e6ddd6]" />
          <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
            <div className="flex items-center gap-2.5 text-[15px] font-medium text-[#4e3427]">
              <FaCheckCircle size={17} className="text-[#8b1538]" />
              <span>100% compliant with Qatari charitable regulations</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 rounded-lg border border-[#eadfd8] bg-white/60 px-3 py-1 text-[13px] text-[#4e3427] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md">
                <span className="flex h-5 items-center rounded-md bg-[#4e3427] px-1 text-[9px] font-extrabold text-white">
                  SSL
                </span>
                Secure Encryption
              </div>
              <span className="h-8 w-px bg-[#e3d9d2]" />
              <div className="rounded-lg border border-[#eadfd8] bg-white/60 px-3 py-1 text-[13px] text-[#4e3427] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md">
                Blockchain Verified
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Trusted;