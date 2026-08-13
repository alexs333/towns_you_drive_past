import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * One markdown file per town, in src/content/towns/.
 * The filename becomes the URL: gayndah.md -> /towns/gayndah/
 *
 * Frontmatter is the structured stuff (video, facts, chapters, stops, sources) so
 * it can drive the page layout and the schema.org markup. The markdown body is the
 * actual write-up — that's what earns search traffic, so give it real words.
 */
const towns = defineCollection({
  loader: glob({ base: './src/content/towns', pattern: '**/*.md' }),
  schema: z.object({
    town: z.string(),
    state: z.string().default('Queensland'),
    /** Local region, e.g. "Wide Bay", "North Burnett". Shown as the eyebrow. */
    region: z.string().optional(),
    /** Short hook under the town name. Keep it under ~60 characters. */
    tagline: z.string(),
    /** Meta description and card blurb. Aim for 140-160 characters. */
    summary: z.string(),

    video: z.object({
      /** The 11-character YouTube ID. Leave as TODO and the page links out instead. */
      id: z.string(),
      title: z.string(),
      published: z.coerce.date(),
      /** Runtime in seconds. Used for the VideoObject duration. */
      durationSeconds: z.number().int().positive().optional(),
    }),

    location: z.object({
      lat: z.number(),
      lng: z.number(),
      /** The road people are on when they miss it, e.g. "Bruce Highway". */
      highway: z.string().optional(),
      /** How far off it, in plain words, e.g. "3 hours north of Brisbane". */
      turnoff: z.string().optional(),
    }),

    /** The strip of hard numbers under the hero. 3-5 works best. */
    facts: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .default([]),

    /** Video chapters. `time` is "m:ss" or "h:mm:ss" — seeking is derived from it. */
    chapters: z
      .array(z.object({ time: z.string(), label: z.string() }))
      .default([]),

    /** What we visited: the practical, linkable part of the page. */
    stops: z
      .array(
        z.object({
          name: z.string(),
          /** Street or locality. */
          where: z.string().optional(),
          note: z.string(),
          url: z.string().url().optional(),
        })
      )
      .default([]),

    sources: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .default([]),

    credits: z.string().optional(),

    /**
     * Optional hero still. Drop the file in public/towns/ and reference it as
     * "/towns/gayndah-main-street.jpg". Without one the hero falls back to the
     * brand gradient and silhouettes.
     */
    hero: z.object({ src: z.string(), alt: z.string() }).optional(),

    draft: z.boolean().default(false),
  }),
});

export const collections = { towns };
