import { useState } from "react";
import { PageTitle, Panel, DataTable, SelectBox, Note, Modal, Toolbar, inputClass, labelClass, btnClass } from "../../common/dashboardui";

const categories = ["Medical", "Education", "Emergency", "Food Relief", "Orphan Care"];

const initial = [
  { id: 1, name: "Health Aid", category: "Medical", goal: 50000, raised: 25000, status: "Approved" },
  { id: 2, name: "Education Fund", category: "Education", goal: 40000, raised: 18500, status: "Pending" },
];

const columns = [
  { key: "name", label: "Campaign" },
  { key: "category", label: "Category" },
  { key: "goal", label: "Goal", money: true },
  { key: "raised", label: "Raised", money: true },
  { key: "status", label: "Status" },
];

const blank = { name: "", category: "Medical", goal: "" };

export default function Campaigns() {
  const [rows, setRows] = useState(initial);
  const [form, setForm] = useState(blank);
  const [note, setNote] = useState(null);
  const [err, setErr] = useState(null);
  const [open, setOpen] = useState(false);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const goal = Number(form.goal);
    if (!name) return setErr({ tone: "error", text: "Please enter a campaign name." });
    if (!goal || goal <= 0) return setErr({ tone: "error", text: "Please enter a goal amount greater than 0." });
    if (rows.some((r) => r.name.toLowerCase() === name.toLowerCase()))
      return setErr({ tone: "error", text: "A campaign with this name already exists." });
    setRows((r) => [...r, { id: Date.now(), name, category: form.category, goal, raised: 0, status: "Pending" }]);
    setForm(blank);
    setErr(null);
    setOpen(false);
    setNote({ tone: "success", text: `"${name}" created and sent for Authority approval.` });
  };

  const openModal = () => {
    setForm(blank);
    setErr(null);
    setOpen(true);
  };

  return (
    <div>
      <PageTitle>Manage Campaigns</PageTitle>

      <Toolbar>
        <button type="button" onClick={openModal} className={`${btnClass} bg-[#722f37] text-white hover:bg-[#5c262d]`}>
          Create Campaign
        </button>
      </Toolbar>

      <Note note={note} className="-mt-3 mb-6" />

      <Panel title="Existing Campaigns">
        <DataTable columns={columns} rows={rows} />
      </Panel>

      <Modal open={open} onClose={() => setOpen(false)} title="Create New Campaign">
        <form onSubmit={submit} noValidate className="space-y-4">
          <div>
            <label htmlFor="camp-name" className={labelClass}>
              Campaign Name
            </label>
            <input
              id="camp-name"
              type="text"
              value={form.name}
              onChange={(e) => set("name")(e.target.value)}
              placeholder="e.g. Food Relief Program"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="camp-cat" className={labelClass}>
              Category
            </label>
            <SelectBox id="camp-cat" value={form.category} onChange={set("category")} options={categories} />
          </div>

          <div>
            <label htmlFor="camp-goal" className={labelClass}>
              Goal Amount
            </label>
            <input
              id="camp-goal"
              type="number"
              min="1"
              inputMode="numeric"
              value={form.goal}
              onChange={(e) => set("goal")(e.target.value)}
              placeholder="50000"
              className={`${inputClass} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
            />
          </div>

          <Note note={err} className="" />
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setOpen(false)} className={`${btnClass} bg-[#f3f4f6] text-[#1e293b] hover:bg-[#e5e7eb]`}>
              Cancel
            </button>
            <button type="submit" className={`${btnClass} bg-[#722f37] text-white hover:bg-[#5c262d]`}>
              Create Campaign
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
