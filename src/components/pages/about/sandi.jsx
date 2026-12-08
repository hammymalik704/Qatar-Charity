import { Link } from "react-router-dom";
import { LuShield, LuDatabase, LuUsers } from "react-icons/lu";
import Reveal from "../../common/reveal";

const cards = [
  {
    icon: LuShield,
    title: "Fairness & Security",
    text: "Prevents duplicate beneficiaries, ensuring aid reaches those who truly need it.",
    image: "/images/sandi1.jpg",
  },
  {
    icon: LuDatabase,
    title: "Unified Records",
    text: "Maintains a centralized national database of all charitable transactions.",
    image: "/images/sandi2.jpg",
  },
  {
    icon: LuUsers,
    title: "Collaboration",
    text: "Connects charities, government, and donors for more impactful giving.",
    image: "/images/sandi3.jpg",
  },
];

export default function Sandi() {
  return (
    <section className="overflow-x-clip bg-[#f3efec] pb-24 pt-24">
      <div className="mx-auto max-w-[1296px] px-4 xl:px-0">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal animation="left">
              <h2 className="text-4xl font-extrabold text-[#4e3427] sm:text-5xl rtl:flex rtl:flex-row-reverse rtl:flex-wrap rtl:gap-x-3">
                What is <span className="text-[#8b1538]">Sandi?</span>
              </h2>
            </Reveal>
            <Reveal animation="left" delay={150}>
              <p className="mt-8 text-base leading-relaxed text-[#374151] sm:text-lg">
                Sandi is Qatar's national platform for charitable and social
                aid management. It ensures fairness, security, and
                transparency in donations by unifying data across
                organizations, preventing fraud, and building trust between
                donors, charities, and beneficiaries.
              </p>
            </Reveal>
            <Reveal animation="up" delay={300}>
              <Link
                to="/about#oversight"
                className="mt-9 inline-block rounded-full bg-[#8b1538] px-5 sm:px-8 py-3 text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#a01b48] hover:shadow-xl"
              >
                Learn More
              </Link>
            </Reveal>
          </div>

          <Reveal animation="right" delay={200}>
            <div className="group h-72 overflow-hidden rounded-3xl border-4 border-[#ecd9da] shadow-2xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(139,21,56,0.3)] sm:h-[416px]">
              <img
                src="/images/sandiM.jpg"
                alt="Children listening"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal
                key={card.title}
                animation="up"
                delay={index * 150}
                className="h-full"
              >
                <div className="group relative flex h-73 cursor-default flex-col items-center justify-end overflow-hidden rounded-3xl p-8 text-center text-white shadow-xl transition duration-500 hover:-translate-y-3 hover:shadow-2xl">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-b from-[#722f37]/65 via-[#722f37]/75 to-[#5a1f2d]/85 transition-opacity duration-500 group-hover:opacity-70" />
                  <div className="relative z-10 flex flex-col items-center">
                    <Icon className="mb-5 size-14 transition-transform duration-500 group-hover:scale-110" />
                    <h3 className="mb-2 text-xl sm:text-2xl font-bold">{card.title}</h3>
                    <p className="text-sm leading-relaxed text-white/90">
                      {card.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}