import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiRefreshCw, FiX } from "react-icons/fi";
import { PageTitle, Panel, DataTable, SelectBox, Note, inputClass, labelClass, btnClass } from "../../common/dashboardui";

const campaigns = ["Health Aid", "Education Fund", "Relief Packages"];

const initial = [
  { id: "BNF-001", name: "Ahmed Khan", nid: "QA123456789", campaign: "Health Aid", aid: "Yes", status: "Approved" },
  { id: "BNF-002", name: "Fatima Ali", nid: "QA987654321", campaign: "Education Fund", aid: "No", status: "Pending" },
  { id: "BNF-003", name: "Mohammed Saad", nid: "QA555666777", campaign: "Relief Packages", aid: "Yes", status: "Duplicate Flagged" },
];

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "nid", label: "National ID" },
  { key: "campaign", label: "Campaign" },
  { key: "aid", label: "Aid Received" },
  { key: "status", label: "Status" },
];

const blank = { name: "", nid: "", campaign: campaigns[0], aid: "No" };

export default function Beneficiaries() {
  const [rows, setRows] = useState(initial);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [note, setNote] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const openModal = () => {
    setForm(blank);
    setError("");
    setOpen(true);
  };

  const save = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const nid = form.nid.trim().toUpperCase();
    if (!name) return setError("Please enter the beneficiary's name.");
    if (!/^QA\d{9}$/.test(nid)) return setError("National ID must be QA followed by 9 digits.");
    const dup = rows.some((r) => r.nid === nid);
    const id = `BNF-${String(rows.length + 1).padStart(3, "0")}`;
    setRows((r) => [...r, { id, name, nid, campaign: form.campaign, aid: form.aid, status: dup ? "Duplicate Flagged" : "Pending" }]);
    setOpen(false);
    setNote(
      dup
        ? { tone: "error", text: `${name} was added but flagged: this National ID already exists.` }
        : { tone: "success", text: `${name} added as ${id}.` }
    );
  };

  const sync = () => {
    setSyncing(true);
    setNote(null);
    timer.current = setTimeout(() => {
      setSyncing(false);
      setNote({
        tone: "success",
        text: `Synced with Sandi at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`,
      });
    }, 1500);
  };

  return (
    <div>
      <PageTitle>Beneficiaries</PageTitle>

      <div className="space-y-6">
        <Panel title="Manage Beneficiaries">
          <div className="grid gap-4 sm:grid-cols-2">
            <button type="button" onClick={openModal} className={`${btnClass} w-full bg-[#722f37] text-white hover:bg-[#5c262d]`}>
              Add New Beneficiary
            </button>
            <button type="button" onClick={sync} disabled={syncing} className={`${btnClass} w-full bg-[#00a63e] text-white hover:bg-[#008236]`}>
              {syncing && <FiRefreshCw className="size-4 animate-spin" />}
              {syncing ? "Syncing..." : "Sync with Sandi"}
            </button>
          </div>
          <Note note={note} />
        </Panel>
        <Panel title="Sandi Synced Beneficiaries" delay={100}>
          <DataTable columns={columns} rows={rows} minWidth={760} />
        </Panel>
      </div>

      {open &&
        createPortal(
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 transition duration-300 starting:opacity-0"
          >
            <form
              onSubmit={save}
              noValidate
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl transition duration-300 starting:scale-95 starting:opacity-0"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#4e3427]">Add New Beneficiary</h3>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                  className="cursor-pointer rounded-full p-1.5 text-[#4b5563] transition duration-300 hover:rotate-90 hover:bg-[#f3efec] hover:text-[#722f37]"
                >
                  <FiX className="size-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="bnf-name" className={labelClass}>
                    Full Name
                  </label>
                  <input
                    id="bnf-name"
                    autoFocus
                    value={form.name}
                    onChange={(e) => set("name")(e.target.value)}
                    placeholder="e.g. Ahmed Khan"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="bnf-nid" className={labelClass}>
                    National ID
                  </label>
                  <input
                    id="bnf-nid"
                    value={form.nid}
                    onChange={(e) => set("nid")(e.target.value)}
                    placeholder="QA123456789"
                    className={`${inputClass} uppercase`}
                  />
                </div>
                <div>
                  <label htmlFor="bnf-camp" className={labelClass}>
                    Campaign
                  </label>
                  <SelectBox id="bnf-camp" value={form.campaign} onChange={set("campaign")} options={campaigns} />
                </div>
                <div>
                  <label htmlFor="bnf-aid" className={labelClass}>
                    Aid Received
                  </label>
                  <SelectBox id="bnf-aid" value={form.aid} onChange={set("aid")} options={["No", "Yes"]} />
                </div>
              </div>

              {error && <p className="mt-3 text-sm text-[#e7000b]">{error}</p>}

              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setOpen(false)} className={`${btnClass} bg-[#f3f4f6] text-[#1e293b] hover:bg-[#e5e7eb]`}>
                  Cancel
                </button>
                <button type="submit" className={`${btnClass} bg-[#722f37] text-white hover:bg-[#5c262d]`}>
                  Add Beneficiary
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}
    </div>
  );
}