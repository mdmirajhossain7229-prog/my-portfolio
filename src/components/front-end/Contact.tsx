
import { useState } from "react";
import type { FormEvent } from "react";
import {
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "your-email@example.com",
    href: "mailto:your-email@example.com",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Bangladesh",
    href: "#",
  },
];

interface IMessageForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: IMessageForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<IMessageForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const { error } = await supabase
        .from("messages")
        .insert({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        });

      if (error) throw error;

      setSuccess("Your message has been sent successfully!");
      setForm(initialForm);
    } catch (err) {
      console.error("Failed to send message:", err);
      setError("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F8FAFC] px-5 py-24 text-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Contact <span className="text-[#2563EB]">Me</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#64748B]">
            Have a project in mind or looking for a developer?
            Feel free to get in touch. I'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold text-[#0F172A]">
              Let's Work Together
            </h3>

            <p className="mt-4 max-w-md leading-8 text-[#64748B]">
              I'm open to junior developer opportunities,
              collaborations and interesting projects.
              Let's connect and create something meaningful.
            </p>

            <div className="mt-9 space-y-5">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    className="flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition hover:border-[#93C5FD] hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                      <Icon size={23} />
                    </div>

                    <div>
                      <p className="text-sm text-[#64748B]">
                        {item.title}
                      </p>
                      <p className="mt-1 font-medium text-[#0F172A]">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-8 flex gap-4">
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-lg border border-[#E2E8F0] bg-white p-3 text-[#64748B] transition hover:border-[#2563EB] hover:text-[#2563EB]"
              />

              <a
                href="https://linkedin.com/in/your-username"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg border border-[#E2E8F0] bg-white p-3 text-[#64748B] transition hover:border-[#2563EB] hover:text-[#2563EB]"
              />
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-8"
          >
            <h3 className="mb-6 text-xl font-semibold text-[#0F172A]">
              Send Me a Message
            </h3>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-[#475569]">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#475569]">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#475569]">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#475569]">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write your message..."
                  required
                  className="w-full resize-none rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {success && (
                <p className="text-sm text-green-600">{success}</p>
              )}

              {error && (
                <p className="text-sm text-red-500">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
}
