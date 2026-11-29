/**
 * Shared, client-safe menu-item constants and types.
 * Keep this file free of server-only imports so the form can use it too.
 */

export const CURRENCY_SYMBOL = "৳";

export const MENU_CATEGORIES = [
  "Pizza",
  "Sides",
  "Drinks",
  "Desserts",
  "Combos",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export const isMenuCategory = (value: unknown): value is MenuCategory =>
  typeof value === "string" &&
  (MENU_CATEGORIES as readonly string[]).includes(value);

export const MENU_STATUSES = ["pending", "active", "rejected"] as const;
export type MenuStatus = (typeof MENU_STATUSES)[number];

export const VENDOR_PLANS = ["free", "premium"] as const;
export type VendorPlan = (typeof VENDOR_PLANS)[number];

/** Free vendors can have this many live (pending or approved) items. */
export const FREE_PLAN_ITEM_LIMIT = 3;

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MENU_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  descriptionMin: 10,
  descriptionMax: 600,
  locationMin: 2,
  locationMax: 80,
  priceMax: 100_000,
  imageMaxBytes: 5 * 1024 * 1024,
} as const;

export const formatPrice = (value: number) =>
  `${CURRENCY_SYMBOL}${value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

export const formatFileSize = (bytes: number) =>
  `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

export type MenuFieldName =
  | "name"
  | "category"
  | "description"
  | "price"
  | "location"
  | "image";

export type PlanUsage = {
  plan: VendorPlan;
  /** Items that are pending approval or already active. */
  used: number;
  /** `null` means unlimited (premium). */
  limit: number | null;
  remaining: number | null;
};
