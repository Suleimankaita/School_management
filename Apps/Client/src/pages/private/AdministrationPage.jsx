import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Download,
  Printer,
  Save,
  X,
  CheckCircle2,
} from "lucide-react";
import { getSession } from "../../features/auth";

const MODULES = {
  profile: {
    title: "My Profile",
    key: "school_admin_profile",
    description: "Manage administrator profile information",
    fields: [
      ["name", "Full name", "text"],
      ["email", "Email address", "email"],
      ["phone", "Phone number", "text"],
      ["role", "Role", "text"],
    ],
  },
  settings: {
    title: "School Settings",
    key: "school_settings",
    description: "Configure the institution and academic session",
    fields: [
      ["schoolName", "School name", "text"],
      ["session", "Academic session", "text"],
      ["term", "Current term", "select:First Term,Second Term,Third Term"],
      ["address", "Address", "text"],
    ],
  },
  classes: {
    title: "Classes",
    key: "school_classes",
    description: "Organize class names, sections and class teachers",
    fields: [
      ["name", "Class name", "text"],
      ["section", "Section", "select:Nursery,Primary,JSS,SS"],
      ["classTeacher", "Class teacher", "text"],
      ["capacity", "Capacity", "number"],
    ],
  },
  subjects: {
    title: "Subjects",
    key: "school_subjects",
    description: "Maintain the school subject catalogue",
    fields: [
      ["name", "Subject name", "text"],
      ["code", "Subject code", "text"],
      ["department", "Department", "text"],
      ["teacher", "Subject teacher", "text"],
    ],
  },
  assignments: {
    title: "Assignments",
    key: "school_assignments",
    description: "Create and track class assignments",
    fields: [
      ["title", "Assignment title", "text"],
      ["className", "Class", "text"],
      ["subject", "Subject", "text"],
      ["dueDate", "Due date", "date"],
    ],
  },
  exams: {
    title: "Examinations",
    key: "school_exams",
    description: "Schedule examinations and assessments",
    fields: [
      ["name", "Examination", "text"],
      ["className", "Class", "text"],
      ["subject", "Subject", "text"],
      ["date", "Date", "date"],
    ],
  },
  timetable: {
    title: "Timetable",
    key: "school_timetable",
    description: "Manage class periods and weekly schedules",
    fields: [
      ["day", "Day", "select:Monday,Tuesday,Wednesday,Thursday,Friday"],
      ["time", "Time", "text"],
      ["className", "Class", "text"],
      ["subject", "Subject", "text"],
    ],
  },
  fees: {
    title: "Fees & Payments",
    key: "school_fees",
    description: "Record student fees and outstanding balances",
    fields: [
      ["student", "Student", "text"],
      ["admissionNo", "Admission number", "text"],
      ["amount", "Amount (NGN)", "number"],
      ["status", "Status", "select:Paid,Partial,Outstanding"],
    ],
  },
  expenses: {
    title: "Expenses",
    key: "school_expenses",
    description: "Track school expenditure",
    fields: [
      ["description", "Description", "text"],
      ["category", "Category", "text"],
      ["amount", "Amount (NGN)", "number"],
      ["date", "Date", "date"],
    ],
  },
  announcements: {
    title: "Announcements",
    key: "school_announcements",
    description: "Publish information for staff and families",
    fields: [
      ["title", "Title", "text"],
      ["message", "Message", "textarea"],
      ["audience", "Audience", "select:All,Staff,Students,Parents"],
      ["date", "Publish date", "date"],
    ],
  },
  messages: {
    title: "Messages",
    key: "school_messages",
    description: "Keep internal school communication records",
    fields: [
      ["recipient", "Recipient", "text"],
      ["subject", "Subject", "text"],
      ["message", "Message", "textarea"],
      ["date", "Date", "date"],
    ],
  },
};

function readJson(key, fallback = []) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("school:data-updated", { detail: { key } }));
}

function uid() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;
}

export default function AdministrationPage({ moduleId = "classes" }) {
  const module = MODULES[moduleId] || MODULES.classes;
  const session = getSession();
  const teacherWritableModules = ["assignments", "exams", "timetable", "announcements", "messages"];
  const readonly =
    ["Student", "Parent"].includes(session?.role) ||
    (session?.role === "Teacher" && !teacherWritableModules.includes(moduleId));

  const [records, setRecords] = useState(() => readJson(module.key));
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [saved, setSaved] = useState(false);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return records;
    return records.filter((record) =>
      Object.values(record).some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      )
    );
  }, [records, search]);

  const openCreate = () => {
    setEditing("new");
    setForm(Object.fromEntries(module.fields.map(([key]) => [key, ""])));
  };

  const openEdit = (record) => {
    setEditing(record.id);
    setForm({ ...record });
  };

  const submit = (event) => {
    event.preventDefault();
    if (module.fields.some(([key]) => String(form[key] ?? "").trim() === "")) return;

    const next = editing === "new"
      ? [{ ...form, id: uid(), createdAt: new Date().toISOString() }, ...records]
      : records.map((record) => record.id === editing
        ? { ...record, ...form, updatedAt: new Date().toISOString() }
        : record);

    setRecords(next);
    writeJson(module.key, next);
    setEditing(null);
    setForm({});
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const remove = (record) => {
    if (!window.confirm(`Delete this ${module.title.toLowerCase().replace(/s$/, "")} record?`)) return;
    const next = records.filter((item) => item.id !== record.id);
    setRecords(next);
    writeJson(module.key, next);
  };

  const exportCsv = () => {
    const fields = module.fields;
    const escape = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const lines = [
      fields.map(([, label]) => escape(label)).join(","),
      ...filtered.map((record) => fields.map(([key]) => escape(record[key])).join(",")),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${moduleId}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-950">{module.title}</h1>
            <p className="mt-1 text-sm text-slate-500">{module.description}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => window.print()} className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              <Printer size={17} /> Print
            </button>
            {!readonly && (
              <button type="button" onClick={openCreate} className="inline-flex h-11 items-center gap-2 rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-sky-700">
                <Plus size={17} /> Add record
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${module.title.toLowerCase()}...`} className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-sky-400 focus:bg-white" />
          </div>
          <button type="button" onClick={exportCsv} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Download size={17} /> Export CSV
          </button>
        </div>

        <div className="overflow-x-auto border-t border-slate-100">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                {module.fields.map(([, label]) => <th key={label} className="px-6 py-3 font-bold">{label}</th>)}
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((record) => (
                <tr key={record.id} className="text-sm text-slate-700 hover:bg-slate-50/70">
                  {module.fields.map(([key]) => (
                    <td key={key} className="px-6 py-4">{record[key] || "—"}</td>
                  ))}
                  <td className="px-6 py-4">
                    {!readonly && (
                      <div className="flex justify-end gap-1">
                        <button type="button" onClick={() => openEdit(record)} aria-label="Edit record" className="rounded-lg p-2 text-slate-400 hover:bg-sky-50 hover:text-sky-600"><Edit3 size={16} /></button>
                        <button type="button" onClick={() => remove(record)} aria-label="Delete record" className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <p className="font-semibold text-slate-700">No records found</p>
              <p className="mt-1 text-sm text-slate-400">Add a record or change your search.</p>
            </div>
          )}
        </div>
      </section>

      {editing !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <form onSubmit={submit} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/20 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <h2 className="text-lg font-bold text-slate-900">{editing === "new" ? "Add" : "Edit"} {module.title.replace(/s$/, "")}</h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"><X size={19} /></button>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {module.fields.map(([key, label, type]) => {
                if (type.startsWith("select:")) {
                  const options = type.slice(7).split(",");
                  return (
                    <label key={key} className="text-sm font-semibold text-slate-700">
                      {label}
                      <select required value={form[key] || ""} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 outline-none focus:border-sky-400">
                        <option value="">Select...</option>
                        {options.map((option) => <option key={option}>{option}</option>)}
                      </select>
                    </label>
                  );
                }
                if (type === "textarea") {
                  return (
                    <label key={key} className="text-sm font-semibold text-slate-700 sm:col-span-2">
                      {label}
                      <textarea required rows={4} value={form[key] || ""} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-sky-400" />
                    </label>
                  );
                }
                return (
                  <label key={key} className="text-sm font-semibold text-slate-700">
                    {label}
                    <input required type={type} value={form[key] || ""} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 outline-none focus:border-sky-400" />
                  </label>
                );
              })}
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 p-5">
              <button type="button" onClick={() => setEditing(null)} className="h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600">Cancel</button>
              <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white"><Save size={17} /> Save</button>
            </div>
          </form>
        </div>
      )}

      {saved && (
        <div className="fixed bottom-5 right-5 z-[80] flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-xl">
          <CheckCircle2 size={18} /> Record saved
        </div>
      )}
    </div>
  );
}

