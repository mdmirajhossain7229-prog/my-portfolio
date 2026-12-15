
import { useEffect, useState, type ChangeEvent } from "react";
import {
  FolderKanban,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
} from "lucide-react";

import { getProjects } from "../../services/projects.service";
import { uploadImage } from "../../services/storage.service";
import { supabase } from "@/lib/supabase";

interface IProject {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  live_url: string | null;
  github_url: string | null;
  technologies: string[];
  featured: boolean;
  sort_order: number;
}

interface IProjectForm {
  title: string;
  slug: string;
  description: string;
  image_url: string;
  live_url: string;
  github_url: string;
  technologies: string;
  featured: boolean;
  sort_order: number;
}

const initialForm: IProjectForm = {
  title: "",
  slug: "",
  description: "",
  image_url: "",
  live_url: "",
  github_url: "",
  technologies: "",
  featured: false,
  sort_order: 0,
};

export default function Projects() {
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<IProjectForm>(initialForm);
  const [editingProjectId, setEditingProjectId] = useState<number | null>(
    null
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data as IProject[]);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Handle form input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload project image
  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const imageUrl = await uploadImage(file, "projects");

      setForm((prev) => ({
        ...prev,
        image_url: imageUrl,
      }));

      alert("Project image uploaded successfully!");
    } catch (error) {
      console.error("Image upload failed:", error);
      alert(
        error instanceof Error ? error.message : "Image upload failed!"
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // Open Add Project Form
  const handleOpenAdd = () => {
    setEditingProjectId(null);
    setForm(initialForm);
    setOpen(true);
  };

  // Open Edit Project Form
  const handleEdit = (project: IProject) => {
    setEditingProjectId(project.id);

    setForm({
      title: project.title,
      slug: project.slug,
      description: project.description ?? "",
      image_url: project.image_url ?? "",
      live_url: project.live_url ?? "",
      github_url: project.github_url ?? "",
      technologies: project.technologies?.join(", ") ?? "",
      featured: project.featured,
      sort_order: project.sort_order,
    });

    setOpen(true);
  };

  // Close Modal
  const handleClose = () => {
    if (uploading || saving) return;

    setOpen(false);
    setForm(initialForm);
    setEditingProjectId(null);
  };

  // Add or Update Project
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (uploading) return;

    try {
      setSaving(true);

      const projectData = {
        title: form.title,
        slug: form.slug,
        description: form.description,
        image_url: form.image_url,
        live_url: form.live_url,
        github_url: form.github_url,
        technologies: form.technologies
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean),
        featured: form.featured,
        sort_order: form.sort_order,
        updated_at: new Date().toISOString(),
      };

      if (editingProjectId !== null) {
        const { error } = await supabase
          .from("projects")
          .update(projectData)
          .eq("id", editingProjectId);

        if (error) throw error;

        alert("Project updated successfully!");
      } else {
        const { error } = await supabase.from("projects").insert({
          ...projectData,
          user_id: import.meta.env.VITE_ADMIN_USER_ID,
        });

        if (error) throw error;

        alert("Project added successfully!");
      }

      setOpen(false);
      setForm(initialForm);
      setEditingProjectId(null);

      await fetchProjects();
    } catch (error) {
      console.error("Failed to save project:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Failed to save project!"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete Project
  const handleDelete = async (project: IProject) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(project.id);

      // 1. Delete project from Database and confirm that a row was deleted
      const { data: deletedProject, error: dbError } = await supabase
        .from("projects")
        .delete()
        .eq("id", project.id)
        .select("id")
        .maybeSingle();

      if (dbError) throw dbError;

      // If RLS blocks the delete, Supabase may return no error but no row.
      if (!deletedProject) {
        throw new Error(
          "Project was not deleted. Please check the project owner and RLS delete policy."
        );
      }

      // Remove the deleted project from the current page
      setProjects((prev) =>
        prev.filter((item) => item.id !== project.id)
      );

      // 2. Delete project image from Supabase Storage
      if (project.image_url) {
        const storageMarker =
          "/storage/v1/object/public/portfolio-images/";

        const markerIndex = project.image_url.indexOf(storageMarker);

        if (markerIndex !== -1) {
          const imagePath = decodeURIComponent(
            project.image_url
              .slice(markerIndex + storageMarker.length)
              .split("?")[0]
          );

          const { error: storageError } = await supabase.storage
            .from("portfolio-images")
            .remove([imagePath]);

          if (storageError) {
            console.error("Storage delete error:", storageError);
            alert(
              "Project deleted successfully, but its image could not be deleted from Storage."
            );
            return;
          }
        }
      }

      alert("Project and its image deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Failed to delete project."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects Management</h1>

          <p className="mt-3 text-gray-400">
            Manage your portfolio projects here.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {/* Projects Table */}
      <div className="mt-8 rounded-xl border border-gray-700 bg-[#111C30] p-6">
        {loading ? (
          <p className="text-gray-400">Loading projects...</p>
        ) : projects.length === 0 ? (
          <div className="py-12 text-center">
            <FolderKanban
              className="mx-auto mb-3 text-gray-500"
              size={40}
            />

            <h2 className="text-xl font-semibold">
              No Projects Found
            </h2>

            <p className="mt-2 text-gray-400">
              Add your first portfolio project.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700 text-gray-400">
                  <th className="p-3">Title</th>
                  <th className="p-3">Technologies</th>
                  <th className="p-3">Featured</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {projects.map((project) => (
                  <tr
                    key={project.id}
                    className="border-b border-gray-800"
                  >
                    <td className="p-3 font-medium">
                      {project.title}
                    </td>

                    <td className="p-3">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies?.map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-blue-500/10 px-2 py-1 text-xs text-blue-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="p-3">
                      {project.featured ? "Yes" : "No"}
                    </td>

                    <td className="p-3">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(project)}
                          className="text-blue-400 hover:text-blue-300"
                          title="Edit Project"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(project)}
                          disabled={deletingId === project.id}
                          className="text-red-400 hover:text-red-300 disabled:opacity-50"
                          title="Delete Project"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Project Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-gray-700 bg-[#111C30] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                {editingProjectId !== null
                  ? "Edit Project"
                  : "Add New Project"}
              </h2>

              <button
                onClick={handleClose}
                disabled={uploading || saving}
                className="text-gray-400 hover:text-white disabled:opacity-50"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Project Title */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Project Title
                </label>

                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  placeholder="My Portfolio Website"
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Slug
                </label>

                <input
                  name="slug"
                  value={form.slug}
                  onChange={handleChange}
                  required
                  placeholder="my-portfolio-website"
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your project..."
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Project Image Upload */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Project Image
                </label>

                {form.image_url && (
                  <img
                    src={form.image_url}
                    alt="Project Preview"
                    className="mb-4 h-44 w-full rounded-lg border border-gray-700 object-cover"
                  />
                )}

                <label
                  htmlFor="project-image"
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700 ${
                    uploading
                      ? "pointer-events-none opacity-50"
                      : ""
                  }`}
                >
                  <Upload size={18} />
                  {uploading ? "Uploading..." : "Upload Project Image"}
                </label>

                <input
                  id="project-image"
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

              {/* Live URL */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Live URL
                </label>

                <input
                  name="live_url"
                  value={form.live_url}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* GitHub URL */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  GitHub URL
                </label>

                <input
                  name="github_url"
                  value={form.github_url}
                  onChange={handleChange}
                  placeholder="https://github.com/username/project"
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Technologies */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Technologies (comma separated)
                </label>

                <input
                  name="technologies"
                  value={form.technologies}
                  onChange={handleChange}
                  placeholder="React, TypeScript, Tailwind CSS"
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Sort Order */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Sort Order
                </label>

                <input
                  type="number"
                  name="sort_order"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      sort_order: Number(e.target.value),
                    }))
                  }
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Featured */}
              <label className="flex items-center gap-3 text-gray-300">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      featured: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-blue-600"
                />

                Featured Project
              </label>

              {/* Form Buttons */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={uploading || saving}
                  className="rounded-lg border border-gray-600 px-5 py-2 text-gray-300 hover:bg-gray-700 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={uploading || saving}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingProjectId !== null
                      ? "Update Project"
                      : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
