import { useState } from "react";
import Reveal from "../../common/reveal";
import { PageTitle, Panel, StatCard, DataTable, Note, btnClass } from "../../common/dashboardui";

const initial = [
  { id: 1, name: "Health Aid", charity: "Qatar Red Crescent", category: "Medical", raised: 25000, status: "Pending Approval" },
  { id: 2, name: "Education Fund", charity: "Education Qatar", category: "Education", raised: 18500, status: "Approved" },
  { id: 3, name: "Relief Packages", charity: "Relief Qatar", category: "Emergency", raised: 12000, status: "Rejected" },
];

const columns = [
  { key: "name", label: "Campaign" },
  { key: "charity", label: "Charity" },
  { key: "category", label: "Category" },
  { key: "raised", label: "Raised", money: true },
  { key: "status", label: "Status" },
];

const alerts = [
  { id: 1, tone: "danger", text: "Unusual spike in donations detected for Relief Packages." },
  { id: 2, tone: "warning", text: "Multiple failed card payments from one donor account in the last hour." },
  { id: 3, tone: "warning", text: "Beneficiary BNF-003 matches an existing record in Sandi (possible duplicate)." },
];

const tones = {
  danger: "bg-[#ffe2e2] text-[#c10007]",
  warning: "bg-[#fef9c2] text-[#894b00]",
};

export default function Authority() {
  const [rows, setRows] = useState(initial);
  const [selected, setSelected] = useState(() => new Set());
  const [note, setNote] = useState(null);

  const toggle = (r) => {
    setNote(null);
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(r.id)) n.delete(r.id);
      else n.add(r.id);
      return n;
    });
  };

  const decide = (status) => {
    if (!selected.size) return setNote({ tone: "error", text: "Click one or more rows to select them first." });
    const count = selected.size;
    setRows((rs) => rs.map((r) => (selected.has(r.id) ? { ...r, status } : r)));
    setSelected(new Set());
    setNote({ tone: "success", text: `${count} campaign${count > 1 ? "s" : ""} ${status.toLowerCase()}.` });
  };

  return (
    <div>
      <PageTitle>Authority Dashboard</PageTitle>

      <div className="mb-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Donations" end={1.2} decimals={1} prefix="$" suffix="M" />
        <StatCard label="Active Campaigns" end={45} delay={100} />
        <StatCard label="Registered Charities" end={120} delay={200} />
        <StatCard label="Alerts" end={alerts.length} delay={300} />
      </div>

      <div className="space-y-6">
        <Panel title="Campaign Approvals">
          <div className="mb-4 flex flex-wrap items-center justify-end gap-3">
            <div className="me-auto">
              {note ? (
                <Note note={note} className="" />
              ) : (
                selected.size > 0 && <p className="text-sm text-[#4b5563]">{selected.size} selected</p>
              )}
            </div>
            <button type="button" onClick={() => decide("Approved")} className={`${btnClass} bg-[#00a63e] text-white hover:bg-[#008236]`}>
              Approve Selected
            </button>
            <button type="button" onClick={() => decide("Rejected")} className={`${btnClass} bg-[#e7000b] text-white hover:bg-[#c10007]`}>
              Reject Selected
            </button>
          </div>
          <DataTable columns={columns} rows={rows} selected={selected} onRowClick={toggle} />

        </Panel>

        <Panel title="Suspicious Activity Alerts" delay={100}>
          <div className="space-y-3">
            {alerts.map((a, i) => (
              <Reveal key={a.id} animation="up" delay={i * 100}>
                <div className={`rounded-lg px-3 py-3 text-base transition duration-300 ltr:hover:translate-x-1 rtl:hover:-translate-x-1 hover:shadow-md ${tones[a.tone]}`}>
                  {a.text}
                </div>
              </Reveal>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}