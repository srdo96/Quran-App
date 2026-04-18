import Link from "next/link";
import { BookOpen, Search, SlidersHorizontal } from "lucide-react";
import { routes } from "@/routes";
import { Footer } from "@/components/layout/footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href={routes.home} className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              ق
            </span>
            <span className="text-lg font-semibold">Dashboard</span>
          </Link>
          <Link
            href={routes.home}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Back to reader
          </Link>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-6 px-4 py-6">
        <aside className="hidden w-56 shrink-0 md:block">
          <nav className="sticky top-20 space-y-1 text-sm">
            <SidebarLink href={routes.home} icon={<BookOpen className="h-4 w-4" />}>
              Reader
            </SidebarLink>
            <SidebarLink href={routes.search} icon={<Search className="h-4 w-4" />}>
              Search
            </SidebarLink>
            <SidebarLink
              href={routes.settings}
              icon={<SlidersHorizontal className="h-4 w-4" />}
            >
              Settings
            </SidebarLink>
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <Footer />
    </div>
  );
}

function SidebarLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
    >
      {icon}
      {children}
    </Link>
  );
}
