/**
 * One place for everything that changes when the site moves or the channel grows.
 * Imported by astro.config.mjs and by components, so keep it dependency-free.
 */

/**
 * No custom domain yet. Set this to whatever host you land on:
 *   Cloudflare Pages -> https://<project>.pages.dev
 *   GitHub Pages     -> https://<user>.github.io/towns_you_drive_past  (also set BASE below)
 * Canonical URLs, the sitemap, RSS and social cards all read from here.
 */
export const SITE_URL = 'https://townsyoudrivepast.pages.dev';

/**
 * Sub-path the site is served from. '/' for Cloudflare Pages or any root domain.
 * For a GitHub Pages *project* site use '/towns_you_drive_past/'.
 */
export const BASE = '/';

export const SITE = {
  name: 'Towns You Drive Past',
  tagline: 'Australian towns. Real stories.',
  motto: 'Slow down. Look closer. Discover what makes a place matter.',
  description:
    'Short documentaries about the small Australian towns most of us pass at a hundred kilometres an hour. Queensland to start with, then wherever the road goes.',
  author: 'Towns You Drive Past',
  locale: 'en_AU',
  lang: 'en-AU',
};

export const YOUTUBE = {
  handle: '@townsyoudrivepast',
  channelUrl: 'https://www.youtube.com/@townsyoudrivepast',
  subscribeUrl: 'https://www.youtube.com/@townsyoudrivepast?sub_confirmation=1',
};

/** The four pillars along the bottom of the brand sheet. */
export const PILLARS = [
  { icon: 'compass', label: 'Real places' },
  { icon: 'map', label: 'Local history' },
  { icon: 'people', label: 'Real people' },
  { icon: 'camera', label: 'Short documentaries' },
];

export const NAV = [
  { href: '/towns/', label: 'The towns' },
  { href: '/about/', label: 'About' },
  { href: YOUTUBE.channelUrl, label: 'YouTube', external: true },
];
