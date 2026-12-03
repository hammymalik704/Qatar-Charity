import { FaHandshakeSimple, FaCircleDollarToSlot, FaFaceSmile } from "react-icons/fa6";
import Reveal from "../../common/reveal";

const heroImage = "/images/camphero.avif";

const steps = [
  {
    icon: FaHandshakeSimple,
    color: "text-[#5038ee]",
    title: "Choose a Campaign",
    text: "Browse through various causes and select the campaign you'd like to support. Every campaign is transparent with clear goals.",
    delay: 0,
  },
  {
    icon: FaCircleDollarToSlot,
    color: "text-[#00a63e]",
    title: "Make a Donation",
    text: "Contribute securely through our platform. Even the smallest amount can bring life-changing impact to someone in need.",
    delay: 150,
  },
  {
    icon: FaFaceSmile,
    color: "text-[#f0b100]",
    title: "See the Impact",
    text: "Track the progress of campaigns you supported and witness the real change your contribution has created.",
    delay: 300,
  },
];

const Hero = () => {
  return (
    <>
      <section className="relative z-10 flex min-h-[560px] items-center justify-center overflow-hidden px-4 shadow-[0_10px_30px_rgba(0,0,0,0.18)] lg:min-h-[680px]">
        <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#8b1538]/60" />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative flex flex-col items-center text-center">
          <Reveal animation="zoom">
            <FaHandshakeSimple size={60} className="text-[#f5eeee]" />
          </Reveal>

          <Reveal animation="up" delay={100}>
            <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl">Start Your Charity Campaign</h1>
          </Reveal>

          <Reveal animation="up" delay={200}>
            <p className="mx-auto mt-3 max-w-[700px] text-lg text-white/90 sm:text-xl">
              Share your story, raise awareness, and inspire people to make a difference through collective support.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="overflow-x-clip bg-white pb-20 pt-20">
        <div className="mx-auto w-full max-w-6xl px-4">
          <Reveal animation="up">
            <h2 className="text-center text-3xl font-bold text-[#1e293b] sm:text-[32px]">How It Works</h2>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-12">
            {steps.map((item) => (
              <Reveal key={item.title} animation="up" delay={item.delay} className="h-full">
                <div className="group flex h-full flex-col items-center rounded-3xl border border-black/5 bg-[#f9fafb] p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(0,0,0,0.12)]">
                  <item.icon
                    size={48}
                    className={`${item.color} transition-transform duration-300 group-hover:scale-110`}
                  />
                  <h3 className="mt-6 text-xl font-medium text-[#1e293b] sm:text-[22px]">{item.title}</h3>
                  <p className="mt-4 text-base leading-[26px] text-[#4b5563] sm:text-[17px]">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;