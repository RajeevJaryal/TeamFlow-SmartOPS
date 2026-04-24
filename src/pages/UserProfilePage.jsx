import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Navigate } from "react-router-dom";
import { CheckSquare, User, ClipboardList, PlusCircle } from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { loadUsers } from "../store/slices/usersSlice";
import { loadTasks } from "../store/slices/tasksSlice";

const getId = (value) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value.uid || value.id || value.value || "";
};

const isCompletedTask = (task) => {
  const status = String(task.status || "").toLowerCase();

  return (
    status === "completed" ||
    status === "complete" ||
    status === "done" ||
    status === "closed"
  );
};

export default function UserProfilePage() {
  const { userId } = useParams();
  const dispatch = useDispatch();
  const { user: currentUser } = useAuth();

  const { items: users = [], loading: usersLoading } = useSelector(
    (state) => state.users
  );

  const { items: tasks = [], loading: tasksLoading } = useSelector(
    (state) => state.tasks
  );

  useEffect(() => {
    dispatch(loadUsers());
    dispatch(loadTasks());
  }, [dispatch]);

  const isAllowed =
    currentUser?.role === "admin" || currentUser?.role === "manager";

  if (!isAllowed) return <Navigate to="/" replace />;

  const selectedUser = users.find((u) => u.id === userId || u.uid === userId);

  const assignedTasks = useMemo(() => {
    return tasks.filter((task) => {
      const assignedId = getId(
        task.assignedTo ||
          task.assignedToId ||
          task.assigneeId ||
          task.assigneeUid ||
          task.assignedUser ||
          task.assignee
      );

      return assignedId === userId;
    });
  }, [tasks, userId]);

  const createdTasks = useMemo(() => {
    return tasks.filter((task) => {
      const creatorId = getId(
        task.createdBy ||
          task.createdById ||
          task.creatorId ||
          task.createdByUid ||
          task.creator
      );

      return creatorId === userId;
    });
  }, [tasks, userId]);

  const completedTasks = useMemo(() => {
    return assignedTasks.filter(isCompletedTask);
  }, [assignedTasks]);

  if (usersLoading || tasksLoading) {
    return (
      <div className="card p-6">
        <p className="text-ink-300">Loading user profile...</p>
      </div>
    );
  }

  if (!selectedUser) {
    return (
      <div className="card p-6">
        <p className="text-ink-300">User not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="card p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="h-16 w-16 rounded-2xl bg-accent/20 text-accent-light flex items-center justify-center shrink-0">
          <User size={32} />
        </div>

        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-ink-50 truncate">
            {selectedUser.name || "Unknown User"}
          </h1>
          <p className="text-ink-300 break-all">{selectedUser.email}</p>
          <span className="badge bg-accent/20 text-accent-light mt-2">
            {selectedUser.role || "user"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          icon={ClipboardList}
          title="Assigned Tasks"
          value={assignedTasks.length}
        />
        <StatsCard
          icon={CheckSquare}
          title="Completed Work"
          value={completedTasks.length}
        />
        <StatsCard
          icon={PlusCircle}
          title="Created Tasks"
          value={createdTasks.length}
        />
      </div>

      <TaskSection title="Assigned Tasks" tasks={assignedTasks} />
      <TaskSection title="Completed Work" tasks={completedTasks} />
      <TaskSection title="Created Tasks" tasks={createdTasks} />
    </div>
  );
}

function StatsCard({ icon: Icon, title, value }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-ink-300 text-sm">{title}</p>
          <h2 className="text-3xl font-bold text-ink-50 mt-1">{value}</h2>
        </div>

        <div className="h-11 w-11 rounded-xl bg-ink-600 flex items-center justify-center text-accent-light">
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function TaskSection({ title, tasks }) {
  return (
    <div className="card p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-ink-50 mb-4">{title}</h2>

      {tasks.length === 0 ? (
        <p className="text-sm text-ink-400">No tasks found</p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="p-4 rounded-xl bg-ink-800 border border-ink-600"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h3 className="font-medium text-ink-50">
                  {task.title || "Untitled Task"}
                </h3>

                <span className="badge bg-jade/20 text-jade-light w-fit">
                  {task.status || "No status"}
                </span>
              </div>

              {task.description && (
                <p className="text-sm text-ink-300 mt-2">
                  {task.description}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mt-3 text-xs text-ink-400">
                <span>Priority: {task.priority || "N/A"}</span>
                {task.dueDate && <span>• Due: {task.dueDate}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}