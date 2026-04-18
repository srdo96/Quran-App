"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { ARABIC_FONTS, ARABIC_FONT_CSS, FONT_SIZE_RANGE } from "@/constants";
import { useSettings } from "@/hooks/use-settings";
import { cn } from "@/lib/utils";

export function SettingsPanel() {
    const { settings, update, reset } = useSettings();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold">Reading Settings</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Customize how Arabic text and translations appear. Saved to
                    this browser.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Arabic Font</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {ARABIC_FONTS.map((font) => {
                        const active = settings.arabicFont === font.id;
                        return (
                            <button
                                key={font.id}
                                type="button"
                                onClick={() => update({ arabicFont: font.id })}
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
                                        fontFamily: ARABIC_FONT_CSS[font.id],
                                    }}
                                >
                                    {font.sample}
                                </span>
                            </button>
                        );
                    })}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Font Sizes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <span className="text-sm font-medium">Arabic</span>
                            <span className="text-xs text-muted-foreground">
                                {settings.arabicFontSize}px
                            </span>
                        </div>
                        <Slider
                            min={FONT_SIZE_RANGE.arabic.min}
                            max={FONT_SIZE_RANGE.arabic.max}
                            step={FONT_SIZE_RANGE.arabic.step}
                            value={[settings.arabicFontSize]}
                            onValueChange={([v]) =>
                                update({ arabicFontSize: v })
                            }
                        />
                    </div>
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <span className="text-sm font-medium">
                                Translation
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {settings.translationFontSize}px
                            </span>
                        </div>
                        <Slider
                            min={FONT_SIZE_RANGE.translation.min}
                            max={FONT_SIZE_RANGE.translation.max}
                            step={FONT_SIZE_RANGE.translation.step}
                            value={[settings.translationFontSize]}
                            onValueChange={([v]) =>
                                update({ translationFontSize: v })
                            }
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Preview</CardTitle>
                </CardHeader>
                <CardContent>
                    <p
                        className="arabic"
                        dir="rtl"
                        style={{
                            fontFamily: ARABIC_FONT_CSS[settings.arabicFont],
                        }}
                    >
                        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                    </p>
                    <p className="translation mt-3 text-foreground/80">
                        In the name of Allah, the Entirely Merciful, the
                        Especially Merciful.
                    </p>
                </CardContent>
            </Card>

            <Button variant="outline" onClick={reset}>
                Reset to defaults
            </Button>
        </div>
    );
}
