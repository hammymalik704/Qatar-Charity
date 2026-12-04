import { Link } from "react-router-dom";
import Reveal from "../../common/reveal";

const image = "/images/cta.jpg";

export default function AboutCta() {
  return (
    <section className="relative isolate flex min-h-[409px] items-center justify-center overflow-hidden px-4 py-20">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 -z-10 bg-[#ff0000] mix-blend-multiply" />

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center text-white">
        <Reveal animation="up">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl lg:leading-[1.27]">
            Join us in making donations transparent and impactful
          </h2>
        </Reveal>

        <Reveal animation="up" delay={150}>
          <p className="mt-4 text-base text-white/95 sm:text-xl">
            Be part of a trusted system backed by{" "}
            <span className="font-bold">RACA</span> & integrated with{" "}
            <span className="font-bold">Sandi</span>
          </p>
        </Reveal>

        <Reveal animation="zoom" delay={300}>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
            <Link
              to="/campaigns"
              className="rounded-lg bg-white px-5 sm:px-8 py-3 text-lg font-medium text-[#8b1538] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#f3efec] hover:shadow-2xl"
            >
              Donate Now
            </Link>
            <Link
              to="/contact"
              className="rounded-lg border border-white px-5 sm:px-8 py-3 text-lg font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#8b1538] hover:shadow-2xl"
            >
              Register as Charity
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}