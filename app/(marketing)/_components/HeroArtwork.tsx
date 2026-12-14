import { LayersIcon } from "./Icons";

export function HeroArtwork() {
  return (
    <div className="lg:col-span-5 relative">
      <div className="relative bg-surface-container-low border border-outline-variant rounded-[28px] p-4 shadow-[0_8px_28px_rgba(41,43,50,0.06)]">
        {/* Layered Paper Craft Studio Composition */}
        <div className="relative overflow-hidden rounded-[20px] border border-outline-variant bg-surface-container h-72 md:h-80">
          {/* Subtle architectural paper grid */}
          <svg
            viewBox="0 0 460 320"
            className="w-full h-full"
            role="img"
            aria-label="Layered paper craft editorial studio composition in pastel tones"
          >
            <rect width="460" height="320" fill="var(--surface-container)" />
            {/* Grid hairlines */}
            <g stroke="var(--outline-variant)" strokeWidth="0.75" opacity="0.6">
              <line x1="0" y1="80" x2="460" y2="80" />
              <line x1="0" y1="160" x2="460" y2="160" />
              <line x1="0" y1="240" x2="460" y2="240" />
              <line x1="115" y1="0" x2="115" y2="320" />
              <line x1="230" y1="0" x2="230" y2="320" />
              <line x1="345" y1="0" x2="345" y2="320" />
            </g>

            {/* Back sheet: Soft Lavender */}
            <g transform="translate(52, 42) rotate(-4 160 110)">
              <rect
                width="260"
                height="185"
                rx="18"
                fill="var(--soft-lavender)"
                stroke="var(--ink)"
                strokeOpacity="0.18"
                strokeWidth="1.2"
              />
              <circle cx="32" cy="30" r="6" fill="var(--surface-container-low)" stroke="var(--ink)" strokeOpacity="0.2" />
              <line x1="52" y1="30" x2="140" y2="30" stroke="var(--on-soft-lavender)" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Middle sheet: Powder Blue */}
            <g transform="translate(130, 68) rotate(3 130 95)">
              <rect
                width="245"
                height="175"
                rx="18"
                fill="var(--powder-blue)"
                stroke="var(--ink)"
                strokeOpacity="0.18"
                strokeWidth="1.2"
              />
              <rect x="22" y="24" width="84" height="54" rx="10" fill="var(--surface-container-low)" stroke="var(--ink)" strokeOpacity="0.16" />
              <rect x="120" y="24" width="102" height="12" rx="6" fill="var(--on-powder-blue)" fillOpacity="0.16" />
              <rect x="120" y="46" width="76" height="10" rx="5" fill="var(--on-powder-blue)" fillOpacity="0.1" />
              <rect x="22" y="96" width="200" height="52" rx="10" fill="var(--surface-container-low)" fillOpacity="0.7" stroke="var(--ink)" strokeOpacity="0.14" />
            </g>

            {/* Front studio card: Paper Cream + Sage + Peach */}
            <g transform="translate(86, 118)">
              <rect
                width="240"
                height="146"
                rx="16"
                fill="var(--surface-container-low)"
                stroke="var(--ink)"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <rect x="18" y="18" width="94" height="22" rx="11" fill="var(--sage-green)" stroke="var(--ink)" strokeOpacity="0.16" />
              <circle cx="31" cy="29" r="4" fill="var(--ink)" />
              <rect x="42" y="26" width="54" height="6" rx="3" fill="var(--ink)" fillOpacity="0.65" />

              {/* Editorial lines */}
              <rect x="18" y="56" width="160" height="10" rx="5" fill="var(--ink)" fillOpacity="0.82" />
              <rect x="18" y="74" width="126" height="8" rx="4" fill="var(--on-surface-variant)" fillOpacity="0.45" />

              {/* Bottom swatches */}
              <rect x="18" y="100" width="60" height="28" rx="8" fill="var(--soft-peach)" stroke="var(--ink)" strokeOpacity="0.15" />
              <rect x="88" y="100" width="60" height="28" rx="8" fill="var(--soft-lavender)" stroke="var(--ink)" strokeOpacity="0.15" />
              <rect x="158" y="100" width="64" height="28" rx="8" fill="var(--ink)" />
            </g>

            {/* Corner editorial registration mark */}
            <g stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="1">
              <circle cx="38" cy="284" r="7" fill="none" />
              <line x1="27" y1="284" x2="49" y2="284" />
              <line x1="38" y1="273" x2="38" y2="295" />
            </g>
          </svg>
        </div>

        <div className="pt-4 pb-2 flex flex-wrap items-center justify-between gap-4">
          <span className="font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface-variant">
            Creative technology studio
          </span>
          <span className="font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface sm:pr-4">
            Make your next move digital.
          </span>
        </div>
      </div>

      {/* Floating Pastel Note Card (Top Left) */}
      <div className="hidden sm:flex animate-float-slow absolute -top-5 -left-3 md:-left-5 bg-soft-lavender text-on-soft-lavender border border-outline-variant rounded-[16px] px-4 py-3 shadow-[0_6px_20px_rgba(41,43,50,0.08)] flex-col gap-0.5 max-w-[195px]">
        <span className="font-label text-[11px] leading-4 tracking-[0.06em] uppercase">
          01 / Studio Ethos
        </span>
        <span className="font-body text-[14px] leading-5 font-medium">
          Thoughtful technology. Built for what&apos;s next.
        </span>
      </div>

      {/* Floating Pastel Note Card (Bottom Right) */}
      <div className="hidden sm:flex animate-float-delayed absolute -bottom-7 -right-3 bg-soft-peach text-on-soft-peach border border-outline-variant rounded-[16px] px-4 py-3 shadow-[0_6px_20px_rgba(41,43,50,0.08)] items-center gap-2">
        <LayersIcon className="w-[18px] h-[18px] shrink-0" />
        <span className="font-body text-[14px] leading-5 font-medium">
          Design + Code under one roof
        </span>
      </div>
    </div>
  );
}
