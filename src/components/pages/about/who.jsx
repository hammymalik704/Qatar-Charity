import { Link } from "react-router-dom";
import { LuShield, LuUsers, LuHeartHandshake } from "react-icons/lu";
import Reveal from "../../common/reveal";

const cards = [
  {
    icon: LuShield,
    title: "Security",
    text: "Every donation is encrypted, monitored, and protected under Qatar's compliance laws.",
    image: "/images/who1.jpg",
    animation: "right",
  },
  {
    icon: LuUsers,
    title: "Transparency",
    text: "Track your donations with complete visibility from donor to beneficiary.",
    image: "/images/who2.jpg",
    animation: "up",
  },
  {
    icon: LuHeartHandshake,
    title: "Trust",
    text: "Backed by RACA & integrated with Sandi for fairness and accountability.",
    image: "/images/who3.jpg",
    animation: "left",
  },
];

export default function Who() {
  return (
    <section className="overflow-x-clip bg-white pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <Reveal animation="down">
            <h2 className="text-4xl font-extrabold text-[#4e3427] sm:text-5xl">
              Who <span className="text-[#8b1538]">We Are</span>
            </h2>
          </Reveal>
          <Reveal animation="up" delay={150}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#4b5563] sm:text-lg">
              We are Qatar's trusted national donation platform, dedicated to
              building secure, transparent, and impactful giving experiences.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal
                key={card.title}
                animation={card.animation}
                delay={index * 150}
                className="h-full"
              >
                <div className="group relative h-full min-h-73 cursor-default overflow-hidden rounded-3xl shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover blur-[2px] transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-b from-[#722f37]/85 via-[#722f37]/80 to-[#b82e5d]/50 transition-opacity duration-500 group-hover:opacity-90" />
                  <div className="relative z-10 flex flex-col items-center px-5 sm:px-8 pb-8 pt-10 text-center text-white">
                    <Icon className="mb-6 text-4xl sm:text-6xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
                    <h3 className="mb-4 text-xl sm:text-2xl font-bold">{card.title}</h3>
                    <p className="text-base leading-relaxed text-white/90">
                      {card.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-24 lg:mt-36">
          <Reveal animation="zoom">
            <div className="rounded-4xl border border-[#e8e1dc] bg-linear-to-r from-[#f3efec] via-[#fbfaf9] to-[#f3efec] px-6 pb-10 pt-10 text-center shadow-2xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(139,21,56,0.25)] sm:px-12">
              <h2 className="text-3xl font-extrabold text-[#8b1538] sm:text-4xl">
                Our Mission
              </h2>
              <p className="mx-auto mt-6 max-w-4xl text-lg leading-normal text-[#1e293b] sm:text-xl">
                To revolutionize charitable giving in Qatar by combining
                innovation, compliance, and compassion and ensuring every
                contribution reaches those in need with maximum impact.
              </p>
              <Link
                to="/about#oversight"
                className="mt-8 inline-block rounded-full bg-[#8b1538] px-5 sm:px-8 py-3 text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#a01b48] hover:shadow-xl"
              >
                Learn More
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}