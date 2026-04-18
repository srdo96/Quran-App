import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SettingsSidebar } from "@/components/layout/settings-sidebar";

export default function CommonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-10">
        {children}
      </main>
      <Footer />
      <SettingsSidebar />
    </div>
  );
}
