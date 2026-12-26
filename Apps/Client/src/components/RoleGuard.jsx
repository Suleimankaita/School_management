import { Navigate } from "react-router-dom";
import { can, getSession } from "../features/auth";

export default function RoleGuard({ permission, allowedRole, children }) {
  const session = getSession();
  if (!session) return <Navigate to="/Login" replace />;
  if (allowedRole && session.role !== allowedRole) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center shadow-sm">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-600">Role restricted</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">This page is for {allowedRole}s</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">Switch to an account with the required role to continue.</p>
      </div>
    );
  }
  if (permission && !can(session.role, permission)) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center shadow-sm">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-600">Access restricted</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">You do not have permission</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Your {session.role} account cannot access this page. Use a page available in your role navigation.
        </p>
      </div>
    );
  }
  return children;
}
