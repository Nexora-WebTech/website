export function KansoPreview() {
  return (
    <div
      className="w-full h-64 bg-surface-container p-4 flex flex-col justify-between select-none"
      role="img"
      aria-label="Kanso Ceramics Storefront e-commerce prototype displayed in a browser frame"
    >
      {/* Mini Browser Chrome */}
      <div className="flex items-center justify-between border-b border-outline-variant pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-soft-peach border border-outline-variant" />
          <span className="w-2.5 h-2.5 rounded-full bg-sage-green border border-outline-variant" />
          <span className="w-2.5 h-2.5 rounded-full bg-powder-blue border border-outline-variant" />
        </div>
        <span className="font-label text-[10px] tracking-[0.06em] uppercase text-on-surface-variant">
          kanso-ceramics.studio
        </span>
        <span className="font-label text-[10px] text-on-surface">Bag (2)</span>
      </div>

      {/* Storefront Preview Grid */}
      <div className="grid grid-cols-12 gap-3 my-auto py-2">
        <div className="col-span-7 bg-surface-container-low border border-outline-variant rounded-[12px] p-3 flex flex-col justify-between">
          <div>
            <span className="font-label text-[9px] uppercase tracking-[0.06em] text-on-surface-variant">
              Autumn Stoneware
            </span>
            <p className="font-display text-[18px] leading-5 text-on-surface mt-1">
              Hand-thrown vessels for quiet tables.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-primary text-on-primary font-label text-[9px]">
              Shop Collection
            </span>
            <span className="font-label text-[9px] text-on-surface-variant">$48 — $140</span>
          </div>
        </div>
        <div className="col-span-5 grid grid-rows-2 gap-2">
          <div className="bg-soft-peach/70 border border-outline-variant rounded-[10px] p-2.5 flex items-end justify-between">
            <span className="font-label text-[9px] text-on-soft-peach">Kyoto Bowl</span>
            <span className="font-label text-[9px] font-medium text-on-soft-peach">$64</span>
          </div>
          <div className="bg-sage-green/70 border border-outline-variant rounded-[10px] p-2.5 flex items-end justify-between">
            <span className="font-label text-[9px] text-on-sage-green">Tea Carafe</span>
            <span className="font-label text-[9px] font-medium text-on-sage-green">$82</span>
          </div>
        </div>
      </div>

      {/* Checkout Strip */}
      <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
        <span className="font-label text-[10px] text-on-surface-variant">
          Quick-view drawer · Express checkout
        </span>
        <span className="px-2 py-0.5 rounded-full bg-surface-container-low border border-outline-variant font-label text-[9px] text-on-surface">
          In Stock
        </span>
      </div>
    </div>
  );
}

export function PortalPreview() {
  return (
    <div
      className="w-full h-64 bg-surface-container p-4 flex flex-col justify-between select-none"
      role="img"
      aria-label="Nexora Client and Milestone Portal web application dashboard preview"
    >
      {/* App Header */}
      <div className="flex items-center justify-between border-b border-outline-variant pb-2.5">
        <div className="flex items-center gap-2">
          <span className="font-display text-[15px] font-medium text-on-surface">nexora.</span>
          <span className="px-2 py-0.5 rounded-full bg-powder-blue text-on-powder-blue border border-outline-variant font-label text-[9px] uppercase">
            Client Portal
          </span>
        </div>
        <span className="font-label text-[10px] text-on-surface-variant">Milestone 03 / 05</span>
      </div>

      {/* Dashboard Body */}
      <div className="grid grid-cols-12 gap-3 my-auto py-2">
        <div className="col-span-5 bg-surface-container-low border border-outline-variant rounded-[12px] p-3 flex flex-col gap-2">
          <span className="font-label text-[9px] uppercase text-on-surface-variant">
            Project Stage
          </span>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[10px] font-body">
              <span className="text-on-surface-variant">01 Discovery</span>
              <span className="font-label text-[9px] text-on-sage-green bg-sage-green px-1.5 rounded-full">
                Done
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-body">
              <span className="text-on-surface-variant">02 Design</span>
              <span className="font-label text-[9px] text-on-sage-green bg-sage-green px-1.5 rounded-full">
                Done
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-body font-medium">
              <span className="text-on-surface">03 Build</span>
              <span className="font-label text-[9px] text-on-soft-lavender bg-soft-lavender px-1.5 rounded-full">
                Active
              </span>
            </div>
          </div>
        </div>

        <div className="col-span-7 bg-surface-container-low border border-outline-variant rounded-[12px] p-3 flex flex-col justify-between">
          <div>
            <span className="font-label text-[9px] uppercase text-on-surface-variant">
              Latest Deliverable
            </span>
            <p className="font-title text-[13px] font-semibold text-on-surface mt-1">
              Homepage &amp; Design Tokens v1.2
            </p>
            <p className="font-body text-[11px] text-on-surface-variant mt-0.5">
              Ready for stakeholder review and sign-off.
            </p>
          </div>
          <div className="mt-2 flex items-center justify-between pt-2 border-t border-outline-variant">
            <span className="font-label text-[9px] text-on-surface-variant">2 comments</span>
            <span className="px-2.5 py-1 rounded-full bg-primary text-on-primary font-label text-[9px]">
              Approve
            </span>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
        <span className="font-label text-[10px] text-on-surface-variant">
          Role-based access · Audit trail
        </span>
        <span className="font-label text-[10px] text-on-surface">68% Complete</span>
      </div>
    </div>
  );
}
