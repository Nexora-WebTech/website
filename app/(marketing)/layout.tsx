import { Suspense } from "react";

import { ChatWidget } from "./_components/ChatWidget";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="min-h-screen flex flex-col paper-grain">
        <Suspense fallback={<div className="h-20 border-b border-outline-variant bg-surface" />}>
          <SiteHeader />
        </Suspense>
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
      <ChatWidget />
    </>
  );
}
