import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import Reveal from "../common/reveal";

const initial = { email: "", password: "" };

const field =
  "h-[41px] w-full rounded-lg border border-[#111827] bg-white pl-10 text-lg text-[#111827] outline-none transition duration-300 placeholder:text-[#6b7280] hover:border-[#8b1538] focus:border-[#8b1538] focus:ring-4 focus:ring-[#8b1538]/15";

export default function LoginPage() {
  const [form, setForm] = useState(initial);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (e) => {
    setDone(false);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setDone(false);
    timer.current = setTimeout(() => {
      setLoading(false);
      setDone(true);
      setForm(initial);
    }, 1200);
  };

  return (
    <main className="flex min-h-screen justify-center overflow-x-clip bg-[#8b1538] px-4 pb-20 pt-32 sm:pt-[139px]">
      <div className="w-full max-w-[775px]">
        <Reveal animation="up">
          <div className="overflow-hidden rounded-xl border border-[#e5d5da] bg-white shadow-2xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)]">
            <div className="flex h-[85px] items-center justify-center bg-[#f0e4e8] px-4">
              <Reveal animation="down" delay={200}>
                <h1 className="font-serif text-3xl font-bold text-[#111827] sm:text-4xl">
                  Join The Movement
                </h1>
              </Reveal>
            </div>

            <form onSubmit={submit} className="p-8">
              <Reveal animation="up" delay={250}>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-lg font-semibold leading-7 text-[#111827]"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <FaEnvelope className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-[#111827]" />
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={change}
                      placeholder="Enter your email"
                      autoComplete="email"
                      required
                      className={`${field} pr-4`}
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal animation="up" delay={350}>
                <div className="mt-4">
                  <label
                    htmlFor="password"
                    className="mb-2 block text-lg font-semibold leading-7 text-[#111827]"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <FaLock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-[#111827]" />
                    <input
                      id="password"
                      type={show ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={change}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className={`${field} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      aria-label={show ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-[#111827] transition duration-300 hover:scale-125 hover:text-[#8b1538]"
                    >
                      {show ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
              </Reveal>

              <Reveal animation="up" delay={450}>
                <div className="mt-6.5 text-right">
                  <Link
                    to="/forgot-password"
                    className="text-base text-[#111827] transition duration-300 hover:text-[#8b1538] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>
              </Reveal>

              <Reveal animation="zoom" delay={550}>
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 flex h-10 w-full items-center justify-center gap-3 rounded-lg bg-linear-to-r from-[#8b1538] to-[#6b0f2b] text-lg font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:from-[#a01b48] hover:to-[#7d1233] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-80"
                >
                  {loading && (
                    <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  )}
                  {loading ? "Signing in..." : "Login"}
                </button>
              </Reveal>

              <p
                className={`text-center text-base font-medium text-[#8b1538] transition-all duration-500 ${
                  done
                    ? "mt-4 translate-y-0 opacity-100"
                    : "mt-0 h-0 translate-y-2 overflow-hidden opacity-0"
                }`}
              >
                Login successful.
              </p>

              <Reveal animation="up" delay={650}>
                <p className="mt-6.5 text-center text-base text-[#111827]">
                  Don't have an account?{" "}
                  <Link
                    to="/signup"
                    className="font-bold transition duration-300 hover:text-[#8b1538] hover:underline"
                  >
                    Sign Up
                  </Link>
                </p>
              </Reveal>
            </form>
          </div>
        </Reveal>
      </div>
    </main>
  );
}