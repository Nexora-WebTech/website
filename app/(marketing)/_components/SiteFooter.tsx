import { NorthIcon } from "./Icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 pt-12 pb-8">
        <div className="bg-surface-container-low border border-outline-variant rounded-[28px] p-8 shadow-[0_4px_16px_rgba(41,43,50,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-outline-variant">
            <div className="md:col-span-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="font-display text-[36px] leading-[42px] font-medium text-on-surface">
                  nexora.
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full bg-sage-green border border-outline-variant"
                  aria-hidden="true"
                />
              </div>
              <p className="font-body text-[16px] leading-6 text-on-surface-variant">
                Make your next move digital.
              </p>
              <p className="font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface-variant pt-1">
                hello@nexorawebtech.com · International Studio
              </p>
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                Explore
              </span>
              <a href="#home" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                Home
              </a>
              <a href="#services" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                Services
              </a>
              <a
                href="#pricing-preview"
                className="font-body text-[14px] leading-5 text-on-surface hover:underline"
              >
                Pricing
              </a>
              <a href="#work" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                Our Work
              </a>
              <a href="#about" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                About
              </a>
            </div>

            <div className="md:col-span-3 flex flex-col gap-2">
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                Company
              </span>
              <a href="#contact" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                Contact
              </a>
              <a href="#about" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                Careers
              </a>
              <a href="#process" className="font-body text-[14px] leading-5 text-on-surface hover:underline">
                How We Work
              </a>
            </div>

            <div className="md:col-span-3 flex flex-col gap-2">
              <span className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant">
                Legal
              </span>
              <a
                href="#home"
                className="font-body text-[14px] leading-5 text-on-surface-variant hover:text-on-surface"
              >
                Privacy Policy
              </a>
              <a
                href="#home"
                className="font-body text-[14px] leading-5 text-on-surface-variant hover:text-on-surface"
              >
                Terms &amp; Conditions
              </a>
              <a
                href="#home"
                className="font-body text-[14px] leading-5 text-on-surface-variant hover:text-on-surface"
              >
                Refund &amp; Cancellation
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface-variant">
              © 2026 Nexora WebTech. Thoughtful technology.
            </span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-outline-variant font-label text-[12px] leading-4 tracking-[0.05em] text-on-surface hover:bg-surface-container transition-colors duration-200"
            >
              <span>Back to top</span>
              <NorthIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
