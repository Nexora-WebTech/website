import { ChatWidget } from "./_components/ChatWidget";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <ChatWidget />
    </>
  );
}
