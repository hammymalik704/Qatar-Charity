import { Link } from "react-router-dom";
import Reveal from "../../common/reveal";

const image = "/images/chero.avif";

export default function ContactHero() {
  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-28">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-[#5a1f2d]/75 via-[#722f37]/65 to-[#6b1a2b]/75" />

      <div className="pointer-events-none absolute left-[24%] top-[26%] hidden size-28 -translate-x-1/2 animate-[bounce_8s_infinite] rounded-full border-2 border-white/20 bg-white/5 sm:block" />
      <div className="pointer-events-none absolute left-[76%] top-[72%] hidden size-20 -translate-x-1/2 animate-[bounce_6s_infinite] rounded-full border-2 border-white/20 bg-white/5 sm:block" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <Reveal animation="down">
          <h1 className="font-['Times_New_Roman',serif] text-4xl font-bold leading-tight text-[#f3efec] sm:text-6xl lg:text-7xl">
            We'd love to hear from you
          </h1>
        </Reveal>

        <Reveal animation="zoom" delay={200}>
          <div className="mt-8 h-[3px] w-24 rounded-full bg-linear-to-r from-[#8b1538] to-[#d4698a]" />
        </Reveal>

        <Reveal animation="up" delay={350}>
          <p className="mx-auto mt-9 max-w-[690px] text-lg font-light leading-8 text-white/90 sm:text-xl sm:leading-9 lg:text-2xl lg:leading-10">
            Whether it's about donations, receipts, or support — our team is
            here to help you.{" "}
            <span className="inline-block rounded-md bg-[#8b1538]/40 px-3 font-medium text-[#f5a9cf] transition duration-300 hover:bg-[#8b1538]/60">
              We reply within 24 hours
            </span>{" "}
            .
          </p>
        </Reveal>

        <Reveal animation="up" delay={500}>
          <div className="mt-12 flex w-full flex-col items-center justify-center gap-6 sm:w-auto sm:flex-row">
            <Link
              to="/campaigns"
              className="w-full rounded-xl bg-linear-to-r from-[#5a3a2e] to-[#a01b48] px-6 sm:px-10 py-3.5 text-lg font-medium text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:from-[#4e3427] hover:to-[#b82e5d] hover:shadow-2xl sm:w-auto"
            >
              View Campaigns
            </Link>
            <Link
              to="/campaigns"
              className="w-full rounded-xl border-2 border-white px-6 sm:px-10 py-3.5 text-lg font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#8b1538] hover:shadow-2xl sm:w-auto"
            >
              Get Started
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}