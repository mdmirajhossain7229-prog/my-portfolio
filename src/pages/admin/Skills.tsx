
import { useEffect, useState, type FormEvent } from "react";
import {
  Code2,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { getSkills, type ISkill } from "../../services/skills.service";
import { supabase } from "../../lib/supabase";

const initialForm = {
  name: "",
  category: "Frontend",
  icon: "",
  proficiency: 0,
  sort_order: 0,
};

export default function Skills() {
  const [skills, setSkills] = useState<ISkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState("");
  const [editingSkillId, setEditingSkillId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Fetch Skills
  const fetchSkills = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSkills();
      setSkills(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load skills.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  // Handle Input Change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "proficiency" || name === "sort_order"
          ? Number(value)
          : value,
    }));
  };

  // Add Skill
  const handleAddSkill = () => {
    setEditingSkillId(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
    setOpen(true);
  };

  // Edit Skill
  const handleEditSkill = (skill: ISkill) => {
    setEditingSkillId(skill.id);

    setForm({
      name: skill.name,
      category: skill.category,
      icon: skill.icon ?? "",
      proficiency: skill.proficiency,
      sort_order: skill.sort_order,
    });

    setError("");
    setSuccess("");
    setOpen(true);
  };

  // Delete Skill
  const handleDeleteSkill = async (skill: ISkill) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${skill.name}"?`
    );

    if (!confirmed) return;

    setDeletingId(skill.id);
    setError("");
    setSuccess("");

    try {
      const { error } = await supabase
        .from("skills")
        .delete()
        .eq("id", skill.id);

      if (error) throw error;

      setSkills((prev) =>
        prev.filter((item) => item.id !== skill.id)
      );

      setSuccess(`${skill.name} deleted successfully!`);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Failed to delete skill."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Add or Update Skill
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      if (editingSkillId !== null) {
        const { error } = await supabase
          .from("skills")
          .update(form)
          .eq("id", editingSkillId);

        if (error) throw error;

        setSuccess("Skill updated successfully!");
      } else {
        const { error } = await supabase.from("skills").insert({
          ...form,
          user_id: import.meta.env.VITE_ADMIN_USER_ID,
        });

        if (error) throw error;

        setSuccess("Skill added successfully!");
      }

      setForm(initialForm);
      setEditingSkillId(null);
      setOpen(false);

      await fetchSkills();
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const closeModal = () => {
    setOpen(false);
    setError("");
    setEditingSkillId(null);
  };

  return (
    <div className="w-full min-w-0">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Skills Management
          </h1>
          <p className="mt-2 text-sm text-gray-400 sm:text-base">
            Manage your portfolio skills.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
          <button
            type="button"
            onClick={fetchSkills}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#111C30] px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/10 disabled:opacity-50 sm:px-4"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleAddSkill}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:px-4"
          >
            <Plus size={18} />
            Add Skill
          </button>
        </div>
      </div>

      {/* Success Message */}
      {success && (
        <p className="mt-4 wrap-break-word text-sm text-green-400">
          {success}
        </p>
      )}

      {/* Error Message */}
      {error && !open && (
        <p className="mt-4 wrap-break-word text-sm text-red-400">
          {error}
        </p>
      )}

      {/* Skills Count */}
      <div className="mt-6 rounded-xl border border-white/10 bg-[#111C30] p-4 sm:mt-8 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
            <Code2 size={24} />
          </div>

          <div>
            <p className="text-sm text-gray-400">Total Skills</p>
            <h2 className="text-2xl font-bold">
              {loading ? "..." : skills.length}
            </h2>
          </div>
        </div>
      </div>

      {/* Skills List */}
      <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#111C30] sm:mt-8">
        <div className="border-b border-white/10 px-4 py-4 sm:px-6 sm:py-5">
          <h2 className="text-lg font-semibold">All Skills</h2>
        </div>

        {loading ? (
          <p className="p-5 text-sm text-gray-400 sm:p-6">
            Loading skills...
          </p>
        ) : skills.length === 0 ? (
          <p className="p-5 text-sm text-gray-400 sm:p-6">
            No skills found.
          </p>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-175 text-left text-sm">
              <thead className="bg-[#0B1220] text-gray-400">
                <tr>
                  <th className="whitespace-nowrap px-4 py-4 sm:px-6">#</th>
                  <th className="whitespace-nowrap px-4 py-4 sm:px-6">
                    Skill Name
                  </th>
                  <th className="whitespace-nowrap px-4 py-4 sm:px-6">
                    Category
                  </th>
                  <th className="whitespace-nowrap px-4 py-4 sm:px-6">
                    Proficiency
                  </th>
                  <th className="whitespace-nowrap px-4 py-4 sm:px-6">
                    Sort Order
                  </th>
                  <th className="whitespace-nowrap px-4 py-4 sm:px-6">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {skills.map((skill, index) => (
                  <tr
                    key={skill.id}
                    className="border-t border-white/10 transition hover:bg-white/5"
                  >
                    <td className="whitespace-nowrap px-4 py-4 text-gray-400 sm:px-6">
                      {index + 1}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 font-medium text-white sm:px-6">
                      {skill.name}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                      <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                        {skill.category}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-blue-500"
                            style={{
                              width: `${skill.proficiency}%`,
                            }}
                          />
                        </div>

                        <span className="text-gray-400">
                          {skill.proficiency}%
                        </span>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-400 sm:px-6">
                      {skill.sort_order}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditSkill(skill)}
                          className="rounded-lg p-2 text-blue-400 transition hover:bg-blue-500/10 hover:text-blue-300"
                          title="Edit Skill"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteSkill(skill)}
                          disabled={deletingId === skill.id}
                          className="rounded-lg p-2 text-red-400 transition hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
                          title="Delete Skill"
                        >
                          <Trash2 size={17} />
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

      {/* Add / Edit Skill Dialog */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 px-3 py-4 sm:px-4 sm:py-6">
          <div className="my-auto max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#111C30] p-4 shadow-2xl sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6">
              <div className="min-w-0">
                <h2 className="text-lg font-bold sm:text-xl">
                  {editingSkillId !== null
                    ? "Edit Skill"
                    : "Add New Skill"}
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  {editingSkillId !== null
                    ? "Update your skill information."
                    : "Enter your skill information."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Skill Name
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. React"
                  className="w-full min-w-0 rounded-lg border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none focus:border-blue-500 sm:px-4"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full min-w-0 rounded-lg border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none focus:border-blue-500 sm:px-4"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="Tools">Tools</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Icon Name
                </label>

                <input
                  name="icon"
                  value={form.icon}
                  onChange={handleChange}
                  placeholder="e.g. React"
                  className="w-full min-w-0 rounded-lg border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none focus:border-blue-500 sm:px-4"
                />

                <p className="mt-1 text-xs text-gray-500">
                  Use the icon name supported by your frontend icon mapping.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Proficiency: {form.proficiency}%
                </label>

                <input
                  type="range"
                  name="proficiency"
                  min="0"
                  max="100"
                  value={form.proficiency}
                  onChange={handleChange}
                  className="w-full accent-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Sort Order
                </label>

                <input
                  type="number"
                  name="sort_order"
                  min="0"
                  value={form.sort_order}
                  onChange={handleChange}
                  className="w-full min-w-0 rounded-lg border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none focus:border-blue-500 sm:px-4"
                />
              </div>

              {error && (
                <p className="wrap-break-word text-sm text-red-400">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full rounded-lg border border-white/10 px-5 py-3 text-sm text-gray-300 transition hover:bg-white/5 sm:w-auto"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50 sm:w-auto"
                >
                  {saving
                    ? "Saving..."
                    : editingSkillId !== null
                      ? "Update Skill"
                      : "Save Skill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
