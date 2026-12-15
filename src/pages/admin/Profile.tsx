
import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { supabase } from "../../lib/supabase";
import { uploadImage } from "../../services/storage.service";
import { Upload, UserRound } from "lucide-react";

interface IProfile {
  full_name: string;
  username: string;
  job_title: string;
  bio: string;
  location: string;
  avatar_url: string;
  github_url: string;
  linkedin_url: string;
  website_url: string;
}

const initialProfile: IProfile = {
  full_name: "",
  username: "",
  job_title: "",
  bio: "",
  location: "",
  avatar_url: "",
  github_url: "",
  linkedin_url: "",
  website_url: "",
};

export default function Profile() {
  const [profile, setProfile] = useState<IProfile>(initialProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const adminId = import.meta.env.VITE_ADMIN_USER_ID;

  useEffect(() => {
    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", adminId)
        .single();

      if (error) {
        setError(error.message);
      } else {
        setProfile({
          full_name: data.full_name ?? "",
          username: data.username ?? "",
          job_title: data.job_title ?? "",
          bio: data.bio ?? "",
          location: data.location ?? "",
          avatar_url: data.avatar_url ?? "",
          github_url: data.github_url ?? "",
          linkedin_url: data.linkedin_url ?? "",
          website_url: data.website_url ?? "",
        });
      }

      setLoading(false);
    };

    fetchProfile();
  }, [adminId]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setSuccess("");
    setError("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const imageUrl = await uploadImage(file, "profile");

      const { error } = await supabase
        .from("profiles")
        .update({
          avatar_url: imageUrl,
          updated_at: new Date().toISOString(),
        })
        .eq("id", adminId);

      if (error) throw error;

      setProfile((prev) => ({
        ...prev,
        avatar_url: imageUrl,
      }));

      setSuccess("Profile photo uploaded successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Image upload failed."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSaving(true);
    setSuccess("");
    setError("");

    const { error } = await supabase
      .from("profiles")
      .update({
        ...profile,
        updated_at: new Date().toISOString(),
      })
      .eq("id", adminId);

    if (error) {
      setError(error.message);
    } else {
      setSuccess("Profile updated successfully!");
    }

    setSaving(false);
  };

  if (loading) {
    return <div className="text-gray-400">Loading profile...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Profile Management</h1>

      <p className="mt-2 text-gray-400">
        Manage your portfolio profile information.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 max-w-4xl space-y-6 rounded-2xl border border-white/10 bg-[#111C30] p-6"
      >
        {/* Profile Photo Upload */}
        <div>
          <label className="mb-3 block text-sm font-medium text-gray-300">
            Profile Photo
          </label>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#0B1220]">
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={42} className="text-gray-500" />
              )}
            </div>

            <div>
              <label
                htmlFor="profile-image"
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 ${
                  uploading ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <Upload size={18} />
                {uploading ? "Uploading..." : "Upload Image"}
              </label>

              <input
                id="profile-image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />

              <p className="mt-2 text-xs text-gray-400">
                JPG, PNG or WebP. Maximum 5MB.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {[
            { name: "full_name", label: "Full Name" },
            { name: "username", label: "Username" },
            { name: "job_title", label: "Job Title" },
            { name: "location", label: "Location" },
            { name: "github_url", label: "GitHub URL" },
            { name: "linkedin_url", label: "LinkedIn URL" },
            { name: "website_url", label: "Website URL" },
          ].map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                {field.label}
              </label>

              <input
                id={field.name}
                name={field.name}
                value={profile[field.name as keyof IProfile]}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-[#0B1220] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                placeholder={`Enter ${field.label}`}
              />
            </div>
          ))}
        </div>

        <div>
          <label
            htmlFor="bio"
            className="mb-2 block text-sm font-medium text-gray-300"
          >
            Bio
          </label>

          <textarea
            id="bio"
            name="bio"
            rows={5}
            value={profile.bio}
            onChange={handleChange}
            placeholder="Write something about yourself..."
            className="w-full resize-none rounded-lg border border-white/10 bg-[#0B1220] px-4 py-3 text-white outline-none transition focus:border-blue-500"
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        {success && <p className="text-sm text-green-400">{success}</p>}

        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
