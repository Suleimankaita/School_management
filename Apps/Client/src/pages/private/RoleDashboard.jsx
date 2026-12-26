import { Link } from "react-router-dom";
import {
  BarChart3,
  Bell,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  GraduationCap,
  LockKeyhole,
  MessageSquare,
  ReceiptText,
  ShieldCheck,
  Users,
  WalletCards,
} from "lucide-react";
import { getSession, PERMISSIONS } from "../../features/auth";

const ROLE_CONFIG = {
  Administrator: {
    title: "Administrator Command Center",
    subtitle: "Complete oversight of school operations, people and finances",
    accent: "bg-sky-600",
    actions: [
      ["Students", "/Students", Users],
      ["Teachers", "/Teachers", GraduationCap],
      ["Attendance", "/attendance", ClipboardCheck],
      ["Results", "/results", BarChart3],
      ["Fees", "/fees", WalletCards],
      ["Reports", "/reports", ReceiptText],
    ],
  },
  Principal: {
    title: "Principal Leadership Overview",
    subtitle: "Monitor academic quality, staff activity and school performance",
    accent: "bg-violet-600",
    actions: [
      ["Students", "/Students", Users],
      ["Teachers", "/Teachers", GraduationCap],
      ["Examinations", "/exams", BookOpen],
      ["Results", "/results", BarChart3],
      ["Attendance", "/attendance", ClipboardCheck],
      ["Reports", "/reports", ReceiptText],
    ],
  },
  Teacher: {
    title: "Teacher Workspace",
    subtitle: "Your classes, attendance, assignments and assessment tools",
    accent: "bg-emerald-600",
    actions: [
      ["My Classes", "/classes", BookOpen],
      ["Take Attendance", "/attendance", ClipboardCheck],
      ["Assignments", "/assignments", ClipboardCheck],
      ["Enter Results", "/results", BarChart3],
      ["Timetable", "/timetable", Clock3],
      ["Messages", "/messages", MessageSquare],
    ],
  },
  Student: {
    title: "Student Portal",
    subtitle: "View your academic progress, timetable and school updates",
    accent: "bg-indigo-600",
    actions: [
      ["My Results", "/results", BarChart3],
      ["Attendance", "/attendance", ClipboardCheck],
      ["Assignments", "/assignments", ClipboardCheck],
      ["Timetable", "/timetable", Clock3],
      ["Fees", "/fees", WalletCards],
      ["Announcements", "/announcements", Bell],
    ],
  },
  Parent: {
    title: "Family Support Portal",
    subtitle: "Follow your child's learning, attendance and fee status",
    accent: "bg-amber-600",
    actions: [
      ["My Child", "/Students", Users],
      ["Attendance", "/attendance", ClipboardCheck],
      ["Results", "/results", BarChart3],
      ["Timetable", "/timetable", Clock3],
      ["Fee Status", "/fees", WalletCards],
      ["Messages", "/messages", MessageSquare],
    ],
  },
};

const CAN_TEXT = {
  students: "View and manage student records",
  studentCreate: "Register new students",
  studentEdit: "Edit student profiles",
  teachers: "View teacher records",
  teacherCreate: "Create teacher accounts",
  teacherEdit: "Edit teacher records",
  classes: "View class information",
  subjects: "View subject information",
  attendance: "View attendance",
  attendanceEdit: "Record or change attendance",
  assignments: "Create or view assignments",
  exams: "View or schedule examinations",
  results: "View academic results",
  resultsEdit: "Enter or update marks",
  timetable: "View the timetable",
  fees: "View fee records",
  expenses: "Manage school expenses",
  reports: "View school reports",
  reportsExport: "Export reports",
  announcements: "Publish announcements",
  messages: "Send internal messages",
  settings: "Change school settings",
};

function readJson(key, fallback = []) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export default function RoleDashboard({ role: forcedRole }) {
  const session = getSession();
  const role = forcedRole || session?.role || "Student";
  const config = ROLE_CONFIG[role] || ROLE_CONFIG.Student;
  const permissions = PERMISSIONS[role];
  const students = readJson("school_students");
  const teachers = readJson("school_teachers");
  const fees = readJson("school_fees");
  const outstanding = fees.filter((fee) => fee.status === "Outstanding" || fee.status === "Partial").length;

  const granted = Object.entries(permissions).filter(([, allowed]) => allowed);
  const denied = Object.entries(permissions).filter(([, allowed]) => !allowed);

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[28px] bg-slate-950 p-6 text-white shadow-xl sm:p-8">
        <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-sky-200">
              <ShieldCheck size={15} /> {role} account
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{config.title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{config.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Metric label="Students" value={students.length || "—"} />
            <Metric label="Teachers" value={teachers.length || "—"} />
            <Metric label="Fee alerts" value={outstanding} />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {config.actions.map(([title, path, Icon]) => (
          <Link key={title} to={path} className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${config.accent}`}>
              <Icon size={20} />
            </div>
            <p className="mt-4 text-sm font-bold text-slate-800">{title}</p>
            <span className="mt-2 block text-xs font-semibold text-sky-600 opacity-0 transition group-hover:opacity-100">Open →</span>
          </Link>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <PermissionCard
          title="What you can do"
          icon={CheckCircle2}
          items={granted.map(([permission]) => CAN_TEXT[permission] || permission)}
          style="border-emerald-100 bg-emerald-50/60"
          iconStyle="bg-emerald-100 text-emerald-600"
        />
        <PermissionCard
          title="What you cannot do"
          icon={LockKeyhole}
          items={denied.map(([permission]) => CAN_TEXT[permission] || permission)}
          style="border-slate-200 bg-slate-50"
          iconStyle="bg-slate-200 text-slate-500"
        />
      </section>

      {role === "Student" && (
        <StudentSnapshot />
      )}
      {role === "Parent" && (
        <ParentSnapshot />
      )}
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="min-w-[105px] rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}

function PermissionCard({ title, icon: Icon, items, style, iconStyle }) {
  return (
    <article className={`rounded-2xl border p-5 shadow-sm ${style}`}>
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconStyle}`}><Icon size={19} /></div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
      </div>
      <div className="mt-4 grid gap-2">
        {items.slice(0, 12).map((item) => (
          <div key={item} className="flex items-center gap-2 text-sm text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
            {item}
          </div>
        ))}
      </div>
    </article>
  );
}

function StudentSnapshot() {
  const results = readJson("school_results");
  const attendance = readJson("school_student_attendance");
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold text-slate-900">Academic snapshot</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Snapshot label="Published results" value={results.length} />
        <Snapshot label="Attendance records" value={attendance.length} />
        <Snapshot label="Current status" value="Active" />
      </div>
    </section>
  );
}

function ParentSnapshot() {
  const students = readJson("school_students");
  const fees = readJson("school_fees");
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold text-slate-900">Family snapshot</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Snapshot label="Registered children" value={students.length} />
        <Snapshot label="Fee records" value={fees.length} />
        <Snapshot label="Access level" value="View only" />
      </div>
    </section>
  );
}

function Snapshot({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-bold text-slate-900">{value}</p>
    </div>
  );
}
