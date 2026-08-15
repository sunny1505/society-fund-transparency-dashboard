import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const RoleGuard = ({
  roles = [],
  children,
}) => {
  const { user } = useAuth();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (!roles.includes(user.role)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl">
            🔒
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            Access Restricted
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            You do not have permission to access this module.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default RoleGuard;