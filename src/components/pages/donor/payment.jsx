import { Link } from "react-router-dom";
import { FaCreditCard, FaQrcode } from "react-icons/fa";
import { LuLandmark, LuWallet } from "react-icons/lu";
import Reveal from "../../common/reveal";

const image = "/images/pay.avif";

const methods = [
  {
    icon: FaCreditCard,
    title: "Credit Card",
    text: "Make fast and secure payments using your credit card online.",
  },
  {
    icon: LuLandmark,
    title: "Bank Transfer",
    text: "Easily transfer funds directly from your trusted bank account.",
  },
  {
    icon: FaQrcode,
    title: "QR Code",
    text: "Quickly scan a QR code to complete safe payments.",
  },
  {
    icon: LuWallet,
    title: "Digital Wallet",
    text: "Pay conveniently with PayPal, Apple Pay, or Google Pay services.",
  },
];

export default function Payment() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-14 sm:pb-32">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center bg-scroll md:bg-fixed"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#b82e5d]/35 via-[#c94b6c]/60 to-[#c23a60]/80" />

      <div className="mx-auto w-full max-w-[1536px] px-5">
        <Reveal animation="down">
          <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">
            Choose a Payment Method
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((method, index) => {
            const Icon = method.icon;
            return (
              <Reveal
                key={method.title}
                animation="up"
                delay={index * 150}
                className="h-full"
              >
                <div className="group flex h-full cursor-default flex-col items-center rounded-3xl bg-white p-6 text-center shadow-xl transition duration-300 ease-out hover:rotate-1 hover:scale-105 hover:shadow-2xl">
                  <Icon className="size-8 text-[#a82c5b] transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="mt-5 text-lg sm:text-xl font-semibold text-[#111827]">
                    {method.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-[#4b5563]">
                    {method.text}
                  </p>
                  <div className="mt-auto pt-4">
                    <Link
                      to="/campaigns"
                      className="inline-block rounded-lg bg-[#a82c5b] px-6 py-2 text-base font-medium text-white shadow-md transition duration-300 hover:bg-[#8b1538] hover:shadow-lg"
                    >
                      Donate
                    </Link>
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