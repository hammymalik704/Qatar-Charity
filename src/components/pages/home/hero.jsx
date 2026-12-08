import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiCheckCircle, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaHandHoldingHeart } from "react-icons/fa";
import ConsultModal from "../../common/consultmodal";

const heroImage = "/images/hhero.avif";

const slides = [
  {
    title: "Transparent Charitable Giving",
    text: "Qatar's first transparent donation platform with blockchain tracking from donor to beneficiary.",
    button: "Donate Now",
    link: "/campaigns",
  },
  {
    title: "Confidence in every contribution",
    text: "Every donation is tracked and verified. Complete transparency in real-time reporting and RACA oversight.",
    button: "Support a Cause",
    link: "/campaigns",
  },
  {
    title: "Make a Difference in Qatar",
    text: "Join thousands of donors helping communities across Qatar through verified, RACA-approved charities.",
    button: "View Campaigns",
    link: "/campaigns",
  },
];

const features = [
  "Integrated with Sandi",
  "Blockchain Transparency",
  "Real-time Tracking",
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const goTo = (index) => {
    if (index === current) return;
    setVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setVisible(true);
    }, 400);
  };

  const next = () => goTo((current + 1) % slides.length);
  const prev = () => goTo((current - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [current]);

  const slide = slides[current];

  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[linear-gradient(180deg,#7a2b38_0%,#8e1540_45%,#6e3b36_100%)]">
        <div className="relative mx-auto grid w-full max-w-[1348px] items-center gap-12 px-6 pb-24 pt-28 lg:grid-cols-2">
          <div className="relative">
            <div className="pointer-events-none absolute left-[262px] top-[400px] hidden h-32 w-32 rounded-full bg-white/10 lg:block" />

            <div
              className={`relative z-10 transition-all duration-400 ${
                visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white">
                  <FiCheckCircle size={20} />
                </span>
                <span className="text-sm font-medium text-white">
                  RACA Approved Platform
                </span>
              </div>

              <h1 className="mt-8 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/90 sm:text-xl">
                {slide.text}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to={slide.link}
                  className="rounded-lg bg-white px-5 sm:px-8 py-3 sm:py-4 text-base font-semibold text-[#8e1540] shadow-lg transition hover:bg-white/90"
                >
                  {slide.button}
                </Link>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="rounded-lg border-2 border-white px-5 sm:px-8 py-3 sm:py-4 text-base font-semibold text-white transition hover:bg-white/10"
                >
                  Consultation
                </button>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-12 gap-y-4">
                {features.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white">
                    <FiCheckCircle size={20} />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative w-full">
            <div className="pointer-events-none absolute -end-8 top-16 hidden h-24 w-24 rounded-full bg-white/10 md:block" />
            <div className="pointer-events-none absolute -bottom-[117px] -right-[91px] hidden h-40 w-40 rounded-full bg-white/10 md:block" />

            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
              <img
                src={heroImage}
                alt="Qatar Charity"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />

              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                <div className="absolute h-40 w-40 animate-[ringpulse_3s_ease-in-out_infinite] rounded-full border border-white/50 md:h-56 md:w-56 lg:h-72 lg:w-72" />
                <div className="absolute h-28 w-28 animate-[ringpulse_3s_ease-in-out_0.4s_infinite] rounded-full border border-white/50 md:h-40 md:w-40 lg:h-52 lg:w-52" />
                <div className="absolute h-20 w-20 animate-[ringpulse_3s_ease-in-out_0.8s_infinite] rounded-full border border-white/30 md:h-28 md:w-28 lg:h-40 lg:w-40" />
                <div className="relative flex h-14 w-14 animate-[heartpulse_3s_ease-in-out_infinite] items-center justify-center rounded-full bg-[#c0254f] text-white shadow-xl md:h-16 md:w-16 lg:h-20 lg:w-20">
                  <FaHandHoldingHeart className="text-2xl md:text-3xl lg:text-4xl" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-4">
          <button
            onClick={prev}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <FiChevronLeft size={20} className="rtl:rotate-180" />
          </button>
          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`rounded-full transition-all ${
                  current === index ? "h-4 w-4 bg-white" : "h-3 w-3 bg-white/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <FiChevronRight size={20} className="rtl:rotate-180" />
          </button>
        </div>
      </section>

      <ConsultModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default Hero;