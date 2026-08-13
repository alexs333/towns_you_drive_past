import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../site.config.mjs';

export async function GET(context) {
  const towns = await getCollection('towns', ({ data }) => !data.draft);

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    trailingSlash: true,
    items: towns
      .sort((a, b) => b.data.video.published.getTime() - a.data.video.published.getTime())
      .map((town) => ({
        title: `${town.data.town}, ${town.data.state} — ${town.data.tagline}`,
        description: town.data.summary,
        pubDate: town.data.video.published,
        link: `/towns/${town.id}/`,
      })),
    customData: `<language>en-au</language>`,
  });
}
