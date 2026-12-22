
import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { supabase } from "../../lib/supabase";
import { uploadImage } from "../../services/storage.service";
import {
  Upload,
  UserRound,
  FileText,
  ExternalLink,
} from "lucide-react";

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
  years_experience: string;
  contact_email: string;
  phone_number: string;
  whatsapp_number: string;
  facebook_url: string;
  instagram_url: string;
  cv_url: string;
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
  years_experience: "",
  contact_email: "",
  phone_number: "",
  whatsapp_number: "",
  facebook_url: "",
  instagram_url: "",
  cv_url: "",
};

export default function Profile() {
  const [profile, setProfile] = useState<IProfile>(initialProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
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
          years_experience: data.years_experience ?? "",
          contact_email: data.contact_email ?? "",
          phone_number: data.phone_number ?? "",
          whatsapp_number: data.whatsapp_number ?? "",
          facebook_url: data.facebook_url ?? "",
          instagram_url: data.instagram_url ?? "",
          cv_url: data.cv_url ?? "",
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

  // CV PDF Upload
  const handleCvUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setSuccess("");
    setError("");

    if (file.type !== "application/pdf") {
      setError("Please select a PDF file only.");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("CV size must be less than 10MB.");
      e.target.value = "";
      return;
    }

    let uploadedPath = "";

    try {
      setUploadingCv(true);

      const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const filePath = `cv/${Date.now()}-${safeFileName}`;

      const { data, error: uploadError } = await supabase.storage
        .from("portfolio-cv")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: "application/pdf",
        });

      if (uploadError) throw uploadError;

      uploadedPath = data.path;

      const { data: publicUrlData } = supabase.storage
        .from("portfolio-cv")
        .getPublicUrl(data.path);

      const cvUrl = publicUrlData.publicUrl;

      const { error: databaseError } = await supabase
        .from("profiles")
        .update({
          cv_url: cvUrl,
          updated_at: new Date().toISOString(),
        })
        .eq("id", adminId);

      if (databaseError) {
        await supabase.storage.from("portfolio-cv").remove([uploadedPath]);
        throw databaseError;
      }

      // Remove previous CV after the new CV is saved successfully
      if (profile.cv_url) {
        try {
          const marker = "/storage/v1/object/public/portfolio-cv/";
          const oldPath = profile.cv_url.split(marker)[1];

          if (oldPath) {
            await supabase.storage
              .from("portfolio-cv")
              .remove([decodeURIComponent(oldPath)]);
          }
        } catch (deleteError) {
          console.error("Previous CV cleanup failed:", deleteError);
        }
      }

      setProfile((prev) => ({
        ...prev,
        cv_url: cvUrl,
      }));

      setSuccess("CV uploaded successfully!");
    } catch (err) {
      console.error("CV upload failed:", err);

      setError(
        err instanceof Error ? err.message : "CV upload failed."
      );
    } finally {
      setUploadingCv(false);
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
    return <div className="text-sm text-gray-400">Loading profile...</div>;
  }

  const profileFields = [
    { name: "full_name", label: "Full Name" },
    { name: "username", label: "Username" },
    { name: "job_title", label: "Job Title" },
    { name: "location", label: "Location" },
    { name: "years_experience", label: "Years Experience" },
    { name: "github_url", label: "GitHub URL" },
    { name: "linkedin_url", label: "LinkedIn URL" },
    { name: "website_url", label: "Website URL" },
  ] as const;

  const contactFields = [
    { name: "contact_email", label: "Contact Email" },
    { name: "phone_number", label: "Phone Number" },
    { name: "whatsapp_number", label: "WhatsApp Number" },
  ] as const;

  const socialFields = [
    { name: "facebook_url", label: "Facebook URL" },
    { name: "instagram_url", label: "Instagram URL" },
  ] as const;

  return (
    <div className="w-full min-w-0">
      {/* Page Heading */}
      <h1 className="text-2xl font-bold sm:text-3xl">
        Profile Management
      </h1>

      <p className="mt-2 text-sm text-gray-400 sm:text-base">
        Manage your portfolio profile information.
      </p>

      {/* Profile Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-6 w-full min-w-0 max-w-4xl space-y-6 rounded-2xl border border-white/10 bg-[#111C30] p-4 sm:mt-8 sm:p-6"
      >
        {/* Profile Photo Upload */}
        <div>
          <label className="mb-3 block text-sm font-medium text-gray-300">
            Profile Photo
          </label>

          <div className="flex flex-col items-start gap-4 min-[420px]:flex-row min-[420px]:items-center sm:gap-5">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#0B1220] sm:h-28 sm:w-28">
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

            <div className="w-full min-w-0 min-[420px]:w-auto">
              <label
                htmlFor="profile-image"
                className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto ${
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

        {/* CV Upload */}
        <div className="border-t border-white/10 pt-6">
          <h2 className="mb-2 text-lg font-semibold text-white">
            CV / Resume
          </h2>

          <p className="mb-4 text-sm text-gray-400">
            Upload your latest CV in PDF format. Maximum file size 10MB.
          </p>

          <div className="flex min-w-0 flex-col items-stretch gap-4 rounded-xl border border-white/10 bg-[#0B1220] p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 sm:h-14 sm:w-14">
              <FileText size={30} />
            </div>

            <div className="min-w-0 flex-1">
              {profile.cv_url ? (
                <>
                  <p className="font-medium text-white">
                    CV Uploaded
                  </p>

                  <a
                    href={profile.cv_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300"
                  >
                    View Current CV
                    <ExternalLink size={14} />
                  </a>
                </>
              ) : (
                <>
                  <p className="font-medium text-white">
                    No CV Uploaded
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Upload a PDF version of your resume.
                  </p>
                </>
              )}
            </div>

            <label
              htmlFor="cv-upload"
              className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto ${
                uploadingCv ? "pointer-events-none opacity-50" : ""
              }`}
            >
              <Upload size={18} />
              {uploadingCv
                ? "Uploading..."
                : profile.cv_url
                  ? "Replace CV"
                  : "Upload CV"}
            </label>

            <input
              id="cv-upload"
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleCvUpload}
              disabled={uploadingCv}
              className="hidden"
            />
          </div>
        </div>

        {/* Basic Profile Information */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-white">
            Basic Information
          </h2>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {profileFields.map((field) => (
              <div key={field.name} className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  value={profile[field.name]}
                  onChange={handleChange}
                  className="w-full min-w-0 rounded-lg border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none transition focus:border-blue-500 sm:px-4 sm:text-base"
                  placeholder={`Enter ${field.label}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t border-white/10 pt-6">
          <h2 className="mb-2 text-lg font-semibold text-white">
            Contact Information
          </h2>

          <p className="mb-4 text-sm text-gray-400">
            Add your contact details. Leave any field empty if you don't want
            to display it.
          </p>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {contactFields.map((field) => (
              <div key={field.name} className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  type={field.name === "contact_email" ? "email" : "text"}
                  value={profile[field.name]}
                  onChange={handleChange}
                  className="w-full min-w-0 rounded-lg border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none transition focus:border-blue-500 sm:px-4 sm:text-base"
                  placeholder={`Enter ${field.label}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-white/10 pt-6">
          <h2 className="mb-2 text-lg font-semibold text-white">
            Social Media
          </h2>

          <p className="mb-4 text-sm text-gray-400">
            Add your social media profile links.
          </p>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {socialFields.map((field) => (
              <div key={field.name} className="min-w-0">
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  type="url"
                  value={profile[field.name]}
                  onChange={handleChange}
                  className="w-full min-w-0 rounded-lg border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none transition focus:border-blue-500 sm:px-4 sm:text-base"
                  placeholder={`Enter ${field.label}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div className="border-t border-white/10 pt-6">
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
            className="w-full min-w-0 resize-y rounded-lg border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none transition focus:border-blue-500 sm:px-4 sm:text-base"
          />
        </div>

        {/* Error & Success Messages */}
        {error && (
          <p className="break-words text-sm text-red-400">
            {error}
          </p>
        )}

        {success && (
          <p className="break-words text-sm text-green-400">
            {success}
          </p>
        )}

        {/* Save Button */}
        <button
          type="submit"
          disabled={saving || uploading || uploadingCv}
          className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:text-base"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
