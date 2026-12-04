import { Link } from "react-router-dom";
import Reveal from "../../common/reveal";

const Cta = () => {
  return (
    <section className="overflow-x-clip bg-[#722f37] px-4 py-20">
      <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
        <Reveal animation="up">
          <h2 className="text-3xl font-bold text-[#f3eeea] sm:text-4xl">Be Part of the Change Today</h2>
        </Reveal>

        <Reveal animation="up" delay={150}>
          <p className="mx-auto mt-6 max-w-[840px] text-base leading-relaxed text-[#f3eeea]/90 sm:text-xl">
            Your contribution can bring hope to communities in need. Start supporting a campaign now and help us create a better tomorrow.
          </p>
        </Reveal>

        <Reveal animation="zoom" delay={300} className="mt-8">
          <Link
            to="/campaigns"
            className="inline-block rounded-full bg-[#f3eeea] px-5 sm:px-8 py-3.5 text-lg font-semibold text-[#722f37] shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-white hover:shadow-2xl"
          >
            Donate Now
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default Cta;