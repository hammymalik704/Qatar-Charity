import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaHandHoldingHeart } from "react-icons/fa";
import {
  LuUser,
  LuPhone,
  LuMail,
  LuHeart,
  LuInfo,
  LuUpload,
  LuFileText,
  LuShield,
  LuScale,
  LuCalendar,
  LuX,
  LuSend,
  LuChevronDown,
} from "react-icons/lu";
import Reveal from "./reveal";

const wanted = ["Volunteer", "Donate", "Ask a Question", "Partner With Us"];
const contactWays = ["WhatsApp", "Phone Call", "Email"];
const whatsappNumber = "97400000000";
const maxFiles = 5;
const maxSize = 10 * 1024 * 1024;

const initial = {
  name: "",
  phone: "",
  email: "",
  want: "",
  message: "",
  contact: "",
  consent: false,
};

const label = "mb-2 block text-base font-medium text-[#4e3427]";

const card =
  "rounded-2xl border border-[#e8dfda] bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg";

const fieldBase =
  "w-full rounded-xl border border-[#e0d6d1] bg-white text-lg text-[#111827] outline-none transition duration-300 placeholder:text-[#8a7f7b] hover:border-[#c9a5a8] focus:border-[#722f37] focus:ring-4 focus:ring-[#722f37]/10";

const inputClass = `${fieldBase} h-12 sm:h-[50px] ps-12 pe-4`;

const selectClass = `${fieldBase} h-[47px] cursor-pointer appearance-none ps-5 pe-12 text-lg sm:text-xl`;

const iconClass =
  "pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-lg sm:text-xl text-[#8a7f7b]";

function Title({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-3 font-serif text-lg sm:text-xl text-[#6b2d35]">
      <Icon className="size-6 shrink-0" />
      <h3>{children}</h3>
    </div>
  );
}

function Select({ name, value, onChange, placeholder, options }) {
  return (
    <div className="relative">
      <select
        name={name}
        value={value}
        onChange={onChange}
        required
        className={selectClass}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <LuChevronDown className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-[#111827]" />
    </div>
  );
}

export default function ConsultModal({ open, onClose }) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [form, setForm] = useState(initial);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const timer = setTimeout(() => setShown(true), 20);
      return () => clearTimeout(timer);
    }
    setShown(false);
    const timer = setTimeout(() => {
      setMounted(false);
      setForm(initial);
      setFiles([]);
      setError("");
    }, 300);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mounted]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const addFiles = (list) => {
    const incoming = Array.from(list);
    let next = [...files];
    let message = "";
    incoming.forEach((file) => {
      const allowed =
        file.type.startsWith("image/") || /\.(pdf|docx?)$/i.test(file.name);
      if (!allowed) {
        message = `${file.name} is not a supported file type.`;
        return;
      }
      if (file.size > maxSize) {
        message = `${file.name} is larger than 10MB.`;
        return;
      }
      if (next.length >= maxFiles) {
        message = "You can upload up to 5 files.";
        return;
      }
      next.push(file);
    });
    setFiles(next);
    setError(message);
  };

  const removeFile = (index) => {
    setFiles((current) => current.filter((_, i) => i !== index));
    setError("");
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const submit = (e) => {
    e.preventDefault();
    const lines = [
      "Support Our Mission request",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `I want to: ${form.want}`,
      `Message: ${form.message}`,
      `Preferred contact: ${form.contact}`,
    ];
    if (files.length) {
      lines.push(`Documents to share: ${files.map((f) => f.name).join(", ")}`);
    }
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
    onClose();
  };

  if (!mounted) return null;

  return createPortal(
    <div
      onClick={onClose}
      className={`fixed inset-0 z-100 flex items-center justify-center bg-[#2a0a12]/75 p-3 backdrop-blur-md transition-opacity duration-300 sm:p-4 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="consult-title"
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[90vh] w-full max-w-[910px] flex-col overflow-hidden rounded-3xl bg-[#f2ede9] shadow-2xl transition-all duration-300 ease-out ${
          shown
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-95 opacity-0"
        }`}
      >
        <div className="relative shrink-0 bg-linear-to-r from-[#7d3d3b] via-[#6a3a36] to-[#5e4034] px-4 py-5 text-white sm:px-6 sm:py-[27px]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.18),transparent_60%)]" />
          <div className="relative flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/25 transition duration-300 hover:scale-110 hover:bg-white/35">
                <FaHandHoldingHeart className="text-xl sm:text-2xl text-white" />
              </div>
              <div>
                <h2
                  id="consult-title"
                  className="font-serif text-xl font-semibold leading-7 sm:text-2xl"
                >
                  Support Our Mission
                </h2>
                <p className="mt-0.5 text-sm text-white/90 sm:text-base">
                  Fill out the form below to volunteer, donate, or ask us
                  anything.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/20 text-white transition duration-300 hover:rotate-90 hover:bg-white/35"
            >
              <LuX className="size-5" />
            </button>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6"
        >
          <div className="flex flex-col gap-6">
            <Reveal animation="up">
              <div className={card}>
                <Title icon={LuUser}>Personal Information</Title>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cm-name" className={label}>
                      Full Name *
                    </label>
                    <div className="relative">
                      <LuUser className={iconClass} />
                      <input
                        id="cm-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={change}
                        placeholder="Full Name"
                        autoComplete="name"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cm-phone" className={label}>
                      Phone Number (WhatsApp) *
                    </label>
                    <div className="relative">
                      <LuPhone className={iconClass} />
                      <input
                        id="cm-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={change}
                        placeholder="+974 XXXX XXXX"
                        autoComplete="tel"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cm-email" className={label}>
                      Email Address *
                    </label>
                    <div className="relative">
                      <LuMail className={iconClass} />
                      <input
                        id="cm-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={change}
                        placeholder="Email Address"
                        autoComplete="email"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal animation="up" delay={100}>
              <div className={card}>
                <Title icon={LuHeart}>How Would You Like to Help?</Title>
                <div className="mt-5">
                  <label className={label}>I Want To *</label>
                  <Select
                    name="want"
                    value={form.want}
                    onChange={change}
                    placeholder="I Want To"
                    options={wanted}
                  />
                </div>
              </div>
            </Reveal>

            <Reveal animation="up" delay={100}>
              <div className={card}>
                <Title icon={LuInfo}>Your Message</Title>
                <div className="mt-5">
                  <label htmlFor="cm-message" className={label}>
                    Why do you want to support our cause? *
                  </label>
                  <textarea
                    id="cm-message"
                    name="message"
                    value={form.message}
                    onChange={change}
                    placeholder="Why do you want to support our cause?"
                    required
                    className={`${fieldBase} h-[123px] resize-none px-5 py-4`}
                  />
                </div>

                <div className="mt-6">
                  <label className={label}>Upload Documents (Optional)</label>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    className={`flex flex-col items-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition duration-300 ${
                      dragging
                        ? "scale-[1.01] border-[#722f37] bg-[#f9eff0]"
                        : "border-[#caa9ac] bg-white hover:border-[#722f37] hover:bg-[#fbf6f5]"
                    }`}
                  >
                    <LuUpload
                      className={`size-9 text-[#8a7f7b] transition duration-300 ${
                        dragging ? "-translate-y-1 text-[#722f37]" : ""
                      }`}
                    />
                    <p className="mt-3 text-base text-[#4e3427]">
                      Upload relevant documents (PDF, Word, Images)
                    </p>
                    <p className="mt-2 text-sm text-[#8a7f7b]">
                      Max file size: 10MB, Max files: 5
                    </p>
                    <button
                      type="button"
                      onClick={() => fileRef.current.click()}
                      className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-[#f0e6e6] px-5 text-lg text-[#722f37] transition duration-300 hover:-translate-y-0.5 hover:bg-[#722f37] hover:text-white hover:shadow-md"
                    >
                      <LuFileText className="size-5" />
                      Choose Files
                    </button>
                    <input
                      ref={fileRef}
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,image/*"
                      onChange={(e) => {
                        addFiles(e.target.files);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </div>

                  {error && (
                    <p className="mt-3 text-sm font-medium text-red-600">
                      {error}
                    </p>
                  )}

                  {files.length > 0 && (
                    <ul className="mt-4 flex flex-col gap-2">
                      {files.map((file, index) => (
                        <li
                          key={`${file.name}-${index}`}
                          className="flex items-center justify-between gap-3 rounded-lg bg-[#f7f1ef] px-4 py-2 text-sm text-[#4e3427] transition duration-300 hover:bg-[#f0e6e6]"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <LuFileText className="size-4 shrink-0 text-[#722f37]" />
                            <span className="truncate">{file.name}</span>
                            <span className="shrink-0 text-[#8a7f7b]">
                              {Math.max(1, Math.round(file.size / 1024))} KB
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            aria-label={`Remove ${file.name}`}
                            className="shrink-0 text-[#722f37] transition duration-300 hover:scale-125 hover:text-red-600"
                          >
                            <LuX className="size-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal animation="up" delay={100}>
              <div className={card}>
                <Title icon={LuPhone}>Contact Preference</Title>
                <div className="mt-5">
                  <label className={label}>
                    How would you prefer us to contact you? *
                  </label>
                  <Select
                    name="contact"
                    value={form.contact}
                    onChange={change}
                    placeholder="How would you prefer us to contact you?"
                    options={contactWays}
                  />
                </div>
              </div>
            </Reveal>

            <Reveal animation="up" delay={100}>
              <div className="rounded-2xl border border-[#dccdca] bg-[#ece2df] p-6 transition duration-300 hover:shadow-lg">
                <Title icon={LuShield}>Consent & Agreement</Title>
                <label className="mt-5 flex cursor-pointer items-start gap-3 text-base leading-relaxed text-[#4e3427]">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={change}
                    required
                    className="mt-1.5 size-4 shrink-0 cursor-pointer accent-[#722f37]"
                  />
                  <span>
                    I confirm that the information I've provided is accurate
                    and I consent to being contacted via my selected method. I
                    agree to the Privacy Policy and understand my data will be
                    processed for the purpose of handling this request.
                  </span>
                </label>
                <p className="mt-3 flex items-center gap-2 ps-7 text-sm text-[#8a7f7b]">
                  <LuScale className="size-4 shrink-0" />
                  Your details are kept confidential and won't be shared
                  without permission.
                </p>
              </div>
            </Reveal>

            <Reveal animation="up" delay={100}>
              <div className="flex flex-col-reverse gap-4 pb-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-sm text-[#8a7f7b]">
                  <LuCalendar className="size-5 shrink-0" />
                  We usually respond within 1-2 working days.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-12 sm:h-[50px] items-center justify-center gap-3 rounded-xl border border-[#e0d6d1] bg-white px-5 sm:px-8 text-lg text-[#722f37] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f9eff0] hover:shadow-md"
                  >
                    <LuX className="size-5" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="group inline-flex h-[49px] items-center justify-center gap-3 self-center rounded-xl bg-[#722f37] px-5 sm:px-8 text-lg font-medium text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#8b1538] hover:shadow-xl sm:self-auto"
                  >
                    <LuSend className="size-5 rtl:-scale-x-100 transition-transform duration-300 group-hover:-translate-y-0.5 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    Submit via WhatsApp
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}