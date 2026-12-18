import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Send,
} from "lucide-react";
import { profiles, siteConfig } from "../../data/portfolio";
import { accents } from "../../utils/accents";
import AvailabilityBadge from "../ui/AvailabilityBadge";
import { Button } from "../ui/Button";
import FormField from "../ui/FormField";
import Reveal from "../ui/Reveal";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const fieldOrder = ["name", "email", "subject", "message"];

const validators = {
  name: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your name.";
    if (trimmed.length < 2) return "Name should be at least 2 characters.";
    return "";
  },
  email: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      return "Enter a valid email address.";
    }
    return "";
  },
  subject: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please add a subject.";
    if (trimmed.length < 3) return "Subject should be at least 3 characters.";
    return "";
  },
  message: (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please write a message.";
    if (trimmed.length < 20) {
      return "Message should be at least 20 characters.";
    }
    return "";
  },
};

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({ ...previous, [name]: value }));
    setStatus(null);
    setCopied(false);

    if (touched[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validators[name](value),
      }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;

    setTouched((previous) => ({ ...previous, [name]: true }));
    setErrors((previous) => ({
      ...previous,
      [name]: validators[name](value),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    fieldOrder.forEach((field) => {
      nextErrors[field] = validators[field](values[field]);
    });

    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });
    setErrors(nextErrors);
    setCopied(false);

    const firstInvalidField = fieldOrder.find((field) => nextErrors[field]);

    if (firstInvalidField) {
      setStatus(null);
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      return;
    }

    setStatus({ type: "info" });
  };

  const handleCopy = async () => {
    const formattedMessage = [
      `Subject: ${values.subject.trim()}`,
      "",
      values.message.trim(),
      "",
      `From: ${values.name.trim()} (${values.email.trim()})`,
    ].join("\n");

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setStatus({ type: "info" });
    } catch {
      setCopied(false);
      setStatus({ type: "error" });
    }
  };

  const isErrorStatus = status?.type === "error";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-shell"
    >
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-violet-600/[0.12] via-ink-900/80 to-blue-600/[0.1] p-6 shadow-card backdrop-blur-xl sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="grid-pattern pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet-600/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <Reveal>
              <span className="eyebrow">
                <span
                  aria-hidden="true"
                  className="h-px w-7 bg-gradient-to-r from-violet-400/90 to-transparent"
                />
                06 — Contact
              </span>
              <h2 id="contact-title" className="section-title">
                Let&apos;s Build Something Together
              </h2>
              <p className="section-copy">
                I&apos;m always interested in learning, collaborating, and
                exploring internship opportunities.
              </p>

              <div className="mt-6">
                <AvailabilityBadge label={siteConfig.availability} />
              </div>

              <p className="mt-9 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Direct links
              </p>
              <ul className="mt-4 space-y-2.5">
                {profiles.map((profile) => {
                  const Icon = profile.icon;
                  const accent = accents[profile.accent];

                  return (
                    <li key={profile.name}>
                      <a
                        href={profile.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 transition-colors duration-200 hover:border-white/[0.14] hover:bg-white/[0.05]"
                      >
                        <span
                          className={[
                            "grid h-9 w-9 shrink-0 place-items-center rounded-lg border",
                            accent.icon,
                          ].join(" ")}
                        >
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-white">
                            {profile.name}
                          </span>
                          <span className="block truncate font-mono text-[10px] text-slate-500">
                            {profile.handle}
                          </span>
                        </span>
                        <span className="sr-only"> (opens in a new tab)</span>
                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-slate-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-200"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <form
                noValidate
                onSubmit={handleSubmit}
                aria-label="Contact form"
                className="rounded-2xl border border-white/[0.08] bg-ink-950/60 p-6 backdrop-blur-xl sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white">
                    Send a message
                  </h3>
                  <span className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-500">
                    All fields required
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Have an opportunity, idea, or feedback? Write a short message
                  below.
                </p>

                <p className="mt-4 flex items-start gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-xs leading-5 text-slate-500">
                  <Info
                    size={14}
                    className="mt-0.5 shrink-0 text-violet-300"
                    aria-hidden="true"
                  />
                  <span>
                    This form isn&apos;t connected to a backend yet. It
                    validates your message locally — use LinkedIn or GitHub to
                    send it directly.
                  </span>
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <FormField
                    id="contact-name"
                    name="name"
                    label="Name"
                    placeholder="Your full name"
                    autoComplete="name"
                    maxLength={80}
                    value={values.name}
                    error={errors.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <FormField
                    id="contact-email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={120}
                    value={values.email}
                    error={errors.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <FormField
                  id="contact-subject"
                  name="subject"
                  label="Subject"
                  placeholder="Internship opportunity, collaboration, or feedback"
                  maxLength={120}
                  value={values.subject}
                  error={errors.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="mt-5"
                />

                <FormField
                  id="contact-message"
                  name="message"
                  as="textarea"
                  rows={5}
                  label="Message"
                  placeholder="Tell me a little about the opportunity, idea, or feedback..."
                  maxLength={1500}
                  value={values.message}
                  error={errors.message}
                  hint={`${values.message.length} / 1500 characters`}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="mt-5"
                />

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-slate-500">
                    Your details stay in this browser and aren&apos;t stored.
                  </p>
                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    Send Message
                    <Send size={16} aria-hidden="true" />
                  </Button>
                </div>

                {status ? (
                  <div
                    role={isErrorStatus ? "alert" : "status"}
                    aria-live="polite"
                    className={[
                      "mt-6 rounded-xl border p-4",
                      isErrorStatus
                        ? "border-rose-400/25 bg-rose-500/[0.06]"
                        : "border-violet-400/20 bg-violet-500/[0.06]",
                    ].join(" ")}
                  >
                    <div className="flex items-start gap-3">
                      {isErrorStatus ? (
                        <AlertCircle
                          size={17}
                          className="mt-0.5 shrink-0 text-rose-300"
                          aria-hidden="true"
                        />
                      ) : (
                        <Info
                          size={17}
                          className="mt-0.5 shrink-0 text-violet-300"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-white">
                          {isErrorStatus
                            ? "Couldn't copy your message automatically."
                            : "Your message wasn't sent — this form isn't connected yet."}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          {isErrorStatus
                            ? "Please copy your message manually and reach out through LinkedIn or GitHub."
                            : "Copy your message and share it directly via LinkedIn or GitHub. Everything you entered is still here."}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={handleCopy}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09] hover:text-white"
                          >
                            {copied ? (
                              <Check
                                size={13}
                                className="text-emerald-300"
                                aria-hidden="true"
                              />
                            ) : (
                              <Copy size={13} aria-hidden="true" />
                            )}
                            {copied
                              ? "Copied to clipboard"
                              : isErrorStatus
                                ? "Try copying again"
                                : "Copy message"}
                          </button>
                          <a
                            href={siteConfig.linkedin}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09] hover:text-white"
                          >
                            LinkedIn
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                          <a
                            href={siteConfig.github}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09] hover:text-white"
                          >
                            GitHub
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
