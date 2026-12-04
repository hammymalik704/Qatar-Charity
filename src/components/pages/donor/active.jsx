import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../../common/reveal";

const campaigns = [
  {
    title: "Education for All",
    text: "Help underprivileged children get access to quality education.",
    raised: 4500,
    target: 10000,
    image: "/images/act1.avif",
  },
  {
    title: "Clean Water Project",
    text: "Providing clean and safe drinking water in rural areas.",
    raised: 5200,
    target: 8000,
    image: "/images/act2.webp",
  },
  {
    title: "Medical Aid",
    text: "Support critical medical treatments for those in need.",
    raised: 9800,
    target: 15000,
    image: "/images/act3.avif",
  },
  {
    title: "Food for Families",
    text: "Providing essential groceries to struggling families.",
    raised: 7600,
    target: 12000,
    image: "https://picsum.photos/seed/food-families/800/500",
  },
  {
    title: "Disaster Relief",
    text: "Emergency aid for families affected by natural disasters.",
    raised: 12400,
    target: 20000,
    image: "https://picsum.photos/seed/disaster-relief/800/500",
  },
  {
    title: "Housing Support",
    text: "Helping homeless families with safe housing solutions.",
    raised: 14700,
    target: 25000,
    image: "https://picsum.photos/seed/housing-support/800/500",
  },
];

function CampaignCard({ item }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    let frame;
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => {
          const duration = 1800;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min((now - start) / duration, 1);
            setProgress(1 - Math.pow(1 - t, 3));
            if (t < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
        }, 300);
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  const percent = (item.raised / item.target) * 100;

  return (
    <div
      ref={ref}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div className="h-48 shrink-0 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg sm:text-xl font-semibold text-[#1e293b]">{item.title}</h3>
        <p className="mt-2 text-sm leading-5 text-[#4b5563]">{item.text}</p>

        <div className="mt-4 flex items-center justify-between text-sm text-[#374151]">
          <span>
            Raised: ${Math.round(item.raised * progress).toLocaleString()}
          </span>
          <span>Target: ${item.target.toLocaleString()}</span>
        </div>

        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-green-500"
            style={{ width: `${percent * progress}%` }}
          />
        </div>

        <Link
          to="/campaigns"
          className="mt-5 block rounded-lg bg-[#a82c5b] py-1.5 text-center text-lg font-medium text-white transition duration-300 hover:bg-[#8b1538] hover:shadow-lg"
        >
          Donate Now
        </Link>
      </div>
    </div>
  );
}

export default function ActiveCampaigns() {
  return (
    <section className="overflow-x-clip bg-[#f9fafb] pb-16 pt-10">
      <div className="mx-auto w-full max-w-[1536px] px-6">
        <Reveal animation="down">
          <h2 className="text-center text-3xl font-bold text-[#1e293b] sm:text-4xl">
            Active Campaigns
          </h2>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((item, index) => (
            <Reveal
              key={item.title}
              animation="up"
              delay={(index % 3) * 150}
              className="h-full"
            >
              <CampaignCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}