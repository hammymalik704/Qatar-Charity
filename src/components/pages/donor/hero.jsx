import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuHeart, LuShieldCheck, LuUsers, LuArrowRight } from "react-icons/lu";

const slides = [
  {
    icon: LuHeart,
    pill: "Making a Difference",
    title: "Kindness Creates Change",
    text: "Every contribution supports education and healthcare, helping communities build a brighter future.",
    image: "/images/dhero1.avif",
    primary: { label: "Donate Now", to: "/campaigns" },
    secondary: { label: "About Us", to: "/about" },
  },
  {
    icon: LuShieldCheck,
    pill: "Transparent Giving",
    title: "Transparency You Can Trust",
    text: "Follow your donation from the moment you give to the moment it reaches a family in need.",
    image: "/images/dhero2.avif",
    primary: { label: "Donate Now", to: "/campaigns" },
    secondary: { label: "Campaigns", to: "/campaigns" },
  },
  {
    icon: LuUsers,
    pill: "Join Our Community",
    title: "Together We Build Hope",
    text: "Join thousands of donors across Qatar making a lasting impact on lives every single day.",
    image: "/images/dhero3.avif",
    primary: { label: "Donate Now", to: "/campaigns" },
    secondary: { label: "Learn More", to: "/about" },
  },
];

export default function DonorHero() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const id = setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      6500
    );
    return () => clearInterval(id);
  }, [active]);

  const show = (i) => ready && i === active;

  const anim = (i, order) => ({
    style: { transitionDelay: show(i) ? `${300 + order * 150}ms` : "0ms" },
    className: `transition-all duration-700 ease-out ${
      show(i) ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
    }`,
  });

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#722f37]">
      {slides.map((slide, i) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className={`h-full w-full object-cover transition-transform duration-[9000ms] ease-out ${
              i === active ? "scale-110" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-linear-to-br from-[#722f37]/70 via-[#8b1538]/50 to-[#e0457b]/55" />
        </div>
      ))}

      <div className="absolute left-[27%] top-[30%] size-12 animate-[bounce_7s_infinite] rounded-full border border-white/10 bg-white/10 sm:size-20" />
      <div className="absolute left-[65%] top-[36%] size-8 animate-[bounce_5s_infinite] rounded-full border border-white/10 bg-white/10 sm:size-12" />
      <div className="absolute bottom-[18%] right-[12%] size-10 animate-[bounce_6s_infinite] rounded-full border border-white/10 bg-white/10 sm:size-16" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 grid-rows-1 px-4 pb-16 pt-24">
        {slides.map((slide, i) => {
          const Icon = slide.icon;
          return (
            <div
              key={slide.title}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 flex flex-col items-center justify-center text-center ${
                i === active ? "" : "pointer-events-none"
              }`}
            >
              <div {...anim(i, 0)}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-white/30">
                  <Icon className="size-4" />
                  <span>{slide.pill}</span>
                </div>
              </div>

              <div {...anim(i, 1)}>
                <h1 className="mx-auto mt-8 max-w-3xl text-4xl font-extrabold leading-[1.25] text-white sm:text-6xl lg:text-7xl">
                  {slide.title}
                </h1>
              </div>

              <div {...anim(i, 2)}>
                <p className="mx-auto mt-5 max-w-[680px] text-lg font-light leading-relaxed text-white/95 sm:text-xl lg:text-2xl">
                  {slide.text}
                </p>
              </div>

              <div {...anim(i, 3)}>
                <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row">
                  <Link
                    to={slide.primary.to}
                    className="group inline-flex items-center gap-3 rounded-xl bg-linear-to-r from-[#b82e5d] to-[#8b1538] px-5 sm:px-8 py-3 sm:py-4 text-lg sm:text-xl font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:from-[#c93668] hover:to-[#a01b48] hover:shadow-2xl"
                  >
                    {slide.primary.label}
                    <LuArrowRight className="size-5 rtl:-scale-x-100 transition-transform duration-300 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </Link>
                  <Link
                    to={slide.secondary.to}
                    className="rounded-xl border-2 border-white/60 bg-white/5 px-5 sm:px-8 py-3 sm:py-4 text-lg sm:text-xl font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#8b1538] hover:shadow-2xl"
                  >
                    {slide.secondary.label}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all duration-500 hover:bg-white ${
              i === active ? "w-8 bg-white" : "w-2.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}