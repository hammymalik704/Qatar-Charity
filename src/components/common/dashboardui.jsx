import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiChevronDown, FiX } from "react-icons/fi";
import CountUp, { useInView } from "./countup";
import Reveal from "./reveal";

export const inputClass =
  "w-full h-[38px] rounded-lg border border-[#d1d5db] bg-white px-3 text-[15px] text-[#1e293b] placeholder:text-[#6b7280] outline-none transition duration-300 hover:border-[#722f37]/60 focus:border-[#722f37] focus:ring-2 focus:ring-[#722f37]/20";

export const labelClass = "mb-1 block text-[15px] font-medium text-[#1e293b]";

export const btnClass =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-base transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";

export function PageTitle({ children }) {
  return (
    <Reveal animation="down">
      <h1 className="mb-6 text-2xl font-bold text-[#4e3427]">{children}</h1>
    </Reveal>
  );
}

export function Panel({ title, children, delay = 0, className = "" }) {
  return (
    <Reveal animation="up" delay={delay} className={className}>
      <div className="rounded-3xl bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl">
        {title && <h2 className="mb-4 text-lg font-semibold text-[#4e3427]">{title}</h2>}
        {children}
      </div>
    </Reveal>
  );
}

export function StatCard({ label, end = 0, decimals = 0, prefix = "", suffix = "", text, delay = 0 }) {
  return (
    <Reveal animation="zoom" delay={delay} className="h-full">
      <div className="h-full rounded-3xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <p className="text-sm text-[#4b5563]">{label}</p>
        <p className="mt-1 text-2xl font-bold text-[#722f37]">
          {text ?? <CountUp end={end} decimals={decimals} prefix={prefix} suffix={suffix} />}
        </p>
      </div>
    </Reveal>
  );
}

export function DataTable({ columns, rows, rowKey = "id", selected, onRowClick, minWidth = 640 }) {
  const [ref, seen] = useInView(0.15);
  return (
    <div ref={ref} className="overflow-x-auto rounded-3xl shadow-md">
      <table className="w-full border-collapse text-left text-sm" style={{ minWidth }}>
        <thead>
          <tr className="bg-[#722f37] text-white">
            {columns.map((c) => (
              <th key={c.key} className="whitespace-nowrap px-6 py-3 font-semibold">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-6 py-6 text-center text-[#4b5563]">
                No records yet.
              </td>
            </tr>
          )}
          {rows.map((r, i) => {
            const active = selected?.has(r[rowKey]);
            const bg = active ? "bg-[#f6dbe3]" : i % 2 === 0 ? "bg-[#f3efec]" : "bg-white";
            return (
              <tr
                key={r[rowKey]}
                aria-selected={onRowClick ? !!active : undefined}
                onClick={onRowClick ? () => onRowClick(r) : undefined}
                className={`border-b border-[#1f2937] text-[#4e3427] hover:bg-[#ebe0da] starting:translate-y-3 starting:opacity-0 ${bg} ${onRowClick ? "cursor-pointer select-none" : ""} ${seen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                style={{
                  transition: `opacity 500ms ease ${i * 80}ms, translate 500ms ease ${i * 80}ms, background-color 200ms ease`,
                }}
              >
                {columns.map((c, ci) => (
                  <td
                    key={c.key}
                    className={`whitespace-nowrap px-6 py-3 ${ci === 0 && active ? "shadow-[inset_4px_0_0_#722f37]" : ""}`}
                  >
                    {c.money ? <CountUp end={r[c.key]} prefix="$" /> : c.render ? c.render(r) : r[c.key]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function SelectBox({ id, value, onChange, options }) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} cursor-pointer appearance-none pr-10`}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#1e293b]" />
    </div>
  );
}

export function Note({ note, className = "mt-3" }) {
  if (!note) return null;
  return (
    <p
      key={note.text}
      role="status"
      className={`text-sm transition duration-300 starting:-translate-y-1 starting:opacity-0 ${note.tone === "error" ? "text-[#e7000b]" : "text-[#00a63e]"} ${className}`}
    >
      {note.text}
    </p>
  );
}

export function Toolbar({ children }) {
  return <div className="mb-6 flex flex-wrap items-center gap-3">{children}</div>;
}

export function Modal({ open, ...props }) {
  if (!open) return null;
  return <ModalBody {...props} />;
}

function ModalBody({ onClose, title, children, maxWidth = "max-w-md" }) {
  const [shown, setShown] = useState(false);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    const timer = setTimeout(() => setShown(true), 20);
    const onKey = (e) => {
      if (e.key === "Escape") closeRef.current();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, []);

  return createPortal(
    <div
      onClick={() => closeRef.current()}
      className={`fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity duration-300 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl transition-all duration-300 ease-out sm:p-6 ${
          shown ? "translate-y-0 scale-100" : "translate-y-6 scale-95"
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-[#4e3427]">{title}</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={() => closeRef.current()}
            className="cursor-pointer rounded-full p-1.5 text-[#4b5563] transition duration-300 hover:rotate-90 hover:bg-[#f3efec] hover:text-[#722f37]"
          >
            <FiX className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}
