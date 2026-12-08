import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

import { env } from "@/config/env";

// worldstreet token names, so p-4 and p-card-sm conflict and text-14 is a size, not a color.
// kept inline because this file ships in the registry; npm run tokens:check fails if they drift from tokens/*.json
const SPACING_ROLES = ["control-x-sm", "control-x", "control-x-lg", "icon-gap", "stack-xs", "stack-sm", "stack-grid", "stack-md", "stack-lg", "stack-xl", "card-sm", "card", "section", "gutter"];
const TEXT_SIZES = ["12", "14", "16", "20", "24", "32", "40", "48", "60", "76"];
const RADIUS_ROLES = ["control", "panel", "card", "dialog", "pill"];
const SHADOW_ROLES = ["raised", "overlay", "modal"];
const OPACITY_ROLES = ["disabled", "dim"];
const DURATION_ROLES = ["fast", "standard", "slow", "considered", "spin", "pulse"];
const EASE_ROLES = ["standard", "exit", "in-out"];
const Z_ROLES = ["header", "floating", "overlay", "popover", "toast", "tooltip", "skip"];
const SIZE_NAMES = {"size":["control-xs","control-sm","control-md","control-lg","control-xl","icon-sm","icon-md","icon-lg","icon-xl","icon-2xl","glyph-xs","glyph-sm","avatar-xs","avatar-sm","avatar-md","avatar-lg","avatar-xl","avatar-2xl","indicator-xs","indicator-sm"],"h":["control-xs","control-sm","control-md","control-lg","control-xl","target","header"],"w":["sidebar","rail"],"min-w":["target"],"max-w":["sheet"]};

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: SPACING_ROLES,
      text: TEXT_SIZES,
      container: ["shell", "page", "reading", ...SIZE_NAMES["max-w"]],
      radius: RADIUS_ROLES,
      shadow: SHADOW_ROLES,
      ease: EASE_ROLES,
    },
    classGroups: {
      z: [{ z: Z_ROLES }],
      duration: [{ duration: DURATION_ROLES }],
      opacity: [{ opacity: OPACITY_ROLES }],
      size: [{ size: SIZE_NAMES.size }],
      h: [{ h: SIZE_NAMES.h }],
      "min-h": [{ "min-h": SIZE_NAMES.h }],
      w: [{ w: SIZE_NAMES.w }],
      "min-w": [{ "min-w": SIZE_NAMES["min-w"] }],
    },
  },
});

/**
 * Merge conditional class names and let later Tailwind utilities win, knowing the design system's token
 * names (from the @worldstreet foundation). `cn("px-2", condition && "px-4")` -> "px-4"
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Absolute URL against the configured site origin — needed for OG tags and
 * canonicals.
 *
 * The origin comes from the validated `env` rather than raw `process.env`: a
 * declared-but-empty NEXT_PUBLIC_SITE_URL is `""`, which `??` happily passes
 * through to `new URL()` as an invalid base and fails the production build.
 */
export function absoluteUrl(path = "/") {
  return new URL(path, env.NEXT_PUBLIC_SITE_URL).toString();
}

export function formatCurrency(amount: number, currency = "USD", locale = "en-US") {
  const targetLocale = currency === "NGN" ? "en-NG" : locale;
  return new Intl.NumberFormat(targetLocale, {
    style: "currency",
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatMultiCurrencyInline(
  amountsByCurrency?: Record<string, number>,
  fallbackCurrency = "NGN",
  fallbackSingleAmount = 0,
) {
  if (!amountsByCurrency) return formatCurrency(fallbackSingleAmount, fallbackCurrency);

  const entries = Object.entries(amountsByCurrency).filter(([_, amt]) => amt > 0);
  if (entries.length === 0)
    return formatCurrency(fallbackSingleAmount, fallbackCurrency);

  return entries.map(([cur, amt]) => formatCurrency(amt, cur)).join(" + ");
}

export function formatWithCommas(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === "" || Number.isNaN(value))
    return "";
  const numStr = value.toString().replace(/,/g, "");
  const parts = numStr.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return parts.join(".");
}

export function formatDate(
  date: Date | string | number,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  },
  locale = "en-US",
) {
  return new Intl.DateTimeFormat(locale, options).format(new Date(date));
}

/** "3–5 business days", "2 weeks" — a compact human range. */
export function formatRange(min: number, max: number, unit: string) {
  if (min === max) return `${min} ${unit}`;
  return `${min}–${max} ${unit}`;
}

export function truncate(value: string, length: number) {
  return value.length > length ? `${value.slice(0, length).trimEnd()}…` : value;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function initials(name: string, max = 2) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, max)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

/** Never resolves — pair with `Promise.race` for timeouts, or use in loading demos. */
export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** "3 hours ago", "2 days ago" — for activity columns. */
export function formatRelative(date: Date | string | number) {
  const diff = Date.now() - new Date(date).getTime();
  const abs = Math.abs(diff);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const sign = diff > 0 ? -1 : 1;
  if (abs < hour) return rtf.format(sign * Math.round(abs / minute), "minute");
  if (abs < day) return rtf.format(sign * Math.round(abs / hour), "hour");
  if (abs < 30 * day) return rtf.format(sign * Math.round(abs / day), "day");
  return formatDate(date, { day: "numeric", month: "short" });
}
