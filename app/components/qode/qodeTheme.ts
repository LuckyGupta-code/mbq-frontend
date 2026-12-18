import type { QodeTheme } from "@/app/data/qodePages";

export type QodeThemeClasses = {
  eyebrow: string;
  pillBg: string;
  pillText: string;
  borderAccent: string;
  softBg: string;
  activeOption: string;
  activeDot: string;
  ctaBg: string;
  progressBar: string;
  stepBadge: string;
};

export const QODE_THEME_MAP: Record<QodeTheme, QodeThemeClasses> = {
  teal: {
    eyebrow: "text-teal-deep",
    pillBg: "bg-teal/12",
    pillText: "text-teal-deep",
    borderAccent: "border-teal",
    softBg: "bg-teal/8",
    activeOption: "border-teal bg-teal/8",
    activeDot: "border-teal bg-teal",
    ctaBg: "bg-ink-strong hover:bg-teal-deep",
    progressBar: "bg-teal",
    stepBadge: "bg-teal/12 text-teal-deep",
  },
  periwinkle: {
    eyebrow: "text-periwinkle",
    pillBg: "bg-periwinkle/12",
    pillText: "text-periwinkle",
    borderAccent: "border-periwinkle",
    softBg: "bg-periwinkle/8",
    activeOption: "border-periwinkle bg-periwinkle/8",
    activeDot: "border-periwinkle bg-periwinkle",
    ctaBg: "bg-ink-strong hover:bg-periwinkle",
    progressBar: "bg-periwinkle",
    stepBadge: "bg-periwinkle/12 text-periwinkle",
  },
  purple: {
    eyebrow: "text-purple",
    pillBg: "bg-lavender-tint",
    pillText: "text-purple",
    borderAccent: "border-purple",
    softBg: "bg-lavender-tint",
    activeOption: "border-purple bg-lavender-tint",
    activeDot: "border-purple bg-purple",
    ctaBg: "bg-ink-strong hover:bg-purple",
    progressBar: "bg-purple",
    stepBadge: "bg-lavender-tint text-purple",
  },
};
