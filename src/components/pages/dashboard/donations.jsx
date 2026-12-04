import { useEffect, useState } from "react";
import Reveal from "../../common/reveal";
import CountUp from "../../common/countup";
import { TableToolbar } from "../../common/dashboardui";

const donations = [
  {
    id: "TXN-1001",
    donor: "Qatar Airways",
    campaign: "Education for All",
    amount: 500000,
    method: "Bank Transfer",
    date: "30-Aug-2025",
    status: "Completed",
  },
  {
    id: "TXN-1002",
    donor: "Mohammed Abdullah",
    campaign: "Orphan Support",
    amount: 10000,
    method: "Credit Card",
    date: "28-Aug-2025",
    status: "Pending",
  },
  {
    id: "TXN-1003",
    donor: "Vodafone Qatar",
    campaign: "Healthcare Aid",
    amount: 1200000,
    method: "Mobile Wallet",
    date: "15-Aug-2025",
    status: "Completed",
  },
  {
    id: "TXN-1004",
    donor: "Fatima Zahra",
    campaign: "Food Distribution",
    amount: 2000,
    method: "Debit Card",
    date: "01-Sep-2025",
    status: "Failed",
  },
];

const filters = [
  {
    label: "Show Completed",
    status: "Completed",
    color: "bg-[#1a5cff] ring-[#1a5cff] hover:bg-[#0f48d6]",
  },
  {
    label: "Show Pending",
    status: "Pending",
    color: "bg-[#f0b400] ring-[#f0b400] hover:bg-[#d49b00]",
  },
  {
    label: "Show Failed",
    status: "Failed",
    color: "bg-[#ee0f0f] ring-[#ee0f0f] hover:bg-[#c90a0a]",
  },
];

const heads = [
  { label: "Txn ID", width: "w-[11%]" },
  { label: "Donor Name", width: "w-[18.5%]" },
  { label: "Campaign", width: "w-[15.7%]" },
  { label: "Amount", width: "w-[14%]" },
  { label: "Payment Method", width: "w-[16%]" },
  { label: "Date", width: "w-[13%]" },
  { label: "Status", width: "w-[11.8%]" },
];

const methods = [...new Set(donations.map((item) => item.method))];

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
      <td className="px-6 py-3 text-sm">{item.donor}</td>
      <td className="px-6 py-3 text-sm">{item.campaign}</td>
      <td className="px-6 py-3 text-sm">
        <CountUp end={item.amount} suffix=" QAR" />
      </td>
      <td className="px-6 py-3 text-sm">{item.method}</td>
      <td className="px-6 py-3 text-sm">{item.date}</td>
      <td className="px-6 py-3 text-sm">{item.status}</td>
    </tr>
  );
}

export default function Donations() {
  const [filter, setFilter] = useState(null);
  const [method, setMethod] = useState("");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const rows = donations.filter((item) => {
    if (filter && item.status !== filter) return false;
    if (method && item.method !== method) return false;
    if (!q) return true;
    return [item.id, item.donor, item.campaign, item.amount, item.method, item.date, item.status].some((value) =>
      String(value).toLowerCase().includes(q)
    );
  });

  const clearAll = () => {
    setQuery("");
    setFilter(null);
    setMethod("");
  };

  const toolbarFilters = [
    {
      key: "status",
      label: "Status",
      value: filter || "",
      options: filters.map((item) => item.status),
      onChange: (value) => setFilter(value || null),
    },
    {
      key: "method",
      label: "Payment Method",
      value: method,
      options: methods,
      onChange: setMethod,
    },
  ];

  return (
    <>
      <Reveal animation="down">
        <h2 className="text-2xl font-bold leading-8 text-[#4e3427]">
          Donations
        </h2>
      </Reveal>

      <Reveal animation="up" delay={100} className="mt-6">
        <div className="rounded-3xl bg-white p-6 shadow-md transition duration-500 hover:shadow-xl">
          <h3 className="text-lg font-semibold leading-7 text-[#4e3427]">
            Donation Transactions
          </h3>

          <div className="mt-4">
            <TableToolbar
              query={query}
              onQuery={setQuery}
              filters={toolbarFilters}
              shown={rows.length}
              total={donations.length}
              onClear={clearAll}
              placeholder="Search donor, campaign, ID..."
            />
          </div>

          <div className="max-h-[560px] overflow-auto rounded-xl shadow-sm">
            <table className="w-full min-w-[860px] table-fixed text-left">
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
                      No matching donations found.
                    </td>
                  </tr>
                )}
                {rows.map((item, index) => (
                  <Row
                    key={`${filter}-${method}-${item.id}`}
                    item={item}
                    index={index}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      <Reveal animation="up" delay={200} className="mt-6">
        <div className="rounded-3xl bg-white p-6 shadow-md transition duration-500 hover:shadow-xl">
          <h3 className="text-lg font-semibold leading-7 text-[#4e3427]">
            Filter Donations
          </h3>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {filters.map((item) => {
              const on = filter === item.status;
              return (
                <button
                  key={item.status}
                  type="button"
                  onClick={() => setFilter(on ? null : item.status)}
                  className={`h-10 rounded-lg px-4 text-base text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 ${
                    item.color
                  } ${on ? "ring-2 ring-offset-2" : ""}`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setFilter(null)}
              className={`text-sm font-medium text-[#722f37] underline transition-all duration-300 hover:text-[#8b1538] ${
                filter ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              Clear filter
            </button>
          </div>
        </div>
      </Reveal>
    </>
  );
}