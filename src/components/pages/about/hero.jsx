import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../../common/reveal";

const stats = [
  { end: 250, suffix: "K+", label: "Lives Impacted" },
  { end: 120, suffix: "+", label: "Campaigns" },
  { end: 100, suffix: "%", label: "Transparency" },
  { end: 24, suffix: "/7", label: "Support" },
];

function CountUp({ end, suffix }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 2000;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(end * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default function AboutHero() {
  return (
    <section className="group relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-8 pt-32 text-center">
      <img
        src="/images/hhero.avif"
        alt="Children smiling"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[6000ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-b from-[#8b1538]/60 via-[#722f37]/65 to-[#722f37]/80" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
        <Reveal animation="down">
          <h1 className="text-4xl font-extrabold leading-[1.2] text-[#f3efec] sm:text-5xl lg:text-6xl">
            <span className="block">Building Hope,</span>
            <span className="block">Changing Lives</span>
          </h1>
        </Reveal>

        <Reveal animation="up" delay={200}>
          <p className="mt-6 max-w-2xl text-base text-white/85 sm:text-lg">
            Learn who we are and how every donation becomes real change.
          </p>
        </Reveal>

        <Reveal animation="zoom" delay={400}>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-6 sm:w-auto sm:flex-row">
            <Link
              to="/campaigns"
              className="w-full rounded-xl bg-linear-to-r from-[#b82e5d] to-[#8b1538] px-5 sm:px-8 py-3 text-lg font-medium text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:from-[#c93668] hover:to-[#a01b48] hover:shadow-2xl sm:w-auto"
            >
              Donate Now
            </Link>
            <Link
              to="/campaigns"
              className="w-full rounded-xl border-2 border-white/90 px-5 sm:px-8 py-3 text-lg font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#8b1538] hover:shadow-2xl sm:w-auto"
            >
              View Campaigns
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid w-full grid-cols-2 gap-y-8 lg:grid-cols-4">
          {stats.map((item, index) => (
            <Reveal key={item.label} animation="up" delay={500 + index * 150}>
              <div className="cursor-default transition duration-300 hover:-translate-y-2 hover:scale-105">
                <div className="text-3xl font-bold text-[#f3efec] sm:text-4xl">
                  <CountUp end={item.end} suffix={item.suffix} />
                </div>
                <div className="mt-1 text-base text-white/85">{item.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}