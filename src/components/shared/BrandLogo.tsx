import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

function LightWordmark({ showTagline }: { showTagline: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EAA79C]/65 bg-white/10 p-1.5">
        <svg viewBox="0 0 100 92" className="h-6 w-6" aria-hidden="true">
          <path
            d="M22.048 42.728l3.781 4.727 12.813 17.784c0.061 0.085 0.131 0.137 0.207 0.163L23.004 90.852 15.187 44.39 22.048 42.728zM0.507 55.422c0.008-0.154 0.071-0.324 0.201-0.494l11.41-14.799c0.103-0.132 0.334-0.325 0.667-0.24l8.336 1.908c0.241 0.09 0.235 0.11 0.304 0.181l-6.647 1.611c-0.24 0.061-0.294 0.081-0.435 0.189L0.507 55.422zM39.486 86.967l-15.721 5.151c6.968-5.792 15.873-13.211 23.971-19.97L39.486 86.967zM98.23 86.475l-57.626 0.293 8.921-16.026L98.23 86.475zM99.02 85.784L50.25 70.055c9.45-7.883 17.344-14.474 18.996-15.854L99.02 85.784zM49.038 69.889c-0.044 0.032-0.08 0.07-0.104 0.112C40.737 76.85 31.492 84.555 24.16 90.65l22.048-35.404L49.038 69.889zM79.921 8.222c-0.108 1.073-5.56 50.118-5.56 50.118l-4.756-5.04c-0.146-0.159-0.437-0.178-0.604-0.038l-7.755 6.475c-0.039-0.035-4.927-2.043-4.927-2.043l6.82-14.868C63.143 42.824 79.249 9.773 79.921 8.222zM32.224 7.136c0.106 0.058 0.21 0.149 0.307 0.277l28.445 38.034-4.242 9.247-10.755-1.771c-0.06-0.01-0.313 0.062-0.359 0.104l-2.346 2.057L32.224 7.136zM26.009 46.159l5.342-38.442c0.013-0.084 0.03-0.16 0.056-0.228l11.118 48.247-5.909 5.181L26.009 46.159z"
            fill="#EAA79C"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-white">
          Uddokta <span className="text-[#B3E719]">Soft</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[10px] font-medium tracking-wide text-white/65">
            Empowering Businesses, Elevating Success.
          </span>
        )}
      </div>
    </div>
  );
}

export function BrandLogo({
  variant = "auto",
  showTagline = true,
  className,
}: {
  variant?: "auto" | "dark" | "light";
  showTagline?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Uddokta Soft — Home"
      className={cn(
        "inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3E719] rounded-lg",
        className
      )}
    >
      {variant === "light" ? (
        <LightWordmark showTagline={showTagline} />
      ) : variant === "dark" ? (
        <Image
          src="/logos/uddokta-soft-logo.png"
          alt="Uddokta Soft — Empowering Businesses, Elevating Success"
          width={196}
          height={49}
          priority
          className="h-10 w-auto sm:h-11 object-contain"
        />
      ) : (
        <>
          <Image
            src="/logos/uddokta-soft-logo.png"
            alt="Uddokta Soft — Empowering Businesses, Elevating Success"
            width={196}
            height={49}
            priority
            className="block dark:hidden h-10 w-auto sm:h-11 object-contain"
          />
          <div className="hidden dark:inline-flex">
            <LightWordmark showTagline={showTagline} />
          </div>
        </>
      )}
    </Link>
  );
}
