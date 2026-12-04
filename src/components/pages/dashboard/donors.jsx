import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Reveal from "../../common/reveal";
import CountUp from "../../common/countup";
import { TableToolbar } from "../../common/dashboardui";

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const initial = [
  {
    id: "DNR-001",
    name: "Qatar Airways",
    type: "Corporate",
    total: 1200000,
    last: "15-Aug-2025",
    level: "High",
  },
  {
    id: "DNR-002",
    name: "Mohammed Abdullah",
    type: "Individual",
    total: 25000,
    last: "28-Jul-2025",
    level: "Medium",
  },
  {
    id: "DNR-003",
    name: "Vodafone Qatar",
    type: "Corporate",
    total: 3500000,
    last: "10-Aug-2025",
    level: "Very High",
  },
  {
    id: "DNR-004",
    name: "Fatima Zahra",
    type: "Individual",
    total: 5000,
    last: "01-Sep-2025",
    level: "Low",
  },
];

const heads = [
  { label: "ID", width: "w-[12.4%]" },
  { label: "Donor Name", width: "w-[21.6%]" },
  { label: "Type", width: "w-[13%]" },
  { label: "Total Donations", width: "w-[17.5%]" },
  { label: "Last Donation", width: "w-[16.1%]" },
  { label: "Engagement Level", width: "w-[19.4%]" },
];

const types = ["Individual", "Corporate"];
const levels = ["Very High", "High", "Medium", "Low"];

const today = () => {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, "0")}-${
    monthNames[d.getMonth()]
  }-${d.getFullYear()}`;
};

const levelFor = (total) => {
  if (total >= 3000000) return "Very High";
  if (total >= 1000000) return "High";
  if (total >= 25000) return "Medium";
  return "Low";
};

const fieldClass =
  "h-11 w-full rounded-lg border border-[#e0d6d1] bg-white px-4 text-base text-[#111827] outline-none transition duration-300 hover:border-[#c9a5a8] focus:border-[#722f37] focus:ring-4 focus:ring-[#722f37]/10";

function Row({ item, index }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShown(true), 60 + Math.min(index, 8) * 90);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <tr
      className={`cursor-default border-b border-[#1f2937] text-[#1f2937] transition duration-500 hover:bg-[#eadfd9] ${
        index % 2 === 0 ? "bg-[#f3efec]" : "bg-white"
      } ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
    >
      <td className="px-6 py-3 text-sm">{item.id}</td>
      <td className="px-6 py-3 text-sm">{item.name}</td>
      <td className="px-6 py-3 text-sm">{item.type}</td>
      <td className="px-6 py-3 text-sm">
        <CountUp end={item.total} suffix=" QAR" />
      </td>
      <td className="px-6 py-3 text-sm">{item.last}</td>
      <td className="px-6 py-3 text-sm">{item.level}</td>
    </tr>
  );
}

function AddDonor({ onClose, onAdd }) {
  const [shown, setShown] = useState(false);
  const [form, setForm] = useState({ name: "", type: "Individual", total: "" });

  useEffect(() => {
    const timer = setTimeout(() => setShown(true), 20);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const change = (e) =>
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    onAdd({
      name: form.name.trim(),
      type: form.type,
      total: Number(form.total),
    });
  };

  return createPortal(
    <div
      onClick={onClose}
      className={`fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity duration-300 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl transition-all duration-300 ease-out ${
          shown ? "translate-y-0 scale-100" : "translate-y-6 scale-95"
        }`}
      >
        <h3 className="text-lg font-semibold text-[#4e3427]">Add New Donor</h3>

        <div className="mt-5 flex flex-col gap-4">
          <div>
            <label
              htmlFor="donor-name"
              className="mb-1.5 block text-sm font-medium text-[#4e3427]"
            >
              Donor Name
            </label>
            <input
              id="donor-name"
              name="name"
              type="text"
              value={form.name}
              onChange={change}
              placeholder="Donor Name"
              required
              className={fieldClass}
            />
          </div>
          <div>
            <label
              htmlFor="donor-type"
              className="mb-1.5 block text-sm font-medium text-[#4e3427]"
            >
              Type
            </label>
            <select
              id="donor-type"
              name="type"
              value={form.type}
              onChange={change}
              className={fieldClass}
            >
              <option value="Individual">Individual</option>
              <option value="Corporate">Corporate</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="donor-total"
              className="mb-1.5 block text-sm font-medium text-[#4e3427]"
            >
              Total Donations (QAR)
            </label>
            <input
              id="donor-total"
              name="total"
              type="number"
              min="1"
              value={form.total}
              onChange={change}
              placeholder="0"
              required
              className={fieldClass}
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-[#e0d6d1] bg-white px-4 text-base text-[#722f37] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f9eff0] hover:shadow-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 rounded-lg bg-[#722f37] px-4 text-base text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#8b1538] hover:shadow-lg"
          >
            Add Donor
          </button>
        </div>
      </form>
    </div>,
    document.body
  );
}

export default function Donors() {
  const [list, setList] = useState(initial);
  const [open, setOpen] = useState(false);
  const [exported, setExported] = useState(false);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [level, setLevel] = useState("");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const q = query.trim().toLowerCase();

  const rows = list.filter((item) => {
    if (type && item.type !== type) return false;
    if (level && item.level !== level) return false;
    if (!q) return true;
    return [item.id, item.name, item.type, item.total, item.last, item.level].some((value) =>
      String(value).toLowerCase().includes(q)
    );
  });

  const clearAll = () => {
    setQuery("");
    setType("");
    setLevel("");
  };

  const toolbarFilters = [
    { key: "type", label: "Type", value: type, options: types, onChange: setType },
    { key: "level", label: "Engagement", value: level, options: levels, onChange: setLevel },
  ];

  const add = (data) => {
    setList((current) => [
      ...current,
      {
        id: `DNR-${String(current.length + 1).padStart(3, "0")}`,
        name: data.name,
        type: data.type,
        total: data.total,
        last: today(),
        level: levelFor(data.total),
      },
    ]);
    setOpen(false);
  };

  const exportReport = () => {
    const head = [
      "ID",
      "Donor Name",
      "Type",
      "Total Donations (QAR)",
      "Last Donation",
      "Engagement Level",
    ];
    const lines = list.map((item) =>
      [item.id, item.name, item.type, item.total, item.last, item.level]
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[head.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "donor-report.csv";
    link.click();
    URL.revokeObjectURL(url);
    setExported(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setExported(false), 2000);
  };

  const close = () => setOpen(false);

  return (
    <>
      <Reveal animation="down">
        <h2 className="text-2xl font-bold leading-8 text-[#4e3427]">Donors</h2>
      </Reveal>

      <Reveal animation="up" delay={100} className="mt-6">
        <div className="rounded-3xl bg-white p-6 shadow-md transition duration-500 hover:shadow-xl">
          <h3 className="text-lg font-semibold leading-7 text-[#4e3427]">
            Registered Donors
          </h3>

          <div className="mt-4">
            <TableToolbar
              query={query}
              onQuery={setQuery}
              filters={toolbarFilters}
              shown={rows.length}
              total={list.length}
              onClear={clearAll}
              placeholder="Search donor name, ID..."
            />
          </div>

          <div className="max-h-[560px] overflow-auto rounded-xl shadow-sm">
            <table className="w-full min-w-[820px] table-fixed text-left">
              <thead>
                <tr>
                  {heads.map((head) => (
                    <th
                      key={head.label}
                      className={`${head.width} sticky top-0 z-10 bg-[#722f37] px-6 py-3 text-sm font-semibold text-white`}
                    >
                      {head.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={heads.length}
                      className="px-6 py-6 text-center text-sm text-[#4b5563]"
                    >
                      No matching donors found.
                    </td>
                  </tr>
                )}
                {rows.map((item, index) => (
                  <Row key={item.id} item={item} index={index} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      <Reveal animation="up" delay={200} className="mt-6">
        <div className="rounded-3xl bg-white p-6 shadow-md transition duration-500 hover:shadow-xl">
          <h3 className="text-lg font-semibold leading-7 text-[#4e3427]">
            Donor Management
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="h-10 rounded-lg bg-[#722f37] text-base text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#8b1538] hover:shadow-lg active:translate-y-0"
            >
              Add New Donor
            </button>
            <button
              type="button"
              onClick={exportReport}
              className="h-10 rounded-lg bg-[#00a844] text-base text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#008f3a] hover:shadow-lg active:translate-y-0"
            >
              {exported ? "Report Downloaded" : "Export Donor Report"}
            </button>
          </div>
        </div>
      </Reveal>

      {open && <AddDonor onClose={close} onAdd={add} />}
    </>
  );
}