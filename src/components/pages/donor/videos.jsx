import { LuVideo, LuPlay } from "react-icons/lu";
import Reveal from "../../common/reveal";

const videos = [
  { id: "SHQWUERptAM", title: "Clean water changes everything" },
  { id: "rTJADmumiL4", title: "With better access to safe water, a girl's life changes" },
  { id: "bdBG5VO01e0", title: "The charity: water story" },
];

export default function Videos() {
  return (
    <section className="overflow-x-clip bg-linear-to-b from-[#fdf2f6] to-[#fcf3f7] pb-16 pt-6">
      <div className="mx-auto w-full max-w-[1168px] px-4">
        <div className="text-center">
          <Reveal animation="zoom">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fce4ee] px-4 py-2 text-base text-[#b03360] transition duration-300 hover:scale-105 hover:shadow-md">
              <LuVideo className="size-5" />
              <span>See Our Impact</span>
            </div>
          </Reveal>
          <Reveal animation="up" delay={150}>
            <h2 className="mt-4 text-3xl font-bold text-[#111827] sm:text-4xl rtl:flex rtl:flex-row-reverse rtl:flex-wrap rtl:justify-center rtl:gap-x-3">
              Witness the <span className="text-[#b03360]">Difference</span>
            </h2>
          </Reveal>
          <Reveal animation="up" delay={300}>
            <p className="mx-auto mt-3 max-w-3xl text-lg text-[#4b5563] sm:text-xl">
              Watch these videos to see how your donations transform lives and
              communities.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {videos.map((video, index) => (
            <Reveal
              key={video.id}
              animation="zoom"
              delay={index * 150}
              className="h-full"
            >
              <div className="group relative h-64 overflow-hidden rounded-3xl bg-black shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl md:h-[259px]">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
                <div className="pointer-events-none absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#b03360] text-white shadow-lg transition duration-500 group-hover:scale-110 group-hover:bg-[#8b1538]">
                  <LuPlay className="size-8" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}