import type { MetadataRoute } from 'next';
import { PUBLISHED_PAGES, SITE_URL } from '@/lib/seo';

const UPDATED_PATHS = new Set([
  "/",
  "/events",
  "/about/diet-system",
  "/diet-medicine/allinone",
  "/diet-medicine/rebound-prevention",
  "/events/fat-allkill-capsule",
  "/events/seasonal-immunity-kit",
  "/events/belly-fat-edema-capsule",
  "/events/power-tolerance-slim-hwan"
]);

const NOVEMBER_UPDATED_PATHS = new Set([
  '/',
  '/about/diet-system',
  '/diet-medicine/resistance-recovery',
  '/events',
  '/events/fat-allkill-capsule',
  '/custom-diet/visceral',
  '/custom-diet/edema',
  '/custom-diet/chronic-inflammation',
  '/custom-diet/pediatric',
  '/custom-diet/autonomic',
  '/custom-diet/qi-blood',
  '/custom-diet/hormone',
  '/custom-diet/middle-age',
  '/custom-diet/severe',
  '/custom-diet/postpartum',
]);

const NOVEMBER_13_UPDATED_PATHS = new Set([
  '/',
  '/diet-medicine/injection-maintenance',
  '/custom-diet/severe',
  '/events',
  '/events/real-collagen-bellacoll',
  '/events/skin-care-thread-package',
  '/events/allijin-thread-lifting',
  '/events/silk-neck-lifting',
]);

const RECENT_CONTENT_DATES = new Map([
  ['/', '2026-12-24'],
  ['/immunity-tonic/digestive', '2026-12-23'],
  ['/reservation', '2026-12-22'],
  ['/immunity-tonic/autonomic', '2026-12-07'],
  ['/events', '2026-12-03'],
  ['/events/sonbal-ttasumjeong', '2026-12-03'],
  ['/about/diet-system', '2026-12-14'],
]);

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLISHED_PAGES.map(({ path }) => ({
    url: new URL(path, SITE_URL).href,
    // Use the verified content revision date, never the build time.
    lastModified: RECENT_CONTENT_DATES.get(path) ?? (NOVEMBER_13_UPDATED_PATHS.has(path)
      ? '2026-11-13'
      : NOVEMBER_UPDATED_PATHS.has(path)
      ? '2026-11-05'
      : UPDATED_PATHS.has(path) ? '2026-10-30' : '2026-10-26'),
  }));
}
