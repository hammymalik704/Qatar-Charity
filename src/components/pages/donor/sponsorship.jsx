import { Link } from "react-router-dom";
import { FaHandshake, FaChartLine, FaBuilding } from "react-icons/fa";
import Reveal from "../../common/reveal";

const cards = [
  {
    icon: FaHandshake,
    title: "Sponsorship Opportunities",
    text: "Choose from tailored sponsorship packages that align with your company’s CSR goals while supporting life-changing community initiatives.",
  },
  {
    icon: FaChartLine,
    title: "Verified Impact Reports",
    text: "Access transparent, data-driven reports that show the direct results of your contributions, ensuring accountability and trust.",
  },
  {
    icon: FaBuilding,
    title: "Branding Visibility",
    text: "Showcase your impact with recognition opportunities such as “Your company helped build 10 schools” and highlight your role in creating change.",
  },
];

export default function Sponsorship() {
  return (
    <section className="overflow-x-clip bg-[#f9fafb] pb-16 pt-[68px]">
      <div className="mx-auto w-full max-w-[1102px] px-4">
        <div className="text-center">
          <Reveal animation="down">
            <h2 className="text-3xl font-bold text-[#1e293b] sm:text-4xl">
              Corporate Sponsorship
            </h2>
          </Reveal>
          <Reveal animation="up" delay={150}>
            <p className="mx-auto mt-3 max-w-[680px] text-base leading-normal text-[#4b5563]">
              Partner with us to create long-lasting social impact. Our
              corporate sponsorship program provides verified reports, branding
              visibility, and impactful opportunities for companies to give
              back.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal
                key={card.title}
                animation="up"
                delay={index * 150}
                className="h-full"
              >
                <div className="group h-full cursor-default rounded-3xl bg-white p-6 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#fce4ee] text-[#b02f5c] transition duration-500 group-hover:scale-110 group-hover:bg-[#b02f5c] group-hover:text-white">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-5 text-lg sm:text-xl font-semibold text-[#1e293b]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[17px] leading-6 text-[#4b5563]">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Reveal animation="zoom" delay={200}>
            <Link
              to="/contact"
              className="inline-block rounded-full bg-[#b02f5c] px-6 py-2.5 text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#8b1538] hover:shadow-2xl"
            >
              Become a Corporate Partner
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}