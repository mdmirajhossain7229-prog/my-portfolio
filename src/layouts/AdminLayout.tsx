
import { useState } from "react";
import { supabase } from "../lib/supabase";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  UserRound,
  Code2,
  FolderKanban,
  Mail,
  Globe,
  LogOut,
  BriefcaseBusiness,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    title: "Profile",
    path: "/admin/profile",
    icon: UserRound,
  },
  {
    title: "Skills",
    path: "/admin/skills",
    icon: Code2,
  },
  {
    title: "Projects",
    path: "/admin/projects",
    icon: FolderKanban,
  },
  {
    title: "Experience",
    path: "/admin/experience",
    icon: BriefcaseBusiness,
  },
  {
    title: "Education",
    path: "/admin/education",
    icon: GraduationCap,
  },
  {
    title: "Messages",
    path: "/admin/messages",
    icon: Mail,
  },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout failed:", error.message);
      return;
    }

    navigate("/login", { replace: true });
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-white">

      {/* Mobile Header */}
      <header className="fixed left-0 top-0 z-40 flex h-16 w-full items-center justify-between border-b border-white/10 bg-[#111C30] px-4 md:hidden">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="rounded-lg p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
            aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
          >
            {isSidebarOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <h2 className="text-lg font-bold text-blue-400">
            Admin Panel
          </h2>
        </div>

        <span className="text-xs text-gray-400">
          Control Panel
        </span>
      </header>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-white/10 bg-[#111C30] p-6 transition-transform duration-300 ${
          isSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Sidebar Header */}
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-blue-400">
            Admin Panel
          </h2>

          <button
            type="button"
            onClick={closeSidebar}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white md:hidden"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition duration-300 ${
                    isActive
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                <Icon size={20} />
                {item.title}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Navigation */}
        <div className="mt-auto flex flex-col gap-2 border-t border-white/10 pt-5">

          <NavLink
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
          >
            <Globe size={20} />
            Back to Website
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 transition hover:bg-red-500/10"
          >
            <LogOut size={20} />
            Logout
          </button>

        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen px-4 pb-6 pt-20 sm:px-6 md:ml-64 md:p-8">
        <Outlet />
      </main>

    </div>
  );
}
