import { useEffect, useRef, useState } from "react";
import { FiTarget } from "react-icons/fi";
import { FaCheckCircle } from "react-icons/fa";
import { FaCalendarDays } from "react-icons/fa6";
import Reveal from "../../common/reveal";

const campaigns = [
  {
    image: "/images/active1.avif",
    badge: "Health",
    title: "Medical Aid for Children",
    text: "Providing medical assistance to underprivileged children in rural areas.",
    goal: 100000,
    raised: 65000,
    dates: "5/1/2023 → 12/31/2023",
  },
  {
    image: "/images/active2.avif",
    badge: "Education",
    title: "Education for All",
    text: "Building schools and providing educational materials for children in need.",
    goal: 100000,
    raised: 42000,
    dates: "6/15/2023 → 11/30/2023",
  },
  {
    image: "/images/active3.avif",
    badge: "Relief",
    title: "Flood Relief Fund",
    text: "Helping communities affected by recent floods with essential supplies and rebuilding efforts.",
    goal: 200000,
    raised: 176000,
    dates: "7/1/2023 → 10/31/2023",
  },
  {
    image: "/images/active4.avif",
    badge: "Hunger",
    title: "Food for Families",
    text: "Distributing food packages to low-income families to fight hunger.",
    goal: 80000,
    raised: 55000,
    dates: "8/1/2023 → 12/15/2023",
  },
  {
    image: "/images/active5.avif",
    badge: "Environment",
    title: "Clean Water Project",
    text: "Building wells and providing clean water to communities in need.",
    goal: 120000,
    raised: 90000,
    dates: "9/10/2023 → 2/28/2024",
  },
  {
    image: "/images/active6.avif",
    badge: "Food & Nutrition",
    title: "Hunger Free Drive",
    text: "Distributing meals and ration packs to homeless families and underprivileged communities to fight hunger and malnutrition.",
    goal: 120000,
    raised: 47000,
    dates: "9/1/2023 → 2/28/2024",
  },
];

const Funding = ({ percent }) => {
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
    const duration = 1600;
    const begin = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - begin) / duration, 1);
      setValue(percent * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, percent]);

  return (
    <div ref={ref} className="mt-5">
      <div className="h-3 w-full overflow-hidden rounded-full bg-[#e5e7eb]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#7b2d3c] to-[#b05055]"
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="mt-1.5 text-right text-base text-[#4b5563]">{value.toFixed(1)}% funded</p>
    </div>
  );
};

const Active = () => {
  return (
    <section className="overflow-x-clip bg-[#f3efec] py-20">
      <div className="mx-auto w-full max-w-7xl px-4">
        <Reveal animation="up">
          <h2 className="text-center text-3xl font-bold text-[#4e3427] sm:text-4xl">Active Campaigns</h2>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((item, index) => (
            <Reveal
              key={item.title}
              animation="up"
              delay={(index % 3) * 150}
              className="relative h-full hover:z-20"
            >
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_8px_30px_rgba(90,50,40,0.1)] transition-all duration-300 hover:scale-105 hover:shadow-[0_28px_60px_rgba(80,40,30,0.25)]">
                <div className="relative h-[264px] shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-[#7b2d3c] px-3 py-1 text-sm font-semibold leading-4 text-white">
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-6 pb-6 pt-2">
                  <h3 className="text-xl font-medium text-[#7b2d3c] sm:text-[22px]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-5 text-[#4b5563]">{item.text}</p>

                  <div className="mt-auto pt-4">
                    <ul className="space-y-1 text-base leading-6 text-[#374151]">
                      <li className="flex items-center gap-2">
                        <FiTarget size={16} className="shrink-0 text-[#7b2d3c]" />
                        <span>Goal: QAR {item.goal.toLocaleString("en-US")}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <FaCheckCircle size={16} className="shrink-0 text-[#00a63e]" />
                        <span>Raised: QAR {item.raised.toLocaleString("en-US")}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <FaCalendarDays size={16} className="shrink-0 text-[#6b3a3a]" />
                        <span>{item.dates}</span>
                      </li>
                    </ul>

                    <Funding percent={(item.raised / item.goal) * 100} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Active;