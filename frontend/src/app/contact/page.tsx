import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { Mail, Github, Linkedin, Twitter, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Alex Morgan.",
};

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "alex@example.com",
    href: "mailto:alex@example.com",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/alexmorgan",
    href: "https://github.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/alexmorgan",
    href: "https://linkedin.com",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    value: "@alexmorgan_dev",
    href: "https://twitter.com",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-6xl mx-auto section-padding py-16">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase text-brand-600 bg-brand-50 mb-5">
            Contact
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 leading-tight">
            Let&apos;s work together
          </h1>
          <p className="text-slate-500 text-lg leading-relaxed">
            Have a project you&apos;d like to discuss, a role you think I&apos;d be a
            good fit for, or just want to say hi? Fill out the form and I&apos;ll
            get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left — form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Right — details */}
          <aside className="lg:col-span-2 space-y-6">
            {/* Links */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <h2 className="text-sm font-semibold text-slate-900 mb-5">
                Find me online
              </h2>
              <ul className="space-y-4">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group"
                    >
                      <span className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 group-hover:text-brand-600 group-hover:border-brand-200 transition-all">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                        <p className="text-sm font-medium text-slate-700 group-hover:text-brand-600 transition-colors">
                          {value}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Availability */}
            <div className="p-6 rounded-2xl bg-slate-900 text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-emerald-400">
                  Available for work
                </span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Currently open to full-time roles and select freelance contracts
                starting Q3 2025.
              </p>
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <Clock className="w-3.5 h-3.5" />
                Typical response time: &lt; 24 hours
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-xs mt-2">
                <MapPin className="w-3.5 h-3.5" />
                San Francisco, CA (PST)
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
