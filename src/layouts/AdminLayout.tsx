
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

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout failed:", error.message);
      return;
    }

    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r border-white/10 bg-[#111C30] p-6">
        <h2 className="mb-10 text-2xl font-bold text-blue-400">
          Admin Panel
        </h2>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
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
      <main className="ml-64 min-h-screen p-8">
        <Outlet />
      </main>
    </div>
  );
}
