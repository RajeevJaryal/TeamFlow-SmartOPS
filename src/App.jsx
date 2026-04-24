import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "./firebase/config";
import { setUser } from "./store/slices/authSlice";
import { fetchUserProfile } from "./firebase/authService";
import { useAuth } from "./hooks/useAuth";

import Layout from "./components/layout/Layout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import UsersPage from "./pages/UsersPage";
import UserProfilePage from "./pages/UserProfilePage";
import ActivityPage from "./pages/ActivityPage";

function Loader() {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        <p className="text-ink-300 font-mono text-sm">
          Initializing SmartOps...
        </p>
      </div>
    </div>
  );
}

function ProtectedRoute({ children, roles = [] }) {
  const { isAuthenticated, initialized, user } = useAuth();

  if (!initialized) return <Loader />;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (roles.length > 0 && !roles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default function App() {
  const dispatch = useDispatch();
  const { initialized } = useAuth();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const profile = await fetchUserProfile(firebaseUser.uid);
        dispatch(setUser(profile));
      } else {
        dispatch(setUser(null));
      }
    });

    return () => unsub();
  }, [dispatch]);

  if (!initialized) return <Loader />;

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="tasks" element={<TasksPage />} />

        <Route
          path="users"
          element={
            <ProtectedRoute roles={["admin", "manager"]}>
              <UsersPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="users/:userId"
          element={
            <ProtectedRoute roles={["admin", "manager"]}>
              <UserProfilePage />
            </ProtectedRoute>
          }
        />

        <Route path="activity" element={<ActivityPage />} />
      </Route>
    </Routes>
  );
}