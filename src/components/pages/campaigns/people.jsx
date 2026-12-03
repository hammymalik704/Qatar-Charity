import Reveal from "../../common/reveal";

const people = [
  {
    image: "/images/p1.jpg",
    name: "Sarah Johnson",
    role: "Donor",
    quote: "Supporting campaigns here has been an amazing experience. I can actually see the change my donation makes.",
    animation: "right",
    delay: 0,
  },
  {
    image: "/images/p2.jpg",
    name: "David Martinez",
    role: "Volunteer",
    quote: "Being a volunteer taught me the value of community support. This platform has transformed countless lives.",
    animation: "up",
    delay: 150,
  },
  {
    image: "/images/p3.jpg",
    name: "Aisha Khan",
    role: "Beneficiary",
    quote: "Thanks to the donors, my village received clean water. This has truly changed our daily lives for the better.",
    animation: "left",
    delay: 300,
  },
];

const People = () => {
  return (
    <section className="overflow-x-clip bg-[#f3f4f6] pb-20 pt-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <Reveal animation="up">
          <h2 className="text-center text-3xl font-bold text-[#1e293b] sm:text-[32px]">What People Say</h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-10">
          {people.map((item) => (
            <Reveal key={item.name} animation={item.animation} delay={item.delay} className="h-full">
              <div className="group flex h-full flex-col items-center rounded-3xl border border-black/5 bg-white p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(0,0,0,0.14)]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <p className="mt-[18px] text-base italic leading-6 text-[#4b5563] sm:text-[17px]">{`"${item.quote}"`}</p>
                <h3 className="mt-4 text-base font-semibold text-[#1e293b] sm:text-[17px]">{item.name}</h3>
                <p className="mt-0.5 text-base text-[#6b7280]">{item.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default People;