import {
  LuAward,
  LuRefreshCw,
  LuGlobe,
  LuShield,
  LuLock,
  LuHeart,
  LuArrowRight,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import Reveal from "../../common/reveal";

const items = [
  {
    icon: LuRefreshCw,
    title: "Transparency",
    text: "Powered by blockchain and real-time tracking for every donation.",
  },
  {
    icon: LuGlobe,
    title: "Sandi Integration",
    text: "Ensures no duplication of donations and campaign validation.",
  },
  {
    icon: LuShield,
    title: "Compliance",
    text: "Fully regulated under RACA guidelines for safe giving.",
  },
  {
    icon: LuLock,
    title: "Security",
    text: "Advanced SSL encryption, AML monitoring & fraud detection.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="overflow-x-clip bg-linear-to-br from-[#f9fafb] via-[#fcf3f7] to-[#fdf2f6] pb-16 pt-[70px]">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="text-center">
          <Reveal animation="zoom">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fce4ee] px-5 py-2 text-base font-semibold text-[#b03360] transition duration-300 hover:scale-105 hover:shadow-md">
              <LuAward className="size-5" />
              <span>Trust & Transparency</span>
            </div>
          </Reveal>
          <Reveal animation="up" delay={150}>
            <h2 className="mt-5 text-4xl font-extrabold text-[#111827] sm:text-5xl">
              Why Choose <span className="text-[#b03360]">Us?</span>
            </h2>
          </Reveal>
          <Reveal animation="up" delay={300}>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-7 text-[#4b5563] sm:text-xl">
              We are committed to building trust by ensuring transparency,
              compliance, and security in every step of the donation process.
            </p>
          </Reveal>
        </div>

        <div className="mt-13 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                animation="up"
                delay={index * 150}
                className="h-full"
              >
                <div className="group flex h-full cursor-default flex-col items-center rounded-3xl bg-white p-8 text-center shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="flex size-18 items-center justify-center rounded-2xl bg-[#fce4ee] text-[#b03360] transition duration-500 group-hover:scale-110 group-hover:bg-[#b03360] group-hover:text-white">
                    <Icon className="size-10" />
                  </div>
                  <h3 className="mt-6 text-lg sm:text-xl font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16">
          <Reveal animation="zoom" delay={150}>
            <div className="group mx-auto flex max-w-[779px] flex-col items-center gap-6 rounded-3xl bg-white p-8 text-center shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl sm:flex-row sm:justify-between sm:text-start">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#fce4ee] text-[#b03360] transition duration-500 group-hover:scale-110">
                  <LuHeart className="size-8" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold leading-tight text-[#111827]">
                    Ready to Make a Difference?
                  </h3>
                  <p className="mt-0.5 text-base text-[#4b5563]">
                    Your donation can change lives today.
                  </p>
                </div>
              </div>
              <Link
                to="/campaigns"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#b03360] px-6 py-3 text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#8b1538] hover:shadow-xl"
              >
                Donate Now
                <LuArrowRight className="size-5 rtl:-scale-x-100 transition-transform duration-300 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}