declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"reviews": {
"best-air-fryer-toaster-oven-combos-2026.md": {
	id: "best-air-fryer-toaster-oven-combos-2026.md";
  slug: "best-air-fryer-toaster-oven-combos-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-air-purifiers-2026.md": {
	id: "best-air-purifiers-2026.md";
  slug: "best-air-purifiers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-blenders-2026.md": {
	id: "best-blenders-2026.md";
  slug: "best-blenders-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-carving-knife-and-fork-2026.md": {
	id: "best-carving-knife-and-fork-2026.md";
  slug: "best-carving-knife-and-fork-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-coffee-makers-2026.md": {
	id: "best-coffee-makers-2026.md";
  slug: "best-coffee-makers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-coffee-makers-with-grinder-2026.md": {
	id: "best-coffee-makers-with-grinder-2026.md";
  slug: "best-coffee-makers-with-grinder-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-cold-brew-coffee-makers-2026.md": {
	id: "best-cold-brew-coffee-makers-2026.md";
  slug: "best-cold-brew-coffee-makers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-drip-coffee-makers-2026.md": {
	id: "best-drip-coffee-makers-2026.md";
  slug: "best-drip-coffee-makers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-electric-kettles-2026.md": {
	id: "best-electric-kettles-2026.md";
  slug: "best-electric-kettles-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-gaming-chairs-2026.md": {
	id: "best-gaming-chairs-2026.md";
  slug: "best-gaming-chairs-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-gaming-chairs-for-heavy-people-2026.md": {
	id: "best-gaming-chairs-for-heavy-people-2026.md";
  slug: "best-gaming-chairs-for-heavy-people-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-housewarming-gifts-2026.md": {
	id: "best-housewarming-gifts-2026.md";
  slug: "best-housewarming-gifts-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-humidifiers-2026.md": {
	id: "best-humidifiers-2026.md";
  slug: "best-humidifiers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-keurig-coffee-makers-2026.md": {
	id: "best-keurig-coffee-makers-2026.md";
  slug: "best-keurig-coffee-makers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-mechanical-keyboards-2026.md": {
	id: "best-mechanical-keyboards-2026.md";
  slug: "best-mechanical-keyboards-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-portable-induction-cooktops-2026.md": {
	id: "best-portable-induction-cooktops-2026.md";
  slug: "best-portable-induction-cooktops-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-pour-over-coffee-makers-2026.md": {
	id: "best-pour-over-coffee-makers-2026.md";
  slug: "best-pour-over-coffee-makers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-robot-vacuums-2026.md": {
	id: "best-robot-vacuums-2026.md";
  slug: "best-robot-vacuums-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-shark-vacuums-2026.md": {
	id: "best-shark-vacuums-2026.md";
  slug: "best-shark-vacuums-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-single-serve-coffee-makers-2026.md": {
	id: "best-single-serve-coffee-makers-2026.md";
  slug: "best-single-serve-coffee-makers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-slow-cookers-2026.md": {
	id: "best-slow-cookers-2026.md";
  slug: "best-slow-cookers-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-space-heaters-2026.md": {
	id: "best-space-heaters-2026.md";
  slug: "best-space-heaters-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-standing-desks-2026.md": {
	id: "best-standing-desks-2026.md";
  slug: "best-standing-desks-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-steak-knife-set-2026.md": {
	id: "best-steak-knife-set-2026.md";
  slug: "best-steak-knife-set-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"best-tcl-tablets-2026.md": {
	id: "best-tcl-tablets-2026.md";
  slug: "best-tcl-tablets-2026";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"chef-iq-sense-1-probe-review.md": {
	id: "chef-iq-sense-1-probe-review.md";
  slug: "chef-iq-sense-1-probe-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"chef-iq-sense-2-probe-review.md": {
	id: "chef-iq-sense-2-probe-review.md";
  slug: "chef-iq-sense-2-probe-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"chef-iq-sense-4-probe-review.md": {
	id: "chef-iq-sense-4-probe-review.md";
  slug: "chef-iq-sense-4-probe-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"cymula-sherpa-mattress-topper-full-review.md": {
	id: "cymula-sherpa-mattress-topper-full-review.md";
  slug: "cymula-sherpa-mattress-topper-full-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"cymula-sherpa-mattress-topper-queen-review.md": {
	id: "cymula-sherpa-mattress-topper-queen-review.md";
  slug: "cymula-sherpa-mattress-topper-queen-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"dr-matthew-cortisol-support-women-review.md": {
	id: "dr-matthew-cortisol-support-women-review.md";
  slug: "dr-matthew-cortisol-support-women-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"dr-matthew-magnesium-sleep-powder-review.md": {
	id: "dr-matthew-magnesium-sleep-powder-review.md";
  slug: "dr-matthew-magnesium-sleep-powder-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"dr-matthew-prebiotics-probiotics-review.md": {
	id: "dr-matthew-prebiotics-probiotics-review.md";
  slug: "dr-matthew-prebiotics-probiotics-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"dreo-360-space-heater-review.md": {
	id: "dreo-360-space-heater-review.md";
  slug: "dreo-360-space-heater-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"dreo-baristamaker-nano-milk-frother-review.md": {
	id: "dreo-baristamaker-nano-milk-frother-review.md";
  slug: "dreo-baristamaker-nano-milk-frother-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"dreo-hm311-humidifier-review.md": {
	id: "dreo-hm311-humidifier-review.md";
  slug: "dreo-hm311-humidifier-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"goldenmate-1000va-ups-review.md": {
	id: "goldenmate-1000va-ups-review.md";
  slug: "goldenmate-1000va-ups-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"goldenmate-1500va-wall-mount-ups-review.md": {
	id: "goldenmate-1500va-wall-mount-ups-review.md";
  slug: "goldenmate-1500va-wall-mount-ups-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"grownsy-baby-food-maker-review.md": {
	id: "grownsy-baby-food-maker-review.md";
  slug: "grownsy-baby-food-maker-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"grownsy-easeclean-bottle-washer-review.md": {
	id: "grownsy-easeclean-bottle-washer-review.md";
  slug: "grownsy-easeclean-bottle-washer-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"grownsy-easeclean-pro-bottle-washer-review.md": {
	id: "grownsy-easeclean-pro-bottle-washer-review.md";
  slug: "grownsy-easeclean-pro-bottle-washer-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"manspot-groin-body-hair-trimmer-review.md": {
	id: "manspot-groin-body-hair-trimmer-review.md";
  slug: "manspot-groin-body-hair-trimmer-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"merach-q1s-rowing-machine-review.md": {
	id: "merach-q1s-rowing-machine-review.md";
  slug: "merach-q1s-rowing-machine-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"merach-under-desk-elliptical-review.md": {
	id: "merach-under-desk-elliptical-review.md";
  slug: "merach-under-desk-elliptical-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"miko-shiatsu-foot-massager-air-compression-review.md": {
	id: "miko-shiatsu-foot-massager-air-compression-review.md";
  slug: "miko-shiatsu-foot-massager-air-compression-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"miko-shiatsu-foot-massager-deep-kneading-review.md": {
	id: "miko-shiatsu-foot-massager-deep-kneading-review.md";
  slug: "miko-shiatsu-foot-massager-deep-kneading-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"organics-ocean-better-black-seed-oil-review.md": {
	id: "organics-ocean-better-black-seed-oil-review.md";
  slug: "organics-ocean-better-black-seed-oil-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"organics-ocean-better-d3-k2-review.md": {
	id: "organics-ocean-better-d3-k2-review.md";
  slug: "organics-ocean-better-d3-k2-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"resilia-aged-garlic-softgels-review.md": {
	id: "resilia-aged-garlic-softgels-review.md";
  slug: "resilia-aged-garlic-softgels-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"resilia-ceylon-cinnamon-review.md": {
	id: "resilia-ceylon-cinnamon-review.md";
  slug: "resilia-ceylon-cinnamon-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"resilia-oil-of-oregano-softgels-review.md": {
	id: "resilia-oil-of-oregano-softgels-review.md";
  slug: "resilia-oil-of-oregano-softgels-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"seed-ds-01-30-day-jar-review.md": {
	id: "seed-ds-01-30-day-jar-review.md";
  slug: "seed-ds-01-30-day-jar-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"seed-ds-01-30-day-refill-review.md": {
	id: "seed-ds-01-30-day-refill-review.md";
  slug: "seed-ds-01-30-day-refill-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"seed-ds-01-60-day-refill-review.md": {
	id: "seed-ds-01-60-day-refill-review.md";
  slug: "seed-ds-01-60-day-refill-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"shark-flexstyle-hd430-review.md": {
	id: "shark-flexstyle-hd430-review.md";
  slug: "shark-flexstyle-hd430-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"shokz-openfit-pro-review.md": {
	id: "shokz-openfit-pro-review.md";
  slug: "shokz-openfit-pro-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"shokz-openrun-mini-review.md": {
	id: "shokz-openrun-mini-review.md";
  slug: "shokz-openrun-mini-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"shokz-openrun-pro-review.md": {
	id: "shokz-openrun-pro-review.md";
  slug: "shokz-openrun-pro-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"suri-core-sonic-electric-toothbrush-review.md": {
	id: "suri-core-sonic-electric-toothbrush-review.md";
  slug: "suri-core-sonic-electric-toothbrush-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"suri-pro-sonic-electric-toothbrush-review.md": {
	id: "suri-pro-sonic-electric-toothbrush-review.md";
  slug: "suri-pro-sonic-electric-toothbrush-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"tcl-nxtpaper-14-review.md": {
	id: "tcl-nxtpaper-14-review.md";
  slug: "tcl-nxtpaper-14-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"tcl-tab-10-gen-4-review.md": {
	id: "tcl-tab-10-gen-4-review.md";
  slug: "tcl-tab-10-gen-4-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"tcl-tab-a1-plus-review.md": {
	id: "tcl-tab-a1-plus-review.md";
  slug: "tcl-tab-a1-plus-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"tcl-tab-a1-review.md": {
	id: "tcl-tab-a1-review.md";
  slug: "tcl-tab-a1-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"timeline-mitopure-urolithin-a-gummies-review.md": {
	id: "timeline-mitopure-urolithin-a-gummies-review.md";
  slug: "timeline-mitopure-urolithin-a-gummies-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"timeline-mitopure-urolithin-a-softgels-review.md": {
	id: "timeline-mitopure-urolithin-a-softgels-review.md";
  slug: "timeline-mitopure-urolithin-a-softgels-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"tineco-floor-one-s6-master-review.md": {
	id: "tineco-floor-one-s6-master-review.md";
  slug: "tineco-floor-one-s6-master-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"tineco-floor-one-stretch-s6-review.md": {
	id: "tineco-floor-one-stretch-s6-review.md";
  slug: "tineco-floor-one-stretch-s6-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"trybello-hair-growth-shampoo-review.md": {
	id: "trybello-hair-growth-shampoo-review.md";
  slug: "trybello-hair-growth-shampoo-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"trybello-hair-helper-spray-review.md": {
	id: "trybello-hair-helper-spray-review.md";
  slug: "trybello-hair-helper-spray-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"ulike-air-10-deluxe-review.md": {
	id: "ulike-air-10-deluxe-review.md";
  slug: "ulike-air-10-deluxe-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"ulike-air-10-razor-bundle-review.md": {
	id: "ulike-air-10-razor-bundle-review.md";
  slug: "ulike-air-10-razor-bundle-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"ulike-air-10-review.md": {
	id: "ulike-air-10-review.md";
  slug: "ulike-air-10-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"ulike-reglow-lite-led-mask-review.md": {
	id: "ulike-reglow-lite-led-mask-review.md";
  slug: "ulike-reglow-lite-led-mask-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"vimerson-health-glucosamine-chondroitin-msm-review.md": {
	id: "vimerson-health-glucosamine-chondroitin-msm-review.md";
  slug: "vimerson-health-glucosamine-chondroitin-msm-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"vimerson-health-multivitamin-for-men-review.md": {
	id: "vimerson-health-multivitamin-for-men-review.md";
  slug: "vimerson-health-multivitamin-for-men-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"wolfbox-g840s-mirror-dash-cam-review.md": {
	id: "wolfbox-g840s-mirror-dash-cam-review.md";
  slug: "wolfbox-g840s-mirror-dash-cam-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"wolfbox-mf200-air-duster-review.md": {
	id: "wolfbox-mf200-air-duster-review.md";
  slug: "wolfbox-mf200-air-duster-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
"wolfbox-mv24a-jump-starter-review.md": {
	id: "wolfbox-mv24a-jump-starter-review.md";
  slug: "wolfbox-mv24a-jump-starter-review";
  body: string;
  collection: "reviews";
  data: InferEntrySchema<"reviews">
} & { render(): Render[".md"] };
};

	};

	type DataEntryMap = {
		
	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("./../../src/content/config.js");
}
