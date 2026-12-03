import { PageShell } from "@/components/layout/PageShell";
import { NotFoundView } from "@/components/views/NotFoundView";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell>
      <NotFoundView />
    </PageShell>
  );
}
