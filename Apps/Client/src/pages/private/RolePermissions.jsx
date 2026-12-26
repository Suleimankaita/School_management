import { Check, X } from "lucide-react";
import { PERMISSIONS, ROLES } from "../../features/auth";

const LABELS = {
  dashboard: "Dashboard",
  students: "View students",
  studentCreate: "Register students",
  studentEdit: "Edit students",
  teachers: "View teachers",
  teacherCreate: "Create teachers",
  teacherEdit: "Edit teachers",
  classes: "View classes",
  subjects: "View subjects",
  attendance: "View attendance",
  attendanceEdit: "Manage attendance",
  assignments: "Assignments",
  exams: "Examinations",
  results: "View results",
  resultsEdit: "Manage results",
  timetable: "Timetable",
  fees: "Fee records",
  expenses: "Expenses",
  reports: "Reports",
  reportsExport: "Export reports",
  announcements: "Announcements",
  messages: "Messages",
  settings: "School settings",
};

export default function RolePermissions() {
  const permissions = Object.keys(LABELS);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">Roles & Permissions</h1>
        <p className="mt-2 text-sm text-slate-500">Account capabilities enforced across the private portal.</p>
      </section>
      <section className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="px-5 py-4 text-left font-bold text-slate-700">Capability</th>
              {ROLES.map((role) => (
                <th key={role} className="px-4 py-4 text-center font-bold text-slate-700">{role}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {permissions.map((permission) => (
              <tr key={permission} className="hover:bg-slate-50/70">
                <td className="px-5 py-3 font-medium text-slate-700">{LABELS[permission]}</td>
                {ROLES.map((role) => (
                  <td key={role} className="px-4 py-3 text-center">
                    {PERMISSIONS[role][permission] ? (
                      <Check className="mx-auto rounded-full bg-emerald-100 p-1 text-emerald-600" size={22} />
                    ) : (
                      <X className="mx-auto rounded-full bg-slate-100 p-1 text-slate-400" size={22} />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
