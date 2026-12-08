import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LuUsersRound, LuBuilding, LuShieldCheck } from "react-icons/lu";
import { FiCheck, FiZap } from "react-icons/fi";
import Reveal from "../../common/reveal";

const groups = [
  {
    icon: LuUsersRound,
    title: "Donors",
    text: "Individuals and corporates united to make a difference.",
    points: [
      "Give with confidence through transparent tracking",
      "Flexible payment options: bank transfer, QR code",
      "Receive instant confirmations and real-time impact updates",
      "Download receipts and manage your donation history",
    ],
    button: "Start Donating",
    link: "/campaigns",
    animation: "right",
    delay: 0,
  },
  {
    icon: LuBuilding,
    title: "Charities",
    text: "Organizations managing campaigns and donations",
    points: [
      "Create and manage donation campaigns efficiently",
      "Upload legal documents and licenses for verification",
      "Track donations and distribution to beneficiaries",
      "Coordinate with Sandi to prevent duplicate aid",
    ],
    button: "Register Your Charity",
    link: "/signup",
    animation: "up",
    delay: 150,
  },
  {
    icon: LuShieldCheck,
    title: "Authority (RACA)",
    text: "Regulatory body with oversight and compliance tools",
    points: [
      "Approve or reject charity campaigns",
      "View all donations and campaigns in real-time",
      "Receive automated compliance and financial reports",
      "Track performance with KPI dashboards",
    ],
    button: "Learn About Oversight",
    link: "/about",
    animation: "left",
    delay: 300,
  },
];

const banner = [
  "Sync beneficiary data to prevent duplicate assistance",
  "Unified database combining Sandi and our platform",
  "Full visibility of all aid distribution in Qatar",
];

const Efficiency = () => {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const begin = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - begin) / duration, 1);
      setValue(Math.round(100 * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started]);

  return (
    <div
      ref={ref}
      className="w-full max-w-[280px] rounded-3xl border border-white/20 bg-white/10 p-8 text-center text-white backdrop-blur transition-transform duration-300 hover:scale-105"
    >
      <p className="text-3xl sm:text-5xl font-bold leading-none">{value}%</p>
      <p className="mt-3 text-[17px] sm:text-[19px] font-semibold">Coordination Efficiency</p>
      <p className="mt-2 text-[15px] text-white/80">No duplicate assistance</p>
      <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/20">
        <div className="h-full rounded-full bg-white" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
};

const Platform = () => {
  return (
    <section className="overflow-x-clip bg-[#fafafa] pb-16 pt-20">
      <div className="mx-auto w-full max-w-[1600px] px-4">
        <Reveal animation="zoom" className="flex justify-center">
          <div className="h-1 w-24 rounded-full bg-[#8b1538]" />
        </Reveal>

        <Reveal animation="up" delay={100}>
          <h2 className="mt-5 text-center text-3xl font-bold text-[#111827] sm:text-4xl lg:text-5xl">
            A Platform for <span className="text-[#8b1538]">Everyone</span>
          </h2>
        </Reveal>

        <Reveal animation="up" delay={200}>
          <p className="mx-auto mt-6 max-w-3xl text-center text-base leading-relaxed text-[#4b5563] sm:text-xl">
            Designed to serve all stakeholders in Qatar's charitable ecosystem with transparency and efficiency
          </p>
        </Reveal>

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3 lg:gap-10">
          {groups.map((item) => (
            <Reveal key={item.title} animation={item.animation} delay={item.delay} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(139,21,56,0.14)]">
                <span className="pointer-events-none absolute end-3 top-10 h-7 w-[53px] bg-[#8b1538]/10 transition-transform duration-500 [clip-path:polygon(50%_0,100%_100%,0_100%)] group-hover:scale-125" />

                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#f7e8ed] text-[#8b1538] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#8b1538] group-hover:text-white">
                  <item.icon size={32} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#111827] sm:text-[28px]">{item.title}</h3>
                <p className="mt-4 text-base text-[#4b5563] sm:text-[17px]">{item.text}</p>

                <ul className="mt-8 space-y-3.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-base leading-7 text-[#1f2937] sm:text-[17px]">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f7e8ed] text-[#8b1538]">
                        <FiCheck size={14} strokeWidth={3} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    to={item.link}
                    className="block rounded-xl bg-[#8b1538] py-3.5 text-center text-base font-semibold text-white transition-all duration-300 hover:bg-[#a01b48] hover:shadow-lg sm:text-[17px]"
                  >
                    {item.button}
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal animation="up" className="mt-20">
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#8b1538] to-[#6b0f2e] p-6 shadow-xl shadow-[#8b1538]/20 sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-3 lg:gap-12">
              <div className="lg:col-span-2">
                <Reveal animation="down">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-base font-medium text-white">
                    <FiZap size={18} />
                    <span>Integrated Solution</span>
                  </div>
                </Reveal>

                <Reveal animation="up" delay={100}>
                  <h3 className="mt-6 text-2xl font-bold text-white sm:text-[30px]">Seamless Sandi Integration</h3>
                </Reveal>

                <Reveal animation="up" delay={200}>
                  <p className="mt-4 max-w-[880px] text-base leading-7 text-white/90 sm:text-lg sm:leading-[30px]">
                    Our platform integrates directly with Qatar's national Sandi platform to ensure coordinated aid distribution and prevent duplication of assistance.
                  </p>
                </Reveal>

                <div className="mt-6 space-y-5">
                  {banner.map((point, index) => (
                    <Reveal key={point} animation="right" delay={300 + index * 120}>
                      <div className="flex w-fit items-center gap-3 text-base text-white transition-transform duration-300 ltr:hover:translate-x-1.5 rtl:hover:-translate-x-1.5 sm:text-lg">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-white/70">
                          <FiCheck size={14} strokeWidth={3} />
                        </span>
                        <span>{point}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal animation="zoom" delay={300} className="flex justify-center">
                <Efficiency />
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Platform;