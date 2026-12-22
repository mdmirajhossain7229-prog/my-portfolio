
import { useEffect, useState } from "react";
import {
  Code2,
  FolderKanban,
  Mail,
  UserRound,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import { getProjectsCount } from "../../services/projects.service";
import { FaGithub, FaLinkedin } from "react-icons/fa";

interface IProfile {
  full_name: string;
  job_title: string;
  location: string;
  github_url: string;
  linkedin_url: string;
}

export default function Dashboard() {
  const [totalMessages, setTotalMessages] = useState(0);
  const [totalSkills, setTotalSkills] = useState(0);
  const [totalProjects, setTotalProjects] = useState(0);
  const [totalExperience, setTotalExperience] = useState(0);
  const [totalEducation, setTotalEducation] = useState(0);

  const [profile, setProfile] = useState<IProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const [
        skillsResult,
        projectsResult,
        messagesResult,
        experienceResult,
        educationResult,
        profileResult,
      ] = await Promise.all([
        supabase
          .from("skills")
          .select("*", { count: "exact", head: true }),

        getProjectsCount(),

        supabase
          .from("messages")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("experiences")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("education")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("profiles")
          .select("full_name, job_title, location, github_url, linkedin_url")
          .eq("id", import.meta.env.VITE_ADMIN_USER_ID)
          .single(),
      ]);

      if (skillsResult.error) {
        console.error(skillsResult.error.message);
      } else {
        setTotalSkills(skillsResult.count ?? 0);
      }

      setTotalProjects(projectsResult);

      if (messagesResult.error) {
        console.error(messagesResult.error.message);
      } else {
        setTotalMessages(messagesResult.count ?? 0);
      }

      if (experienceResult.error) {
        console.error(experienceResult.error.message);
      } else {
        setTotalExperience(experienceResult.count ?? 0);
      }

      if (educationResult.error) {
        console.error(educationResult.error.message);
      } else {
        setTotalEducation(educationResult.count ?? 0);
      }

      if (profileResult.error) {
        console.error(profileResult.error.message);
      } else {
        setProfile(profileResult.data);
      }

      setLoading(false);
    };

    fetchDashboardData().catch((error) => {
      console.error("Dashboard error:", error);
      setLoading(false);
    });
  }, []);

  const statistics = [
    {
      title: "Total Skills",
      value: totalSkills,
      icon: Code2,
      color: "bg-blue-500/10 text-blue-400",
    },
    {
      title: "Total Projects",
      value: totalProjects,
      icon: FolderKanban,
      color: "bg-purple-500/10 text-purple-400",
    },
    {
      title: "Total Messages",
      value: totalMessages,
      icon: Mail,
      color: "bg-green-500/10 text-green-400",
    },
    {
      title: "Total Experience",
      value: totalExperience,
      icon: BriefcaseBusiness,
      color: "bg-orange-500/10 text-orange-400",
    },
    {
      title: "Total Education",
      value: totalEducation,
      icon: GraduationCap,
      color: "bg-pink-500/10 text-pink-400",
    },
  ];

  return (
    <div className="w-full min-w-0 space-y-7 sm:space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-gray-400 sm:text-base">
          Welcome to your portfolio admin panel.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-6 xl:grid-cols-3">

        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="min-w-0 rounded-2xl border border-white/10 bg-[#111C30] p-4 transition hover:border-white/20 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">

                <div className="min-w-0">
                  <p className="text-xs text-gray-400 sm:text-sm">
                    {item.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold sm:mt-3 sm:text-3xl">
                    {loading ? "..." : item.value}
                  </h2>
                </div>

                <div className={`shrink-0 rounded-xl p-2.5 sm:p-3 ${item.color}`}>
                  <Icon size={23} className="sm:h-[26px] sm:w-[26px]" />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Profile Information */}
      <div className="min-w-0 rounded-2xl border border-white/10 bg-[#111C30] p-4 sm:p-6">

        {/* Section Heading */}
        <div className="mb-6 flex items-center gap-3">
          <div className="shrink-0 rounded-xl bg-blue-500/10 p-2.5 text-blue-400 sm:p-3">
            <UserRound size={23} />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-bold sm:text-xl">
              Profile Information
            </h2>

            <p className="mt-1 text-xs text-gray-400 sm:text-sm">
              Your portfolio profile details
            </p>
          </div>
        </div>

        {loading ? (
          <p className="text-sm text-gray-400">
            Loading profile...
          </p>
        ) : profile ? (
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

            {/* Full Name */}
            <div className="min-w-0">
              <p className="text-xs text-gray-400 sm:text-sm">
                Full Name
              </p>

              <p className="mt-1 break-words text-sm font-medium sm:text-base">
                {profile.full_name || "Not set"}
              </p>
            </div>

            {/* Job Title */}
            <div className="min-w-0">
              <p className="text-xs text-gray-400 sm:text-sm">
                Job Title
              </p>

              <p className="mt-1 break-words text-sm font-medium sm:text-base">
                {profile.job_title || "Not set"}
              </p>
            </div>

            {/* Location */}
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-xs text-gray-400 sm:text-sm">
                <MapPin size={16} />
                Location
              </p>

              <p className="mt-1 break-words text-sm font-medium sm:text-base">
                {profile.location || "Not set"}
              </p>
            </div>

            {/* GitHub */}
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-xs text-gray-400 sm:text-sm">
                <FaGithub size={16} />
                GitHub
              </p>

              {profile.github_url ? (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-sm text-blue-400 hover:underline sm:text-base"
                >
                  {profile.github_url}
                </a>
              ) : (
                <p className="mt-1 text-sm">Not set</p>
              )}
            </div>

            {/* LinkedIn */}
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-xs text-gray-400 sm:text-sm">
                <FaLinkedin size={16} />
                LinkedIn
              </p>

              {profile.linkedin_url ? (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-sm text-blue-400 hover:underline sm:text-base"
                >
                  {profile.linkedin_url}
                </a>
              ) : (
                <p className="mt-1 text-sm">Not set</p>
              )}
            </div>

          </div>
        ) : (
          <p className="text-sm text-red-400">
            Profile information not found.
          </p>
        )}

      </div>
    </div>
  );
}
