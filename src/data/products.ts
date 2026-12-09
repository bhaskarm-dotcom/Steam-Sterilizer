/**
 * Product catalogue — names, slugs and summaries copied from the live site
 * (https://www.steamsterilizer.in). Product names keep the live spelling because
 * they double as existing URLs. Summaries are the first descriptive line of each
 * live product page; nothing here is invented.
 *
 * `category` is a NEW presentational grouping proposed for the homepage filter.
 * It does not exist on the live site and is pending human approval.
 */

export type ProductCategory =
  | "sterilization"
  | "mixing"
  | "drying"
  | "processing";

export interface Product {
  slug: string;
  name: string;
  /** Path relative to /public. `null` when the live page has no photograph. */
  image: string | null;
  summary: string | null;
  category: ProductCategory;
  /** Live page shows "Coming Soon" */
  comingSoon?: boolean;
}

export const productCategories: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "All Machinery" },
  { id: "sterilization", label: "Sterilization & Fumigation" },
  { id: "mixing", label: "Mixing & Pumping" },
  { id: "drying", label: "Drying" },
  { id: "processing", label: "Processing & Handling" },
];

export const products: Product[] = [
  {
    slug: "semi-continues-steam-sterllizer",
    name: "Semi Continues Steam Sterllizer",
    image: "/images/products/semi-continuous-steam-sterilizer.webp",
    summary: "For spices, Herbs, Ingredients, seeds, plants. Semi Continuous Process.",
    category: "sterilization",
  },
  {
    slug: "batch-steam-sterilizer-2",
    name: "Batch Steam Sterilizer",
    image: "/images/products/batch-steam-sterilizer-operator.webp",
    summary: "Value Addition in Food Product by Natural Treatment (Steam & Water Natural Source).",
    category: "sterilization",
  },
  {
    slug: "continuous-steam-sterilizer-with-dryer",
    name: "Continuous Steam Sterilizer With Dryer",
    image: "/images/products/continuous-steam-sterilizer-2.webp",
    summary: "For Sterilization of Spices, Herbs, Seeds etc.",
    category: "sterilization",
  },
  {
    slug: "retort-steam-sterilizer",
    name: "Retort Steam Sterilizer",
    image: "/images/products/retort-steam-sterilizer-large.webp",
    summary:
      "Retort Steam Sterilizer Stainless Steel Auto Clave is suitable to sterilize packed prepared food products.",
    category: "sterilization",
  },
  {
    slug: "eto-sterilizer",
    name: "ETO Sterilizer",
    image: "/images/products/eto.webp",
    summary: "To reduce microbiological load; and increase life span of material.",
    category: "sterilization",
  },
  {
    slug: "mbr-fumigation-machine",
    name: "MBR Fumigation Machine",
    image: "/images/products/mbr.webp",
    summary: "Useful in fumigation of seeds, spices, herbs, food grains etc.",
    category: "sterilization",
  },
  {
    slug: "mass-ribben-paddle-blender",
    name: "Mass Ribben Paddle Blender",
    image: "/images/products/ribbon-paddle-blender.webp",
    summary: "Suitable to mix powder – powder, powder – liquid.",
    category: "mixing",
  },
  {
    slug: "cone-mixuture",
    name: "Cone Mixuture",
    image: "/images/products/cone-mixture.webp",
    summary: "Suitable to mix powder – powder ; powder- liquid ; powder – solid particles.",
    category: "mixing",
  },
  {
    slug: "s-s-liquid-mixing",
    name: "S. S. Liquid Mixing",
    image: "/images/products/s-s_liquid_mixing.webp",
    summary: "Capacity: 500 Ltrs. to 2,000 Ltrs. · M.O.C.: S. S. 316Q.",
    category: "mixing",
  },
  {
    slug: "s-s-centrifugal-pump",
    name: "S. S. Centrifugal Pump",
    image: "/images/products/s-s_configural_pump.webp",
    summary:
      "It is made from Food grade S.S. Sheets used in Dairy Industry, Pharmaceuticals Industry.",
    category: "mixing",
  },
  {
    slug: "vacuum-dryer",
    name: "Vacuum dryer",
    image: "/images/products/vaccum-dryer-1.webp",
    summary: "Drying under vacuum condition to avoid oxidation.",
    category: "drying",
  },
  {
    slug: "continuous-conveyor-dryer",
    name: "Continuous Conveyor Dryer",
    image: "/images/products/conveyor-dryer.webp",
    summary: "Suitable to dry wet material loaded on Tray Conveyor.",
    category: "drying",
  },
  {
    slug: "tray-dryer",
    name: "Tray dryer",
    image: null,
    summary: null,
    category: "drying",
    comingSoon: true,
  },
  {
    slug: "continues-rotary-dryer",
    name: "Continues Rotary Dryer",
    image: "/images/products/rotary-dryer.webp",
    summary: "Economical process. Continuous Process. Heating Direct or Indirect.",
    category: "drying",
  },
  {
    slug: "bottle-pouch-filling-machine",
    name: "Bottle Pouch filling machine",
    image: "/images/products/bottle_pouch.webp",
    summary: "Pneumatically operated cylinder type with photo sensing device.",
    category: "processing",
  },
  {
    slug: "fruits-vegetable-cutting-machine",
    name: "Fruits & vegetable Cutting machine",
    image: null,
    summary: null,
    category: "processing",
    comingSoon: true,
  },
  {
    slug: "chatni-cooking-kettle",
    name: "Chatni Cooking Kettle",
    image: "/images/products/chatni-cooking.webp",
    summary: "Capacity: 200 ltr. to 1,000 ltr. · MOC: S.S. 316 q.",
    category: "processing",
  },
  {
    slug: "pineapple-skin-remover",
    name: "Pineapple Skin Remover",
    image: "/images/products/pineaple-skin-remover.webp",
    summary: "Production: About 80 Pcs. Per Hour (depends on operator skills).",
    category: "processing",
  },
  {
    slug: "cont-fruit-veg-washer",
    name: "Cont.Fruit & Veg.Washer",
    image: "/images/products/cont-fruit-vegetable-washer-1.webp",
    summary: "Preparation table, feed conveyor, wash bath and S.S. 316 hygiene pump.",
    category: "processing",
  },
  {
    slug: "materials-packing-conveyers",
    name: "Materials & packing conveyers",
    image: "/images/products/material_converyours_packag.webp",
    summary: "Belt Conveyor suitable to convey material / for packaging line.",
    category: "processing",
  },
  {
    slug: "walk-in-cold-room",
    name: "Walk in Cold room",
    image: "/images/products/cold_room.webp",
    summary: "Cold room size: From 200 CFT to 2200 CFT.",
    category: "processing",
  },
];

/** Order of the product dropdown on the live site (header menu). */
export const productMenuOrder = [
  "semi-continues-steam-sterllizer",
  "batch-steam-sterilizer-2",
  "continuous-steam-sterilizer-with-dryer",
  "retort-steam-sterilizer",
  "eto-sterilizer",
  "mbr-fumigation-machine",
  "mass-ribben-paddle-blender",
  "cone-mixuture",
  "s-s-liquid-mixing",
  "s-s-centrifugal-pump",
  "vacuum-dryer",
  "continuous-conveyor-dryer",
  "tray-dryer",
  "bottle-pouch-filling-machine",
  "fruits-vegetable-cutting-machine",
  "chatni-cooking-kettle",
  "pineapple-skin-remover",
  "cont-fruit-veg-washer",
  "materials-packing-conveyers",
  "walk-in-cold-room",
  "continues-rotary-dryer",
] as const;

export function productHref(slug: string) {
  return `/${slug}/`;
}

export function getProductsByCategory(category: ProductCategory | "all") {
  return category === "all" ? products : products.filter((p) => p.category === category);
}

export function getMenuProducts() {
  return productMenuOrder
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
}
