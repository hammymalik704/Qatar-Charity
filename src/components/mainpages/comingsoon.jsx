import { Link } from "react-router-dom";
import { FiClock } from "react-icons/fi";

export default function ComingSoonPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#f3efec] px-4 pb-16 pt-32">
      <div className="max-w-md text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#f7e8ed] text-[#8b1538]">
          <FiClock className="size-8" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-[#4e3427] sm:text-3xl">
          This page is coming soon
        </h1>
        <p className="mt-3 text-base text-[#4b5563]">
          We are still working on this page. Please check back later.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-xl bg-[#8b1538] px-6 py-3 text-base font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#a01b48]"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
