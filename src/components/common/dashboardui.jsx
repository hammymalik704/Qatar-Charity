import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FiChevronDown, FiSearch, FiX } from "react-icons/fi";
import CountUp, { useInView } from "./countup";
import Reveal from "./reveal";

export const inputClass =
  "w-full h-[38px] rounded-lg border border-[#d1d5db] bg-white px-3 text-[15px] text-[#1e293b] placeholder:text-[#6b7280] outline-none transition duration-300 hover:border-[#722f37]/60 focus:border-[#722f37] focus:ring-2 focus:ring-[#722f37]/20";

export const labelClass = "mb-1 block text-[15px] font-medium text-[#1e293b]";

export const btnClass =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-base transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";

const filterable = ["status", "category", "type", "campaign"];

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

export function TableToolbar({ query, onQuery, filters = [], shown, total, onClear, placeholder = "Search..." }) {
  const active = query !== "" || filters.some((f) => f.value);

  return (
    <Reveal animation="down" className="mb-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
        <div className="relative lg:w-72">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7280]" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Search table"
            className={`${inputClass} pl-9 pr-9`}
          />
          <button
            type="button"
            onClick={() => onQuery("")}
            aria-label="Clear search"
            className={`absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#4b5563] transition duration-300 hover:rotate-90 hover:bg-[#f3efec] hover:text-[#722f37] ${
              query ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <FiX className="size-4" />
          </button>
        </div>

        {filters.map((f) => {
          const all = `${f.label}: All`;
          return (
            <div key={f.key} className="lg:w-52">
              <SelectBox
                id={`filter-${f.key}`}
                value={f.value || all}
                onChange={(v) => f.onChange(v === all ? "" : v)}
                options={[all, ...f.options]}
              />
            </div>
          );
        })}

        <div className="flex items-center justify-between gap-3 sm:col-span-2 lg:ml-auto lg:justify-end">
          <p className="text-sm text-[#4b5563]">
            Showing {shown} of {total}
          </p>
          <button
            type="button"
            onClick={onClear}
            className={`cursor-pointer text-sm font-medium text-[#722f37] underline transition-all duration-300 hover:text-[#8b1538] ${
              active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            Clear all
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export function DataTable({
  columns,
  rows,
  rowKey = "id",
  selected,
  onRowClick,
  minWidth = 640,
  searchable = true,
  filterKeys,
}) {
  const [ref, seen] = useInView(0.15);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState({});

  const keys = filterKeys ?? filterable.filter((k) => columns.some((c) => c.key === k));
  const q = query.trim().toLowerCase();

  const shown = rows.filter((r) => {
    if (keys.some((k) => picked[k] && String(r[k]) !== picked[k])) return false;
    if (!q) return true;
    return columns.some((c) => String(r[c.key] ?? "").toLowerCase().includes(q));
  });

  const filters = keys.map((k) => ({
    key: k,
    label: columns.find((c) => c.key === k)?.label ?? k,
    value: picked[k] ?? "",
    options: [...new Set([...rows.map((r) => String(r[k])), picked[k]].filter(Boolean))],
    onChange: (v) => setPicked((p) => ({ ...p, [k]: v })),
  }));

  const clear = () => {
    setQuery("");
    setPicked({});
  };

  return (
    <div>
      {searchable && rows.length > 0 && (
        <TableToolbar
          query={query}
          onQuery={setQuery}
          filters={filters}
          shown={shown.length}
          total={rows.length}
          onClear={clear}
        />
      )}

      <div ref={ref} className="max-h-[560px] overflow-auto rounded-3xl shadow-md">
        <table className="w-full border-collapse text-left text-sm" style={{ minWidth }}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  className="sticky top-0 z-10 whitespace-nowrap bg-[#722f37] px-6 py-3 font-semibold text-white"
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-6 py-6 text-center text-[#4b5563]">
                  {rows.length === 0 ? "No records yet." : "No matching records found."}
                </td>
              </tr>
            )}
            {shown.map((r, i) => {
              const active = selected?.has(r[rowKey]);
              const bg = active ? "bg-[#f6dbe3]" : i % 2 === 0 ? "bg-[#f3efec]" : "bg-white";
              const delay = Math.min(i, 8) * 80;
              return (
                <tr
                  key={r[rowKey]}
                  aria-selected={onRowClick ? !!active : undefined}
                  onClick={onRowClick ? () => onRowClick(r) : undefined}
                  className={`border-b border-[#1f2937] text-[#4e3427] hover:bg-[#ebe0da] starting:translate-y-3 starting:opacity-0 ${bg} ${onRowClick ? "cursor-pointer select-none" : ""} ${seen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                  style={{
                    transition: `opacity 500ms ease ${delay}ms, translate 500ms ease ${delay}ms, background-color 200ms ease`,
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
  return (
    <Reveal animation="up" className="mb-6">
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </Reveal>
  );
}

export function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 transition duration-300 starting:opacity-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl transition duration-300 starting:scale-95 starting:opacity-0"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#4e3427]">{title}</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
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