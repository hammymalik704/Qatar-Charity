import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiBarChart2, FiSmartphone, FiFileText, FiCreditCard } from "react-icons/fi";
import { LuArrowLeftRight, LuShieldCheck, LuLayoutDashboard } from "react-icons/lu";
import Reveal from "../../common/reveal";

const stats = [
  { end: 2.5, decimals: 1, suffix: "M+", label: "Donations Processed", note: "+15% this month" },
  { end: 150, suffix: "+", label: "Charities Registered", note: "Across Qatar" },
  { end: 98, suffix: "%", label: "Donor Satisfaction", note: "Based on 10k+ reviews" },
  { end: 100, suffix: "%", label: "Regulatory Compliance", note: "Zero violations" },
];

const tabs = [
  "All Features",
  "Transparency",
  "Security & Compliance",
  "Sandi Integration",
  "Management",
  "Accessibility",
];

const features = [
  {
    icon: FiBarChart2,
    title: "Real-time Tracking",
    text: "Follow your donation from start to finish with complete transparency.",
    tags: ["Transparency"],
  },
  {
    icon: LuArrowLeftRight,
    title: "Sandi Integration",
    text: "Seamless coordination with Qatar's national assistance platform to prevent duplication.",
    tags: ["Sandi Integration"],
  },
  {
    icon: LuShieldCheck,
    title: "Blockchain Security",
    text: "Tamper-proof records of all transactions ensuring complete transparency.",
    tags: ["Transparency", "Security & Compliance"],
  },
  {
    icon: FiSmartphone,
    title: "Multi-platform Access",
    text: "Web and mobile apps available in both Arabic and English.",
    tags: ["Accessibility"],
  },
  {
    icon: LuShieldCheck,
    title: "AML & Fraud Detection",
    text: "Advanced algorithms to detect and prevent suspicious activities.",
    tags: ["Security & Compliance"],
  },
  {
    icon: FiFileText,
    title: "Automated Reporting",
    text: "Generate compliance and financial reports with a single click.",
    tags: ["Management"],
  },
  {
    icon: LuLayoutDashboard,
    title: "KPI Dashboards",
    text: "Monitor performance metrics for charities and campaigns.",
    tags: ["Management"],
  },
  {
    icon: FiCreditCard,
    title: "Multi-payment Options",
    text: "Credit cards, bank transfers, QR codes, and digital wallets.",
    tags: ["Accessibility"],
  },
];

const testimonials = [
  {
    image: "/images/fprof1.jfif",
    name: "Ahmed Al-Thani",
    role: "Regular Donor",
    quote: "As a donor, I can now see exactly where my contribution goes, which makes me more confident in giving.",
    animation: "right",
    delay: 0,
  },
  {
    image: "/images/fprof2.jfif",
    name: "Fatima Al-Attiyah",
    role: "Charity Administrator",
    quote: "The Sandi integration has eliminated duplicate aid distribution, making our operations much more efficient.",
    animation: "up",
    delay: 150,
  },
  {
    image: "/images/fprof3.jfif",
    name: "Khalid Al-Sulaiti",
    role: "RACA Official",
    quote: "The compliance tools give us complete oversight while reducing our administrative workload significantly.",
    animation: "left",
    delay: 300,
  },
];

const CountUp = ({ end, decimals = 0, suffix = "" }) => {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 1800;
        const begin = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - begin) / duration, 1);
          setValue(end * (1 - Math.pow(1 - progress, 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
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

const Features = () => {
  const [active, setActive] = useState("All Features");

  const visible =
    active === "All Features" ? features : features.filter((item) => item.tags.includes(active));

  return (
    <section className="relative overflow-x-clip bg-gradient-to-br from-[#f5f1ed] to-[#faf8f7] pb-20">
      <div className="pointer-events-none absolute -bottom-[174px] -right-[166px] h-[360px] w-[360px] rounded-full bg-[#8b1538]/[0.04]" />

      <div className="bg-gradient-to-b from-[#ecdedd] to-[#f1e7e7] px-4 pb-10 pt-32 text-center">
        <Reveal animation="down">
          <span className="inline-block rounded-full bg-[#e6ccd4] px-4 py-1 text-[15px] font-medium text-[#8b1538]">
            Qatar's Premier Charity Platform
          </span>
        </Reveal>

        <Reveal animation="up" delay={100}>
          <h2 className="mx-auto mt-5 max-w-[1100px] text-3xl font-bold text-[#1e293b] sm:text-4xl lg:text-5xl">
            Transforming Charitable Giving in Qatar
          </h2>
        </Reveal>

        <Reveal animation="up" delay={200}>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#4b5563] sm:text-xl">
            A comprehensive digital platform integrating with Sandi to bring transparency, efficiency, and trust to charitable donations across Qatar.
          </p>
        </Reveal>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4">
        <div className="grid gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => (
            <Reveal key={item.label} animation="up" delay={index * 120} className="h-full">
              <div className="h-full rounded-[20px] border border-black/5 bg-white px-4 py-6 text-center shadow-[0_8px_30px_rgba(90,50,40,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(90,50,40,0.14)]">
                <p className="text-4xl font-bold leading-tight text-[#8b1538] sm:text-[40px]">
                  <CountUp end={item.end} decimals={item.decimals} suffix={item.suffix} />
                </p>
                <p className="mt-2 text-base font-semibold text-[#1e293b] sm:text-[17px]">{item.label}</p>
                <p className="mt-1 text-sm text-[#6b7280]">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal animation="up" className="mt-20">
          <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#1e293b]">Platform Features</h2>
        </Reveal>
        <Reveal animation="up" delay={100}>
          <p className="mt-3 text-center text-base text-[#4b5563] sm:text-[17px]">
            Advanced capabilities designed for all stakeholders in the charitable ecosystem
          </p>
        </Reveal>

        <Reveal animation="up" delay={150} className="mt-12">
          <div className="flex flex-wrap justify-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`rounded-full px-5 py-1.5 text-[15px] font-medium leading-6 transition-all duration-300 ${
                  active === tab
                    ? "bg-[#8b1538] text-white shadow-md"
                    : "bg-white text-[#374151] shadow-sm hover:-translate-y-0.5 hover:shadow-md"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal animation="up" delay={250}>
          <div key={active} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((item, index) => (
              <div
                key={item.title}
                style={{ animationDelay: `${index * 70}ms` }}
                className="group flex h-full animate-[cardin_0.5s_ease-out_backwards] flex-col items-center rounded-[20px] border border-black/5 bg-white p-6 pt-7 text-center shadow-[0_8px_30px_rgba(90,50,40,0.07)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(90,50,40,0.15)]"
              >
                <item.icon
                  size={34}
                  className="text-[#8b1538] transition-transform duration-300 group-hover:scale-110"
                />
                <h3 className="mt-5 text-lg sm:text-xl font-medium text-[#1e293b]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[23px] text-[#4b5563]">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal animation="up" className="mt-20">
          <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#1e293b]">What Our Users Say</h2>
        </Reveal>
        <Reveal animation="up" delay={100}>
          <p className="mt-3 text-center text-base text-[#4b5563] sm:text-[17px]">
            Hear from stakeholders across the charitable ecosystem
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Reveal key={item.name} animation={item.animation} delay={item.delay} className="h-full">
              <div className="h-full rounded-[20px] border border-black/5 bg-white p-6 shadow-[0_8px_30px_rgba(90,50,40,0.07)] transition-shadow duration-300 hover:shadow-[0_24px_50px_rgba(90,50,40,0.16)]">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="text-[17px] font-medium leading-6 text-[#1e293b]">{item.name}</p>
                    <p className="text-[15px] leading-5 text-[#8b1538]">{item.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-base italic leading-6 text-[#4b5563]">{`"${item.quote}"`}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal animation="up" className="mt-16 flex flex-col items-center text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-[#1e293b]">Join Qatar's Trusted Charity Platform</h3>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/signup"
              className="rounded-xl bg-[#8b1538] px-5 sm:px-8 py-3 text-[17px] font-medium text-white shadow-lg shadow-[#8b1538]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a01b48] hover:shadow-xl"
            >
              Register Your Charity
            </Link>
            <Link
              to="/campaigns"
              className="rounded-xl border border-[#8b1538] bg-white px-5 sm:px-8 py-3 text-[17px] font-medium text-[#8b1538] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8b1538] hover:text-white hover:shadow-xl"
            >
              Make a Donation
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Features;