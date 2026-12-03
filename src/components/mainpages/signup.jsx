import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import Reveal from "../common/reveal";

const initial = { name: "", email: "", password: "", confirm: "" };

const field =
  "h-[41px] w-full rounded-lg border border-[#111827] bg-white pl-10 text-lg text-[#111827] outline-none transition duration-300 placeholder:text-[#6b7280] hover:border-[#8b1538] focus:border-[#8b1538] focus:ring-4 focus:ring-[#8b1538]/15";

const label = "mb-2 block text-lg font-semibold leading-7 text-[#111827]";

const icon =
  "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-[#111827]";

const eye =
  "absolute right-4 top-1/2 -translate-y-1/2 text-lg text-[#111827] transition duration-300 hover:scale-125 hover:text-[#8b1538]";

export default function SignupPage() {
  const [form, setForm] = useState(initial);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (e) => {
    setDone(false);
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    if (loading) return;
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    timer.current = setTimeout(() => {
      setLoading(false);
      setDone(true);
      setForm(initial);
    }, 1200);
  };

  return (
    <main className="flex min-h-screen justify-center overflow-x-clip bg-[#8b1538] px-4 pb-20 pt-32 sm:pt-[130px]">
      <div className="w-full max-w-[776px]">
        <Reveal animation="up">
          <div className="overflow-hidden rounded-xl border border-[#e5d5da] bg-white shadow-2xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)]">
            <div className="flex h-[85px] items-center justify-center bg-[#f0e4e8] px-4">
              <Reveal animation="down" delay={200}>
                <h1 className="font-serif text-3xl font-bold text-[#111827] sm:text-4xl">
                  Create Hope Today
                </h1>
              </Reveal>
            </div>

            <form onSubmit={submit} className="p-8">
              <Reveal animation="up" delay={250}>
                <div>
                  <label htmlFor="name" className={label}>
                    Full Name
                  </label>
                  <div className="relative">
                    <FaUser className={icon} />
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={change}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                      className={`${field} pr-4`}
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal animation="up" delay={330}>
                <div className="mt-4">
                  <label htmlFor="email" className={label}>
                    Email Address
                  </label>
                  <div className="relative">
                    <FaEnvelope className={icon} />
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

              <Reveal animation="up" delay={410}>
                <div className="mt-4">
                  <label htmlFor="password" className={label}>
                    Password
                  </label>
                  <div className="relative">
                    <FaLock className={icon} />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={change}
                      placeholder="Enter your password"
                      autoComplete="new-password"
                      required
                      className={`${field} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className={eye}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
              </Reveal>

              <Reveal animation="up" delay={490}>
                <div className="mt-4">
                  <label htmlFor="confirm" className={label}>
                    Confirm Password
                  </label>
                  <div className="relative">
                    <FaLock className={icon} />
                    <input
                      id="confirm"
                      type={showConfirm ? "text" : "password"}
                      name="confirm"
                      value={form.confirm}
                      onChange={change}
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                      required
                      className={`${field} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      aria-label={showConfirm ? "Hide password" : "Show password"}
                      className={eye}
                    >
                      {showConfirm ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
              </Reveal>

              <p
                className={`text-center text-base font-medium text-red-600 transition-all duration-500 ${
                  error
                    ? "mt-4 translate-y-0 opacity-100"
                    : "mt-0 h-0 translate-y-2 overflow-hidden opacity-0"
                }`}
              >
                {error}
              </p>

              <Reveal animation="zoom" delay={570}>
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 flex h-10 w-full items-center justify-center gap-3 rounded-lg bg-linear-to-r from-[#8b1538] to-[#6b0f2b] text-lg font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:from-[#a01b48] hover:to-[#7d1233] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-80"
                >
                  {loading && (
                    <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  )}
                  {loading ? "Creating account..." : "Sign Up"}
                </button>
              </Reveal>

              <p
                className={`text-center text-base font-medium text-[#8b1538] transition-all duration-500 ${
                  done
                    ? "mt-4 translate-y-0 opacity-100"
                    : "mt-0 h-0 translate-y-2 overflow-hidden opacity-0"
                }`}
              >
                Account created successfully.
              </p>

              <Reveal animation="up" delay={650}>
                <p className="mt-6.5 text-center text-base text-[#111827]">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-bold transition duration-300 hover:text-[#8b1538] hover:underline"
                  >
                    Login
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