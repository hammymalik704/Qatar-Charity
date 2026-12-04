import {
  LuHeart,
  LuDollarSign,
  LuTarget,
  LuTruck,
  LuAward,
} from "react-icons/lu";
import Reveal from "../../common/reveal";

const steps = [
  {
    icon: LuDollarSign,
    title: "You Donate",
    text: "Your contribution is securely received through our platform.",
  },
  {
    icon: LuTarget,
    title: "Allocation",
    text: "Funds are allocated to verified charity campaigns.",
  },
  {
    icon: LuTruck,
    title: "Distribution",
    text: "Money is distributed to provide food, shelter, or healthcare.",
  },
  {
    icon: LuAward,
    title: "Impact",
    text: "Donors receive updates with photos, stories, and real outcomes.",
  },
];

export default function DonationProcess() {
  return (
    <section className="overflow-x-clip bg-linear-to-b from-white via-[#fdf7f9] to-[#fdf2f6] pb-20 pt-[70px]">
      <div className="mx-auto w-full max-w-[1168px] px-4">
        <div className="text-center">
          <Reveal animation="zoom">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fce4ee] px-4 py-2 text-base text-[#b03360] transition duration-300 hover:scale-105 hover:shadow-md">
              <LuHeart className="size-4" />
              <span>Transparent Process</span>
            </div>
          </Reveal>
          <Reveal animation="up" delay={150}>
            <h2 className="mt-5 text-3xl font-bold text-[#111827] sm:text-4xl">
              What Happens With Your{" "}
              <span className="text-[#b03360]">Donation?</span>
            </h2>
          </Reveal>
          <Reveal animation="up" delay={300}>
            <p className="mx-auto mt-3 max-w-3xl text-lg leading-7 text-[#4b5563] sm:text-xl">
              Every contribution goes through a carefully managed process to
              ensure maximum impact and transparency.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal
                key={step.title}
                animation="up"
                delay={index * 150}
                className="h-full"
              >
                <div className="group flex h-full cursor-default flex-col items-center rounded-3xl bg-white p-8 text-center shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="flex size-16 items-center justify-center rounded-2xl bg-[#b03360] text-white shadow-lg transition duration-500 group-hover:scale-110">
                    <Icon className="size-8" />
                  </div>
                  <div className="mt-6 flex size-8 items-center justify-center rounded-full bg-[#fce4ee] text-sm font-bold text-[#b03360]">
                    {index + 1}
                  </div>
                  <h3 className="mt-4 text-lg sm:text-xl font-bold text-[#111827]">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}