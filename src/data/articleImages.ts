// slug -> image directory under public/images/reviews/.
// The mapping is explicit because it cannot be derived from the slug
//
// Every directory ships lead.jpg (1600x900 lossless composite used for cards,
// article lead image and preloads) and hero.jpg (the original OG master).

export const ARTICLE_TO_IMAGE_DIR: Record<string, string> = {
  // Original 9
  // Coffee makers (7)
  // Gaming chairs (2 — main + heavy-people variant; other 5 variants removed as duplicates)
  // Other (3)
  // Shark (2)
  'shark-flexstyle-hd430-review': 'shark-flexstyle',
  // TCL tablets (4)
  'tcl-tab-a1-plus-review': 'tcl-tab-a1-plus',
  'tcl-tab-a1-review': 'tcl-tab-a1',
  'tcl-tab-10-gen-4-review': 'tcl-tab-10-gen-4',
  'tcl-nxtpaper-14-review': 'tcl-nxtpaper-14',
  // Ulike (4)
  'ulike-air-10-review': 'ulike-air-10',
  'ulike-air-10-razor-bundle-review': 'ulike-air-10-razor-bundle',
  'ulike-air-10-deluxe-review': 'ulike-air-10-deluxe',
  'ulike-reglow-lite-led-mask-review': 'ulike-reglow-lite-led-mask',
  // GROWNSY (3)
  'grownsy-easeclean-bottle-washer-review': 'grownsy-easeclean-bottle-washer',
  'grownsy-easeclean-pro-bottle-washer-review': 'grownsy-easeclean-pro-bottle-washer',
  'grownsy-baby-food-maker-review': 'grownsy-baby-food-maker',
  // Resilia supplements (3)
  'resilia-oil-of-oregano-softgels-review': 'resilia-oil-of-oregano-softgels',
  'resilia-ceylon-cinnamon-review': 'resilia-ceylon-cinnamon',
  'resilia-aged-garlic-softgels-review': 'resilia-aged-garlic-softgels',
  // Seed DS-01 Daily Synbiotic (3 — jar starter + two refill formats)
  'seed-ds-01-30-day-jar-review': 'seed-ds-01-30-day-jar',
  'seed-ds-01-60-day-refill-review': 'seed-ds-01-60-day-refill',
  'seed-ds-01-30-day-refill-review': 'seed-ds-01-30-day-refill',
  // MERACH (2 — MR-E32 under-desk elliptical + Q1S magnetic rowing machine)
  'merach-under-desk-elliptical-review': 'merach-under-desk-elliptical',
  'merach-q1s-rowing-machine-review': 'merach-q1s-rowing-machine',
  // GOLDENMATE UPS (2 — tower 1000VA/800W + wall-mount 1500VA/1000W)
  'goldenmate-1000va-ups-review': 'goldenmate-1000va-ups',
  'goldenmate-1500va-wall-mount-ups-review': 'goldenmate-1500va-wall-mount-ups',
  // Timeline Mitopure Urolithin A (2 — softgel pouch + gummy pouch)
  'timeline-mitopure-urolithin-a-softgels-review': 'timeline-mitopure-softgels',
  'timeline-mitopure-urolithin-a-gummies-review': 'timeline-mitopure-gummies',
  // CYMULA sherpa mattress topper (2 — Queen 60x80 + Full 54x75)
  'cymula-sherpa-mattress-topper-queen-review': 'cymula-sherpa-mattress-topper-queen',
  'cymula-sherpa-mattress-topper-full-review': 'cymula-sherpa-mattress-topper-full',
  // WOLFBOX car kit (3 — G840S mirror dash cam + MV24A jump starter + MF200 air duster)
  'wolfbox-g840s-mirror-dash-cam-review': 'wolfbox-g840s-mirror-dash-cam',
  'wolfbox-mv24a-jump-starter-review': 'wolfbox-mv24a-jump-starter',
  'wolfbox-mf200-air-duster-review': 'wolfbox-mf200-air-duster',
  // SHOKZ open-ear audio (3 — OpenRun Mini + OpenRun Pro + OpenFit Pro)
  'shokz-openrun-mini-review': 'shokz-openrun-mini',
  'shokz-openrun-pro-review': 'shokz-openrun-pro',
  'shokz-openfit-pro-review': 'shokz-openfit-pro',
  // CHEF iQ Sense wireless thermometer (3 — 1 / 2 / 4 probes)
  'chef-iq-sense-1-probe-review': 'chef-iq-sense-1-probe',
  'chef-iq-sense-2-probe-review': 'chef-iq-sense-2-probe',
  'chef-iq-sense-4-probe-review': 'chef-iq-sense-4-probe',
  // CHEF iQ smart pressure cooker (Dec 2026)
  'chef-iq-smart-pressure-cooker-review': 'chef-iq-smart-pressure-cooker-review',
  'anona-pano-4k-indoor-camera-review': 'anona-pano-4k-indoor-camera-review',
  // REVO (2 — Smart Cup + Genie facial massager)
  'revo-original-4-in-1-smart-cup-review': 'revo-original-4-in-1-smart-cup-review',
  'revo-genie-facial-massager-review': 'revo-genie-facial-massager-review',
  // Tineco wet-dry vacuums (2 — Stretch S6 + S6 Master)
  'tineco-floor-one-stretch-s6-review': 'tineco-stretch-s6',
  'tineco-floor-one-s6-master-review': 'tineco-s6-master',
  // Organics Ocean supplements (2 — D3+K2 + black seed oil)
  'organics-ocean-better-d3-k2-review': 'organics-ocean-better-d3-k2',
  'organics-ocean-better-black-seed-oil-review': 'organics-ocean-better-black-seed-oil',
  // Dr. Matthew supplements (3 — probiotics + magnesium sleep + cortisol)
  'dr-matthew-prebiotics-probiotics-review': 'dr-matthew-prebiotics-probiotics',
  'dr-matthew-magnesium-sleep-powder-review': 'dr-matthew-magnesium-sleep-powder',
  'dr-matthew-cortisol-support-women-review': 'dr-matthew-cortisol-support-women',
  // Gifts section — the housewarming guide reuses product imagery inline
  'best-housewarming-gifts-2026': 'housewarming-gifts',
  // SURI toothbrushes (2 — Pro + Core)
  'suri-pro-sonic-electric-toothbrush-review': 'suri-pro-toothbrush',
  'suri-core-sonic-electric-toothbrush-review': 'suri-core-toothbrush',
  // DREO home comfort (3 — humidifier / milk frother / heater)
  'dreo-hm311-humidifier-review': 'dreo-hm311-humidifier-review',
  'dreo-baristamaker-nano-milk-frother-review': 'dreo-baristamaker-nano-milk-frother-review',
  'dreo-360-space-heater-review': 'dreo-360-space-heater-review',
  // Trybello hair care (2 — spray + shampoo)
  'trybello-hair-helper-spray-review': 'trybello-hair-helper-spray-review',
  'trybello-hair-growth-shampoo-review': 'trybello-hair-growth-shampoo-review',
  // MANSPOT body trimmer (1 combined piece covering both colourways)
  'manspot-groin-body-hair-trimmer-review': 'manspot-groin-body-hair-trimmer-review',
  // MIKO foot massagers (2 — air compression + deep kneading)
  'miko-shiatsu-foot-massager-air-compression-review': 'miko-shiatsu-foot-massager-air-compression-review',
  'miko-shiatsu-foot-massager-deep-kneading-review': 'miko-shiatsu-foot-massager-deep-kneading-review',
  // Vimerson Health (2 — glucosamine + men's multivitamin)
  'vimerson-health-glucosamine-chondroitin-msm-review': 'vimerson-health-glucosamine-chondroitin-msm-review',
  'vimerson-health-multivitamin-for-men-review': 'vimerson-health-multivitamin-for-men-review',
  // Dupray steam cleaners (2 — Neat and Neat Plus, each covering the Essential Pack and the storage-bag bundle)
  'dupray-neat-steam-cleaner-review': 'dupray-neat-steam-cleaner-review',
  'dupray-neat-plus-steam-cleaner-review': 'dupray-neat-plus-steam-cleaner-review',
  // ALL4JIG rotating puzzle boards (2 — 1500-piece Medium and 2000-piece Large)
  'all4jig-1500-piece-rotating-puzzle-board-review': 'all4jig-1500-piece-rotating-puzzle-board-review',
  'all4jig-2000-piece-rotating-puzzle-board-review': 'all4jig-2000-piece-rotating-puzzle-board-review',
  // MARS MEN testosterone booster (1 combined piece covering both packagings)
  'mars-men-testosterone-booster-review': 'mars-men-testosterone-booster-review',
  // Trtl Pillow travel neck pillow (1 link — Black)
  'trtl-pillow-review': 'trtl-pillow-review',
};

/** Lead image (1600x900 composite) for an article, or null when unmapped. */
export function getLeadImage(slug: string): string | null {
  const dir = ARTICLE_TO_IMAGE_DIR[slug];
  return dir ? `/images/reviews/${dir}/lead.jpg` : null;
}
