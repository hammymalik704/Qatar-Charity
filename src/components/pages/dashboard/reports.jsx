import { useEffect, useRef, useState } from "react";
import { PageTitle, Panel, DataTable, SelectBox, Note, Modal, Toolbar, labelClass, btnClass } from "../../common/dashboardui";

const campaigns = ["Health Aid", "Education Fund", "Relief Packages"];
const types = ["Financial", "Compliance", "Impact"];

const initial = [
  { id: "#RPT-001", campaign: "Health Aid", date: "2025-08-01", type: "Financial", status: "Completed" },
  { id: "#RPT-002", campaign: "Education Fund", date: "2025-08-05", type: "Compliance", status: "Completed" },
  { id: "#RPT-003", campaign: "Relief Packages", date: "2025-08-10", type: "Financial", status: "In Progress" },
];

const columns = [
  { key: "id", label: "Report ID" },
  { key: "campaign", label: "Campaign" },
  { key: "date", label: "Generated On" },
  { key: "type", label: "Type" },
  { key: "status", label: "Status" },
];

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function Reports() {
  const [rows, setRows] = useState(initial);
  const [campaign, setCampaign] = useState(campaigns[0]);
  const [type, setType] = useState(types[0]);
  const [note, setNote] = useState(null);
  const [open, setOpen] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const generate = () => {
    const id = `#RPT-${String(rows.length + 1).padStart(3, "0")}`;
    setRows((r) => [...r, { id, campaign, date: today(), type, status: "In Progress" }]);
    setNote({ tone: "success", text: `${id} (${type}, ${campaign}) is being generated.` });
    setOpen(false);
    timers.current.push(
      setTimeout(() => setRows((r) => r.map((x) => (x.id === id ? { ...x, status: "Completed" } : x))), 2500)
    );
  };

  const downloadPdf = () => {
    const head = columns.map((c) => `<th>${c.label}</th>`).join("");
    const body = rows.map((r) => `<tr>${columns.map((c) => `<td>${r[c.key]}</td>`).join("")}</tr>`).join("");
    const html = `<!doctype html><html><head><title>Generated Reports</title><style>*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:"Segoe UI",Arial,sans-serif;padding:24px;color:#4e3427}h1{font-size:20px;margin:0 0 16px}table{width:100%;border-collapse:collapse;font-size:13px}th{background:#722f37;color:#fff;text-align:left;padding:10px 12px}td{padding:10px 12px;border-bottom:1px solid #1f2937}tr:nth-child(odd) td{background:#f3efec}</style></head><body><h1>Generated Reports</h1><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></body></html>`;
    const frame = document.createElement("iframe");
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
    document.body.appendChild(frame);
    const doc = frame.contentWindow.document;
    doc.open();
    doc.write(html);
    doc.close();
    frame.contentWindow.focus();
    frame.contentWindow.print();
    setTimeout(() => frame.remove(), 1000);
  };

  const exportExcel = () => {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const csv = [columns.map((c) => esc(c.label)).join(","), ...rows.map((r) => columns.map((c) => esc(r[c.key])).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "generated-reports.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div>
      <PageTitle>Reports &amp; Compliance</PageTitle>

      <Toolbar>
        <button type="button" onClick={() => setOpen(true)} className={`${btnClass} bg-[#722f37] text-white hover:bg-[#5c262d]`}>
          Generate Report
        </button>
        <button type="button" onClick={downloadPdf} className={`${btnClass} bg-[#155dfc] text-white hover:bg-[#1447e6]`}>
          Download PDF
        </button>
        <button type="button" onClick={exportExcel} className={`${btnClass} bg-[#00a63e] text-white hover:bg-[#008236]`}>
          Export Excel
        </button>
      </Toolbar>

      <Note note={note} className="-mt-3 mb-6" />

      <Panel title="Generated Reports">
        <DataTable columns={columns} rows={rows} />
      </Panel>

      <Modal open={open} onClose={() => setOpen(false)} title="Generate New Report">
        <div className="space-y-4">
          <div>
            <label htmlFor="rep-camp" className={labelClass}>
              Campaign
            </label>
            <SelectBox id="rep-camp" value={campaign} onChange={setCampaign} options={campaigns} />
          </div>
          <div>
            <label htmlFor="rep-type" className={labelClass}>
              Report Type
            </label>
            <SelectBox id="rep-type" value={type} onChange={setType} options={types} />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setOpen(false)} className={`${btnClass} bg-[#f3f4f6] text-[#1e293b] hover:bg-[#e5e7eb]`}>
              Cancel
            </button>
            <button type="button" onClick={generate} className={`${btnClass} bg-[#722f37] text-white hover:bg-[#5c262d]`}>
              Generate
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
