"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { products } from "@/data/products";
import { services } from "@/data/services";
import type { CaptchaChallengePublic } from "@/lib/contact-captcha";
import { SITE_CONFIG } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/shared/ContactInteractiveHub";

const quickTopics = [
  "Product Demo",
  "Custom Software Project",
  "Enterprise Licensing",
  "Technical Support",
  "General Inquiry",
];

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
  const [challenge, setChallenge] = useState<CaptchaChallengePublic | null>(null);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [isLoadingChallenge, setIsLoadingChallenge] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [vboutSubscribed, setVboutSubscribed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const loadChallenge = useCallback(async () => {
    setIsLoadingChallenge(true);
    try {
      const res = await fetch("/api/contact", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        ok?: boolean;
        challenge?: CaptchaChallengePublic;
      };
      if (data.ok && data.challenge) {
        setChallenge(data.challenge);
        setCaptchaAnswer("");
      }
    } catch {
      // Ignore transient fetch errors; user can retry with Refresh button
    } finally {
      setIsLoadingChallenge(false);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    let active = true;

    fetch("/api/contact", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; challenge?: CaptchaChallengePublic } | null) => {
        if (active && data?.ok && data.challenge) {
          setChallenge(data.challenge);
          setCaptchaAnswer("");
        }
      })
      .catch(() => {
        // Ignore transient fetch errors; user can retry with Refresh button
      });

    return () => {
      active = false;
    };
  }, [mounted]);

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
    const cleanCaptcha = captchaAnswer.trim();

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
    if (!challenge?.token) {
      setErrorMessage("Security check is loading. Please wait or click refresh.");
      void loadChallenge();
      return;
    }
    if (!cleanCaptcha) {
      setErrorMessage("Please solve the security verification challenge before submitting.");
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
          captchaToken: challenge.token,
          captchaAnswer: cleanCaptcha,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        vboutSubscribed?: boolean;
        error?: string;
        captchaFailed?: boolean;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "Unable to submit right now. Please try again or email sales@uddoktasoft.com."
        );
        void loadChallenge();
        return;
      }

      setReferenceId(data.referenceId || "");
      setVboutSubscribed(Boolean(data.vboutSubscribed));
      setCaptchaAnswer("");
      setSubmitted(true);
    } catch {
      setErrorMessage(
        "Network error while sending your inquiry. Please retry or email sales@uddoktasoft.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-[#1B4C40]/25 bg-[#EEF8D0]/55 p-8 sm:p-10 text-center dark:border-[#B3E719]/30 dark:bg-[#09221B]">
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
          {vboutSubscribed && (
            <> You&apos;ve also been subscribed to Uddokta Soft product updates.</>
          )}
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
            setVboutSubscribed(false);
            setMessage("");
            void loadChallenge();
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
      <div className="flex h-full flex-col rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(9,22,39,0.12)] space-y-5 dark:border-white/10 dark:bg-[#09221B]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="h-16 rounded-xl bg-[#F8FAF9] dark:bg-[#041410]" />
          <div className="h-16 rounded-xl bg-[#F8FAF9] dark:bg-[#041410]" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="h-16 rounded-xl bg-[#F8FAF9] dark:bg-[#041410]" />
          <div className="h-16 rounded-xl bg-[#F8FAF9] dark:bg-[#041410]" />
        </div>
        <div className="min-h-[240px] flex-1 rounded-2xl bg-[#F8FAF9] dark:bg-[#041410]" />
        <div className="h-12 w-44 rounded-full bg-[#1B4C40]/20 dark:bg-[#B3E719]/20" />
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex h-full flex-col rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(9,22,39,0.12)] space-y-6 transition-all duration-300 hover:border-[#1B4C40]/25 dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/30"
    >
      {/* Interactive Form Header */}
      <div className="flex flex-col gap-3 border-b border-[#E2E8E5] pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B4C40] dark:text-[#B3E719]">
            <Sparkles className="h-3 w-3" />
            Interactive Project Brief
          </span>
          <h2 className="mt-1 text-xl font-bold text-[#091627] dark:text-white">
            Tell Us What You Want to Build or Demo
          </h2>
        </div>

        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-3.5 py-2 text-xs font-bold text-[#14883e] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#25D366] hover:text-white dark:bg-[#25D366]/15 dark:text-[#4be384] dark:hover:bg-[#25D366] dark:hover:text-[#041410]"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span>WhatsApp Fast Track</span>
        </a>
      </div>

      {/* Quick Topic Pills */}
      <div>
        <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#091627] dark:text-[#F4F8F6]">
          Select Inquiry Type
        </span>
        <div className="flex flex-wrap gap-2">
          {quickTopics.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] cursor-pointer ${
                  active
                    ? "bg-[#1B4C40] text-white shadow-xs dark:bg-[#B3E719] dark:text-[#041410]"
                    : "border border-[#E2E8E5] bg-[#F8FAF9] text-[#4A5D58] hover:border-[#1B4C40]/35 hover:bg-[#EEF8D0]/60 hover:text-[#1B4C40] dark:border-white/12 dark:bg-[#041410] dark:text-[#B5C9C2] dark:hover:border-[#B3E719]/45 dark:hover:bg-[#0D2B22] dark:hover:text-[#B3E719]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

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
            className="h-11 w-full rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm text-[#091627] transition-colors focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719] dark:focus:bg-[#09221B]"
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
            className="h-11 w-full rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm text-[#091627] transition-colors focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719] dark:focus:bg-[#09221B]"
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
            className="h-11 w-full rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm text-[#091627] transition-colors focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719] dark:focus:bg-[#09221B]"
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
            className="h-11 w-full rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm font-medium text-[#091627] transition-colors focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719] dark:focus:bg-[#09221B] cursor-pointer"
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

      <div className="flex flex-1 flex-col">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#091627] dark:text-[#F4F8F6]"
        >
          Project Scope or Demo Request *
        </label>
        <textarea
          id="contact-message"
          required
          rows={8}
          maxLength={2500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your team size, workflow goals, preferred timeline, or product demo questions..."
          className="min-h-[240px] sm:min-h-[280px] w-full flex-1 resize-y rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9] p-4 text-sm text-[#091627] transition-colors focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719] dark:focus:bg-[#09221B]"
        />
      </div>

      {/* Security Verification (Math or Random Word CAPTCHA) */}
      <div className="rounded-2xl border border-[#E2E8E5] bg-[#F8FAF9]/85 p-4 dark:border-white/12 dark:bg-[#041410]/85">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <label
            htmlFor="contact-captcha"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#091627] dark:text-[#F4F8F6]"
          >
            <ShieldCheck className="h-4 w-4 text-[#1B4C40] dark:text-[#B3E719]" />
            <span>Security Verification *</span>
          </label>
          <span className="text-[11px] font-medium text-[#647671] dark:text-[#88A49B]">
            {challenge?.instruction ?? "Loading security challenge..."}
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Challenge Visual Box + Refresh */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative flex h-11 min-w-[148px] items-center justify-center overflow-hidden rounded-xl border border-[#1B4C40]/20 bg-[#091627] px-4 select-none dark:border-[#B3E719]/30 dark:bg-[#09221B]">
              <svg
                aria-hidden="true"
                viewBox="0 0 160 44"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
              >
                <path
                  d="M0 12 Q 40 4, 80 14 T 160 10 M0 32 Q 45 40, 95 28 T 160 34"
                  fill="none"
                  stroke="#B3E719"
                  strokeWidth="1.2"
                />
                <line x1="15" y1="0" x2="145" y2="44" stroke="#EAA79C" strokeWidth="0.9" />
              </svg>
              <span className="relative z-10 font-mono text-base font-extrabold tracking-[0.18em] text-[#B3E719] -skew-x-6">
                {challenge ? challenge.displayText : "..."}
              </span>
            </div>

            <button
              type="button"
              onClick={() => void loadChallenge()}
              disabled={isLoadingChallenge}
              aria-label="Generate a new security challenge"
              title="New math or word challenge"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2E8E5] bg-white text-[#1B4C40] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B4C40] hover:bg-[#EEF8D0] disabled:opacity-50 dark:border-white/15 dark:bg-[#09221B] dark:text-[#B3E719] dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22] cursor-pointer"
            >
              <RefreshCw
                className={`h-4 w-4 ${isLoadingChallenge ? "animate-spin" : ""}`}
              />
            </button>
          </div>

          {/* Answer Input */}
          <input
            id="contact-captcha"
            type="text"
            required
            maxLength={32}
            autoComplete="off"
            data-lpignore="true"
            value={captchaAnswer}
            onChange={(e) => setCaptchaAnswer(e.target.value)}
            placeholder={challenge?.placeholder ?? "Enter verification answer"}
            className="h-11 min-w-0 flex-1 rounded-xl border border-[#E2E8E5] bg-white px-4 font-mono text-sm font-semibold text-[#091627] transition-colors focus:border-[#1B4C40] focus:outline-none dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:focus:border-[#B3E719]"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group inline-flex w-full sm:w-auto self-start items-center justify-center gap-2.5 rounded-full border border-[#1B4C40] bg-[#1B4C40] px-8 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#B3E719] hover:text-[#1B4C40] hover:shadow-lg disabled:opacity-60 disabled:pointer-events-none dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#1B4C40] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] cursor-pointer"
      >
        <span>{isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}</span>
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        )}
      </button>
    </form>
  );
}
