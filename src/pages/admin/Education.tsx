
import { useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  getEducation,
  addEducation,
  updateEducation,
  deleteEducation,
  type IEducation,
} from "../../services/education.service";

const initialForm = {
  degree: "",
  institution: "",
  field_of_study: "",
  start_year: "",
  end_year: "",
  description: "",
  icon: "GraduationCap",
  sort_order: 0,
};

export default function Education() {
  const [education, setEducation] = useState<IEducation[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchEducation = async () => {
    try {
      const data = await getEducation();
      setEducation(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchEducation();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingId !== null) {
        await updateEducation(editingId, form);
      } else {
        await addEducation({
          ...form,
          user_id: import.meta.env.VITE_ADMIN_USER_ID,
        });
      }

      setShowModal(false);
      setForm(initialForm);
      setEditingId(null);
      await fetchEducation();
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: IEducation) => {
    setForm({
      degree: item.degree,
      institution: item.institution,
      field_of_study: item.field_of_study || "",
      start_year: item.start_year || "",
      end_year: item.end_year || "",
      description: item.description || "",
      icon: item.icon || "GraduationCap",
      sort_order: item.sort_order,
    });

    setEditingId(item.id);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this education?")) {
      return;
    }

    try {
      await deleteEducation(id);
      await fetchEducation();
    } catch (error) {
      console.error(error);
      alert("Delete failed!");
    }
  };

  const openAddModal = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowModal(true);
  };

  const closeModal = () => {
    if (loading) return;

    setShowModal(false);
    setForm(initialForm);
    setEditingId(null);
  };

  return (
    <div className="min-h-screen w-full min-w-0 text-white">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Education Management
          </h1>

          <p className="mt-2 text-sm text-gray-400 sm:text-base">
            Manage your academic background and learning journey.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium transition hover:bg-blue-700 sm:w-auto sm:py-2"
        >
          <Plus size={18} />
          Add Education
        </button>
      </div>

      {/* Education List */}
      <div className="space-y-4">
        {education.length === 0 ? (
          <div className="rounded-xl border border-gray-700 bg-[#111C30] px-4 py-12 text-center sm:py-16">
            <h2 className="text-lg font-semibold">
              No Education Found
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Add your academic background to display it here.
            </p>
          </div>
        ) : (
          education.map((item) => (
            <div
              key={item.id}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-xl border border-gray-700 bg-[#111C30] p-4 sm:p-5 md:flex-row md:items-center"
            >
              <div className="min-w-0 flex-1">
                <h2 className="break-words text-lg font-semibold sm:text-xl">
                  {item.degree}
                </h2>

                <p className="mt-1 break-words text-sm text-gray-400 sm:text-base">
                  {item.institution}
                  {item.field_of_study && ` • ${item.field_of_study}`}
                </p>

                <p className="mt-1 text-sm text-blue-400">
                  {item.start_year} - {item.end_year}
                </p>

                {item.description && (
                  <p className="mt-2 break-words whitespace-pre-wrap text-sm leading-6 text-gray-400">
                    {item.description}
                  </p>
                )}

                <p className="mt-2 break-words text-xs text-gray-500">
                  Icon: {item.icon} | Order: {item.sort_order}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2 border-t border-gray-700 pt-3 md:border-0 md:pt-0">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600/20 p-2.5 text-blue-400 transition hover:bg-blue-600/30 md:flex-none"
                  title="Edit"
                  aria-label="Edit education"
                >
                  <Pencil size={18} />
                  <span className="text-sm md:hidden">Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600/20 p-2.5 text-red-400 transition hover:bg-red-600/30 md:flex-none"
                  title="Delete"
                  aria-label="Delete education"
                >
                  <Trash2 size={18} />
                  <span className="text-sm md:hidden">Delete</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 px-3 py-4 sm:px-4 sm:py-6">
          <div className="my-auto max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-xl border border-gray-700 bg-[#111C30] p-4 shadow-2xl sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6">
              <h2 className="text-lg font-bold sm:text-xl">
                {editingId !== null ? "Edit Education" : "Add Education"}
              </h2>

              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                ["degree", "Degree / Qualification"],
                ["institution", "Institution"],
                ["field_of_study", "Field of Study"],
                ["start_year", "Start Year"],
                ["end_year", "End Year"],
              ].map(([name, label]) => (
                <div key={name}>
                  <label className="mb-2 block text-sm text-gray-300">
                    {label}
                  </label>

                  <input
                    required={name === "degree" || name === "institution"}
                    name={name}
                    value={form[name as keyof typeof form] as string}
                    onChange={(e) =>
                      setForm({ ...form, [name]: e.target.value })
                    }
                    className="w-full min-w-0 rounded-lg border border-gray-700 bg-[#0B1220] px-3 py-3 text-sm outline-none transition focus:border-blue-500 sm:px-4"
                  />
                </div>
              ))}

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Description
                </label>

                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full min-w-0 resize-y rounded-lg border border-gray-700 bg-[#0B1220] px-3 py-3 text-sm leading-6 outline-none transition focus:border-blue-500 sm:px-4"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Icon
                </label>

                <select
                  value={form.icon}
                  onChange={(e) =>
                    setForm({ ...form, icon: e.target.value })
                  }
                  className="w-full min-w-0 rounded-lg border border-gray-700 bg-[#0B1220] px-3 py-3 text-sm outline-none transition focus:border-blue-500 sm:px-4"
                >
                  <option value="GraduationCap">GraduationCap</option>
                  <option value="BookOpen">BookOpen</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Sort Order
                </label>

                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      sort_order: Number(e.target.value),
                    })
                  }
                  className="w-full min-w-0 rounded-lg border border-gray-700 bg-[#0B1220] px-3 py-3 text-sm outline-none transition focus:border-blue-500 sm:px-4"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Saving..."
                  : editingId !== null
                    ? "Update Education"
                    : "Add Education"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
