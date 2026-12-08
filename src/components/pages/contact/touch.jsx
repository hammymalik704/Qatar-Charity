import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPaperPlane,
  FaUser,
  FaEnvelope,
  FaHeading,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaQuestionCircle,
  FaFileAlt,
  FaComments,
} from "react-icons/fa";
import Reveal from "../../common/reveal";

const topics = [
  "General Inquiry",
  "Donation Support",
  "Receipts",
  "Charity Registration",
  "Other",
];

const info = [
  {
    icon: FaEnvelope,
    title: "Email",
    value: "support@charity.org",
    note: "Typically replies within 24 hours",
  },
  {
    icon: FaPhoneAlt,
    title: "Phone",
    value: "+123 456 7890",
    note: "WhatsApp Available (9AM - 5PM)",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Office",
    value: "123 Charity Street, City, Country",
    note: "Visit by appointment only",
  },
];

const support = [
  {
    icon: FaFileAlt,
    title: "Download Receipts",
    text: "Access your donation records",
    to: "/donor",
  },
  {
    icon: FaComments,
    title: "Donation History / FAQs",
    text: "View your contributions and common questions",
    to: "/donor",
  },
  {
    icon: FaQuestionCircle,
    title: "Need Help? Visit FAQs",
    text: "Find answers to common questions",
    to: "/#faq",
  },
];

const initial = { name: "", email: "", topic: "", subject: "", message: "" };

const field =
  "h-12 sm:h-[54px] w-full rounded-xl border border-gray-200 bg-white text-lg text-[#111827] outline-none transition duration-300 placeholder:text-[#6b7280] hover:border-[#d4a1b3] focus:border-[#8b1538] focus:ring-4 focus:ring-[#8b1538]/10";

export default function GetInTouch() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  const change = (e) => {
    setSent(false);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    setForm(initial);
    setSent(true);
  };

  return (
    <section className="overflow-x-clip bg-white pb-20 pt-20">
      <div className="mx-auto w-full max-w-[1536px] px-4 sm:px-8">
        <div className="text-center">
          <Reveal animation="down">
            <h2 className="font-serif text-4xl font-bold text-[#111827] sm:text-[40px]">
              Get In Touch
            </h2>
          </Reveal>
          <Reveal animation="up" delay={150}>
            <p className="mx-auto mt-2 max-w-3xl text-lg text-[#4b5563] sm:text-xl">
              We'd love to hear from you. Reach out to us with any questions or
              inquiries.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal animation="left">
            <form
              onSubmit={submit}
              className="overflow-hidden rounded-3xl bg-white shadow-2xl transition duration-500 hover:shadow-[0_30px_60px_-15px_rgba(139,21,56,0.3)]"
            >
              <div className="bg-linear-to-r from-[#8b1538] to-[#6b0f2b] px-5 sm:px-8 py-6 text-white">
                <div className="flex items-center gap-2 text-xl sm:text-2xl font-bold leading-8">
                  <FaPaperPlane className="text-xl sm:text-2xl" />
                  <span>Send us a Message</span>
                </div>
                <p className="mt-1 text-base leading-6 text-white/90">
                  We'll respond as soon as possible
                </p>
              </div>

              <div className="flex flex-col gap-6 p-8 lg:pb-[170px]">
                <div className="relative">
                  <FaUser className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-base text-[#94a3b8]" />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={change}
                    placeholder="Your Full Name"
                    required
                    className={`${field} ps-10 pe-4`}
                  />
                </div>

                <div className="relative">
                  <FaEnvelope className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-base text-[#94a3b8]" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={change}
                    placeholder="Your Email Address"
                    required
                    className={`${field} ps-10 pe-4`}
                  />
                </div>

                <select
                  name="topic"
                  value={form.topic}
                  onChange={change}
                  required
                  className={`${field} appearance-none px-4 text-black`}
                >
                  <option value="" disabled>
                    Choose a Topics
                  </option>
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>

                <div className="relative">
                  <FaHeading className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-lg sm:text-xl text-[#94a3b8]" />
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={change}
                    placeholder="Subject"
                    required
                    className={`${field} ps-10 pe-4`}
                  />
                </div>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={change}
                  placeholder="Your Message"
                  required
                  className="h-[150px] w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-4 text-lg text-[#111827] outline-none transition duration-300 placeholder:text-[#6b7280] hover:border-[#d4a1b3] focus:border-[#8b1538] focus:ring-4 focus:ring-[#8b1538]/10"
                />

                <div className="mt-2">
                  <button
                    type="submit"
                    className="flex h-12 sm:h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#8b1538] text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#a01b48] hover:shadow-xl active:translate-y-0"
                  >
                    <FaPaperPlane className="text-base" />
                    Send Message
                  </button>
                  <p
                    className={`mt-4 text-center text-base font-medium text-[#8b1538] transition-all duration-500 ${
                      sent ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                    }`}
                  >
                    Thank you! Your message has been sent.
                  </p>
                </div>
              </div>
            </form>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal animation="right">
              <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
                  <FaMapMarkerAlt className="text-xl sm:text-2xl text-[#8b1538]" />
                  <h3 className="text-xl sm:text-2xl font-bold leading-8 text-[#111827]">
                    Contact Information
                  </h3>
                </div>

                <div className="mt-7 flex flex-col gap-6">
                  {info.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="group flex items-start gap-4">
                        <div className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-[#f9d3e4] text-[#8b1538] transition duration-300 group-hover:scale-110 group-hover:bg-[#8b1538] group-hover:text-white">
                          <Icon className="text-lg" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold leading-snug text-[#111827]">
                            {item.title}
                          </h4>
                          <p className="text-lg leading-snug text-[#374151]">
                            {item.value}
                          </p>
                          <p className="mt-1 text-sm leading-snug text-[#6b7280]">
                            {item.note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal animation="right" delay={150}>
              <div className="rounded-3xl border border-gray-100 bg-white p-8 pb-9 shadow-xl transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
                  <FaQuestionCircle className="text-xl sm:text-2xl text-[#8b1538]" />
                  <h3 className="text-xl sm:text-2xl font-bold leading-8 text-[#111827]">
                    Quick Support
                  </h3>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  {support.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        to={item.to}
                        className="group flex items-center gap-4 rounded-xl p-4 transition duration-300 ltr:hover:translate-x-1 rtl:hover:-translate-x-1 hover:bg-[#fdf2f6]"
                      >
                        <div className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-[#f9d3e4] text-[#8b1538] transition duration-300 group-hover:scale-110 group-hover:bg-[#8b1538] group-hover:text-white">
                          <Icon className="text-lg" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold leading-6 text-[#111827] transition-colors duration-300 group-hover:text-[#8b1538]">
                            {item.title}
                          </h4>
                          <p className="text-[15px] leading-5 text-[#4b5563]">
                            {item.text}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}