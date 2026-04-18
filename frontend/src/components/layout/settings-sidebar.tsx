"use client";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ARABIC_FONTS, ARABIC_FONT_CSS, FONT_SIZE_RANGE } from "@/constants";
import { useSettings } from "@/hooks/use-settings";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export function SettingsSidebar() {
    const { settings, update, reset, isSidebarOpen, closeSidebar } =
        useSettings();

    return (
        <>
            <div
                className={cn(
                    "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity",
                    isSidebarOpen
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none opacity-0",
                )}
                onClick={closeSidebar}
                aria-hidden="true"
            />
            <aside
                className={cn(
                    "fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l bg-background shadow-xl transition-transform duration-200",
                    isSidebarOpen ? "translate-x-0" : "translate-x-full",
                )}
                role="dialog"
                aria-label="Reading settings"
            >
                <div className="flex items-center justify-between border-b px-5 py-4">
                    <h2 className="text-base font-semibold">
                        Reading Settings
                    </h2>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={closeSidebar}
                        aria-label="Close settings"
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                <div className="flex-1 space-y-8 overflow-y-auto px-5 py-6">
                    <section>
                        <h3 className="mb-3 text-sm font-medium">
                            Arabic Font
                        </h3>
                        <div className="space-y-2">
                            {ARABIC_FONTS.map((font) => {
                                const active = settings.arabicFont === font.id;
                                return (
                                    <button
                                        key={font.id}
                                        type="button"
                                        onClick={() =>
                                            update({ arabicFont: font.id })
                                        }
                                        className={cn(
                                            "flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition",
                                            active
                                                ? "border-primary bg-primary/5 ring-1 ring-primary"
                                                : "border-border bg-background hover:border-foreground/20",
                                        )}
                                    >
                                        <span className="text-sm font-medium">
                                            {font.label}
                                        </span>
                                        <span
                                            className="text-2xl"
                                            dir="rtl"
                                            style={{
                                                fontFamily:
                                                    ARABIC_FONT_CSS[font.id],
                                            }}
                                        >
                                            {font.sample}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    <SliderRow
                        label="Arabic Font Size"
                        valueLabel={`${settings.arabicFontSize}px`}
                        min={FONT_SIZE_RANGE.arabic.min}
                        max={FONT_SIZE_RANGE.arabic.max}
                        step={FONT_SIZE_RANGE.arabic.step}
                        value={settings.arabicFontSize}
                        onChange={(v) => update({ arabicFontSize: v })}
                    />

                    <SliderRow
                        label="Translation Font Size"
                        valueLabel={`${settings.translationFontSize}px`}
                        min={FONT_SIZE_RANGE.translation.min}
                        max={FONT_SIZE_RANGE.translation.max}
                        step={FONT_SIZE_RANGE.translation.step}
                        value={settings.translationFontSize}
                        onChange={(v) => update({ translationFontSize: v })}
                    />

                    <section className="rounded-lg border bg-muted/40 p-4">
                        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                            Preview
                        </div>
                        <p
                            className="arabic"
                            dir="rtl"
                            style={{
                                fontFamily:
                                    ARABIC_FONT_CSS[settings.arabicFont],
                            }}
                        >
                            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                        </p>
                        <p className="translation mt-2 text-muted-foreground">
                            In the name of Allah, the Entirely Merciful, the
                            Especially Merciful.
                        </p>
                    </section>

                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={reset}
                    >
                        Reset to defaults
                    </Button>
                </div>

                <div className="border-t px-5 py-3 text-xs text-muted-foreground">
                    Settings are saved to this browser (localStorage).
                </div>
            </aside>
        </>
    );
}

function SliderRow({
    label,
    valueLabel,
    min,
    max,
    step,
    value,
    onChange,
}: {
    label: string;
    valueLabel: string;
    min: number;
    max: number;
    step: number;
    value: number;
    onChange: (v: number) => void;
}) {
    return (
        <section>
            <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-medium">{label}</h3>
                <span className="text-xs text-muted-foreground">
                    {valueLabel}
                </span>
            </div>
            <Slider
                min={min}
                max={max}
                step={step}
                value={[value]}
                onValueChange={([v]) => onChange(v)}
            />
        </section>
    );
}
