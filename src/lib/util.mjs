import { BASE } from '../site.config.mjs';

/** Placeholder marker used in town frontmatter before the real ID is known. */
export const VIDEO_TODO = 'TODO';

export const hasVideo = (id) => Boolean(id) && id !== VIDEO_TODO && id.length > 6;

/** "1:57" -> 117, "1:02:03" -> 3723 */
export function timeToSeconds(time) {
  const parts = String(time).split(':').map(Number);
  if (parts.some(Number.isNaN)) return 0;
  return parts.reduce((total, part) => total * 60 + part, 0);
}

/** 231 -> "3:51" */
export function secondsToTime(total) {
  const m = Math.floor(total / 60);
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}

/** ISO 8601 duration for schema.org VideoObject. */
export function isoDuration(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `PT${m}M${s}S`;
}

export const watchUrl = (id, start) =>
  `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ''}`;

export const embedUrl = (id) => `https://www.youtube-nocookie.com/embed/${id}`;

/** maxres isn't generated for every upload; components fall back to hqdefault. */
export const thumbUrl = (id, quality = 'maxresdefault') =>
  `https://i.ytimg.com/vi/${id}/${quality}.jpg`;

/**
 * -25.6247, 151.6117 -> "25.6247° S, 151.6117° E"
 * @param {number} lat
 * @param {number} lng
 */
export function formatCoords(lat, lng) {
  const ns = lat < 0 ? 'S' : 'N';
  const ew = lng < 0 ? 'W' : 'E';
  return `${Math.abs(lat).toFixed(4)}° ${ns}, ${Math.abs(lng).toFixed(4)}° ${ew}`;
}

/**
 * @param {Date | string | number} date
 * @param {Intl.DateTimeFormatOptions} [opts]
 */
export function formatDate(date, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
  return new Intl.DateTimeFormat('en-AU', opts).format(new Date(date));
}

/** Join a site-relative path onto BASE without doubling slashes. */
export function url(path = '/') {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  const rest = path.startsWith('/') ? path : `/${path}`;
  return `${base}${rest}` || '/';
}
