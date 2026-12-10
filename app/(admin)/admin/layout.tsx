import { requireAdmin } from "@/lib/auth/require-admin";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  await requireAdmin();

  return <>{children}</>;
}
