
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

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <p className="mt-2 text-gray-400">
        Welcome to your portfolio admin panel.
      </p>

      {/* Statistics */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {/* Total Skills */}
        <div className="rounded-2xl border border-white/10 bg-[#111C30] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Skills</p>
              <h2 className="mt-3 text-3xl font-bold">
                {loading ? "..." : totalSkills}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <Code2 size={26} />
            </div>
          </div>
        </div>

        {/* Total Projects */}
        <div className="rounded-2xl border border-white/10 bg-[#111C30] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Projects</p>
              <h2 className="mt-3 text-3xl font-bold">
                {loading ? "..." : totalProjects}
              </h2>
            </div>
            <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
              <FolderKanban size={26} />
            </div>
          </div>
        </div>

        {/* Total Messages */}
        <div className="rounded-2xl border border-white/10 bg-[#111C30] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Messages</p>
              <h2 className="mt-3 text-3xl font-bold">
                {loading ? "..." : totalMessages}
              </h2>
            </div>
            <div className="rounded-xl bg-green-500/10 p-3 text-green-400">
              <Mail size={26} />
            </div>
          </div>
        </div>

        {/* Total Experience */}
        <div className="rounded-2xl border border-white/10 bg-[#111C30] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Experience</p>
              <h2 className="mt-3 text-3xl font-bold">
                {loading ? "..." : totalExperience}
              </h2>
            </div>
            <div className="rounded-xl bg-orange-500/10 p-3 text-orange-400">
              <BriefcaseBusiness size={26} />
            </div>
          </div>
        </div>

        {/* Total Education */}
        <div className="rounded-2xl border border-white/10 bg-[#111C30] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Education</p>
              <h2 className="mt-3 text-3xl font-bold">
                {loading ? "..." : totalEducation}
              </h2>
            </div>
            <div className="rounded-xl bg-pink-500/10 p-3 text-pink-400">
              <GraduationCap size={26} />
            </div>
          </div>
        </div>

      </div>

      {/* Profile Information */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#111C30] p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
            <UserRound size={24} />
          </div>

          <div>
            <h2 className="text-xl font-bold">Profile Information</h2>
            <p className="text-sm text-gray-400">
              Your portfolio profile details
            </p>
          </div>
        </div>

        {loading ? (
          <p className="text-gray-400">Loading profile...</p>
        ) : profile ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-400">Full Name</p>
              <p className="mt-1 font-medium">
                {profile.full_name || "Not set"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Job Title</p>
              <p className="mt-1 font-medium">
                {profile.job_title || "Not set"}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin size={16} /> Location
              </p>
              <p className="mt-1 font-medium">
                {profile.location || "Not set"}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-sm text-gray-400">
                <FaGithub size={16} /> GitHub
              </p>
              {profile.github_url ? (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-blue-400 hover:underline"
                >
                  {profile.github_url}
                </a>
              ) : (
                <p className="mt-1">Not set</p>
              )}
            </div>

            <div>
              <p className="flex items-center gap-2 text-sm text-gray-400">
                <FaLinkedin size={16} /> LinkedIn
              </p>
              {profile.linkedin_url ? (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-blue-400 hover:underline"
                >
                  {profile.linkedin_url}
                </a>
              ) : (
                <p className="mt-1">Not set</p>
              )}
            </div>
          </div>
        ) : (
          <p className="text-red-400">Profile information not found.</p>
        )}
      </div>
    </div>
  );
}
