import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LuUsers } from "react-icons/lu";
import { FaCheckCircle } from "react-icons/fa";
import { FiCheck } from "react-icons/fi";
import Reveal from "../../common/reveal";

const campaigns = [
  {
    // add the first campaign image in public/images and put its path here
    image: "/images/camp1.jpg",
    category: "Health",
    badge: "bg-[#ffe3e6] text-[#b4232f]",
    org: "Qatar Red Crescent",
    title: "Medical Support for Families",
    text: "Provide essential medical care and medication for low-income families across Qatar",
    percent: 60,
    raised: 450000,
    goal: "QAR 750,000",
  },
  {
    // add the second campaign image in public/images and put its path here
    image: "/images/camp2.avif",
    category: "Education",
    badge: "bg-[#e3ebff] text-[#2748b8]",
    org: "Education Above All",
    title: "Digital Learning for Students",
    text: "Supply tablets and internet access for students in need to continue their education",
    percent: 57,
    raised: 285000,
    goal: "QAR 500,000",
  },
  {
    // add the third campaign image in public/images and put its path here
    image: "/images/camp3.jpg",
    category: "Relief",
    badge: "bg-[#fff1bf] text-[#8a5a00]",
    org: "Qatar Charity",
    title: "Winter Aid Package Distribution",
    text: "Provide warm clothing, blankets and heating equipment for families during winter months",
    percent: 78,
    raised: 620000,
    goal: "QAR 800,000",
  },
];

const useCount = (end, play, duration = 1800) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!play) return;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [play, end, duration]);

  return value;
};

const Progress = ({ percent, raised, goal }) => {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const percentValue = useCount(percent, started);
  const raisedValue = useCount(raised, started);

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

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between text-base font-medium text-[#4e3427]">
        <span>{percentValue}% funded</span>
        <span>QAR {raisedValue.toLocaleString("en-US")}</span>
      </div>
      <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#e8dedb]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#7b2d3c] to-[#b05055]"
          style={{
            width: started ? `${percent}%` : "0%",
            transition: "width 1.8s cubic-bezier(0.33, 1, 0.68, 1)",
          }}
        />
      </div>
      <div className="mt-0.5 flex items-center justify-between text-sm text-[#8a7769]">
        <span>Raised</span>
        <span>Goal: {goal}</span>
      </div>
    </div>
  );
};

const Campaigns = () => {
  return (
    <section className="overflow-x-clip bg-[#faf8f6] pb-6 pt-16">
      <div className="mx-auto w-full max-w-[1600px] px-4">
        <Reveal animation="down" className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#f3e4e8] px-4 py-1.5 text-sm font-medium text-[#8b1538]">
            <LuUsers size={16} />
            <span>Verified Campaigns</span>
          </div>
        </Reveal>

        <Reveal animation="up" delay={100}>
          <h2 className="mt-7 text-center text-3xl font-bold text-[#4e3427] sm:text-4xl">
            Make a Difference Today
          </h2>
        </Reveal>

        <Reveal animation="up" delay={200}>
          <p className="mx-auto mt-4 max-w-[800px] text-center text-base text-[#7a6558] sm:text-lg">
            Support RACA-approved campaigns from trusted charities in Qatar. All campaigns are integrated with Sandi for transparent impact.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((item, index) => (
            <Reveal key={item.title} animation="up" delay={index * 150} className="h-full">
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-[#fff1f2] shadow-[0_8px_30px_rgba(90,50,40,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(90,50,40,0.18)]">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-sm font-medium ${item.badge}`}>
                    {item.category}
                  </span>
                  <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
                    <FaCheckCircle size={16} className="text-[#8b1538]" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[15px] font-medium text-[#4e3427]">{item.org}</p>
                  <h3 className="text-xl font-medium text-[#4e3427]">{item.title}</h3>
                  <p className="mt-2.5 text-[17px] leading-normal text-[#7a6558]">{item.text}</p>

                  <div className="mt-auto pt-4">
                    <Progress percent={item.percent} raised={item.raised} goal={item.goal} />

                    <Link
                      to="/donate"
                      className="mt-[18px] block rounded-xl bg-[#8b1538] py-2.5 text-center text-[17px] font-semibold text-white transition-all duration-300 hover:bg-[#a01b48] hover:shadow-lg"
                    >
                      Donate Now
                    </Link>

                    <div className="mt-4 flex items-center justify-center gap-2 text-[13px] text-[#8a7769]">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#f3e4e8]">
                        <FiCheck size={10} className="text-[#8b1538]" />
                      </span>
                      <span>Integrated with Sandi to prevent duplication</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal animation="up" className="mt-12 flex flex-col items-center text-center">
          <Link
            to="/campaigns"
            className="rounded-xl border-2 border-[#8b1538] bg-white px-10 py-2.5 text-[17px] font-semibold text-[#8b1538] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8b1538] hover:text-white hover:shadow-xl"
          >
            View All Campaigns
          </Link>
          <p className="mt-4 text-[15px] text-[#8a7769]">
            All campaigns are RACA-approved and Sandi-integrated
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Campaigns;