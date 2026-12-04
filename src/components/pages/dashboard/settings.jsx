import { useState } from "react";
import { PageTitle, Panel, Note, TableToolbar, btnClass } from "../../common/dashboardui";

const field =
  "w-full h-[42px] rounded-lg border border-[#1f2937] bg-white px-3 text-base text-[#111827] placeholder:text-[#6b7280] outline-none transition duration-300 hover:border-[#722f37] focus:border-[#722f37] focus:ring-2 focus:ring-[#722f37]/20";

const label = "mb-1.5 block text-base text-[#374151]";

const sections = ["Profile Settings", "Security Settings", "Preferences"];

const profileFields = [
  { key: "name", label: "Full Name", type: "text", placeholder: "Enter your full name", auto: "name" },
  { key: "email", label: "Email", type: "email", placeholder: "Enter your email", auto: "email" },
  { key: "phone", label: "Phone", type: "tel", placeholder: "+974 1234 5678", auto: "tel" },
];

const passwordFields = [
  { key: "current", label: "Current Password", type: "password", placeholder: "Enter current password", auto: "current-password" },
  { key: "next", label: "New Password", type: "password", placeholder: "Enter new password", auto: "new-password" },
  { key: "confirm", label: "Confirm New Password", type: "password", placeholder: "Confirm new password", auto: "new-password" },
];

const prefList = [
  { key: "dark", label: "Enable Dark Mode" },
  { key: "email", label: "Email Notifications" },
  { key: "sms", label: "SMS Alerts" },
];

function Fields({ list, values, onChange }) {
  return list.map((f) => (
    <div key={f.key}>
      <label htmlFor={`set-${f.key}`} className={label}>
        {f.label}
      </label>
      <input
        id={`set-${f.key}`}
        type={f.type}
        autoComplete={f.auto}
        placeholder={f.placeholder}
        value={values[f.key]}
        onChange={(e) => onChange(f.key, e.target.value)}
        className={field}
      />
    </div>
  ));
}

export default function Settings() {
  const [profile, setProfile] = useState({ name: "", email: "", phone: "" });
  const [pass, setPass] = useState({ current: "", next: "", confirm: "" });
  const [prefs, setPrefs] = useState({ dark: false, email: true, sms: false });
  const [profileNote, setProfileNote] = useState(null);
  const [passNote, setPassNote] = useState(null);
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("");

  const q = query.trim().toLowerCase();
  const has = (...values) =>
    !q || values.some((value) => String(value).toLowerCase().includes(q));

  const inSection = (name) => !section || section === name;

  const showProfile =
    inSection("Profile Settings") &&
    has("Profile Settings", ...profileFields.map((f) => f.label));
  const showSecurity =
    inSection("Security Settings") &&
    has("Security Settings", ...passwordFields.map((f) => f.label));
  const prefsTitleHit = has("Preferences");
  const shownPrefs = prefList.filter((p) => prefsTitleHit || has(p.label));
  const showPrefs = inSection("Preferences") && shownPrefs.length > 0;

  const visible = [showProfile, showSecurity, showPrefs].filter(Boolean).length;

  const clearAll = () => {
    setQuery("");
    setSection("");
  };

  const toolbarFilters = [
    {
      key: "section",
      label: "Section",
      value: section,
      options: sections,
      onChange: setSection,
    },
  ];

  const saveProfile = (e) => {
    e.preventDefault();
    if (!profile.name.trim()) return setProfileNote({ tone: "error", text: "Please enter your full name." });
    if (!/^\S+@\S+\.\S+$/.test(profile.email)) return setProfileNote({ tone: "error", text: "Please enter a valid email address." });
    if (profile.phone && !/^\+?[\d\s-]{7,}$/.test(profile.phone))
      return setProfileNote({ tone: "error", text: "Please enter a valid phone number." });
    setProfileNote({ tone: "success", text: "Profile saved." });
  };

  const savePass = (e) => {
    e.preventDefault();
    if (!pass.current) return setPassNote({ tone: "error", text: "Please enter your current password." });
    if (pass.next.length < 8) return setPassNote({ tone: "error", text: "New password must be at least 8 characters." });
    if (pass.next !== pass.confirm) return setPassNote({ tone: "error", text: "New passwords do not match." });
    if (pass.next === pass.current)
      return setPassNote({ tone: "error", text: "New password must be different from the current one." });
    setPass({ current: "", next: "", confirm: "" });
    setPassNote({ tone: "success", text: "Password updated." });
  };

  return (
    <div>
      <PageTitle>Settings</PageTitle>

      <TableToolbar
        query={query}
        onQuery={setQuery}
        filters={toolbarFilters}
        shown={visible}
        total={sections.length}
        onClear={clearAll}
        placeholder="Search settings..."
      />

      <div className="space-y-6">
        {visible === 0 && (
          <Panel>
            <p className="text-base text-[#4b5563]">No settings match your search.</p>
          </Panel>
        )}

        {showProfile && (
          <Panel title="Profile Settings">
            <form onSubmit={saveProfile} noValidate className="space-y-4">
              <Fields
                list={profileFields}
                values={profile}
                onChange={(k, v) => {
                  setProfile((p) => ({ ...p, [k]: v }));
                  setProfileNote(null);
                }}
              />
              <div>
                <button type="submit" className={`${btnClass} bg-[#4e3427] text-white hover:bg-[#3b261c]`}>
                  Save Changes
                </button>
                <Note note={profileNote} />
              </div>
            </form>
          </Panel>
        )}

        {showSecurity && (
          <Panel title="Security Settings" delay={100}>
            <form onSubmit={savePass} noValidate className="space-y-4">
              <Fields
                list={passwordFields}
                values={pass}
                onChange={(k, v) => {
                  setPass((p) => ({ ...p, [k]: v }));
                  setPassNote(null);
                }}
              />
              <div>
                <button type="submit" className={`${btnClass} bg-[#155dfc] text-white hover:bg-[#1447e6]`}>
                  Update Password
                </button>
                <Note note={passNote} />
              </div>
            </form>
          </Panel>
        )}

        {showPrefs && (
          <Panel title="Preferences" delay={200}>
            <div>
              {shownPrefs.map((p) => (
                <label
                  key={p.key}
                  htmlFor={`pref-${p.key}`}
                  className="-mx-3 flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-base text-[#374151] transition duration-300 hover:bg-[#f3efec]"
                >
                  {p.label}
                  <input
                    id={`pref-${p.key}`}
                    type="checkbox"
                    checked={prefs[p.key]}
                    onChange={() => setPrefs((s) => ({ ...s, [p.key]: !s[p.key] }))}
                    className="size-5 cursor-pointer accent-[#155dfc]"
                  />
                </label>
              ))}
            </div>
          </Panel>
        )}
      </div>
    </div>
  );
}