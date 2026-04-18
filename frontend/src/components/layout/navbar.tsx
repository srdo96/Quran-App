"use client";

import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/constants";
import { useSettings } from "@/hooks/use-settings";
import { routes } from "@/routes";
import { Settings2 } from "lucide-react";
import Link from "next/link";

export function Navbar() {
    const { toggleSidebar } = useSettings();

    return (
        <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
                <Link href={routes.home} className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        ق
                    </span>
                    <span className="text-lg font-semibold">
                        {APP_NAME.replace("App", "")}
                        <span className="text-primary">App</span>
                    </span>
                </Link>

                <nav className="flex items-center gap-1 text-sm">
                    <Link
                        href={routes.home}
                        className="rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                        Surahs
                    </Link>
                    <Link
                        href={routes.search}
                        className="rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                        Search
                    </Link>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleSidebar}
                        aria-label="Open settings"
                    >
                        <Settings2 className="h-4 w-4" />
                        <span className="hidden sm:inline">Settings</span>
                    </Button>
                </nav>
            </div>
        </header>
    );
}
