
import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import { supabase } from "./lib/supabase";

const ProtectedRoute = lazy(
  () => import("./components/ProtectedRoute")
);

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));

const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const Profile = lazy(() => import("./pages/admin/Profile"));
const Skills = lazy(() => import("./pages/admin/Skills"));
const Projects = lazy(() => import("./pages/admin/Projects"));
const Messages = lazy(() => import("./pages/admin/Messages"));
const Experience = lazy(() => import("./pages/admin/Experience"));
const Education = lazy(() => import("./pages/admin/Education"));

function AuthRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash;

    // Handle Supabase password recovery links
    if (hash.includes("type=recovery")) {
      navigate("/reset-password", { replace: true });
    }

    // Listen for Supabase recovery event
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        navigate("/reset-password", { replace: true });
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [navigate]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthRedirect />

      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-[#2563EB]">
            Loading...
          </div>
        }
      >
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="profile" element={<Profile />} />
              <Route path="skills" element={<Skills />} />
              <Route path="projects" element={<Projects />} />
              <Route path="messages" element={<Messages />} />
              <Route path="experience" element={<Experience />} />
              <Route path="education" element={<Education />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
