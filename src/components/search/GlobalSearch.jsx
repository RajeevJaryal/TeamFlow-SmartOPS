import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Search, X, CheckSquare, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function GlobalSearch() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const authUser = useSelector((state) => state.auth?.user);
  const role = authUser?.role;

  const canSearchUsers = role === "admin" || role === "manager";

  const tasks = useSelector(
    (state) => state.tasks?.items || state.tasks?.tasks || []
  );

  const users = useSelector(
    (state) => state.users?.items || state.users?.users || []
  );

  const results = useMemo(() => {
    if (!search.trim()) return [];

    const q = search.toLowerCase();

    const taskResults = tasks
      .filter(
        (task) =>
          task.title?.toLowerCase().includes(q) ||
          task.description?.toLowerCase().includes(q) ||
          task.status?.toLowerCase().includes(q) ||
          task.priority?.toLowerCase().includes(q)
      )
      .slice(0, 6)
      .map((task) => ({
        id: task.id,
        type: "Task",
        icon: CheckSquare,
        title: task.title || "Untitled Task",
        subtitle: `${task.status || "No status"} • ${
          task.priority || "No priority"
        }`,
        path: "/tasks",
      }));

    let userResults = [];

    if (canSearchUsers) {
      userResults = users
        .filter(
          (user) =>
            user.name?.toLowerCase().includes(q) ||
            user.email?.toLowerCase().includes(q) ||
            user.role?.toLowerCase().includes(q)
        )
        .slice(0, 5)
        .map((user) => ({
          id: user.id || user.uid,
          type: "User",
          icon: User,
          title: user.name || user.email || "Unknown User",
          subtitle: `${user.role || "user"} • ${user.email || ""}`,
          path: `/users/${user.id || user.uid}`,
        }));
    }

    return [...taskResults, ...userResults].slice(0, 8);
  }, [search, tasks, users, canSearchUsers]);

  const handleClick = (path) => {
    navigate(path);
    setSearch("");
  };

  return (
    <div className="relative w-full">
      {/* Search Input */}
      <div className="relative w-full">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={canSearchUsers ? "Search tasks, users..." : "Search tasks..."}
          className="
            w-full h-11 rounded-2xl
            border border-ink-600
            bg-ink-900
            px-10
            text-sm text-white
            placeholder:text-ink-400
            outline-none
            focus:border-accent
            focus:ring-2 focus:ring-accent/20
            shadow-lg shadow-black/20
          "
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-white"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Search Results */}
      {search && (
        <div
          className="
            absolute left-0 right-0 top-13 md:top-14
            z-[9999]
            max-h-[70vh] overflow-y-auto
            rounded-2xl
            border border-ink-600
            bg-ink-900
            p-2
            shadow-2xl shadow-black/80
          "
        >
          {results.length > 0 ? (
            results.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={`${item.type}-${item.id}`}
                  type="button"
                  onClick={() => handleClick(item.path)}
                  className="
                    w-full flex items-center gap-3
                    rounded-xl
                    px-3 py-3 md:px-4
                    text-left
                    transition
                    hover:bg-ink-700
                    active:bg-ink-600
                  "
                >
                  <div className="h-9 w-9 shrink-0 rounded-xl bg-ink-700 flex items-center justify-center text-accent-light">
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {item.title}
                    </p>
                    <p className="truncate text-xs md:text-sm text-ink-300">
                      {item.subtitle}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-lg bg-accent/20 px-2 py-1 text-[11px] font-medium text-accent-light">
                    {item.type}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="px-4 py-5 text-center">
              <p className="text-sm font-medium text-white">No results found</p>
              <p className="mt-1 text-xs text-ink-400">
                Try searching by task title, status, priority, user name, or email.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}