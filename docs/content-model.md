# The content model

Everything the site publishes comes from the **Collaborative software design**
teamspace in Notion. There are two shapes, and they are different because Notion
holds them differently.

## Writing. The Dear CoMo letters

**Database:** `Dear CoMo Content`
**Data source id:** `c21ccb43-5f0c-490c-8f81-f5f2794f5322`
**Collection:** `writing` → `src/content/writing/*.md`
**Addresses:** letters' index at `/faq/`, letters at `/dear-como/<slug>/`;
articles' index at `/articles/`, articles at `/articles/<slug>/`

| Notion property | Type | Front-matter key | Notes |
|---|---|---|---|
| `Question` | title | `title` | The reader's question. It is the page's h1, because that is the form the column takes. |
| `Category` | select | `section` | `Dear Como` → `dear-como`, `Article` → `articles`. **Decides the URL.** |
| `Slug` | text | *the filename* | And therefore the address. Required: a published row without one is reported, not guessed at. |
| `Status` | status | `status` | Only `Published` is live. `Scheduled` is finished and waiting for its Publish date; see [Scheduling](#scheduling). |
| `Publish date` | date | `publishDate` | Sorts the index. An undated row sorts last, never first. On a `Scheduled` row, also the day it goes live. |
| `Tags` | multi-select | `tags` | Normalised by `src/lib/tags.ts` on the way in. |
| `Authors` | multi-select | `authors` | An article's byline. Matched by name against `AUTHORS` in `src/lib/seo.ts` for the portrait and bio. Empty on a letter: CoMo signs those. |
| `Announced` | checkbox | *not read* | Ticked by the n8n social poller once a letter's or article's Buffer drafts exist. The site ignores it. Untick it to have the drafts made again. |
| `Featured Image` | file | `featuredImage` | Downloaded next to the entry and optimised at build time. |
| `Meta Description` | text | `metaDescription` | What the card and the search result say. |
| `Focus keyphrase` | text | `focusKeyphrase` | Editorial only; nothing branches on it. |
| `Canonicle URL (optional)` | url | `canonical` | For a piece published elsewhere first. |

### Scheduling

The statuses run **Not started → In progress → Ready for Review → Scheduled →
Published**, and only the last one is on the site.

`Scheduled` means finished and dated. Nothing here publishes it: the sync
treats it like any other unfinished row. The **Dear Como go-live** flow in n8n
runs at 07:00 Amsterdam time, and for every Scheduled row whose Publish date is
today or earlier it either:

- sets it to `Published` and sends `repository_dispatch` (`content-published`)
  to this repository, so the sync runs within minutes instead of waiting for a
  cron GitHub fires three to seven hours apart; or
- sets it back to `Ready for Review` and leaves a **comment on the Notion page**
  saying what is missing. A page needs a Slug, a Category the site has a
  section for, a Publish date and a Meta Description, and an article also needs
  Authors.

The Buffer drafts are not part of that flow. The **Dear Como social poller**
makes them for any Published row once its page is actually served, which is
why setting `Published` by hand still gets them too.

The option used to be called `Done`, and `Done` was live. That is why a
finished piece went out the hour it was ticked whatever date it carried. It was
renamed in December 2026, when no row was on it.

### Why the index and the letters are at different addresses

They just are. WordPress put the archive at `/faq/` and the posts under
`/dear-como/`, both addresses are live, and rule 2 does not care that the split
is odd. `INDEX_PATH` and `LETTER_PATH` in `src/lib/collections.ts` are the two
constants, named so nobody has to rediscover this.

### Why one collection and not one per section

Two collections looked like the obvious shape and was wrong twice over:

- while one section has nothing published, `getCollection()` on it warns on
  every single build, and a warning that is expected is a warning nobody reads;
- a row that changes `Category` changes **address**. With two collections that
  is one file deleted and another created, in two separate passes, and neither
  pass can see both halves. So the old address breaks silently. With one
  collection it is one file whose `section` line changed, and the run that
  changed it holds both the old section and the new one, so it emits the
  redirect. `data/sync-state.json` records each row's section for exactly
  that.

`section` is the one field in the whole schema held as a `z.enum` rather than a
string. Everything else is a label, and a label nobody has seen before should
become a new chip rather than a failed deploy. `section` is not a label. It is
an address, and a value with no page to render at is a bug in the sync's
mapping, never an editorial choice. A Category the sync does not map is
reported as needing a decision.

`letters()` and `articles()` in `src/lib/collections.ts` split the collection
for the two indexes; `writing()` is both, for the feed and for "Read next".
`hrefOf()` picks the address from the section, so a list that mixes the two
cannot send an article to `/dear-como/`.

### The article page

An article is not a long letter, and its page is not the letter template with a
new eyebrow. What it adds, and why, is at the head of
`src/pages/articles/[slug].astro`. In short: a standfirst (the Meta
Description), a byline with portraits and a reading time, contents built from
the body's own `##` headings (sticky beside the body from 1100px, folded above
it on a phone), the authors' bios at the foot, and "Read next" by shared tags
across letters and articles.

Two things in a body are repaired at build time rather than left to the writer,
because a deploy must never fail over somebody's writing:

- a **table** is wrapped so it scrolls by itself on a phone
  (`src/lib/rehype-table-scroll.mjs`);
- a **link to the book** pasted from a browser gets the affiliate parameters
  (`src/lib/rehype-book-link.mjs`).

## Trainings, child pages, not a database

**Parent page:** `Workshops`, id `2f8a485a-fafc-80c4-8f67-ec6163c1cc6c`
**Collection:** `trainings` → `src/content/trainings/*.md`
**Addresses:** `/training/` and `/training/<slug>/`

There are no properties to read, so everything is recovered from the page's own
structure:

| Front-matter key | Where it comes from |
|---|---|
| `title` | The child page's title. |
| *the filename* | `kebab()` of the title. |
| `format` | The nearest heading above it, "2-day", "1 day or less". |
| `order` | Its position on the Workshops page. **Dragging in Notion re-orders the site.** |
| `teaser` | The first paragraph of prose, looked for inside a `Teaser` section when the page has one and anywhere in the body when it does not. **Read, not moved.** It stays where the author wrote it and the page prints it there. |
| `featuredImage` | The Notion page's **cover**, if it has one. Only the hero plate uses it. |
| `cardImage` | The cover, or the **first picture in the body** when there is no cover. This is the social card, and nothing else reads it. |

### The shape a workshop page takes

Two of the five workshops are written to their full two-day length, and they
arrived at the same shape without being made to. Nothing enforces it. It is
worth copying, because each part of it is load-bearing:

```
## Teaser
    one paragraph of prose                 <- lifted out, becomes the lede
    two columns:  the pitch  |  a picture
---
## About the workshop
    two columns:  a picture  |  the text   (either way round)
---
## What you will learn
    two columns:  half the list | the other half
---
    one full-width picture, alone between two dividers      (optional)
---
two columns:  ## Before the workshop  |  ## Audience
---
## Agenda
    two columns:  ### Day 1  |  ### Day 2
```

Six rules make that work, and none of them is guessable from looking at the
page:

1. **The `Teaser` section is consumed, not printed.** Its first paragraph of
   prose becomes the hero lede and is *removed* from the body. Whatever else is
   in the section stays and opens the page. So the paragraph is the one to
   write for a card and a search result, and the columns under it are the ones
   to write for somebody who is already reading.
2. **A picture is the second column of the teaser, not the cover.** Both pages
   dropped their Notion cover for this. It reads better, it survives the phone
   breakpoint, and the sync still finds it for the social card. See below.
3. **A divider goes directly above every `##` that starts a section**, and
   directly above a column block that starts one without a heading of its own.
   Before the workshop and Audience are one section carrying two headings.
4. **A `##` is a navigation chip.** The row of them is built from the page's
   own h2s, including the ones inside columns. Five or six is what fits on one
   line at 1440px. A `###` is not a chip, which is why the days of the agenda
   are `###`.

   The row sits **at the foot of the opening section**, above the first
   divider, so it reads as the way in to what follows. In the hero it read as
   two beginnings: chips, and then more of the same pink band underneath them.
   A page with no dividers keeps them in the hero, because it has no foot to
   put them at. Because the body cannot be split, they are placed with flex
   `order` rather than by where they sit in the source, and nothing in the
   markup says so. A browser test measures it.
5. **Colour comes from position**, so the order of the sections is what picks
   the palette. Adding a divider recolours everything below it. This is the
   next section.
6. **A section can be a picture and nothing else.** One full-width photograph
   between two dividers gets its own band and its own colour, and is the one
   place the page stops asking to be read.

Reading it as a stranger: the hero makes a promise, the teaser columns say who
is talking and why, About says what the two days are, What you will learn is
the part people forward to whoever signs the invoice, Before the workshop and
Audience answer "is this me", and the Agenda answers "what will I actually
do". Which is roughly the order the questions arrive in.

### The body is Notion's

**The template does not edit the body.** It wraps it: a hero above it, coloured
bands behind it, a booking bar under it. What is between those is the blocks
somebody wrote, in the order and the shape they wrote them in.

That rule is here because breaking it cost four bugs in a row. The hero used
to print a lede, and to get one the converter cut the opening paragraph out of
the body:

- it was lifted and left behind, so the page said the same thing twice;
- it was taken out of a column, so the picture beside it stood next to nothing;
- the paragraph under the block was moved up to fill the hole, so the page
  stopped saying what the page in Notion said;
- and the shape a reader met had no relationship to the shape the author had
  arranged.

Each fix was reasonable on its own and the pile of them was not. A body the
template edits is a body nobody can predict from looking at Notion, which is
the one thing the authors have to be able to do.

So the hero has no lede. The opening paragraph is printed where it was
written, next to the picture it was written next to. `teaser` is still read
out of the body for the meta description and the card on `/training/`, and
reading is all it does.

**The one exception** is a heading whose whole text is `Teaser`. That is a
marker rather than content: it names the section for whoever is writing it,
and on the page it would be a heading to skip and a chip in the contents
pointing at it. Deleting it in Notion has the same effect.

If the hero ever needs a lede again, the sustainable way to give it one is a
field the author fills in, not a cut in the body. That means making Workshops
a database with a `Teaser` property, the way `Public trainings` already is.

### Dividers are seams

A **divider** in a workshop page is not decoration. The page draws a heavy rule
and starts the next section on a plate, which is what breaks a 7,000px page into
parts somebody can navigate. Put one directly above each heading that starts a
new section.

It has to be **immediately above a heading**. The page draws it with `hr + h2`,
so a divider above a paragraph renders nothing at all, and the sync reports that
as `divider-not-a-seam` rather than letting it disappear quietly. A blocking
test also holds every `<hr>` in the built page against the heading that should
follow it.

**Each stretch between two dividers gets its own ground**, from the palette the
live WordPress `/training/` page uses (pink for the hero, white, then blue):

| Stretch | Ground |
|---|---|
| Before the first divider | pink `#e69ec6`, continuing the hero |
| After the 1st | white |
| After the 2nd | blue `#aec9e9` |
| After the 3rd | grey `#ebebeb`, the ground the home page puts behind the talk |
| After the 4th, 5th, 6th | white, blue, grey again |

**The colour is POSITIONAL.** It comes from which divider a stretch sits after,
not from what the stretch says. Two things follow, and the second one surprises
people:

- Reordering the sections in Notion reorders the palette. That is the point:
  the shape of the page is an editorial decision, not a template one.
- **Adding a divider recolours everything below it.** Inserting one between the
  teaser and "About the workshop" moved About from pink to white and pushed
  every other band along by one.

If a section ever needs to keep its colour across an edit, that is the moment
to stop doing this positionally and let the page name its grounds. Nothing does
today, and the positional version is one line per band.

A seventh divider would keep the sixth's colour until somebody adds a seventh
rule, because this is done with sibling selectors rather than by splitting the
body. Splitting is what it looks like it should do, and it breaks every picture
in the body: Astro resolves markdown images through the `Content` component at
build time, and the stored HTML still holds unresolved paths.

### Two columns

Notion's **column blocks** carry through. The workshop page uses them in the
three places the live WordPress page splits into two: the About text, the What
you will learn list, and Before the workshop beside Audience.

The track widths are Notion's own ratios, so **dragging a column divider in
Notion changes the page**. Below 900px they stack, because two columns of
monospace on a phone is about twenty characters a line.

A pair of columns takes the whole row rather than the 46rem reading measure,
which is what the live page does with its two 510px columns inside a 1080 row.

**Everything on a training page splits where the columns split**, at 744px in
a 1440px window. Three grids disagreed: the hero ran 1.58fr beside 1fr and met
at 806, the columns from Notion meet at 744, and the band that closes the page
ran 1.4fr and met at 839. Every one of those edges is straight and every one
sits 164px from the side, so what it looked like was a step down the middle of
the page: the picture in the teaser stood to the left of the dates plate above
it. The same 1.58fr hero sat over the workshop list on `/training/` itself.
They are all even splits now, with one gap.

The browser test sweeps every two-column grid on all four training pages and
wants one number, rather than checking the two the bug was first seen in. The
closing band was found by the sweep. This holds while a Notion column block
is an even split, which is what Notion makes by default and what both two-day
pages use. A page that drags its columns off centre gets its own inner edge,
and that is the author saying so.

**No column ships empty.** The lede is lifted out of the body wherever it is,
and on the Systems Design page it was the whole of the left column of the
teaser: the opening line beside a picture of the two books. Removing it left
the picture beside nothing, with the paragraph that belonged next to it
sitting under the block, and the page looked nothing like the page in Notion.
So the paragraph that follows the block moves up into the column the lede
left. If nothing prose follows, the empty column goes instead, and a block
down to its last column is unwrapped rather than left as a half-width track.
`tidyColumns` does this, and a build test holds it.

Markdown has no columns, so the sync emits the wrappers as HTML. The blank line
around every tag is load-bearing: a CommonMark HTML block ends at one, so the
content between the wrappers is still parsed as markdown. Written any tighter,
a whole column would ship as literal text, and a unit test pins that.

### Pictures on a workshop page

There is nothing to build and nothing to put in the repository. Add the picture
in Notion and it appears. Every route the sync knows about is a route Notion
already offers:

- **A picture in the body** is downloaded next to the entry into
  `src/content/trainings/_assets/` and rendered where it sits. In a column it
  takes the column, and on its own it takes the row.
- **The page cover**, if there is one, becomes `featuredImage`, and the hero
  frames it on a white plate beside the booking button. Which is where the live
  WordPress page put its illustration. A cover is cropped to a banner by
  Notion's own UI but downloaded whole, so give it something that reads at
  396px wide.

Both are pulled by the sync, committed, and optimised at build time, so the
deploy never reaches out to Notion's expiring file URLs. What does NOT work is
putting a picture in `src/assets/` and referencing it by slug. The content is
Notion's, and a picture inside a description is content.

**A page with no cover still has a social card.** `featuredImage` used to do
two jobs, and dropping the cover quietly cost the pages the second one: shared
to LinkedIn they fell back to the generic site card and looked like every other
page on the site. The sync records `cardImage` separately, which is the cover
when there is one and the first picture in the body otherwise, and only the
hero plate still reads `featuredImage`.

**The hero drops to one column when it has nothing for the second.** With no
dates and no cover the right column held a single button, which reads as a
hole rather than as a layout.

**A picture in a column takes the column**, which is what the page in Notion
shows. Two earlier versions capped it at 26rem instead, and both were worse.
Cropping to the cap cut the authors' names off the bottom of the book cover:
a photograph survives losing its edges and a cover does not, and the
stylesheet cannot tell which one it is holding. Scaling to the cap left the
picture narrower than its column, floating in the middle of it, which reads as
misplaced rather than as a column.

A very tall picture makes a very tall row: the 755x1599 photograph in Systems
Design's Audience is 1127px at the column's width and takes that row to
1681px. That is the author's call to make in Notion, by cropping it wider. It
is visible there.

**And it starts where the text beside it starts.** `.prose img` carries a 32px
block margin, and the `<p>` markdown wraps a lone image in has no padding or
border of its own, so that margin collapsed straight out of it and put every
picture in a column a line below the text it was paired with. At the ends of a
column there is nothing for it to separate, so it goes. A browser test holds
the tops of a row together.

Two of these pages hold an older draft of themselves as a *nested* page. The
converter skips `child_page` blocks, so the draft is not published underneath
the real thing. And a unit test pins that.

The WordPress `/training/` page carried **one** workshop. This one carries five,
because Notion has five. That is the point of moving it.

## Public trainings, the scheduled runs

**Database:** `Public trainings`, id `5ec8656f-a083-4e5a-bd09-52dc71e0005e`,
under the `Workshops` page.
**Collection:** `sessions` -> `src/content/sessions.json`
**Shown on:** the next date per workshop on `/training/`, and every upcoming
run on `/training/<slug>/`.

One row per scheduled public run.

| Property | Type | Notes |
|---|---|---|
| `Name` | title | Editorial shorthand ("Amsterdam, June 2026"). Never shown; the site builds its own label from the dates and the city. |
| `Workshop` | select | Which workshop this is a run of. |
| `Dates` | date | Start, plus end for anything longer than a day. |
| `City` | text | Empty for an online run. |
| `Delivery` | select | In person / Online. |
| `Language` | select | Shown only when it is not English. |
| `Price` | number | Euro, excluding VAT. Empty shows no price. |
| `Tickets` | url | Without one, the run points at the contact form instead. |
| `Status` | select | `Draft` and `Cancelled` never reach the site. `Announced`, `Open` and `Sold out` all show. |

### Why this is a database and the training dates were not

The WordPress training page carried a hand-typed
**"Tickets: June 16 to 17 / Amsterdam"** button, and it was still carrying it
long after June. Nobody made a mistake. A date written into a page has no idea
what it means, so nothing takes it down.

A row does know. `upcoming()` in `src/lib/sessions.ts` drops a run the day
after its end date, so the site cannot advertise something that has already
happened.

**This is a static site, so "today" is the day it was BUILT.** Nothing pushes
on the day a workshop finishes, which is why `deploy.yml` also runs on a daily
schedule. Remove that cron and finished runs linger until the next content
change.

### Workshop is a select, not a relation

A relation needs a database on both ends, and the workshops are child pages of
a page. So the select's options are the workshop titles, and the sync matches
one to a slug with the same `kebab()` the trainings use.

That means the option text and the page title have to agree. **Renaming a
workshop page means renaming the matching select option**, and the sync raises
`session-unknown-workshop` when they disagree rather than dropping the row
silently, because a public date nobody can see is worse than a wrong one.

Converting `Workshops` into a proper database would turn this into a real
relation and delete the whole problem. See the section below.

### This is worse than a database in one specific way

A rename moves an address, and nobody renaming a page in Notion thinks of it as
moving one. The sync tracks it and emits a redirect, so it is handled. But it
is handled rather than prevented.

**If the trainings ever grow a property worth filtering or sorting on**: a
price, a next date, a booking link, a "show on the site" checkbox. The right
answer is to make them a proper database and give the sync a spec, not to encode
more meaning in the body of a page. That is rule 7: the fix is allowed to be on
the Notion side.

Half of that has already happened. Dates and prices live in `Public trainings`
rather than in a workshop's body, which is why they expire on their own. What
is still owed is the conversion of `Workshops` itself: it would make `format`
and `order` real properties instead of things recovered from headings and
positions, and it would turn `Workshop` above into a relation, so a rename
could not put the two out of step. It is worth doing on a day with nothing else
in flight, because every workshop URL depends on that slug.

### Where a date is shown

Three places, and they are not the same shape:

| Where | Shape |
|---|---|
| A workshop page | A white plate top right, for that workshop's runs only. The title is the h1 two inches above, so the plate leaves it out. |
| `/training/` | An ink strip on the seam between the pink hero and the white list, carrying every open run with its workshop's title. |
| The home page | A band across the page, between the talk and the bookings. |

The plate and the band are one component, `PublicDates`, with an `as` prop.
One component because a run that reads one way here and another way there is
a run somebody has to check twice.

`/training/` took two goes. The dates began as a band directly above the list
of workshops, on the same white ground the list uses: two blocks with nothing
between them, so neither said what it was. Moving them to a white plate in the
hero's right column fixed that and broke something else, because the column
ran out halfway down the band and left a slab of dead pink under it.

The strip works because it is its own ground. Pink above, ink, white below, so
it can be read as the bottom of neither and the top of neither. It also puts
the one thing somebody came here to do on a full-width line they cannot scroll
past, and it carries the in-house route on the same line, so there are never
two black buttons in view competing to be the next click.

With no run open it renders nothing and the hero carries a single
`Ask about a date` button instead. There is always exactly one way in.

## What is deliberately *not* in Notion

The three authors and their bios, the book's URL, the contact address and the
navigation live in `src/lib/seo.ts` and `src/lib/nav.ts`. They are the site's
identity rather than its content, and none is something an editor should be able
to change by accident from a database row.

The Manning URL especially: it carries `a_aid` and `a_bid`, which are the
authors' affiliate identifiers. A "tidier" link costs them the revenue on every
sale the site sends, so two tests pin it.
