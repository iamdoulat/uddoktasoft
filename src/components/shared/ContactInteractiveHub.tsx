"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  MapPin,
  Navigation,
  PhoneCall,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { SITE_CONFIG } from "@/lib/seo";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.359c1.469.797 3.125 1.219 4.844 1.219 5.516 0 9.969-4.453 9.969-9.969C21.969 6.453 17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.656 2.047 1.141 1.016 2.109 1.328 2.406 1.484.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.813 1.984.953.281.141.469.219.531.344.063.125.063.719-.188 1.422z" />
    </svg>
  );
}

export function CopyContactEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${email}`}
      className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8E5] bg-[#F8FAF9] px-3 py-1.5 text-[11px] font-bold text-[#1B4C40] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B4C40]/40 hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#041410] dark:text-[#B3E719] dark:hover:border-[#B3E719]/50 dark:hover:bg-[#0D2B22] cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" />
          <span>Copied to clipboard</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}

export function ContactInteractiveMap() {
  const [mapMode, setMapMode] = useState<"roadmap" | "satellite">("roadmap");
  const telHref = `tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`;
  const mapSrc =
    mapMode === "satellite"
      ? "https://maps.google.com/maps?q=Dhaka%2C%20Bangladesh&t=k&z=12&ie=UTF8&iwloc=&output=embed"
      : "https://maps.google.com/maps?q=Dhaka%2C%20Bangladesh&t=m&z=12&ie=UTF8&iwloc=&output=embed";

  return (
    <div className="overflow-hidden rounded-[30px] border border-[#E2E8E5] bg-white shadow-[0_24px_60px_-22px_rgba(9,22,39,0.14)] transition-all duration-300 hover:border-[#1B4C40]/35 dark:border-white/12 dark:bg-[#09221B] dark:hover:border-[#B3E719]/40">
      {/* Top Interactive Map Control Bar */}
      <div className="flex flex-col gap-4 border-b border-[#E2E8E5] bg-[#F8FAF9]/90 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7 dark:border-white/10 dark:bg-[#041410]/85">
        <div className="flex flex-wrap items-center gap-4">
          <BrandLogo variant="auto" showTagline={false} />
          <div className="hidden h-7 w-px bg-[#E2E8E5] sm:block dark:bg-white/12" />
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B4C40] dark:text-[#B3E719]">
              <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>Engineering &amp; Product Studio</span>
            </div>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[#4A5D58] dark:text-[#B5C9C2]">
              <MapPin className="h-3.5 w-3.5 text-[#1B4C40] dark:text-[#B3E719]" />
              <span>{SITE_CONFIG.location} · GMT+6 (BST)</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Map Style Switcher */}
          <div
            role="group"
            aria-label="Map view selector"
            className="inline-flex items-center rounded-full border border-[#E2E8E5] bg-white p-1 dark:border-white/12 dark:bg-[#09221B]"
          >
            <button
              type="button"
              onClick={() => setMapMode("roadmap")}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
                mapMode === "roadmap"
                  ? "bg-[#1B4C40] text-white dark:bg-[#B3E719] dark:text-[#041410]"
                  : "text-[#4A5D58] hover:text-[#091627] dark:text-[#B5C9C2] dark:hover:text-white"
              }`}
            >
              Street Map
            </button>
            <button
              type="button"
              onClick={() => setMapMode("satellite")}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer ${
                mapMode === "satellite"
                  ? "bg-[#1B4C40] text-white dark:bg-[#B3E719] dark:text-[#041410]"
                  : "text-[#4A5D58] hover:text-[#091627] dark:text-[#B5C9C2] dark:hover:text-white"
              }`}
            >
              Satellite
            </button>
          </div>

          <a
            href="https://maps.google.com/?q=Dhaka,Bangladesh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1B4C40]/20 bg-[#EEF8D0] px-3.5 py-1.5 text-xs font-bold text-[#1B4C40] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B4C40] hover:text-white dark:border-[#B3E719]/30 dark:bg-[#B3E719]/15 dark:text-[#B3E719] dark:hover:bg-[#B3E719] dark:hover:text-[#041410]"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Open Directions</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Embedded Interactive Map + Quick Studio Overlay */}
      <div className="relative h-[340px] sm:h-[400px] w-full bg-[#E8EFEA] dark:bg-[#041410]">
        <iframe
          title="Uddokta Soft Studio Map — Dhaka, Bangladesh"
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 transition-opacity duration-300"
        />

        {/* Floating Quick Connect Dock inside Map */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-start">
          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#E2E8E5] bg-white/95 p-3 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#09221B]/95">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F1F5F3] px-2.5 py-1.5 text-[11px] font-bold text-[#091627] dark:bg-[#041410] dark:text-white">
              <Globe className="h-3.5 w-3.5 text-[#1B4C40] dark:text-[#B3E719]" />
              <span>Global Remote &amp; On-Site</span>
            </span>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>WhatsApp: {SITE_CONFIG.whatsapp}</span>
            </a>

            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#091627] px-3 py-1.5 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B4C40] dark:bg-[#B3E719] dark:text-[#041410] dark:hover:bg-[#a2d60d]"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>Call: {SITE_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
