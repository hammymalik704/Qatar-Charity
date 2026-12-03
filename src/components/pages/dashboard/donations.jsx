import { useEffect, useState } from "react";
import Reveal from "../../common/reveal";
import CountUp from "../../common/countup";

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

function Row({ item, index }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShown(true), 60 + index * 90);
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
  const rows = filter
    ? donations.filter((item) => item.status === filter)
    : donations;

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
          <div className="mt-4 overflow-x-auto rounded-xl shadow-sm">
            <table className="w-full min-w-[860px] table-fixed text-left">
              <thead>
                <tr className="bg-[#722f37] text-white">
                  {heads.map((head) => (
                    <th
                      key={head.label}
                      className={`${head.width} px-6 py-3 text-sm font-semibold`}
                    >
                      {head.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((item, index) => (
                  <Row key={`${filter}-${item.id}`} item={item} index={index} />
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