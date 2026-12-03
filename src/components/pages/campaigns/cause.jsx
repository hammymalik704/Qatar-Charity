import Reveal from "../../common/reveal";

const causeImage = "/images/cause.avif";

const Cause = () => {
  return (
    <section className="overflow-x-clip bg-[#f9fafb] py-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 lg:grid-cols-2 lg:gap-12">
        <Reveal animation="right">
          <div className="group aspect-[3/2] w-full overflow-hidden rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.15)] transition-shadow duration-500 hover:shadow-[0_28px_55px_rgba(0,0,0,0.22)]">
            <img
              src={causeImage}
              alt="Children smiling"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </Reveal>

        <div>
          <Reveal animation="left" delay={100}>
            <h2 className="text-3xl font-bold text-[#1e293b] sm:text-[32px]">About Our Cause</h2>
          </Reveal>

          <Reveal animation="up" delay={200}>
            <p className="mt-3 text-base leading-[26px] text-[#4b5563] sm:text-[17px]">
              We are committed to making a difference by supporting vulnerable communities through education, healthcare, and emergency relief. Every campaign is designed to bring real change to those who need it most.
            </p>
          </Reveal>

          <Reveal animation="up" delay={300}>
            <p className="mt-6 text-base leading-[26px] text-[#4b5563] sm:text-[17px]">
              With your support, we've impacted thousands of lives, built schools, provided medical aid, and delivered relief during natural disasters. Together, we can continue to spread hope and kindness.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Cause;