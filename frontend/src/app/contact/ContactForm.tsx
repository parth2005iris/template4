"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = "idle" | "loading" | "success" | "error";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    setServerMessage("");

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.detail ?? "Something went wrong. Please try again.");
      }

      setServerMessage(json.message);
      setStatus("success");
      reset();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setServerMessage(message);
      setStatus("error");
    }
  };

  const inputClass = (hasError: boolean) =>
    cn(
      "w-full px-4 py-3 rounded-xl border text-slate-900 text-sm placeholder-slate-400 outline-none transition-all",
      hasError
        ? "border-rose-400 bg-rose-50 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
        : "border-slate-200 bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 hover:border-slate-300"
    );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-slate-900">Send a message</h2>

      {/* Name + Email */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Jane Smith"
            className={inputClass(!!errors.name)}
            {...register("name", {
              required: "Please enter your name.",
              minLength: { value: 2, message: "Name must be at least 2 characters." },
            })}
          />
          {errors.name && (
            <p className="text-rose-500 text-xs mt-1.5">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Email <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            placeholder="jane@company.com"
            className={inputClass(!!errors.email)}
            {...register("email", {
              required: "Please enter your email address.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address.",
              },
            })}
          />
          {errors.email && (
            <p className="text-rose-500 text-xs mt-1.5">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Subject <span className="text-rose-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Freelance project inquiry"
          className={inputClass(!!errors.subject)}
          {...register("subject", { required: "Please enter a subject." })}
        />
        {errors.subject && (
          <p className="text-rose-500 text-xs mt-1.5">{errors.subject.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Message <span className="text-rose-500">*</span>
        </label>
        <textarea
          rows={5}
          placeholder="Tell me about your project, role, or just say hello..."
          className={cn(inputClass(!!errors.message), "resize-none")}
          {...register("message", {
            required: "Please enter a message.",
            minLength: { value: 10, message: "Message must be at least 10 characters." },
          })}
        />
        {errors.message && (
          <p className="text-rose-500 text-xs mt-1.5">{errors.message.message}</p>
        )}
      </div>

      {/* Status feedback */}
      {status === "success" && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
          <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p>{serverMessage}</p>
        </div>
      )}
      {status === "error" && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p>{serverMessage}</p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending…
          </>
        ) : status === "success" ? (
          <>
            <CheckCircle className="w-4 h-4" />
            Message Sent
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
