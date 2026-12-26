# Contributing

This repository is a public publication surface. Do not use it for drafting, canon development, editorial notes, research, private publishing records, or unreleased creative material.

## Editorial participation

All four *Entanglement of Ages* novels have beta manuscripts; *The Age of Forms* is entering private reader testing. Editors, beta readers and subject-matter readers can express interest through the [beta editors page](https://entanglementofages.com/beta/editors/) using direct email to editors@entanglementofages.com. The page opens a draft in the visitor's own email app and does not store applications on the website or enroll applicants in Buttondown.

Applications are handled privately by email; selected readers receive separate invitations and only approved readers may access private manuscripts. Do not import addresses into promotional lists or post application details in public issues. See [email-intake operations](docs/beta-editor-signup.md).

Use private email for beta applications, including the short response to a public book description and agreement to the volunteer and confidentiality terms. Public issues cannot be used to apply. Do **not** post manuscript text, spoilers, unreleased canon, raw editorial feedback, private correspondence, contracts, payment details, email addresses, phone numbers, or other unnecessary personal information.

Private manuscript access and substantive editorial work are coordinated separately. External feedback is treated as evidence rather than authority and is handled under the private project's editorial-operations rules before any resulting change becomes canon or approved public material.

Public pull requests to this repository remain limited to publication-safe marketing/site material; an editorial-interest issue does not grant access to private source material or change that boundary.

## Publication boundary

- Every file under `src/` is deployable and must have exactly one entry in `public-manifest.json`.
- `src/` may contain only `placeholder`, `approved`, or `published` artifacts whose replacement status is `current`.
- Candidate, withdrawn, and superseded material must not live under `src/`; use `staging/` when a public-repository staging record is appropriate.
- The build is manifest-driven. Unmanifested files are rejected rather than copied to `dist/`.

## Before opening a pull request

- Confirm every public artifact has a manifest entry.
- Confirm spoiler tier, approval state, rights status, provenance class, replacement status, and checksum where required.
- For changed reader-facing copy, perform the [public-safe copy-quality review](docs/public-content-policy.md#reader-facing-copy-quality); this review does not authorize new content or bypass the exact-byte release gate.
- For media, record creator class, rights basis, attribution requirement, and metadata-review state.
- Strip embedded metadata, or explicitly mark it `reviewed-retained` and document why retention is safe and necessary.
- Do not include private repository paths or identifiers, private issue/revision references, correspondence, credentials, or internal rationale.
- Keep candidate, withdrawn, and superseded material outside `src/`.
- Review unexpectedly large text additions as possible manuscript/draft leakage.
- Run the same entrypoint used by CI:

```sh
mise run check
```

JavaScript is the only custom scripting language. Generic runtime/task management belongs in `mise.toml`; publication/build/media/deployment-diagnostic project logic belongs in `tools/site.mjs`; browser behavior belongs in Playwright specs.

## Review expectations

Public-content changes require human review for spoilers, rights, provenance, privacy, metadata, attribution, and final diff scope. Automation is a guardrail, not an approval authority.

Any change to an approved or published artifact requires a new checksum and re-review.
