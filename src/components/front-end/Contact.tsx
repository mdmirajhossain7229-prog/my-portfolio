
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Send,
  ArrowUpRight,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import { getProfile } from "../../services/profile.service";
import type { IProfile } from "../../services/profile.service";

import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";

interface IContactProfile extends IProfile {
  location?: string | null;
  website_url?: string | null;
}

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
  const [profile, setProfile] = useState<IContactProfile | null>(null);
  const [form, setForm] = useState<IMessageForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      try {
        const data = await getProfile();

        if (isMounted) {
          setProfile(data as IContactProfile);
        }
      } catch (err) {
        console.error("Failed to load contact profile:", err);
      }
    };

    void fetchProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const whatsappNumber = profile?.whatsapp_number?.replace(/\D/g, "");

  const contactInfo = [
    ...(profile?.contact_email
      ? [
          {
            icon: Mail,
            title: "Email",
            value: profile.contact_email,
            href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
              profile.contact_email
            )}`,
            external: true,
          },
        ]
      : []),

    ...(profile?.phone_number
      ? [
          {
            icon: Phone,
            title: "Phone",
            value: profile.phone_number,
            href: `tel:${profile.phone_number}`,
            external: false,
          },
        ]
      : []),

    ...(whatsappNumber
      ? [
          {
            icon: MessageCircle,
            title: "WhatsApp",
            value: profile?.whatsapp_number ?? "",
            href: `https://wa.me/${whatsappNumber}`,
            external: true,
          },
        ]
      : []),
  ];

  const socialLinks = [
    ...(profile?.github_url
      ? [
          {
            label: "GitHub",
            href: profile.github_url,
            icon: FaGithub,
          },
        ]
      : []),

    ...(profile?.linkedin_url
      ? [
          {
            label: "LinkedIn",
            href: profile.linkedin_url,
            icon: FaLinkedin,
          },
        ]
      : []),

    ...(profile?.facebook_url
      ? [
          {
            label: "Facebook",
            href: profile.facebook_url,
            icon: FaFacebook,
          },
        ]
      : []),

    ...(profile?.instagram_url
      ? [
          {
            label: "Instagram",
            href: profile.instagram_url,
            icon: FaInstagram,
          },
        ]
      : []),
  ];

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
      // Step 1: Save message in Supabase Database
      const { error: databaseError } = await supabase
        .from("messages")
        .insert({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        });

      if (databaseError) {
        throw databaseError;
      }

      // Step 2: Send email notification through Edge Function
      const { error: emailError } = await supabase.functions.invoke(
        "send-contact-email",
        {
          body: {
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim() || "No Subject",
            message: form.message.trim(),
          },
        }
      );

      // Database save succeeded, so reset the form
      setForm(initialForm);

      if (emailError) {
        console.error("Email notification failed:", emailError);

        setSuccess(
          "Your message has been saved successfully!"
        );

        setError(
          "Email notification could not be sent. Your message is safely saved in our database."
        );
      } else {
        setSuccess(
          "Your message has been sent successfully!"
        );
      }
    } catch (err) {
      console.error("Failed to send message:", err);

      setError(
        "Failed to save your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-sidebar px-5 py-20 pb-5 text-foreground sm:px-8 lg:px-12 lg:py-25"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/6 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-primary/4 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-primary">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Let's Start a{" "}
            <span className="text-primary">Conversation.</span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-14 rounded-full bg-primary" />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            Have a project in mind or looking for a developer?
            Feel free to get in touch. I'd love to hear from you.
          </p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Contact Information */}
          <div className="pt-2">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Contact Information
            </p>

            <h3 className="max-w-md text-2xl font-bold leading-tight sm:text-3xl">
              Let's Work Together and Build Something{" "}
              <span className="text-primary">Great.</span>
            </h3>

            <p className="mt-5 max-w-md text-sm leading-8 text-muted-foreground sm:text-base">
              I'm open to junior developer opportunities, collaborations and
              interesting projects. Let's connect and create something meaningful.
            </p>

            {/* Contact Cards */}
            <div className="mt-9 space-y-3">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={`${item.title}: ${item.value}`}
                    className="group flex items-center gap-4 rounded-xl border border-border bg-secondary p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card sm:p-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {item.title}
                      </p>

                      <p className="mt-1 break-all text-sm font-medium text-foreground sm:text-base">
                        {item.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-muted-foreground transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                    />
                  </a>
                );
              })}
            </div>

            {/* Location */}
            <div className="mt-5 flex items-center gap-3 px-1">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <MapPin size={19} />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Location
                </p>

                <p className="mt-1 text-sm font-medium text-foreground">
                  {profile?.location || "Bangladesh"}
                </p>
              </div>
            </div>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="mt-9 border-t border-border pt-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Connect With Me
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        title={item.label}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <Icon size={18} />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-2xl border border-border bg-secondary p-6 shadow-[0_20px_60px_color-mix(in_srgb,var(--background)_25%,transparent)] sm:p-9"
          >
            {/* Card Accent */}
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent" />

            <div className="mb-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                Send a Message
              </p>

              <h3 className="text-2xl font-bold text-foreground">
                Let's Talk About Your Project
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-secondary-foreground"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-secondary-foreground"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-secondary-foreground"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-secondary-foreground"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write your message..."
                  required
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/10"
                />
              </div>

              {success && (
                <p
                  role="status"
                  className="rounded-lg border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary"
                >
                  {success}
                </p>
              )}

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-6 py-3 font-bold text-primary-foreground transition duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}

                <Send
                  size={18}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
