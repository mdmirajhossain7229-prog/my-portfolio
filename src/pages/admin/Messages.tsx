
import { useEffect, useState } from "react";
import {
  Mail,
  MailOpen,
  Trash2,
  Eye,
  X,
  RefreshCw,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

interface IMessage {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function Messages() {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] =
    useState<IMessage | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchMessages = async () => {
    try {
      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setMessages((data ?? []) as IMessage[]);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Open Message and Mark as Read
  const handleViewMessage = async (message: IMessage) => {
    setSelectedMessage(message);

    if (message.is_read) return;

    const { error } = await supabase
      .from("messages")
      .update({ is_read: true })
      .eq("id", message.id);

    if (error) {
      console.error("Failed to mark message as read:", error);
      return;
    }

    setMessages((prev) =>
      prev.map((item) =>
        item.id === message.id
          ? { ...item, is_read: true }
          : item
      )
    );

    setSelectedMessage((prev) =>
      prev?.id === message.id
        ? { ...prev, is_read: true }
        : prev
    );
  };

  // Mark as Unread
  const handleMarkUnread = async (message: IMessage) => {
    const { error } = await supabase
      .from("messages")
      .update({ is_read: false })
      .eq("id", message.id);

    if (error) {
      alert("Failed to update message status!");
      console.error(error);
      return;
    }

    setMessages((prev) =>
      prev.map((item) =>
        item.id === message.id
          ? { ...item, is_read: false }
          : item
      )
    );

    setSelectedMessage(null);
  };

  // Delete Message
  const handleDelete = async (message: IMessage) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete the message from ${message.name}?`
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(message.id);

      const { error } = await supabase
        .from("messages")
        .delete()
        .eq("id", message.id);

      if (error) throw error;

      setMessages((prev) =>
        prev.filter((item) => item.id !== message.id)
      );

      setSelectedMessage(null);
      alert("Message deleted successfully!");
    } catch (error) {
      console.error("Failed to delete message:", error);
      alert("Failed to delete message!");
    } finally {
      setDeletingId(null);
    }
  };

  const unreadCount = messages.filter(
    (message) => !message.is_read
  ).length;

  return (
    <div className="w-full min-w-0">
      {/* Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Messages Management
          </h1>

          <p className="mt-2 text-sm text-gray-400 sm:mt-3 sm:text-base">
            View and manage your contact messages here.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setLoading(true);
            fetchMessages();
          }}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-700 px-4 py-3 text-sm text-gray-300 transition hover:bg-gray-800 disabled:opacity-50 sm:w-auto sm:py-2"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="mt-6 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:mt-8 sm:gap-5">
        <div className="rounded-xl border border-gray-700 bg-[#111C30] p-4 sm:p-5">
          <p className="text-sm text-gray-400">Total Messages</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            {messages.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-700 bg-[#111C30] p-4 sm:p-5">
          <p className="text-sm text-gray-400">Unread Messages</p>
          <h2 className="mt-2 text-2xl font-bold text-blue-400 sm:text-3xl">
            {unreadCount}
          </h2>
        </div>
      </div>

      {/* Messages Table */}
      <div className="mt-6 w-full min-w-0 overflow-hidden rounded-xl border border-gray-700 bg-[#111C30] sm:mt-8">
        {loading ? (
          <p className="p-5 text-sm text-gray-400 sm:p-6">
            Loading messages...
          </p>
        ) : messages.length === 0 ? (
          <div className="px-4 py-12 text-center sm:py-16">
            <Mail className="mx-auto mb-3 text-gray-500" size={40} />

            <h2 className="text-lg font-semibold sm:text-xl">
              No Messages Found
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Your contact messages will appear here.
            </p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-180 text-left">
              <thead>
                <tr className="border-b border-gray-700 text-sm text-gray-400">
                  <th className="whitespace-nowrap p-4">Sender</th>
                  <th className="whitespace-nowrap p-4">Subject</th>
                  <th className="whitespace-nowrap p-4">Date</th>
                  <th className="whitespace-nowrap p-4">Status</th>
                  <th className="whitespace-nowrap p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {messages.map((message) => (
                  <tr
                    key={message.id}
                    className={`border-b border-gray-800 transition hover:bg-white/5 ${
                      !message.is_read ? "bg-blue-500/5" : ""
                    }`}
                  >
                    <td className="max-w-55 p-4">
                      <p className="wrap-break-word font-medium">
                        {message.name}
                      </p>

                      <p className="mt-1 break-all text-sm text-gray-400">
                        {message.email}
                      </p>
                    </td>

                    <td className="max-w-55 wrap-break-word p-4 text-gray-300">
                      {message.subject || "No Subject"}
                    </td>

                    <td className="whitespace-nowrap p-4 text-sm text-gray-400">
                      {new Date(message.created_at).toLocaleDateString()}
                    </td>

                    <td className="whitespace-nowrap p-4">
                      {message.is_read ? (
                        <span className="rounded-full bg-gray-500/10 px-3 py-1 text-xs text-gray-400">
                          Read
                        </span>
                      ) : (
                        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                          Unread
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap p-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleViewMessage(message)}
                          className="rounded-lg p-2 text-blue-400 transition hover:bg-blue-500/10 hover:text-blue-300"
                          title="View Message"
                          aria-label="View message"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(message)}
                          disabled={deletingId === message.id}
                          className="rounded-lg p-2 text-red-400 transition hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
                          title="Delete Message"
                          aria-label="Delete message"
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

      {/* Message Details Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 px-3 py-4 sm:px-4 sm:py-6">
          <div className="my-auto max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-xl border border-gray-700 bg-[#111C30] p-4 shadow-2xl sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6">
              <h2 className="text-xl font-bold sm:text-2xl">
                Message Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close message details"
              >
                <X size={22} />
              </button>
            </div>

            <div className="min-w-0 space-y-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="mt-1 wrap-break-word font-medium">
                  {selectedMessage.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Email</p>
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="mt-1 inline-block break-all text-blue-400 hover:underline"
                >
                  {selectedMessage.email}
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500">Subject</p>
                <p className="mt-1 wrap-break-word">
                  {selectedMessage.subject || "No Subject"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="mt-1 wrap-break-word">
                  {new Date(selectedMessage.created_at).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Message</p>
                <p className="mt-2 wrap-break-word whitespace-pre-wrap rounded-lg bg-[#0B1220] p-3 text-sm leading-7 text-gray-300 sm:p-4 sm:text-base">
                  {selectedMessage.message}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={() => handleMarkUnread(selectedMessage)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-600 px-4 py-3 text-sm text-gray-300 transition hover:bg-gray-700 sm:w-auto sm:py-2"
              >
                <MailOpen size={17} />
                Mark as Unread
              </button>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm text-white transition hover:bg-blue-700 sm:w-auto sm:py-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
