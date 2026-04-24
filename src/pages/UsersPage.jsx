import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loadUsers, changeUserRole, toggleActive } from "../store/slices/usersSlice";
import { useAuth } from "../hooks/useAuth";
import { UserCheck, UserX } from "lucide-react";
import toast from "react-hot-toast";

const ROLES = ["admin", "manager", "user"];

export default function UsersPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { items: users = [], loading } = useSelector((s) => s.users);

  useEffect(() => {
    dispatch(loadUsers());
  }, [dispatch]);

  const openProfile = (uid) => {
    navigate(`/users/${uid}`);
  };

  const handleRoleChange = async (e, uid, role) => {
    e.stopPropagation();

    if (uid === currentUser?.uid) {
      return toast.error("You can't change your own role");
    }

    await dispatch(changeUserRole({ uid, role })).unwrap();
    toast.success("Role updated");
  };

  const handleToggle = async (e, uid, isActive) => {
    e.stopPropagation();

    if (uid === currentUser?.uid) {
      return toast.error("You can't deactivate yourself");
    }

    await dispatch(toggleActive({ uid, isActive: !isActive })).unwrap();
    toast.success(isActive ? "User deactivated" : "User activated");
  };

  return (
    <div className="max-w-5xl mx-auto animate-slide-up space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-xl text-white">
            Team Members
          </h2>
          <p className="text-ink-400 text-sm mt-0.5">
            {users.length} total users in the system
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-ink-700">
                <th className="text-left text-xs font-semibold text-ink-400 uppercase tracking-wider px-5 py-3">
                  User
                </th>
                <th className="text-left text-xs font-semibold text-ink-400 uppercase tracking-wider px-5 py-3">
                  Role
                </th>
                <th className="text-left text-xs font-semibold text-ink-400 uppercase tracking-wider px-5 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-semibold text-ink-400 uppercase tracking-wider px-5 py-3">
                  Joined
                </th>
                <th className="text-left text-xs font-semibold text-ink-400 uppercase tracking-wider px-5 py-3">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-ink-700/50">
              {users.map((u) => {
                const uid = u.uid || u.id;
                const isCurrentUser = uid === currentUser?.uid;
                const isActive = u.isActive !== false;

                return (
                  <tr
                    key={uid}
                    onClick={() => openProfile(uid)}
                    className="hover:bg-ink-700/30 transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/20 text-accent-light flex items-center justify-center font-display font-bold text-sm">
                          {u.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                        <div>
                          <p className="text-sm font-medium text-ink-100">
                            {u.name || "Unknown User"}
                            {isCurrentUser && (
                              <span className="ml-1.5 text-xs text-ink-500">
                                (you)
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-ink-500">{u.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-3.5">
                      <select
                        className="bg-ink-800 border border-ink-600 rounded-lg text-xs px-2 py-1.5 text-ink-100 focus:outline-none focus:ring-1 focus:ring-accent/50"
                        value={u.role || "user"}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          handleRoleChange(e, uid, e.target.value)
                        }
                        disabled={isCurrentUser}
                      >
                        {ROLES.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-5 py-3.5">
                      <span
                        className={`badge ${
                          isActive
                            ? "bg-jade/20 text-jade-light border border-jade/30"
                            : "bg-rose/20 text-rose-light border border-rose/30"
                        }`}
                      >
                        {isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="text-xs text-ink-400">
                        {u.createdAt
                          ? new Date(u.createdAt).toLocaleDateString([], {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })
                          : "N/A"}
                      </span>
                    </td>

                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={(e) => handleToggle(e, uid, isActive)}
                        disabled={isCurrentUser}
                        className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
                          isActive
                            ? "text-rose-light hover:bg-rose/10"
                            : "text-jade-light hover:bg-jade/10"
                        }`}
                      >
                        {isActive ? (
                          <>
                            <UserX size={13} /> Deactivate
                          </>
                        ) : (
                          <>
                            <UserCheck size={13} /> Activate
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}