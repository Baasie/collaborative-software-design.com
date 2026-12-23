import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

// Content is GENERATED from Notion by scripts/sync-notion.ts and written to
// src/content/<collection>/<slug>.md, never hand-edited. These schemas mirror
// the verified Notion data-source schemas; see docs/content-model.md.
//
// Two shapes, because Notion holds them two ways:
//
//   writing     one row each in the `Dear CoMo Content` database. ONE
//               collection, not one per section: it is one database, and
//               splitting it in the schema buys nothing except an empty
//               collection warning for as long as a section has no rows.
//               `section` carries the split, and because it is a field rather
//               than a directory, a row that changes Category is a file that
//               changes one line. Which the sync can see, and turn into a
//               redirect rather than a broken link.
//   trainings   a child page each of the `Workshops` page. No database, so no
//               properties: everything is read out of the body or derived from
//               the page's position.

const seo = {
  // Optional editorial overrides; the layout falls back to title / first
  // paragraph / featured image when these are empty.
  seoTitle: z.string().optional(),
  seoMetadescription: z.string().optional(),
};

// A Notion select is a picker, and adding an option to it is one click nobody
// thinks of as a code change. Holding `status` as a plain string rather than a
// z.enum keeps that click from failing `astro check`, which is the deploy's
// first step, and taking the whole site down over a label. The sync is the
// gate that decides what is published; the build is not.
//
// `section` is the exception, and deliberately so: it is not a label, it is an
// ADDRESS. A value outside this set has no page to be rendered at, so the
// build is the right place to refuse it. Two sections: the Dear CoMo column
// (letters at /dear-como/) and the articles (at /articles/). A Category the
// sync does not map is reported as needing a decision rather than being given
// an address nobody chose.
const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: ({ image }) =>
    z.object({
      /** Notion's `Question`. On a letter it is the reader's question, and a
       *  question rather than a headline because that is the form the column
       *  takes. On an article it is simply the headline. */
      title: z.string(),
      section: z.enum(['dear-como', 'articles']),
      status: z.string(), // Not started | In progress | Ready for Review | Scheduled | Published
      publishDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      /** Notion's `Authors`: the byline of an article, by name. Matched
       *  against `AUTHORS` in src/lib/seo.ts for the portrait and the bio, so
       *  who the authors are stays in one place. Empty on a letter, because
       *  CoMo signs those. */
      authors: z.array(z.string()).default([]),
      featuredImage: image().optional(),
      /** Notion's `Canonicle URL (optional)`. Set when a piece was published
       *  somewhere else first and that copy should keep the ranking. */
      canonical: z.string().url().optional(),
      focusKeyphrase: z.string().optional(),
      metaDescription: z.string().optional(),
      ...seo,
    }),
});

// Trainings: the workshops the site exists to sell. Generated from the child
// pages of the `Workshops` page in Notion, which is where they are written and
// kept. The training page used to be hand-maintained in WordPress with a
// single workshop on it, and moving it here is the point of this collection.
//
// `format` and `order` are the only two things a page needs that the body
// cannot say for itself: which heading it sat under in Notion ("2-day", "1 day
// or less"), and where in the list it belongs. Both are read off the Workshops
// page's own structure, so re-ordering the site is done by dragging in Notion.
const trainings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trainings' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** The group heading this training sits under. Optional so a workshop
       *  dragged out from under every heading still renders, ungrouped, rather
       *  than failing the build. */
      format: z.string().optional(),
      /** Position on the Workshops page, so the site lists them in Notion's
       *  order. */
      order: z.number().default(0),
      /** The opening pitch, lifted from the body's `Teaser` section by the sync
       *  so the card, the meta description and the page all say the same thing. */
      teaser: z.string().optional(),
      /** The Notion page's cover. Optional, and both of the two-column
       *  workshops now do without one: their pictures live in the page. When
       *  it is there the hero frames it on a white plate. */
      featuredImage: image().optional(),
      /** What a shared link shows. The cover if there is one, otherwise the
       *  first picture in the body, so a workshop that keeps its images inside
       *  the page still gets a card of its own. */
      cardImage: image().optional(),
      ...seo,
    }),
});

// The scheduled public runs of the workshops. JSON rather than markdown,
// because a run has no body: it is nine fields, and every page that shows one
// wants to sort and filter them. Written by `sync-notion.ts sessions` from the
// `Public trainings` database.
//
// Nothing here is required except the workshop and the start date, and that is
// deliberate. A run announced before the price is agreed should still show its
// dates; the sync alerts on a row missing the two fields that make it a run at
// all, and lets the rest through.
const sessions = defineCollection({
  loader: file('src/content/sessions.json', { parser: (text) => JSON.parse(text) }),
  schema: z.object({
    /** The workshop's slug, so a session finds its page without a second table.
     *  The sync derives it from the `Workshop` select with the same `kebab()`
     *  the trainings use, and alerts when it names no workshop that exists. */
    slug: z.string(),
    /** Notion's row title. Editorial shorthand ("Amsterdam, June 2026"), never
     *  shown: the site builds its own label out of the dates and the city. */
    name: z.string(),
    start: z.string(),
    /** Absent for a one-day run. */
    end: z.string().optional(),
    /** Absent for an online run. */
    city: z.string().optional(),
    delivery: z.string().optional(),
    language: z.string().optional(),
    price: z.number().optional(),
    tickets: z.string().url().optional(),
    /** `Announced`, `Open` or `Sold out`. Draft and Cancelled never get here. */
    status: z.string(),
  }),
});

export const collections = { writing, trainings, sessions };
