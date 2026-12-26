# Beta editors: direct-email intake

The public site is informational; the beta editor page provides a mailto action to editors@entanglementofages.com with a suggested application outline. This is not a form, Buttondown signup, Google Forms application, Worker, or newsletter enrollment. No application records or passwords are stored by the website.

## Applicant experience

1. Choose a title from the public reading guide. Ask a question about a specific detail, suggest one edit to the description and explain why. Include the kind of feedback offered and optional availability.
2. Select Compose beta-editor application or copy the address and subject and answer the same prompts manually. Confirm whether participation is unpaid and confidential, with no sharing or uploads to AI tools.
3. Review and send from the local email client. The website cannot confirm delivery or submission.

## Before inviting a reader

- Apply the same checks to direct email and template replies. A completed template does not establish identity. Look for a detail that matches the public text and a concrete explanation of how the suggested edit helps a reader.
- If uncertain, ask a short follow-up about that passage using public text only. Verify any claimed personal connection independently through an existing contact channel before relying on it. Do not request ID or references. A name, writing style or spam label alone cannot establish fraud.
- Set aside pitches for paid services, tips, promotions, referral deals or account access. Leave unsolicited links and attachments unopened. Hold incomplete or uncertain applications without sending private material.
- Confirm voluntary participation, confidentiality, no redistribution or AI uploads, scope and timing in private correspondence. Only the author can approve access. After approval, request the account email only if needed for the agreed title. Never request credentials or sign-in codes.

## Invited reader access (separate from applications)

Some selected readers may receive a per-title **Google Play Books Content Reviewer** grant rather than a manuscript attachment. The invitation is manual and the reader must use the exact invited Google Account to find the full book in the [Google Play Books library](https://play.google.com/books) (or Play Books app). The **Google Books** search library is a different surface: an empty “All books” list there is not evidence that the Play Books grant failed.

If a title is missing, ask the reader privately to check the account they signed in with, then verify that the correct title has the reader's account under Partner Center **Book Catalog → title → Content → Content Reviewers**, that the change was saved, and that content processed successfully. Google's [reviewer requirements](https://support.google.com/books/partner/answer/3156893) include account/country eligibility and the requirement that the book not already be in the reviewer's library. Do not publish a book or enable sales simply to debug reviewer access.

This optional delivery method **does not** change the public email-only application route, grant access automatically, or create a reviewer-address registry. Avoid disclosing reader identities, invitation lists, manuscripts, or replies in the public repo or on the site.

## Routing and feedback contact

- Beta-editor inquiries use **editors@entanglementofages.com** (`/beta/editors/`).
- Invited readers send feedback to **reviews@entanglementofages.com** (`/beta/review/`). The review route remains `noindex, nofollow`.
- These are Cloudflare Email Routing forwarding aliases to an account-verified private inbox, **not** hosted mailboxes or authenticated outbound From identities. Incoming messages are retained by the destination email provider, not the website.
- Verify delivery with a second sender account after DNS/routing changes. A prefilled `mailto:` draft and passing browser tests do not prove mail delivery.
- This does not enroll the sender in any newsletter, grant reviewer access, or change manuscript distribution controls.

## Privacy and operations

- Applications arrive in the existing email mailbox and inherit that provider's storage, retention and access protections. Never copy applicant records into public issues, PRs, web analytics, logs, marketing subscribers or the public repo.
- Respond privately only about editorial participation. Do not import applicants into Buttondown, send unsolicited release or marketing updates, or treat an enquiry as newsletter consent.
- Limit intake to the reading response, feedback scope, agreement and optional availability. Keep account details out of the initial application.
- Handle withdrawal or deletion requests in private email and respect the request across copies and onward correspondence.
- An editorial application is not manuscript approval; all permissions are granted manually.
- The existing Free-plan Buttondown newsletter remains separate. The Homepage and News consent/sender-information audit is still open and is not resolved by email intake.
- The mailto flow has no server-side delivery audit and cannot prove an applicant sent email.
- No hosting changes, Cloudflare project, D1, Worker, Google Form, secret, paid service or database is required.

## Validation

Run `mise run check`. The standard browser gate now runs `tests/beta-editors-signup.browser.spec.js` alongside the reader-review and site smoke tests. It covers homepage-to-editor navigation, correct Google Play Books library guidance, a stubbed outbound navigation to Google Play Books, absence of application/provisioning side effects, email-only recovery, and mobile/desktop usability. The Google Play Books destination is mocked so CI never signs in, sends an invitation, changes Partner Center state, or discloses reader data.

Only the site's invitation/onboarding flow is tested end to end. Actual Content Reviewer grants, reader country/account eligibility, processed-book visibility and delivery still require a private manual acceptance test; passing browser CI is not proof of Google-side access. For a targeted local run, use `mise run build` then `mise run browser` (or `mise run check` for the full gate).

## One-time support proposal (inactive)

The public editor page distinguishes free editorial participation from optional one-time contributions. The four proposed levels ($5, $15, $30, and $100+ USD) are **planning copy**, not a live payment offer or an entitlement. The literary tiers have no payment endpoint, checkout, recurring charge, account, mailing list, repository invitation, or private book access enabled by this page. The separate open-source support section links to the public [Micrantha GitHub Sponsors profile](https://github.com/sponsors/hackelia-micrantha), matching the repository's funding configuration. It does not promise the proposed literary benefits, set sponsorship tiers, collect payment data, or grant eligibility for editorial participation.

Before enabling any contribution level, the author must approve the exact payment mechanism, supporter terms, and any fixed, public-safe reward material. Paid supporters never receive the private authoring/canon repository or editorial decision authority. Keep provider setup and any commercialization activation under the existing public launch/collector gate (marketing issue #60), rather than creating another checkout, membership service, or private code mirror. The current invitation and withdrawal constraints for private beta reading remain separate (marketing issue #171).
