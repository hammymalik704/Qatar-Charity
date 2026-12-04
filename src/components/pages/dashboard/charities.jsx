import { useRef, useState } from "react";
import { FiFileText, FiX } from "react-icons/fi";
import { PageTitle, Panel, StatCard, DataTable, Note, Modal, Toolbar, btnClass } from "../../common/dashboardui";

const campaigns = [
  { id: 1, name: "Health Aid", category: "Medical", raised: 25000, goal: 50000, status: "Approved" },
  { id: 2, name: "Education Fund", category: "Education", raised: 18500, goal: 40000, status: "Pending" },
  { id: 3, name: "Relief Packages", category: "Emergency", raised: 12000, goal: 20000, status: "Rejected" },
];

const columns = [
  { key: "name", label: "Campaign" },
  { key: "category", label: "Category" },
  { key: "raised", label: "Raised", money: true },
  { key: "goal", label: "Goal", money: true },
  { key: "status", label: "Status" },
];

const formatSize = (b) => (b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(1)} MB`);

export default function Charities() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [docs, setDocs] = useState([]);
  const [note, setNote] = useState(null);
  const [err, setErr] = useState(null);
  const [open, setOpen] = useState(false);

  const upload = () => {
    if (!file) return setErr({ tone: "error", text: "Please choose a file to upload." });
    setDocs((d) => [{ id: `${file.name}-${Date.now()}`, name: file.name, size: file.size }, ...d]);
    setNote({ tone: "success", text: `${file.name} uploaded and sent for Authority review.` });
    setFile(null);
    setErr(null);
    setOpen(false);
  };

  const openModal = () => {
    setFile(null);
    setErr(null);
    setOpen(true);
  };

  return (
    <div>
      <PageTitle>Charity Management</PageTitle>

      <Toolbar>
        <button type="button" onClick={openModal} className={`${btnClass} bg-[#722f37] text-white hover:bg-[#5c262d]`}>
          Upload Document
        </button>
      </Toolbar>

      <Note note={note} className="-mt-3 mb-6" />

      <div className="mb-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Campaigns" end={12} />
        <StatCard label="Funds Raised" end={150000} prefix="$" delay={100} />
        <StatCard label="Documents Verified" text="Yes" delay={200} />
      </div>

      <div className="space-y-6">
        <Panel title="Registered Campaigns">
          <DataTable columns={columns} rows={campaigns} />
        </Panel>

        {docs.length > 0 && (
          <Panel title="Uploaded Documents" delay={100}>
            <ul className="space-y-2">
            {docs.map((d) => (
              <li
                key={d.id}
                className="flex items-center gap-3 rounded-xl bg-[#f3efec] px-4 py-3 text-sm text-[#4e3427] transition duration-300 hover:bg-[#ebe0da] starting:translate-y-2 starting:opacity-0"
              >
                <FiFileText className="size-5 shrink-0 text-[#722f37]" />
                <span className="min-w-0 flex-1 truncate">{d.name}</span>
                <span className="hidden text-xs text-[#4b5563] sm:inline">{formatSize(d.size)}</span>
                <span className="rounded-full bg-[#fef9c2] px-2.5 py-0.5 text-xs font-medium text-[#a65f00]">Under Review</span>
                <button
                  type="button"
                  aria-label={`Remove ${d.name}`}
                  onClick={() => setDocs((x) => x.filter((y) => y.id !== d.id))}
                  className="cursor-pointer rounded-full p-1 text-[#4b5563] transition hover:bg-white hover:text-[#e7000b]"
                >
                  <FiX className="size-4" />
                </button>
              </li>
            ))}
            </ul>
          </Panel>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Legal Documents & Licenses">
        <p className="text-sm text-[#1e293b]">
          Upload your organization&rsquo;s registration documents, licenses, and compliance reports for Authority review.
        </p>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          onChange={(e) => {
          setFile(e.target.files?.[0] || null);
          setErr(null);
          }}
          className="mt-4 block w-full cursor-pointer rounded-lg border border-[#d1d5db] bg-white px-3 py-[7px] text-[15px] leading-[22px] text-[#111827] transition duration-300 hover:border-[#722f37] focus:outline-none focus:ring-2 focus:ring-[#722f37]/20 file:mr-1 file:cursor-pointer file:border-0 file:bg-transparent file:p-0 file:text-[15px] file:text-[#111827]"
        />

        <Note note={err} />

        <div className="mt-5 flex justify-end gap-3">
          <button type="button" onClick={() => setOpen(false)} className={`${btnClass} bg-[#f3f4f6] text-[#1e293b] hover:bg-[#e5e7eb]`}>
            Cancel
          </button>
          <button type="button" onClick={upload} className={`${btnClass} bg-[#722f37] text-white hover:bg-[#5c262d]`}>
            Upload Document
          </button>
        </div>
      </Modal>
    </div>
  );
}
