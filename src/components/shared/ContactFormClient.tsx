"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { products } from "@/data/products";
import { services } from "@/data/services";

const emptySubscribe = () => () => {};

export function ContactFormClient() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") ?? "";
  const initialService = searchParams.get("service") ?? "";
  const initialIntent = searchParams.get("intent") ?? "";
  const initialPlan = searchParams.get("plan") ?? "";

  const defaultTopic = initialProduct
    ? `Product Demo / Licensing (${initialProduct})`
    : initialService
      ? `Service Inquiry (${initialService})`
      : initialIntent === "custom"
        ? "Custom Software Project"
        : "General Inquiry";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState(defaultTopic);
  const [selectedProduct, setSelectedProduct] = useState(initialProduct);
  const [message, setMessage] = useState(
    initialPlan
      ? `Interested in ${initialProduct || "product"} — ${initialPlan} plan.`
      : ""
  );
  const [honeypot, setHoneypot] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (honeypot.trim()) {
      setSubmitted(true);
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setErrorMessage("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErrorMessage("Please enter a valid work email address.");
      return;
    }
    if (cleanMessage.length < 10) {
      setErrorMessage("Please share a brief overview of your requirements (at least 10 characters).");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          company: company.trim(),
          topic,
          selectedProduct,
          message: cleanMessage,
          website_url: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "Unable to submit right now. Please try again or email hello@uddoktasoft.com."
        );
        return;
      }

      setReferenceId(data.referenceId || "");
      setSubmitted(true);
    } catch {
      setErrorMessage(
        "Network error while sending your inquiry. Please retry or email hello@uddoktasoft.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#1B4C40]/25 bg-[#EEF8D0]/55 p-8 sm:p-10 text-center dark:border-[#B3E719]/30 dark:bg-[#09221B]">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1B4C40] text-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-[#091627] dark:text-white">
          Inquiry Received by Uddokta Soft
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
          Thank you, <span className="font-bold text-[#091627] dark:text-white">{name}</span>. Your
          request regarding <span className="font-bold text-[#091627] dark:text-white">{topic}</span>{" "}
          has been submitted to our engineering &amp; solutions team.
          {referenceId && (
            <>
              {" "}Reference ID:{" "}
              <span className="font-mono font-bold text-[#1B4C40] dark:text-[#B3E719]">
                {referenceId}
              </span>
              .
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setReferenceId("");
            setMessage("");
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-6 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:bg-[#B3E719] hover:text-[#1B4C40] dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(9,22,39,0.12)] space-y-5 dark:border-white/10 dark:bg-[#09221B]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="h-16 rounded-xl bg-[#F8FAF9] dark:bg-[#041410]" />
          <div className="h-16 rounded-xl bg-[#F8FAF9] dark:bg-[#041410]" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="h-16 rounded-xl bg-[#F8FAF9] dark:bg-[#041410]" />
          <div className="h-16 rounded-xl bg-[#F8FAF9] dark:bg-[#041410]" />
        </div>
        <div className="h-32 rounded-2xl bg-[#F8FAF9] dark:bg-[#041410]" />
        <div className="h-12 w-44 rounded-full bg-[#1B4C40]/20 dark:bg-[#B3E719]/20" />
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(9,22,39,0.12)] space-y-5 dark:border-white/10 dark:bg-[#09221B]"
    >
      {/* Hidden anti-spam honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website-url">Website</label>
        <input
          id="contact-website-url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-2xl border border-[#EAA79C]/60 bg-[#FDF2F0] px-4 py-3 text-xs font-semibold text-[#9B4B3F] dark:border-[#EAA79C]/35 dark:bg-[#EAA79C]/15 dark:text-[#EAA79C]"
        >
          {errorMessage}
        </div>
      )}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#091627] dark:text-[#F4F8F6]"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            data-lpignore="true"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="h-11 w-full rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm text-[#091627] focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#091627] dark:text-[#F4F8F6]"
          >
            Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            data-lpignore="true"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="h-11 w-full rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm text-[#091627] focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#091627] dark:text-[#F4F8F6]"
          >
            Organization / Company
          </label>
          <input
            id="contact-company"
            type="text"
            maxLength={140}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or institution name"
            className="h-11 w-full rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm text-[#091627] focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-product"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#091627] dark:text-[#F4F8F6]"
          >
            Interested Product / Service
          </label>
          <select
            id="contact-product"
            value={selectedProduct}
            onChange={(e) => {
              setSelectedProduct(e.target.value);
              if (e.target.value) {
                setTopic(`Inquiry (${e.target.value})`);
              }
            }}
            className="h-11 w-full rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm font-medium text-[#091627] focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719] cursor-pointer"
          >
            <option value="">General / Custom Project</option>
            <optgroup label="Software Products">
              {products.map((p) => (
                <option key={p.id} value={p.slug}>
                  {p.name} ({p.category})
                </option>
              ))}
            </optgroup>
            <optgroup label="Engineering Services">
              {services.map((s) => (
                <option key={s.id} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#091627] dark:text-[#F4F8F6]"
        >
          Project Scope or Demo Request *
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          maxLength={2500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your team size, workflow goals, preferred timeline, or product demo questions..."
          className="w-full rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] p-4 text-sm text-[#091627] focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719]"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-8 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B3E719] hover:text-[#1B4C40] disabled:opacity-60 disabled:pointer-events-none dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] cursor-pointer"
      >
        <span>{isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}</span>
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ArrowRight className="h-4 w-4" />
        )}
      </button>
    </form>
  );
}
