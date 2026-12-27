# Reader information architecture

This document records the current public information architecture without importing private canon or unpublished story material. It describes routes, reader journeys, and content slots only. Deployable `src/` and the public manifest are authoritative; this document does not authorize new routes or private story copy. Story copy enters this repository through the controlled public-release process.

## Primary navigation

Primary navigation is limited to the six current destinations, in this order:

1. Novels — `/#books`
2. The Great Age — `/#ages`
3. Updates — `/news/`
4. About — `/about/`
5. Beta Readers — `/beta/editors/`
6. Follow — `/#join`

The brand links to `/` separately. Use the same labels and destinations on nested pages, with appropriate relative links. Reading guide (`/books/`), world (`/world/`), press, adaptation, support and repository links are contextual or utility navigation. Public character-profile curation and restoring Characters navigation are not planned (#63); the existing `/characters/` noindex placeholder stays outside primary navigation and the sitemap.

## Audience pathways

### Reader

`Home → Novels or reading guide → selected book → approved sample, World or Updates`

The reader journey should establish what the four-book series is, where each volume sits, and what public material is available without requiring development knowledge or revealing later-book resolutions.

### Industry and press

`Home / About → Press → Adaptation → approved synopsis, screen positioning, creator information, rights/contact route, approved assets`

Press and adaptation material are secondary to the reader experience and must contain only explicitly approved public claims and assets. `/adaptation/` is a contextual industry route and must not become a seventh primary-navigation destination.

### Returning reader

`Home → Updates → release/update item → relevant book or public resource`

Updates should use durable permalinks and publication dates so returning visitors can distinguish current information from evergreen material.

### Beta reader

`Home → Beta Readers → application information`

The public application route is `/beta/editors/`. The noindex `/beta/review/` route remains outside primary navigation and the public sitemap. Follow leads to the homepage newsletter section.

### Contributor

`About → Project / repository utility link → public contribution and governance documentation`

Repository implementation details must never be required to understand the books or dominate primary navigation.

## Sitemap and stable URLs

Current indexable canonical routes (as listed in `src/sitemap.xml`):

```text
/
/about/
/adaptation/
/books/
/beta/editors/
/books/age-of-embers/
/books/neurion/
/books/the-fatherless/
/books/age-of-forms/
/news/
/news/2026-08-08-public-trilogy-site/
/press/
/world/
/books/the-fatherless/sample/
/books/neurion/sample/
/books/age-of-embers/sample/
/books/age-of-forms/sample/
```

The existing `/characters/` and `/beta/review/` routes are intentionally excluded from the sitemap. Homepage fragment destinations are not standalone canonical URLs.

The four title-based book URLs above are the current approved canonical routes. Retired relative-era compatibility paths are not deployable routes. Reader order is The Fatherless → Neurion → Age of Embers → The Age of Forms; chronological order is distinct.

## Four-book presentation contract

The four works must be distinct but coherent in public presentation:

- **The Fatherless — first novel:** present the approved core premise, public setting/context, and reader-facing conflict. Do not expose endings, hidden thematic machinery, or private canon notes.
- **Neurion — second novel:** introduce only approved future context and initiating premise. Do not reveal cross-book resolutions, hidden correspondences, or private system architecture.
- **Age of Embers — third novel:** introduce only its approved era, premise, and immediate story question. Do not explain how it resolves or privately connects symbolic architecture to later books.
- **The Age of Forms — fourth novel:** use only its approved public premise and presentation direction; do not expose private character trajectories, later-book resolutions, or hidden connections.

Cross-book links may say that the works form a four-book series and may identify chronological order. Shared thematic arcs may be presented only as explicitly approved public questions or premise-level tensions under the thematic-arc contract below. Causal explanations, hidden correspondences, or resolutions remain private.

## Public thematic arcs

The public site may expose recurring thematic arcs when doing so helps readers understand what the series examines without explaining how the stories work.

Approved arc presentation should stay at the level of:

- recurring moral or philosophical questions;
- premise-level tensions shared across multiple books;
- broad motifs already approved for public use;
- reader-facing language that invites interpretation rather than supplies an answer.

Public arc copy must not expose:

- event causality or the mechanism behind recurring events;
- hidden symbolic, theological, astrological, historical, or character correspondences;
- private character trajectories or relationships;
- later-book resolutions, reversals, reveals, or ending logic;
- internal narrative architecture, source paths, private issue references, or editorial rationale.

A useful rule is **publish the question, keep the answer and machinery private**. Arc copy belongs at `premise` spoiler tier unless a more permissive artifact has been explicitly approved.

## The Great Age

The Great Age primary destination is the homepage section `/#ages`; `/world/` provides contextual exploration. Both may contain only explicitly approved public interpretation. Symbolic, religious, astrological, historical, or scientific explanations must remain suggestive rather than presented as authoritative canon unless a specific public artifact has been approved for that claim.

## Page composition

Pages must remain understandable without images or JavaScript. Use semantic headings, meaningful link text, and breadcrumbs on nested routes. Cards may supplement navigation but must not be the only information structure.

Recommended book-page order:

1. title and approved one-line positioning;
2. approved summary/premise;
3. publication status or release information;
4. approved contextual world links;
5. approved excerpt or quotation when available;
6. related news.

## URL policy

- lowercase ASCII slugs with hyphens;
- no file extensions in public canonical URLs;
- one canonical URL per artifact;
- permanent routes should not encode spoiler-sensitive labels;
- published URLs are stable by default;
- redirects are explicit, one-hop where possible, and retained for migrated published URLs;
- withdrawn content returns an intentional replacement, tombstone, or appropriate HTTP status rather than silently pointing to unrelated material;
- canonical URLs must not contain private identifiers, repository coordinates, draft status, or internal release IDs.

## Navigation and accessibility constraints

- maximum six primary navigation destinations;
- no ellipsis-based truncation for primary mobile navigation labels;
- touch targets and text sizing must meet the accessibility work defined by the visual-design issue;
- meaningful document titles and one primary heading per page;
- clear contextual navigation for nested book, sample, and news pages;
- static HTML must expose the complete information hierarchy before enhancement.
