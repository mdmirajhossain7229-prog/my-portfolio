
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  getExperiences,
  addExperience,
  updateExperience,
  deleteExperience,
  type IExperience,
} from "../../services/experiences.service";

const initialForm = {
  type: "",
  title: "",
  organization: "",
  period: "",
  description: "",
  icon: "Code2",
  sort_order: 0,
};

export default function Experience() {
  const [experiences, setExperiences] = useState<IExperience[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchExperiences = async () => {
    try {
      const data = await getExperiences();
      setExperiences(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingId) {
        await updateExperience(editingId, form);
      } else {
        await addExperience({
          ...form,
          user_id: import.meta.env.VITE_ADMIN_USER_ID,
        });
      }

      setShowModal(false);
      setForm(initialForm);
      setEditingId(null);
      await fetchExperiences();
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: IExperience) => {
    setForm({
      type: item.type,
      title: item.title,
      organization: item.organization,
      period: item.period,
      description: item.description || "",
      icon: item.icon || "Code2",
      sort_order: item.sort_order,
    });

    setEditingId(item.id);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this experience?")) {
      return;
    }

    try {
      await deleteExperience(id);
      await fetchExperiences();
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

  return (
    <div className="min-h-screen text-white">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Experience Management</h1>
          <p className="mt-2 text-gray-400">
            Manage your professional experience.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Experience
        </button>
      </div>

      <div className="space-y-4">
        {experiences.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-gray-700 bg-[#111C30] p-5 md:flex-row md:items-center"
          >
            <div>
              <span className="text-sm text-blue-400">{item.type}</span>
              <h2 className="mt-1 text-xl font-semibold">{item.title}</h2>
              <p className="mt-1 text-gray-400">
                {item.organization} • {item.period}
              </p>
              <p className="mt-2 text-sm text-gray-400">
                {item.description}
              </p>
              <p className="mt-2 text-xs text-gray-500">
                Icon: {item.icon} | Order: {item.sort_order}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="rounded-lg bg-blue-600/20 p-2 text-blue-400 hover:bg-blue-600/30"
                title="Edit"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="rounded-lg bg-red-600/20 p-2 text-red-400 hover:bg-red-600/30"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-gray-700 bg-[#111C30] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {editingId ? "Edit Experience" : "Add Experience"}
              </h2>

              <button onClick={() => setShowModal(false)}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                ["type", "Experience Type"],
                ["title", "Title"],
                ["organization", "Organization"],
                ["period", "Period"],
              ].map(([name, label]) => (
                <div key={name}>
                  <label className="mb-1 block text-sm text-gray-300">
                    {label}
                  </label>
                  <input
                    required
                    value={form[name as keyof typeof form] as string}
                    onChange={(e) =>
                      setForm({ ...form, [name]: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              ))}

              <div>
                <label className="mb-1 block text-sm text-gray-300">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-2 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-300">
                  Icon
                </label>
                <select
                  value={form.icon}
                  onChange={(e) =>
                    setForm({ ...form, icon: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-2 outline-none"
                >
                  <option value="Code2">Code2</option>
                  <option value="GraduationCap">GraduationCap</option>
                  <option value="BriefcaseBusiness">BriefcaseBusiness</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-300">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({ ...form, sort_order: Number(e.target.value) })
                  }
                  className="w-full rounded-lg border border-gray-700 bg-[#0B1220] px-4 py-2 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-700 disabled:opacity-50"
              >
                {loading
                  ? "Saving..."
                  : editingId
                    ? "Update Experience"
                    : "Add Experience"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
