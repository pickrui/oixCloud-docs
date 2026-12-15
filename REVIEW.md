# AnyTLS Fusion in Surge Mac — 2026-12-15

Checked the [Surge AnyTLS requirements](https://manual.nssurge.com/policies/anytls.html), the [Software Center](https://oixcloud.com/client#surge) and the panel’s subscription and team settings. The paired guides distinguish direct imports from Helper profiles and explain when a node list needs the DNS module. The filter illustrations now show the combined third-party preview, not a device-specific list. No live account or end-to-end connection was tested.

# Team plans, receipts and subscription settings — 2026-12-13

Added paired owner and member workflows, receipt downloads and manual email delivery, and third-party subscription options. Checked the maintained panel, including seat reassignment and access notices still in development. Reassignment is conditional on the controls being visible; use the cooldown shown by the deployed panel. The guides distinguish a member record from a seat number and a shared pool from a personal plan.

Reviewed plan selection in oixFlow on iPhone, iPad and Apple TV, FlClash for oixCloud, Helper, oixClash on Merlin and OpenWrt, and the integrated OpenClash build. The [FlClash for oixCloud v0.9.5 release](https://github.com/pickrui/FlClash/releases/tag/v0.9.5) restores Android 7.0 through 8.1 support. The drawings are illustrative, with fictional accounts and usage. No live membership changes, billing emails or client connections were tested.

# Fusion access, subscription previews and client updates — 2026-12-13

Updated both languages for Fusion access on Pass Bronze, Hollow versus AnyTLS, DNS requirements and app-specific filter previews. Added an illustrated iPad example, node name language, HTTP 422 recovery and the difference between replacing one URL and resetting shared connection credentials. Checked the panel’s plan access, subscription generation, client preview, subscription forms and localized notices, including changes in progress. Recheck the deployed panel and actual third-party Fusion connectivity before publication.

Updated oixFlow installation and first sign-in against the [Software Center](https://oixcloud.com/client#apple) and maintained iPhone/iPad and Apple TV interfaces. The guide distinguishes self-signing from store availability and does not assume a self-signed copy has Apple sign-in or iCloud capabilities. Reviewed [FlClash for oixCloud v0.9.5](https://github.com/pickrui/FlClash/releases/tag/v0.9.5), [Helper v0.0.93](https://github.com/pickrui/oixcloud-external-proxy-program/releases/tag/v0.0.93) and [oixClash v0.0.43](https://github.com/pickrui/oixclash-merlin/releases/tag/v0.0.43) for changes to requirements, startup, DNS, diagnostics, menu-bar controls and router maintenance. All illustrations use fictional data.

# Fusion nodes for third-party apps on iPhone, iPad and Apple TV — 2026-12-10

Updated the paired guides and illustrations for the User Center’s client tabs. The guides distinguish full profiles from node lists, explain which Fusion nodes supported Apple apps can receive, and cover the DNS steps for Shadowrocket, Loon, Stash, Surge and Quantumult X. The oixFlow guide names the Clash / Stash tab for ordinary subscriptions.

Publish only after the new subscription page is live and DNS resolution for the affected Fusion nodes has been verified from a third-party client.

# Homepage directory, article trail and theme restructure — 2026-11-27

Reworked the theme for readability in both languages without changing article text, page paths, anchors or legacy fragment mappings. In articles, top-level ordered lists render as numbered steps, callouts use a tinted border and a title in their tone, the rule directly under the title is gone, table text is 15 px on wide screens, and a trail above each title names the section and, for app guides, the client (replacing `ClientBadge.vue`; oixFlow and FlClash for oixCloud hub pages keep the app mark). Section indexes show their "I want to → read" tables as linked cards; `markdown.mjs` marks two-column tables whose second column is one link per row. The homepage replaces the feature cards and task table with a search box and a directory of every section and article generated from `navigation.json`. Both homepages are now `search: false`, and `check-search.mjs` skips pages that opt out. The sidebar highlights the current page, the outline opens subheadings only under the section being read, and step connectors appear only below steps taller than one line. The logo in the navigation bar and hero is drawn in the brand color (`/logo.svg` remains the favicon), illustrations are dimmed in dark mode, and the homepage footer links to the user center, download center and support page. Brand colors are unchanged.

The theme stylesheet is split into `styles/` (tokens, layout, content, tables, components, home, icons) with shared radius, focus, hover and shadow values. Table rendering moved from `config.mjs` to `markdown.mjs`, and `sections.js` holds the sidebar lookups for the directory and trails. README describes the structure.

Validation: `pnpm build`, `pnpm check:search` (550 keyword checks and 860 result anchors) and `git diff --check` passed. All 139 generated HTML files and 8,624 internal links, assets and anchors resolved; both homepages list 4 sections and 23 entries, and `/guide-index.json` no longer contains homepage sections. Headless Chrome checks at 1440, 820 and 390 px in light and dark themes covered the homepage, section indexes, illustrated articles, the plan flowchart, provider links, tables, callouts and English pages. The homepage search box opens local search, directory links navigate, keyboard focus outlines index cards, language switching keeps the article and both localized legacy fragments redirect. Safari, Firefox and physical devices were not checked.

# Per-device client sign-in, show-once Access Tokens and removed device approval — 2026-11-26

Rewrote the paired account security guides for the new Access Token Management page: Access Tokens are shown once in full after creation or regeneration (copy dialog, then only the last 4 characters), regeneration keeps the note, expiry and subscription configuration while invalidating the old value, and both actions send email and linked-Telegram alerts. An Access Token can sign in to official clients with the same features as email/password, with No expiry recommended for that use. Signed-in clients replaces Issued by client sign-in: one row per device grouped by client, no visible or copyable credentials, per-device Sign out, iCloud-synced oixFlow sign-ins (such as Apple TV) shown and signed out with the signing device, a shared row for sign-ins from before the update, automatic sign-out after 180 days unused and per-client subscription configuration that a device picks up again after signing back in. Device approval is gone: no confirmation, email or authenticator codes, web approval, temporary access, device registration page, Telegram `/device` command, iPhone approval of Apple TV or 50-device approval limit; new devices trigger a New device signed in alert instead, and two-step verification applies only to website sign-in. The token-only option no longer needs to be turned off for a new device.

Updated the paired quick start, concepts, OpenClash, oixClash, Surge helper, Helper Linux, FlClash and oixFlow connection, Apple TV, troubleshooting and subscription guides to the same rules. The `#first-client-login`, `#device-approval`, `#google-client-login`, `#refresh-client-token`, `#manual-token`, `#token-only` and Apple TV `#approval` anchors stay on the closest rewritten headings; added `#signed-in-clients`. Legacy fragment mappings in the theme are unchanged. Redrew the account token illustration from the render script to show the Access Token card (ending, Regenerate, Delete, devices signed in with it) and a Signed-in clients row with Sign out, and placed it back under Regenerate an Access Token; updated the oixFlow and oixClash sign-in annotations to say no approval is needed and that the token is created on the website. The oixClash token field keeps the plugin's own placeholder text. Regenerating all illustrations changed only these six files, and their references now use `?v=20261126-1`. No image file was removed. Added one bilingual search case for the new page terms, and noted on the OpenClash and security pages that plugin 0.48.014 and earlier cannot be told apart and stay in the shared row.

Reviewed against the panel's uncommitted working-tree changes on top of `b24398e56` (token and device language packs, token page and signed-in client templates, reveal dialog, token page script, managed device redirect, routes, login token issuance and node filter binding). Validation: `pnpm build`, `pnpm check:search` (536 keyword checks and 860 result anchors) and `git diff --check` passed; all 139 generated HTML files and 9,185 internal links, assets and anchors resolved, and all 54 page paths have both language versions. The six regenerated illustrations were rendered in Chrome and inspected in both languages; no other browser, client or live account checks were made. Do not publish until the panel change is deployed: before that, the live site still uses device approval and copyable client tokens.

# UI copy and label review — 2026-11-15

Removed redundant homepage hero copy, repeated card link prompts, generic category introductions and the repeated footer scope reminder in both languages. Removed only the enlargement instruction from 160 illustration captions; retained fictional-data notices, unusable example-code warnings and platform-specific limitations. Article steps, warning blocks, headings, image alternatives, accessibility attributes and legacy fragment mappings remain unchanged.

Validation: `pnpm build` and `pnpm check:search` passed (520 keyword checks and 840 result-anchor checks). Parsed all 109 generated HTML pages: 9,384 internal links, assets and anchors resolved; all 54 page paths have matching Chinese and English versions. Source comparisons confirmed that headings, image alternatives, ARIA attributes and warning/danger blocks were preserved. Browser checks covered representative home, category and illustrated article pages at 1360 px and 390 px, dark/light themes, bilingual search, corresponding article language switching, image fit/close/focus return, overflow-table hints and both localized legacy subscription redirects. These checks cover documentation presentation and navigation, not client runtime behavior or external downloads.

# Purchase-gift order policy and entitlement lifecycle — 2026-11-12

Updated the paired plan and reward guides for new orders that actually receive gift credits: self-service changes, upgrades, balance refunds and post-purchase coupon application are restricted; historical orders keep their original rules. Closing a campaign stops new awards while previously awarded credits remain redeemable. The guides also explain remaining-quota allocation, preserved awarded limits, support refunds and checkout coupon stacking.

Reviewed against the maintained panel order policy, purchase-reward and campaign services, client API serialization and the incremental order-policy migration. Account-wide restrictions and retroactive changes to historical orders are excluded.

Validation: paired guide build and local search passed (520 keyword checks and 840 result-anchor checks); all 109 generated HTML pages and 8,324 internal links and anchors resolved. Browser checks covered Chinese/English reward content, language switching, desktop and 390 px mobile layouts without horizontal overflow. Panel production deployment remains separate.

# Reward links, purchase gifts and coupon window — 2026-11-12

Added paired reward-link guides for eligibility, matching the original purchased plan with a separately preset gift period, self-claims, sharing, reset/deletion, campaign end and original-order refunds. Explained that either a self-claim or a friend’s claim requires support for the original refund, while unclaimed gifts are revoked. Updated the paired plan guides and coupon-binding illustrations from seven days to three days, preserving the one-use late allowance. Added category/sidebar links and search cases; existing page paths, anchors and legacy fragment mappings are retained.

Reviewed against maintained panel commit `c69fec93a`, including campaign services, purchase/refund policy, templates and bilingual interface labels. Availability follows the Benefits Center; this documentation update does not deploy the panel or promise the feature is already present in production.

Validation: `pnpm build`, `pnpm check:search` (520 keyword checks and 840 result anchors) and `git diff --check` passed. All 109 generated HTML pages, 9382 internal references and 54 locale pairs passed link/anchor checks. The six changed account pages were checked at 1440px and 390px without page overflow or script errors; the reward guide and updated illustrated deadline were visually inspected. Switching to English retained `#refunds`. The build retains its existing bundle-size advisory. Checks used local documentation previews without a live account or payment request; publication is tracked separately.

# Dedicated IP benefits and independent rental term — 2026-11-11

Updated the paired node guides with dedicated-IP benefits (consistent exits, reduced interference from accounts sharing the same address and source-IP allowlisting), the ordinary-user reputation ideal and the limits of platform-specific risk assessment. Both languages use the confirmed Exclusive IP deep link. Kept the supplied reputation statement and one scope paragraph; shortened the benefit table and removed repeated eligibility, purchase and troubleshooting explanations. Added homepage and account-index task links while retaining existing article paths, anchors and legacy fragment mappings.

Checked the maintained panel at `1a8917574`, including the independent-term change `9fd9c1944`, purchase and renewal handlers, DedicatedIp, DedicatedIpJob, deposit handling, node templates and bilingual labels. Removed the obsolete plan-expiry ceiling and plan-renewal balance reservation; documented independent 30-day billing, plan-expiry suspension without pausing the IP term, renewal start times, purchase verification, optional service cards and troubleshooting. Aligned complaint wording with verified responsibility, no duplicate charges for the same incident and review of erroneous deductions; the fair-use cross-reference now follows the same rule. No client or production account changes were made.

Validation: `pnpm build`, `pnpm check:search` (504 queries and 824 result anchors) and `git diff --check` passed. All 107 generated HTML pages, 9104 internal references and 53 locale pairs passed link/anchor checks. The eight changed pages were checked at 390px and 1440px; the final benefit tables were visually inspected in both languages at both widths. A fresh preview context confirmed the final deep links, no page overflow or console errors, and language switching retaining `#ip-benefits`. The build retains its bundle-size advisory. These are local documentation checks, not confirmation of publication or production deployment.

# Protocol pages and feature controls — 2026-11-09

Reviewed panel commit `c0cdbb5a3`: protocol pages use Hollow / AnyTLS names and separate HTTP/3 / CDN feature columns. Updated the paired HTTP/3 guides to identify the feature columns, use the current feature-specific filter labels, and replace the outdated Direct / CDN selection instructions with the AnyTLS with CDN on/off control. Existing article paths and the `#cdn` anchor are retained. Client support and subscription refresh requirements remain explicit.

Validation: `pnpm build`, `pnpm check:search` (494 queries and 816 result anchors), and `git diff --check` passed. All 107 generated HTML pages and 9,086 internal references resolved. Browser checks verified the paired English article retains `#cdn`, plus desktop and 390 px mobile layouts without horizontal overflow or console errors. Local preview only; publication and panel deployment remain separate.

# Identity verification for sensitive actions — 2026-11-08

Updated the account security guide in both languages: changing email, deleting a passkey, and creating or regenerating an Access Token now confirm with a passkey or the sign-in password in one dialog, and adding a passkey can use an existing one. Withdrawal has no guide page, so nothing changed there.

Reviewed against panel commit 2843b262e (`AccountIdentityVerification`, `PassKeyController`, `public/js/identity-verify.js`, `user/settings/modals.tpl`).

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Nickname and email change limit — 2026-11-08

Updated the account security guide in both languages: a new nickname section, the once-a-year limit on nickname and email changes, what does not use up the change, and signing in again after an email change.

Reviewed against panel commit 9e9849a73 (`AccountChangeLimit`, `UserController::updateUserName`, `UserController::updateEmail`, `UserController::verifyEmail`, `user/settings/basic.tpl`).

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# One-to-many relay form — 2026-11-08

Updated the relay guide in both languages for the new add-rule form: search and region filters, the summary of selected destinations, the one-region limit per submission and the entry node marking.

Reviewed against panel commit f00200b86 (`RelayController::relayTargetOptions`, `RelayController::ajax_update`, `createRelayRule`, `public/js/relay-add.js`).

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Google signup password — 2026-11-07

Updated the account security guide in both languages: the Google signup result page now shows the initial password once and it is also emailed, and signed-in users can reach the password reset from Account Settings. Listed what a reset clears.

Reviewed against panel commit d3ce9703c (`AuthController::googleSignupResponse`, `PasswordController::token`, `Password::resetBy`, `User::clean_link`, `user/settings/password_field.tpl`).

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Traffic routes redesign — 2026-11-07

Updated both languages for the panel's traffic route redesign, checked against the panel working tree on top of `dc7af36bd` (templates, language packs, `TrafficRouteOverview`, `pickProtocol`, `ClashGenerator`). Publish after the panel deploys: the overview and AnyTLS links do not exist before that.

Changed: the three HTTP/3 options (Off, Smart fallback, HTTP/3 only) replace the two switches, with a note that UDP forwarding is unaffected; a short section on choosing CDN per node; account-wide switches now on the overview; filter, bulk and relay action wording; navigation paths. Illustrations: the route tabs draw only the four groups; the HTTP/3, IPv4 Only, WARP and streaming scenes follow the new layouts.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed. An independent review checked page pairs, internal links, the changed illustrations and the HTTP/3 steps against the panel templates and language packs; its findings were fixed and the changed illustrations were inspected again in Chromium. No protocol name beyond those already public was added. No live account or client connection was used.

# Account cleanup period update — 2026-11-06

Updated the account security guide in both languages: accounts without a valid plan and with a positive balance or commission now have a 365-day cleanup period instead of 90 days, reminders state the amounts, and balance and commission are removed on deletion. The 30-day period for accounts with neither is unchanged.

Reviewed against panel commit 646e80c7b (`UserJob::accountCleanupSchedule`, `UserJob::queueAccountCleanupWarning`, `User::ACCOUNT_CLEANUP_FUNDED_DAYS`, `Notification::formatEmailContent`, terms section 1.8). `pnpm build`, `pnpm check:search` and `git diff --check` pass. The panel change is not yet deployed, so publish this guide together with or after it.

# Coupon binding guard follow-up — 2026-11-05

Implemented the two previously reported issues in panel commit bdce10f9a after user approval, with one shared assertion in preview and the transaction before any balance, purchase, coupon usage or allowance write. One-time applications require a positive refund. An unchanged recurring application compares settlement, stored purchase/renewal prices, code and decoded saved rules; JSON key ordering does not count as a change. Legitimate renewal-price/code/rule changes and establishing missing legacy snapshots remain allowed. No new database query, dependency or migration is added. Website and API use the same path; messages and binding instructions are bilingual. The browser prefix now says Cannot apply coupon instead of incorrectly treating every refusal as an invalid code.

Updated both plan guides to explain rejection without consuming a coupon use or late-binding allowance, retain legitimate zero-settlement updates and advise cancelling any old page that still requests payment for a one-time code. The six existing coupon illustrations remain accurate and unchanged. Panel delivery and documentation publication are separate; this does not establish that the production panel has been uploaded or PHP-FPM reloaded.

Panel validation: 132 checks using the real controllers, Eloquent models and services with in-memory SQLite; only account authentication and cache rate counting are replaced. Coverage includes both website/API and locales, no financial/counter/allowance writes on rejection, changed renewal terms, reordered JSON, legacy snapshots, self-generated codes, active/pending prorating, successful refund/charge accounting, request replay, stale previews and rollback on an injected usage-write failure. This does not test production MySQL locking. All four changed PHP files pass syntax checks; both locale key sets and two real Smarty modal renders pass. Chromium passed eight panel cases at 390/1440 px in both themes and languages: a rejected verification clears any prior quote and disables confirmation while displaying the localized error. Browser responses are fixtures. Eight additional documentation cases verify both languages, widths/themes, language switching and the existing image viewer. pnpm build, pnpm check:search (494 keyword checks and 812 result anchors), all 107 HTML pages and 9,074 internal links/assets/anchors passed. Existing SVGs are unchanged. Visually reviewed the updated modal/error and article layouts. The existing bundle-size advisory remains non-blocking. Temporary checks and preview processes are removed before committing.

# Coupon instructions and panel behavior review — 2026-11-05

Reviewed the maintained panel at 6f70f4370, including CouponService validation/redemption, CouponSnapshot inheritance, purchase and upgrade pricing, UserController bind previews/settlement, ShopPolicy eligibility, ShopOperation quote/replay safeguards, FinanceJob renewals, the website controls and both locale dictionaries. Added paired coupon-use, purchase-record binding and recurring-discount sections, six fictional SVGs, account-index links and search coverage. Preserved existing page URLs and anchors. Explained percent-off wording, first-purchase versus renewal pricing, eligibility and code-use limits, prorated balance settlement, one-time binding preserving existing renewal terms, upgrade replacement of recurring benefits, separate auto-renewal consent and the renewal price floor.

At this initial review baseline, two reproducible issues remained: UserController::bindCouponChangesPlan accepts every recurring code even when settlement, stored code, price and rules are unchanged, allowing a fresh successful submission to consume another use; it also accepts a charge-only one-time code that cannot improve renewal benefits. For example, an unused CNY 70 record with a current CNY 100 price and a 20%-off one-time code produces a CNY 10 charge. Reapplying an unchanged 20%-off recurring code to a CNY 80 record produces no financial or renewal benefit, but the recurring flag passes the change check. These are fresh logical operations, distinct from retrying an identical request ID. Recommend rejecting genuinely unchanged recurring applications after comparing saved terms, and rejecting one-time applications with no positive benefit. The follow-up above implements these two recommendations after user approval; the initial documentation commit only added user guidance.

The pricing asymmetries are explicit existing policy rather than documented guarantees: first-purchase discounts may exceed 30%, while binding and renewal pricing use a 70% floor; one-time binding keeps old recurring terms, whereas a manually supplied one-time upgrade code replaces them. The next renewal record can acquire a higher floor after the current charge. Existing preview and settlement paths revalidate ownership, eligibility and coupon rules within the transaction, compare the authorized settlement, preserve request replay protection and record balance changes. This is a source review, not evidence of production database locking or payment execution.

Validation: 17 isolated PHP 8.5.12 behavior checks exercise actual pricing, remaining-duration settlement, renewal info and quote comparison, and confirm the two open design issues, without loading production configuration or a database. An initial fixture lacked the translation stub used by the price-mismatch exception; added that stub and reran successfully. Documentation validation passed: pnpm build; pnpm check:search (494 keyword checks and 812 result anchors); all 107 generated HTML pages and 9,074 internal references; old/new anchors; 144 SVGs regenerated byte for byte with the prior 138 unchanged. Chromium passed eight bilingual desktop/mobile light/dark cases, 24 image-viewer interactions, account-index/language navigation and six SVG bounds/overlap checks. All six diagrams and representative article layouts were visually inspected; shortened two English annotations to remove orphan punctuation. The existing non-blocking bundle-size advisory remains. No panel source, billing policy or real account state is changed. Temporary checks and preview processes are removed before committing; Pages and live assets are verified separately after pushing.

# Upgrade, activation and balance-refund instructions — 2026-11-05

Checked the maintained panel at 6f70f4370: purchase actions and modal templates, bought-page JavaScript and both locale dictionaries, ShopPolicy eligibility, PriceCalculator, PurchaseService upgrade previews, controller settlement/coupon handling, PlanActivation, Bought/User activation semantics, RefundService and the scheduled queue activation path. Expanded both plan guides with separate steps and six generated SVGs for upgrade/change, manual activation and refund to balance. Existing section headings/anchors remain, with new stable upgrade, manual-activation and refund subsection anchors.

Clarified eligible periods and active-versus-unused pending records; same-period active upgrades preserve expiry and ordinary-plan usage, while pending changes remain pending and can return a negative price difference. Explained recurring-coupon applicability and recalculated renewal price/switch. Manual activation now describes repeat switching loss, saved whole-minute/whole-GiB amounts, possible termination or awaiting-renewal state, the six-hour manual threshold and no merging of benefits. Refund instructions identify eligible unused paid records and supported period scope without exposing internal product IDs, exact paid-value confirmation, final termination, used-coupon loss and balance-only credit. No promise of a payment-provider refund or restoration is added. All amounts and plan names in the diagrams are fictional.

Validation: pnpm build and pnpm check:search passed (482 keyword checks, 802 result anchors). The initial unused-plan search missed the refund section; aligned the English wording with that query and reran successfully. All 107 generated HTML pages, 9,038 internal references, preserved old anchors and new section anchors passed. All 138 SVGs parse and regenerate byte for byte; the prior 132 are unchanged. Chromium checks cover eight bilingual desktop/mobile light/dark cases, 24 image-viewer interactions, corresponding-language navigation and six SVG bounds/overlap checks; diagrams and representative article layouts are visually reviewed. The existing non-blocking bundle-size advisory remains. No real upgrade, activation, refund or production database operation was performed. Temporary validation scripts/images and preview processes are removed before committing; Pages and live assets are verified separately after pushing.

# Billing and missing-payment follow-up audit — 2026-11-05

Rechecked the recent bilingual purchase, renewal, traffic-reset and fiat/crypto top-up additions against the maintained panel at 6f70f4370. Sources include plan-management controls and translations, API early-renewal availability, reset eligibility/pricing and the scheduled reset path, gateway selection, crypto transfer/QR components, the full-page counter template and script, payment-record filtering and the feedback service/model. The purchase/reset/renewal explanations remain consistent with those paths; no authenticated payment or account operation was performed.

Made the missing-payment entry explicit in both the transfer instructions and the detailed feedback section: full Cashier page, Crypto Order Records below the payment area, and the original order's action. Distinguished the embedded payment dialog, the under-five-minute action that reopens the order, the initial 48-hour submission window and older feedback still in progress. Matched actual button/state labels in each language, including the English row button Report missing payment versus the dialog title Missing Credit Feedback. Explained optional issue details, a locked existing transaction hash, confirmation/review/resubmission states and separate verification of credited funds and plan activation. Added paired fictional SVGs showing the entry and form, without real payment data.

Unified cryptocurrency prose while preserving the literal Chinese UI name, aligned Cashier and Top-up History references, removed duplicate confirmation-state and purchase-check prose, and corrected generic figure captions. Existing URLs and section anchors are preserved. The nine provider cards and affiliate URLs remain unchanged, with no KVM wording reintroduced.

Validation: pnpm build and pnpm check:search passed (470 keyword checks, 796 result-anchor checks); all 107 generated HTML pages and 9,018 internal link/asset references passed. All 132 SVGs parse and regenerate byte for byte; the prior 130 are unchanged. Chromium passed eight bilingual desktop/mobile light/dark cases, 64 image-viewer interactions, support-to-feedback navigation, matching-language links and bounds checks for all 16 recent billing SVGs. Visually inspected both new diagrams and representative desktop/mobile article views. Early temporary checks assumed extensionless language links and matched the viewer image as well as the article image; corrected the check selectors and reran successfully. The existing non-blocking bundle-size advisory remains. Temporary validation files and preview are removed before committing; remote publication is checked separately after pushing.

# Plan operations, payment flows and provider summaries — 2026-11-05

Checked the maintained panel at 6f70f4370: shop confirmation and billing controls, purchase and renewal policies, plan-management templates/translations, traffic-reset model/controller and scheduled renewal/reset flow, payment gateway selection, and the counter's fiat/crypto components. Removed obsolete early-renewal instructions: the current API disables that action and the website offers none. Explained buying ahead at the current store price instead. Added purchase, auto-renewal and reset steps, including renewal-target replacement, current reset pricing, repeated charges, unchanged expiry, queued-plan priority and result verification. Consolidated duplicate purchase steps while preserving prior headings and anchors.

Separated fiat and cryptocurrency top-ups. Fiat troubleshooting tells users to refresh checkout to automatically reselect the payment gateway; this matches source and the read-only 2026-11-05 AI FAQ's refresh advice, without promising every random selection must differ. Crypto instructions cover asset/network, account-credit versus on-chain amount, exact/minimum rules, withdrawal fees, address-only QR, expiry, confirmation and missing-credit handling. Network choice follows the order rather than the FAQ's overbroad single-network suggestion. Paired support pages link to both flows. No personal account data from the browser session is included.

Added eight generated SVGs for purchase, renewal, traffic reset and crypto top-up, and redrew the two purchased-plan illustrations. Aligned English UI labels and Chinese Active status, using fictional prices, records and an invalid payment address. All ten URLs use v=20261105-3; the other 120 SVGs are unchanged. All 130 SVGs regenerate byte for byte.

Changed the provider-panel statement to the user-requested reputation-only wording in both languages. Added brief service descriptions instead of new logo assets, omitting virtualization terminology as requested and preserving all nine affiliate URLs byte for byte and their sponsored/noopener attributes. Product descriptions were checked against official sources: [AkileCloud](https://akile.ai/about), [ISIF Cloud](https://cloud.isif.net/vm), [RFC Host](https://www.rfchost.com/), [Nube Cloud](https://nube.sh/en-us), [DMIT](https://www.dmit.io/), [HytronVPS](https://hyvps.hytron.io/), [Vultr](https://blogs.vultr.com/milan-cloud-data-center-region), [VMRACK](https://www.vmrack.net/) and [LamHosting](https://lamhosting.com/). No fixed price, stock, performance guarantee or ranking was added. Vultr's main site blocked automated retrieval; its official publication supports the multi-region compute description. Referral attribution is not tested.

Validation: pnpm build, pnpm check:search (464 keyword checks and 796 result anchors), git diff --check, 107 generated HTML pages and 9,012 internal references passed. Billing-page Chromium checks covered eight bilingual desktop/mobile light/dark cases, 40 image-viewer interactions, corresponding-language links, six section anchors and support-to-guide navigation, plus ten SVG bounds/overlap checks. Provider checks added 16 bilingual cases at 320, 390, 768 and 1440 px in both themes, verifying nine URLs, descriptions, touch-target sizes, keyboard focus and no overflow/clipping. All ten diagrams and representative article/provider layouts were visually inspected. A check against a preview left running across a rebuild timed out; the final run after restarting and waiting for hydration passed without captured errors or overflow. Lazy images were decoded before final screenshots.

The existing non-blocking bundle-size advisory remains. No actual purchase, payment, renewal or reset was performed, and no panel source or production setting was changed. Temporary checks and preview processes were cleaned up before committing; Pages publication is verified separately after pushing.

# Bilingual top-up illustrations — 2026-11-05

Added four generated SVGs to the existing top-up sections: Chinese and English cashier scenes, plus paired top-up-code and credited-history scenes. The diagrams follow the current counter components, recharge template and material translations, use fictional channel/amount/code/record data, and reuse the existing accessible image viewer. Corrected the English instructions to match the actual Redeem Code and Top-up History labels. Existing article paths and anchors are unchanged.

Validation: `pnpm build`, `pnpm check:search` (448 keyword checks and 786 result anchors), `git diff --check`, all 107 generated HTML pages and 8,972 internal references passed. All 122 SVGs parse and regenerate byte for byte; the existing 118 remain unchanged. Chromium passed eight bilingual desktop/mobile light/dark page cases, 16 image-viewer interactions, matching-language navigation and four SVG text-bounds/overlap checks with no overflow or captured errors. Visually inspected all four new diagrams. The existing non-blocking bundle-size advisory remains. No real payment or authenticated production flow was performed. Temporary checks and previews were removed before committing; Pages publication is verified separately after pushing.

# Complete top-up instructions — 2026-11-05

Added paired `#top-up` sections to the existing plan guides and direct links from both homepages and account indexes. The guide now covers checkout, current payment methods and limits, CNY/USD input and confirmation, payment details, credited records, top-up codes, expired/pending orders and missing payments. Existing automatic-purchase and crypto-feedback sections remain the detailed destinations, with their anchors preserved.

Checked against the panel's counter App, payment amount form, common payment flow, counter translations, counter template, `/user/code` routes and code redemption controller. No fixed channel availability, rate, fee or crediting time is promised. `pnpm build`, `pnpm check:search` (448 keyword cases, 786 result anchors), all 107 generated HTML pages with 8,964 internal references and `git diff --check` passed. Chromium passed eight bilingual desktop/mobile and light/dark cases with matching-language navigation and no overflow or page errors; the new section was visually inspected. The existing non-blocking bundle-size advisory remains. No real payment or authenticated production flow was performed. Temporary checks and preview processes were removed before committing.

# Bilingual guide audit and VPS links — 2026-11-05

Reviewed all 53 Chinese/English page pairs and 118 illustrations. Focused implementation checks used the maintained working copies of `dler-panel` `6f70f437`, `oix-server` `ce11f871`, `dler-webapi` `6ce0a4e9`, `oixCloud` `4cfcc139`, `FlClash` `20f53a8d0`, `oixClash` `0c7def8` and `OpenClash` `8ceb9d1f`. Existing unrelated client/server working-tree changes were left untouched. Public platform references and linked GitHub documentation were also checked; the dedicated core release was verified through GitHub's release API.

Corrected Home ISP filtering so a client chain retains both its entry line and ISP, separated full-path relays from domain-specific alternatives, limited Apple editing instructions to verified platforms, and clarified selection and exit verification. Removed unsupported performance guarantees, third-party IP-classification claims, fixed IXP latency ranges and volatile binary sizes. Consolidated Google sign-in troubleshooting while retaining existing headings, aligned client names and menu terminology, distinguished local IPv6/DNS capture from server IPv4 Only, and clarified router startup versus actual LAN connectivity. OpenClash instructions now identify the dedicated core download, validate a temporary binary before replacement, cover small-flash paths and describe backup recovery. Existing article URLs, prior anchors and legacy fragment mappings remain intact; the duplicate IXP anchor was removed.

Updated the paired node-filter and OpenClash illustrations, fixed two overlapping English annotations, corrected four English image dimensions and normalized shared image references. All eight changed SVG URLs use `v=20261105-3`. All 118 SVGs regenerate byte for byte. The text-overlap scan's remaining two candidates are background tab icons covered by the Add Proxy sheet, confirmed visually; no drawing change is needed.

The relay guides display nine supplied affiliate links in a prominent panel immediately below the page title, using the requested Chinese statement and its English equivalent. Only provider names and links are shown, with an affiliate label, `rel="sponsored noopener"`, three desktop columns, two phone columns and visible keyboard focus. Both locales preserve the supplied URL parameters exactly. No provider ranking, product description, pricing or performance claim was added.

Validation: `pnpm build`, `pnpm check:search` (448 keyword checks and 784 result anchors), `git diff --check`, 107 generated HTML pages and 8,954 internal link/asset/anchor references passed. Checked paired heading structures, image dimensions, duplicate IDs, unused SVGs and figure cache versions. The initial Chromium audit covered all 106 articles at 1440 px light and 390 px dark, including 212 corresponding-language switches. The final focused run covered 72 page cases in both themes at those widths, 72 language switches, 64 image-viewer interactions, 16 searches and 16 legacy redirects. Eight additional bilingual panel cases at 320 px and 768 px verified all nine links, unclipped labels, touch-target height and keyboard focus. No page overflow, broken images or captured browser errors occurred. Visually inspected all illustration contact sheets, corrected English figures and representative article/panel screenshots. Vite emitted the existing non-blocking bundle-size advisory; Chromium required the host launch permission after the sandbox blocked its macOS rendezvous port.

All 62 previously linked external endpoints returned HTTP 200/206, and the linked public section anchors were checked. Six of the nine new affiliate URLs were reachable; RFC Host, DMIT and Vultr returned Cloudflare challenge/block pages to automated requests, so their onward navigation and referral attribution are not verified. Their supplied URLs are retained. No live account, database, relay, node or device configuration was modified, and no proxy-connectivity or authenticated production-flow acceptance test was performed. Temporary checks and preview processes were cleaned up before committing; GitHub Pages publication is verified separately after pushing.

# Internal/external relays and streaming unlock — 2026-11-05

Checked against `dler-panel` `6f70f437` (relay controllers and path services, external rule validation, subscription generation, unlock eligibility and saving, templates, translations and list scripts), `oix-server` `ce11f871` (TCP/UDP routing precedence, unlock fallback and personal-port hostname matching) and `dler-webapi` `6ce0a4e9` (external relay records). Expanded the paired relay guides with multihop versus alternative targets, priority and status semantics, dedicated-IP selection, shared-segment effects, protocol keep/conversion setup, destination and DNS fields, domain/IP matching, bulk deletion, HTTP/3/IPv4 Only/WARP interactions, performance and troubleshooting.

Corrected the previous claim that the external destination check proved reachability: it only identifies system nodes and updates port guidance. Documented the personal-port hostname matching boundary, including rejection of unidentifiable names, raw-UDP suppression with nonempty matching rules and the inability to filter final websites inside an encrypted landing tunnel. Expanded streaming instructions with automatic save, restore-default behavior, inconsistent settings, scope and subscription-refresh requirements. Clarified WARP precedence (including its ordinary-egress fallback), final-hop unlock settings and possible region changes when unlock outbounds fail.

Redrew the Chinese/English internal path illustrations with three nodes and the current six-category bar. Added paired external relay and streaming illustrations, using fictional nodes, addresses and service names. Reused the tab drawing, removed labels made obsolete by the replaced scene, aligned English controls with the panel, shortened Chinese captions and moved the Saved label clear of its annotation. All six figure URLs use `v=20261105-2`; existing HTTP/3, WARP and IPv4 Only SVGs are unchanged. Account indexes now link directly to streaming setup; article paths, prior streaming fragments and legacy guide mappings remain usable.

Validation: `pnpm build`, `pnpm check:search` (448 keyword checks and 776 result anchors), `git diff --check`, all 107 generated HTML pages and 8,908 internal links/assets/anchors passed. Verified 53 locale pairs and parsed all 118 SVGs. The final Chromium run covered 32 page cases at 1440 px and 390 px in light/dark mode, 48 language switches, 24 image-viewer interactions, 64 section-anchor checks, 16 searches, 16 legacy redirects and six SVG bounds checks, with no horizontal page overflow or browser errors. Visually inspected all six illustrations and both locales on desktop/mobile. An initial standalone-SVG screenshot timed out; rendering SVGs inside a plain HTML document resolved the capture issue. Vite emitted the existing non-blocking bundle-size advisory.

Unauthenticated requests to the internal relay, external relay and media-unlock panel URLs all reached the login page. No live account, relay, streaming setting, database or node was modified, and no proxy-connectivity or authenticated production-flow test was performed. Temporary checks and previews were cleaned up before committing. Documentation publication is separate from panel/server deployment.

# HTTP/3 transport and smart fallback — 2026-11-05

The guide previously mentioned HTTP/3 only in routing restrictions and comparisons; it had no dedicated tutorial or illustration. Checked the maintained behavior against `dler-panel` `6f70f437` (`Http3Service`, `NodeSettingsResolver`, subscription capability gating and transport generation, HTTP/3 templates, translations and shared batch scripts) and `mihomo-oix` `1ca10235` (transport selection, connection racing and retry cooldown). Added paired `/account/http3` pages with setup, subscription refresh, per-address dedicated-IP scope, all three transport states, filtered bulk operations, performance limits and troubleshooting. They distinguish HTTP/3's TCP fallback from WARP's egress fallback and explain its interaction with IPv4 Only and internal relays without assuming client/platform parity.

Added Chinese/English generated SVG illustrations showing TCP, HTTP/3 with fallback, HTTP/3 only and a fictional dedicated IP. Linked the tutorial from both account indexes, navigation, node guides and exit guides. Search normalizes `HTTP3` and `HTTP/3` to the same term and has focused bilingual search cases. Existing article paths and legacy guide mappings are unchanged.

Validation: `pnpm build`, `pnpm check:search` (430 keyword checks and 768 search-result anchors) and `git diff --check` passed. Checked all 107 generated HTML pages, 8,876 internal links/assets/anchors, 53 locale pairs and 114 SVG files. Chromium covered 32 page cases at 1440 px and 390 px in light/dark mode, corresponding-language and section navigation, image enlargement, both search spellings and legacy-fragment redirects. Rechecked the eight HTTP/3 page cases after shortening a Chinese illustration caption to avoid a line-leading comma. Both browser runs had no horizontal page overflow or browser errors; both SVGs and both languages were visually inspected. Vite emitted a non-blocking bundle-size advisory.

An unauthenticated request to the HTTP/3 panel URL reached the login page. No live account, subscription, relay or node settings were changed; this verifies the documentation against maintained source, not device-specific connectivity or production client availability. Temporary validation scripts, screenshots and preview processes were cleaned up before committing. Documentation publication remains separate from panel and client deployment.

# IPv4 Only, WARP preferences and bulk routing controls — 2026-11-05

Checked against `dler-panel` `6f70f437` (IPv4/WARP services, node-setting eligibility, routing templates, batch/list scripts, route registrations and paired UI labels) and `oix-server` `ce11f871` (IPv4-only destination enforcement and internal-relay propagation). The paired exit guides now explain IPv4 Only scope, IPv6-only destination failures, synchronization and reconnecting without a subscription refresh, preserved relay rules, WARP preference override/restoration, smart fallback, performance limits and bulk-operation selection/partial results. The account indexes, navigation, node and Home ISP guides use the same terminology and restrictions. Eight obsolete panel links now point to `/user/media-unlock`; the new control links to `/user/ipv4-only`. The documentation's existing article paths and legacy guide fragments remain intact.

Added a Chinese/English IPv4 Only batch-selection illustration and redrew both WARP illustrations with the compact node table, egress preference and IPv4 Only management link. All four are generated SVGs with fictional data. The full link audit also found and corrected the English Home ISP guide's existing FlClash chain fragment from `#chains` to `#proxy-chains`.

Validation: `pnpm build`, `pnpm check:search` (418 keyword checks and 752 search-result anchors) and `git diff --check` passed. All 105 generated HTML pages, 8,598 internal links/assets/anchors, 52 locale pairs and 112 SVG files passed the static audit. Chromium checked 32 page cases at 1440 px and 390 px in light/dark mode, 40 corresponding-language navigations including the new section fragment, 40 section-anchor checks, 16 image-viewer interactions and eight legacy-fragment redirects. The final fresh VitePress preview run had no page overflow or browser errors. Visually inspected all four routing illustrations and both languages on desktop/mobile. Vite emitted its non-blocking bundle-size advisory.

The new panel URLs and the WARP/HTTP/3 pages reached the login page in unauthenticated HTTP checks. This confirms link reachability, not authenticated feature deployment. No live account, database or node settings were modified, and no live proxy connectivity was tested. Temporary validation scripts and screenshots were removed before committing; documentation publication and panel/server deployment are separate operations.

# Smart Selection leaves out Home ISP on plans with optimized lines — 2026-11-03

Checked against the panel's default-line selection (`dler-panel` `app/Services/Subscription/SubscriptionConfig.php` `allowsLine()`, `app/Services/Subscription/SubscriptionManager.php` `defaultLineTags()` and `selectItems()`, `app/Services/Subscription/NodeCatalog.php`). Without a custom filter, plans with Fusion get their permitted Fusion and GIA lines, plans with CIA / IXP get CIA + IXP, and neither includes Home ISP even when a node is included by default; plans with Edge only still get all permitted nodes, which is Edge, Home ISP nodes included by default and the account's dedicated IPs. Custom filters, ordinary subscriptions and fallbacks are unchanged. The paired subscription, node and Home ISP guides now state this, and the smart-subscription row no longer says dedicated IPs are always excluded.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed. No navigation, anchors or illustrations changed.

# Automatic renewal follows one renewal plan and can be toggled freely — 2026-11-03

Checked against the panel's renewal-target change (`dler-panel` `app/Models/Bought.php` `renewalTarget()` and `STATUS_AWAITING_RENEWAL`, `app/Command/Job/FinanceJob.php` `switchToIdlePlan()`, `processAutoRenewal()` and `terminateService()`, `app/Controllers/UserController.php` `renewPlan()`, `activatePlan()` and `earlyRenew()`, `app/Services/ShopPolicy.php` `renewEnableError()`, `app/Services/OrderService.php`, `app/Services/DedicatedIpPlanPolicy.php`). Only one plan has automatic renewal on at a time and it is renewed once all plans are used up; turning it on elsewhere, ticking it at purchase or renewing early switches it off for the previous plan. Turning it off no longer forfeits the renewal price and it can be turned back on. A plan with automatic renewal on that is replaced by a queued plan becomes awaiting renewal, keeps its stock unit and renews at its original price when the queue is used up, or ends then. The paired plan guides add an `#auto-renew` subsection in place of the irreversible-disable warning, update the flowchart, comparison table, stock table, manual activation, goal table and continuation checklist; the expected plan expiry row in both node guides now adds the period of whichever plan has automatic renewal on.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed; the flowchart was checked in headless Chromium at 1280px and 390px in light and dark mode with no horizontal page overflow.

# Plan continuation flowchart — 2026-11-03

Checked against the panel's continuation order (`dler-panel` `app/Command/Job/FinanceJob.php` `autoRenew()`, `switchToIdlePlan()`, `processAutoRenewal()` and `tryTrafficReset()`, plus `app/Services/AccountBalance.php` `charge()`). The "续费与自动切换" / "Renewal and automatic switching" sections in `docs/account/plans.md` and `docs/en/account/plans.md` now open with a paired flowchart: at expiry the first queued plan activates, otherwise automatic renewal charges the renewal price from balance including commission, otherwise the plan ends; when traffic runs out before expiry the first queued plan activates and the old plan ends without keeping its remaining time, otherwise an enabled automatic traffic reset charges the reset price, otherwise the plan stays at low speed until expiry. The chart is HTML styled in `docs/.vitepress/theme/style.css` with theme variables, so it follows light and dark mode, switches to a left-hand trunk below 640px, and is hidden in search excerpts like the illustrations.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed; desktop (1280px) and mobile (390px) pages checked in light and dark mode in headless Chromium, with no horizontal page overflow.

# Plan stock returned when a record ends early — 2026-11-03

Checked against `dler-panel` commit `89921861b` (`FinanceJob::deactivateActivePlans()`, `UserController::parkActivePlanForSwitch()` and `upgradePlan()`, `RefundService`) and the stock rule in the panel's `AGENTS.md`. Each queued or active record holds one unit, returned when the record ends or moves to another plan; automatic renewal carries the unit to the new period. The stock table in both plan guides now returns a unit for the replaced plan when a queued plan takes over automatically, for a manual activation that ends the original plan, for the original plan of an upgrade or exchange, and for a refund to balance; the lead paragraphs and the sold-out answer in `docs/help/support.md` and `docs/en/help/support.md` no longer say switching never returns stock.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Automatic traffic reset without the 3-day cutoff — 2026-11-03

Checked against the panel's reset rule (`dler-panel` `app/Models/Bought.php` `trafficResetBlocker()`, `app/Command/Job/FinanceJob.php` `tryTrafficReset()`, and the `bought.traffic_reset_*` and plan notification copy in `resources/lang/material/{zh-cn,en}.php`). The panel no longer skips the reset in the last 3 days before expiry; it resets whenever traffic runs out before expiry and the plan still renews at expiry as set. The paired automatic traffic reset paragraph, the comparison table row and the "when traffic runs out" checklist in `docs/account/plans.md` and `docs/en/account/plans.md` drop the 3-day exception and note the renewal at expiry; the English switch name now matches the panel's "Automatic traffic reset".

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Automatic traffic reset label — 2026-11-03

Checked against the panel's purchase-record guide card, switch, confirmations and notifications (`dler-panel` `resources/lang/material/zh-cn.php` keys under `bought.*`, `account_overview.*` and the plan notifications, plus `app/Services/Notification.php`). The panel now calls the feature 自动重置流量, so the Chinese pages `docs/account/plans.md` and `docs/account/traffic.md` use that name in prose, the comparison tables and the `#traffic-reset` heading; the anchor is unchanged. The English pages already say "automatic traffic reset" and are unchanged.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Manual activation threshold and switching cost — 2026-11-03

Checked against the panel's manual activation rules (`dler-panel` `app/Models/Bought.php` `MIN_ACTIVATION_MINUTES`, `app/Services/ShopPolicy.php`, `app/Controllers/UserController.php` `SWITCH_COST_MINUTES`, and the `bought.activation_loss_html` copy in `resources/lang/material/{zh-cn,en}.php`). The paired manual activation paragraphs in `docs/account/plans.md` and `docs/en/account/plans.md` now state a 2-hour switching cost instead of 24 hours, and that a queued plan with less than 6 hours remaining has no activation option and takes over automatically in queue order.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Traffic reset price wording — 2026-11-03

Checked against the panel's purchase-record guide card and switch (`dler-panel` `resources/lang/material/{zh-cn,en}.php`, keys `bought.traffic_reset_guide` and `bought.traffic_reset_each`). The automatic traffic reset subsection in `docs/account/plans.md` and `docs/en/account/plans.md` no longer explains how the reset price is derived when a plan has none set; it now points to the price shown under the switch in the purchase record. Coupon discounts still do not apply to it.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# 100% illustration coverage, IXP, Home ISP, OpenClash oix kernel and traffic exhaustion rules — 2026-11-03

Achieved 100% interface illustration coverage across all 44 documentation tutorial topics (55 bilingual scene pairs, 110 SVG illustrations total) by rendering and embedding four new paired illustrations:
- `openclash-version-{zh,en}.svg`: visualizes LuCI Version Update with CPU target architecture (`linux-arm64`), Meta/oix core row, version update trigger, and automatic install to `/etc/openclash/core/clash_meta` with `4755` permissions;
- `flclash-windows-dll-{zh,en}.svg`: visualizes the Windows missing `VCRUNTIME140.dll` system error dialog, Microsoft Visual C++ 2015–2022 Redistributable installation wizard, and `winget` command line fix;
- `helper-linux-{zh,en}.svg`: visualizes Linux terminal Docker Compose syntax check, background service launch, port mappings, and `/status` JSON readiness check;
- `start-concepts-{zh,en}.svg`: visualizes the complete end-to-end network architecture model spanning local traffic capture (System Proxy / TUN / VPN), routing rule matching, policy group & proxy chain re-routing, and dedicated transit / Home ISP exits.

Added paired guides `docs/account/home-isp.md` and `docs/en/account/home-isp.md` covering Home ISP residential broadband exits (static and dynamic), default inclusion and line filtering, the rationale for pairing with optimized entries, server-side internal relays via the website panel, and client-side proxy chains on Apple platforms (oixCloud) and cross-platform (FlClash for oixCloud), along with verification and troubleshooting steps.

Added paired IXP Cloud Interconnect sections (`## IXP 云网互联节点 {#ixp}` / `## IXP Cloud Interconnect nodes {#ixp}`) in `docs/account/nodes.md` and `docs/en/account/nodes.md`, detailing dedicated interconnect routes (Guangdong–Hong Kong ~30–45 ms, Shanghai–Japan ~40–55 ms), plan eligibility (Pass Alu, Pass Bronze and higher), official-client dynamic address resolution, default inclusion in subscriptions and Smart Selection, and access prerequisites (cloud-optimized BGP ingress channels, seamless client dynamic mapping, and recommendations for users to deploy dedicated cloud instances as ingress fronts).

Updated the OpenClash guides `docs/other/openclash.md` and `docs/en/other/openclash.md` with section 6 covering how to replace and update the oix kernel aligned with verified OpenClash source code: core binary is `clash_meta` (`/etc/openclash/core/clash_meta`, or `/tmp/etc/openclash/core/clash_meta` when `small_flash_memory` is enabled), online updates via LuCI Plugin Settings → Version Update, manual SCP/SSH replacement with `mihomo-${CPU_MODEL}-${CORE_LV}.gz`, decompressing via `gzip -dc`, executable permissions `chmod 4755`, version verification with `/etc/openclash/core/clash_meta -v`, and storage/architecture prerequisites.

Updated the plan guides `docs/account/plans.md` and `docs/en/account/plans.md` to accurately distinguish between plan expiry and traffic exhaustion: traffic exhaustion checks queued plans first, then automatic traffic reset (subject to balance and the 3-day pre-expiry exclusion), while automatic renewal runs strictly at expiry and is never triggered prematurely by running out of traffic. Added automatic traffic reset to the purpose tables.

Beautified the "使用指南" / "User Guide" homepage (`docs/index.md` and `docs/en/index.md`) with feature card icons, refined action links, expanded task quick-navigation including Home ISP, and enhanced card hover transitions in `style.css`.

Updated navigation (`navigation.json`), account indexes (`account/index.md`), cross-links in `nodes.md`, `relay.md`, `subscriptions.md`, legacy fragment mapping in `index.js`, search aliases in `search.mjs` and keyword regression cases in `scripts/search-cases.json` (including Home ISP, OpenClash kernel and IXP terms). All changes were committed directly on `main` without creating worktrees or branches.

Validation: `pnpm build`, `pnpm check:search` (412 keyword checks and 744 result anchors) and `git diff --check` passed.

# Renewal rules: traffic reset and dedicated IP renewal — 2026-11-03

Updated the traffic and plan guides for the panel's new rules: automatic renewal happens only at expiry; running out of traffic first tries queued plans, then, if the record's automatic traffic reset switch is on, clears used traffic at the reset price without changing the expiry. Added an anchored subsection for automatic traffic reset: it is off by default and carried over on renewal; the reset price falls back to the current store price for that billing period, not the renewal price; turning it on after traffic has run out resets within about a minute; there is no reset in the last 3 days before expiry; developer and pay-as-you-go plans do not offer it. Adjusted the statements that topping up never restores traffic. The dedicated IP section now explains that the expected plan expiry adds one period when the plan auto-renews, that an expired IP gets one more renewal attempt before reclaim, that IPs on nodes under maintenance stay visible and are kept for up to 14 days after expiry, and that automatic IP renewal reserves balance for the plan renewal when the extension depends on it. The benefit credit section now excludes plans whose traffic was reset for a fee. Coupon discounts do not apply to the reset price.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Early renewal pricing — 2026-11-03

Updated the early-renewal row in both plan guides to the panel rule: early renewal charges the record's current renewal price, the same amount automatic renewal would charge; a discount code applies only if it is cheaper than that price; developer plans renew automatically at expiry and do not offer early renewal. Anchors, navigation and search cases are unchanged.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Dedicated IP deposit waiver rules — 2026-11-03

Replaced the 12-month waiver row in both node guides with the panel's two rules: a purchase or renewal of 6 months or more needs no deposit for that order while a deposit already paid stays held, and once the same IP has 12 months paid in total (including automatic renewals) no deposit is needed and a deposit already paid goes toward the renewal that reaches 12 months. The cumulative rule is not limited by plan expiry, unlike a single 12-month purchase. The collection, top-up and complaint text no longer says a forfeited deposit is always paid again at the next renewal, since waived orders do not collect it. Matches clause 1.10 of the Terms of Service. Anchors, navigation and search cases are unchanged.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Dedicated IP deposit waiver for 12 months — 2026-11-03

Added a row to both node guides' deposit tables: buying or renewing 12 months at once requires no deposit, a deposit already paid goes toward that renewal's rent with any excess returned to account balance, and monthly automatic renewals still top it up. This matches the panel change and clause 1.10 of the Terms of Service. Added a search term for the waiver. Anchors and navigation are unchanged.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Dedicated IP deposit forfeiture — 2026-11-03

Updated both node guides to the panel rule that an abuse complaint forfeits the IP's whole deposit, which is not returned and must be paid again at the next renewal; only when no deposit is held are handling fees charged to balance and commission. A deposit that was not forfeited returns in full 14 days after release. The guides no longer describe offsets or remainders, explain that the deposit guarantees the IP is not abused, and mention the details opened by clicking the product-list deposit chip. Anchors, navigation and search cases are unchanged.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Dedicated IP deposit wording — 2026-11-03

Rechecked the Chinese deposit subsection against the panel at `9e41f5dea` and clause 1.10 of the Terms of Service. The table, callout and complaint warning now use the same refund term as the terms (退还), and the callout says the deposit is not returned to the original payment method (不会原路退回). The English page already matched. The deposit is charged separately for each IP, as both guides already state. The complaint warning in both languages now says late complaints may still lead to additional charges, rather than that they are always charged. Anchors, navigation and search cases are unchanged.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed.

# Dedicated IP deposit and abuse fees — 2026-11-03

Checked the paired node guides against the panel at `e5484cf54`, including product deposit configuration, purchase and renewal collection, the admin abuse-fee flow, the 14-day return after reclamation, account-deletion blocking and clause 1.10 of the Terms of Service. Added a `#ip-deposit` subsection to both node guides covering collection, renewal top-up, where the deposit appears, the automatic return, the deletion restriction and abuse fees, with a callout that returned deposits go to account balance, cannot be withdrawn or refunded to the original payment method, and can only be spent. Auto-renewal charge conditions and the purchase checklist now mention the deposit; the fair-use violations sections link to the new subsection. Balance-only payment of the deposit is intentionally not described. No navigation or existing anchors changed.

Validation: `pnpm build`, `pnpm check:search` (380 keyword checks, including a new deposit case, and 712 result anchors) and `git diff --check` passed. These are local documentation checks; the panel change has not been deployed.

# Home ISP relay exit eligibility — 2026-11-02

Updated the paired node and relay guides against the panel at `4edf5aa41fa2b34133e02cb77ae2970349191a84`: Home ISP nodes excluded from default subscriptions can be internal relay targets/exits, while entry and intermediate-hop restrictions remain. External relay, HTTP/3, WARP and streaming-unlock restrictions are unchanged; manual administrator bans still apply to both entries and exits. No navigation, anchors or illustrations changed.

Validation: `pnpm build`, `pnpm check:search` (370 keyword checks and 710 result anchors), and `git diff --check` passed. All 304 local links and anchors on the four edited pages resolve. The four pages passed 1440px and 390px checks with no page overflow or broken loaded images; visually checked Chinese desktop and English mobile text. Language switching retained the node article and `#isp-routing` anchor, with no browser warnings/errors captured. These are local checks; the panel behavior and these guide changes have not been deployed or published.

# Home ISP node guidance — 2026-11-02

Reviewed the maintained panel at `3b8f88d826073f141fd65974550ce4194df8bfd1`, including node classification, plan access, subscription selection, routing eligibility and displayed labels. The paired node and subscription guides now explain static/dynamic Home ISP categories, per-node default inclusion, explicit ISP selection and traffic-routing restrictions. Relay and WARP/streaming guides link to the common eligibility explanation. CIA and GIA use Basic Optimized Network and Premium Optimized Network; CIA retains its best-effort description. Existing paths, navigation and legacy fragment mappings are unchanged.

The panel homepage is being updated separately in the same task with Home ISP and the renamed network categories in five languages. Its copy focuses on network features and advantages; operational rules remain in the user guide. No private source snippets, credentials, live subscription addresses or account data were added.

Validation: `pnpm build`, `pnpm check:search` (370 keyword checks and 710 result anchors) and `git diff --check` passed. All 586 local links and anchors on the eight edited article pages resolve. All eight pages passed 1440px and 390px checks with no page overflow or broken loaded images; visually inspected the Chinese desktop and English mobile Home ISP sections. Desktop language switching retained the corresponding article and `#home-isp` anchor, and no browser warnings/errors were captured. These are local documentation checks, not production subscription or routing acceptance tests. Publication is verified separately after pushing main.

# Proxy chains and illustrated onboarding — 2026-11-02

Checked chain behavior against the maintained Apple client at `6286b84b2264bb743a727c81b07422f6c3ebf6f1` and FlClash for oixCloud's chain model, editor and configuration generation at `240f3e9f6`. The relevant FlClash files have no uncommitted edits; unrelated startup work in that checkout was left untouched. Website illustrations follow the read-only panel templates at `a3b0ae29b`; the OpenClash view follows `82ba1399`. These are implementation references, not a claim that every deployed page or installed release has the same controls.

- Apple chains now allow all five policy-group kinds at any hop. The guide explains entry eligibility, later groups routing through preceding hops wherever referenced, derived health tests, DIRECT/REJECT and nested-group exceptions, conflicts and Apple TV's separate group selection
- FlClash for oixCloud now exposes each enabled chain by its name in the proxy list and rule targets. The guide retains the derived exit option, explains selector membership and warns that applying a conflicting chain may disable an older one
- Updated the four bilingual chain illustrations and their generator. Added 28 interface illustrations (14 per language) and placed them at the relevant inputs, switches and results; existing client illustrations are reused in shared first-use, filtering and diagnostics articles. The paired guides now illustrate 40 of 43 tutorial topics
- Illustrations use public interface labels, highlighted controls and fictional values. They are explicitly labeled simulations, not captured client screenshots. No flowchart assets remain. Concept and command-focused topics are not padded with unrelated interface pictures
- Final review aligned the Apple Add Proxy bottom sheet and Continue button, the ticket issue/client choices, and relay add/reorder controls with maintained views. Corrected the English custom-node title, restored Markdown list parsing after figures, and explained WARP automatic saving with relay cleanup described before enabling
- Preserved article paths, navigation, existing anchors and legacy panel fragment mappings. No private client source, real tokens, subscription URLs, account data or diagnostic bundles were added

Validation: `pnpm build`, `pnpm check:search` (350 keyword checks and 702 result anchors) and `git diff --check` passed. Both illustration generators reproduce all 102 SVG files byte-for-byte. Generated-site checks resolved 8,200 internal file/anchor references across 103 HTML pages, confirmed 51 paired locale heading structures and parsed all 102 SVG images. Checked the 38 edited article pages at 1440 px and 390 px with no page overflow or broken loaded images, inspected text boundaries in all 32 new or updated SVGs, and visually reviewed representative account, Apple TV and node-entry screens. Verified the mobile image viewer opens the new node illustration at original size and checked language switching retains the corresponding explicit chapter anchor. Client or website settings were not changed during validation.

# Apple oixCloud third-party nodes and subscriptions — 2026-10-31

Expanded the paired `oixcloud/proxies` guides with individual nodes, third-party subscriptions, local profile files, updates, rollback and mixed use with managed nodes. Added task links in both client indexes and cross-links in the connection, policy and routing guides. Corrected the earlier claim that file import is an Add Proxy method, and separated node-only URL subscription import from full-profile import. Existing page paths, navigation data, illustrations and legacy fragment mappings are unchanged. Nine new explicit chapter anchors match across languages; existing anchors are retained.

Reviewed maintained Apple client source `190a223542e6679ccb07b0e2d0fba5736f2c88e8`, matching remote main at review time. The reviewed import, subscription, group and localization files are unchanged from release packaging commit `c158d2e7` (2.4 build 548). This is an implementation baseline, not a claim that every release channel or older package exposes every option. No client source or device/account settings were changed.

| Area | Owning implementation and findings |
| --- | --- |
| Add an individual node | AddProxyView, ProxyEditorView and URL parsing: Link, QR Code and Manual use Continue; standalone nodes are saved independently of managed-account login. HTTP(S) proxy URLs require credentials, an explicit port and no destination path; other HTTP(S) URLs take the subscription path. Examples use only schemes present in this parser. Chinese and English control names were checked against Localizable.xcstrings. |
| Subscription versus full profile | SubscriptionFetcher imports supported nodes from ordinary Clash/Surge subscriptions and records skipped items in Activity events. File import belongs to Routing Rules → More → Import Rule Set, where RuleSetFileImport recognizes Clash YAML and Surge profiles and presents an import summary. Full-profile imports can add groups/rules and related resources; local files have no whole-file remote update source. |
| Managed mixed use | ConfigurationStore and Home's node picker retain independent nodes and multiple subscriptions together. Website exceptions can target a third-party node while Home keeps a managed selection. PolicyGroupEditorView's subscription-grouped member picker stores selected node IDs: All selects the current list, not future nodes. URL Test is a verbatim type label in both app languages. Best Available's Include All Proxies is a separate setting and can include third-party nodes. |
| Updates and recovery | Subscription rows expose Update, Edit, failure details and Restore Previous Refresh for eligible third-party sources. SubscriptionEditorView and SubscriptionStore implement interval-in-minutes updates while the app can run and on reopening. Node refresh can replace source parameters and change membership; full-profile sources offer Preview Profile Update. Managed refresh/filtering remains scoped to managed nodes. The guide explains the effect of full imports and rollback before the user takes those actions. |

Pre-publication review checked input methods, actual menu placement, imported content scope, group membership, source-specific refresh and bilingual wording. The first-use guide now points to the separate file-import workflow. No private source excerpts, real node/subscription links, credentials or diagnostic bundles were included.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed. All 342 keyword cases and 694 search result anchors passed, including nine new Apple-client node/subscription queries in both locales. Generated-site checks passed 103 HTML pages, 8,110 internal file/anchor references (including assets), 51 paired locale heading structures and all nine new shared anchors. All ten edited article/index pages passed 1440px desktop and 390px mobile layout checks; the two expanded guides also passed at 320px. No page overflow, broken loaded images or captured browser warnings/errors occurred. Visually inspected the English mixed-group steps at 320px, the Chinese update table at 320px and the English file-import section on desktop. Desktop and mobile language switching retained the matching article and shared chapter hash. These are source and documentation checks, not real-subscription imports or VPN acceptance tests. Publication is verified separately after pushing main.

# FlClash third-party nodes and subscription guide — 2026-10-31

Expanded the paired `flclash/profiles` articles with individual node entry, standalone share-link imports, separate subscription/file imports and mixed use with the oixCloud managed profile. Added task links to both client indexes and cross-links from both proxy and override guides. Existing page paths, navigation data, illustrations and legacy fragment mappings are unchanged. Seven explicit chapter anchors match across languages.

Checked maintained FlClash for oixCloud source at `2082b10e2ca14179d5f76a2983bc91a719e35762`, matching `origin/main` as read with `git ls-remote`. The reviewed feature files and Chinese/English labels have no differences from the current remote `v0.9.2` tag, `3f4c729c6cfe2adf9affd9b58f2712873eb99a93`. This identifies the reviewed implementation; older packages carrying the same version name may expose different menus. Unrelated client working changes were excluded, and no client files or account settings were modified.

| Workflow | Implementation checked and documented behavior |
| --- | --- |
| Individual nodes | Profile menus, `profile_proxy` editor/form, locale labels and configuration assembly: Custom nodes under Proxy chains accepts URI, Quick edit and single-node YAML. Enabled personal nodes are inserted into existing subscription selector groups without requiring a chain. Other groups follow member selection and include-all settings. Same-name definitions replace original nodes, so the guide explains this before the steps. |
| Share links and subscriptions | Add-profile menu, profile actions and Core controller: supported non-HTTP share links create a local node configuration; HTTP(S) URLs download remote profiles. A share link supplies no provider routing rules, so the separate-profile example explicitly adds a MATCH rule. Link and Import config are distinct: the latter builds editable custom content and can replace an existing custom profile's contents. |
| Managed mixed use | Setup actions, provider library, group/member picker and overlay assembly: keep the managed profile selected, reference a third-party library proxy provider from a personal group and target it with a rule. Only nodes are imported from this source; the other subscription's groups, rules, DNS and TUN settings are not applied. Profile-provider eligibility excludes managed profiles, and custom-config import refuses managed URLs. |
| Refresh and recovery | Profile updates, runtime provider menus and provider-library models: independent profiles sync separately from referenced remote providers. Saving a provider registers its source without proving a successful download. Local copies have no remote update source. The guide covers validation errors, missing members, rule priority, fresh-connection checks and removing references before deletion. |

Provider-format references were also checked against the official [Chinese](https://wiki.metacubex.one/config/proxy-providers/) and [English](https://wiki.metacubex.one/en/config/proxy-providers/) mihomo documentation. No private source excerpts, real subscription URLs or credentials were copied into the guide; the node example uses a reserved example domain and an explicit placeholder password.

Pre-publication review rechecked the same feature files at maintained client commit `53661abd0c1cc06146f6a5ab963d17b9e7c78e21`; they still match the reviewed `v0.9.2` implementation. Narrowed the automatic-membership description to account for include-all options, and clarified that replacement applies to importing a whole configuration rather than adding share-link nodes.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed. All 324 keyword cases and 676 result anchors passed, including nine new third-party-node/provider queries in both locales. A generated-site check passed 103 HTML pages, 8,062 internal file/anchor references (including assets), 51 locale heading pairs and the seven new shared anchors. All eight edited article/index pages passed 1440px desktop and 390px mobile checks; the two expanded guides also passed at 320px. No page overflow, broken loaded images or captured browser warnings/errors occurred. Visually inspected the desktop managed-subscription steps and mobile English mixed-use and individual-node steps. Desktop and mobile language switching retained the matching article and new shared chapter hash. These are source and documentation checks, not client installation, real-subscription or VPN connectivity acceptance tests. Publication is verified separately after pushing main.

# Loading performance audit — 2026-10-30

Reviewed the complete generated site, mobile first-screen images, SVG sizes, initial requests, search loading and published compression/cache headers. Followed the installed VitePress 1.6.4 [system-font theme](https://vitepress.dev/guide/extending-default-theme#using-different-fonts) and its existing local-search implementation; no dependency, service or replacement search UI was added.

| Area | Finding and change |
| --- | --- |
| Initial downloads | The default theme preloaded a 67,792-byte Inter Latin font despite an existing system-font fallback. Use `vitepress/theme-without-fonts` and the system stack. Generated HTML has no font preload and the build emits no WOFF2 assets. CSS decreases from 118,676 to 114,191 bytes (21,679 to 20,861 bytes with local gzip). |
| Article first screen | All illustrations were lazy, including images visible near the mobile first screen. Prioritize the first figure on 18 paired topics (36 images), selected from 390px viewport measurements; keep the other 38 references lazy. Preserve SVGs, explicit dimensions, enlargement and all article text. |
| Search previews | Detailed results rendered clipped diagrams and could download them unnecessarily. Hide figures in excerpts, and set priority only in the main guide app; the isolated search-preview app retains lazy loading. In the Kelee Module Hub example, the 6,135-byte Chinese SVG request disappears while the numbered text instructions remain. |
| Search indexes | Confirmed that initial page load does not request the search UI or either locale index; first search loads only the current locale index. Keep existing tokenization and bilingual coverage. A stopword-reduction experiment saved only about 1% compressed and was reverted. Index sizes remain approximately 170 KiB Chinese and 167 KiB English compressed JSON. |
| Hosting and images | Published HTML/CSS/SVG responses already use gzip, ETags and `max-age=600`. The checked 6,548-byte SVG transfers in 1,705 bytes. The 74 SVGs total about 660 KB uncompressed, with no individual file above about 16 KB. Retain vectors and current hosting settings. |

Measurements used identical temporary instrumentation in separate copies of the public build, standard Resource Timing/PerformanceObserver, and a visible 390×844 iframe in the same local desktop browser. Fresh origins were used for the initial-homepage samples; article samples reused shared assets. Illustrative home LCP was 148 ms before / 92 ms after, and article LCP 108 ms / 88 ms. The article's first-figure request began at 40.7 ms / 6.4 ms. First-search query samples were about 216 ms / 206 ms, including the native 200 ms debounce; these do not establish an index-speed improvement. No Chrome DevTools MCP, network/CPU throttling or physical-phone measurements were available, so these are local diagnostic samples, not mobile field Core Web Vitals or guaranteed speed improvements. Instrumentation is outside the repository and absent from the published build.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed. All 306 keyword checks, 662 search result anchors, 103 generated HTML pages, 7,120 internal references, 172 table wrappers and 51 locale pairs passed. Browser checks covered all 102 content pages at 320px, 390px and 1440px (306 cases), with no horizontal overflow or oversized figures. After hydration all 36 priority images remain eager/high and the other 38 remain lazy. English navigation also fits at 768px, 844px, 959px, 960px, 1024px and 1280px. Representative desktop/mobile image viewing, fit-to-screen, closing/focus restoration and Chinese/English compact/detailed searches passed; hidden excerpt images are lazy with zero layout width. No captured browser warnings/errors occurred. Navigation, legacy fragment mappings, search semantics and SVG assets are unchanged. Publication is verified separately after pushing main.

# Bilingual search audit — 2026-10-30

Checked the generated MiniSearch indexes for all 102 content pages and reproduced missing or misleading matches: the Chinese index returned no results for Best Available, Backup, Restore Default or Local Controller; AuthKey and fakeip did not match their spaced/hyphenated forms; TUN could rank STUN first; and an OR query containing a client name could return that client's unrelated pages. Chinese queries on the English site could instead find incidental Chinese router-control labels.

| Area | Correction |
| --- | --- |
| Bilingual content | Use VitePress's search-only renderer to pair sections by heading order/level and include the corresponding translation. Preserve each locale's result URL and actual chapter anchors. Fail the build on mismatched heading structures rather than silently attaching a translation to the wrong chapter. |
| Client feature names | Index text labels from the existing local SVG diagrams, including Kelee Module Hub and other controls absent from article prose. Prefix otherwise ambiguous search-result article titles with the maintained client display name. |
| Tokenization and aliases | Use deterministic Chinese bigrams, NFKC/case normalization, common bilingual feature synonyms and spaced/hyphenated variants. The same self-contained function runs during indexing and browser search without relying on Intl.Segmenter dictionaries. |
| Relevance | Require all query terms, prioritize chapter titles, retain Latin prefix matching and limit typo matching to longer terms. Short acronyms such as TUN no longer use fuzzy matching. Unknown words do not fall back to unrelated client-only results. |
| Regression checks | Add `pnpm check:search` against the actual generated indexes and configured search options. The GitHub Pages build now runs it before publishing. README documents the paired-heading contract and keyword-case maintenance. |

Implementation follows the installed VitePress 1.6.4 / MiniSearch 7.2.0 APIs and their official guidance: [VitePress local search and custom rendering](https://vitepress.dev/reference/default-theme-search), [MiniSearch tokenization and query options](https://github.com/lucaong/minisearch). No search service, dependency or custom replacement search UI was added. Article bodies, navigation, illustrations and legacy redirects are unchanged; only search result title context and indexed text are enriched.

Validation: `pnpm build`, `pnpm check:search` and `git diff --check` passed. The two locale indexes contain all 51 pages / 331 sections each. All 306 keyword checks passed: 302 positive cases find an intended guide within the first five results and four unknown-query cases return no results; all 662 result URLs/anchors resolve. Checks cover Chinese/English aliases in both locales, client-plus-feature queries, fullwidth and uppercase input, AuthKey/fakeip/DOMAIN-SUFFIX variants, a Latin typo and unknown queries. A separate VM checks the serialized tokenizer with Intl unavailable. All 103 generated HTML pages, 7,120 internal references, 172 table wrappers and 51 locale pairs passed existing site checks. Browser verification covered 24 representative queries at 390px/1440px in both locales, detailed/compact results, illustration-only labels, keyboard shortcut/Enter/Escape, clearing, no-result text, and language switching with query persistence and a shared chapter hash. A 320px detailed-results view was visually checked. No horizontal overflow or captured browser warnings/errors occurred in those checks.

Rollup reports the larger search-index chunks; they remain separate, lazy-loaded locale modules. The serialized indexes compress to approximately 170 KiB for Chinese and 167 KiB for English, loaded when using search rather than embedded in each page. Publication and live index behavior are checked separately after pushing main.

# Mobile layout and image viewing — 2026-10-30

Audited all 102 Chinese/English content pages, including both homepages, 172 tables and 74 localized illustration references. The baseline had no page overflow at 390px, but three-column English tables squeezed long descriptions into narrow columns: the client-requirements table had a 268px row and the traffic table reached 365.5px. At 768px, English navigation overflowed the viewport. Direct chapter links could place headings beneath the mobile local navigation. Full diagrams scaled down to the phone width also made interface labels too small to read comfortably.

| Area | Change |
| --- | --- |
| Tables | Keep three-or-more-column tables at least 640px wide on small screens, with at least 160px per column. Scroll within the table rather than the page. Preserve the existing two-column layout. The checked requirements table's longest row falls from 268px to 121px at 390px. |
| Scroll guidance | Render localized hints and labelled table regions. Observe actual table/region dimensions so hints and keyboard tab stops appear only for overflowing tables; mobile wide-table hints also work without JavaScript. |
| Illustrations | Add an explicit enlarge affordance and a shared native-dialog viewer. Open at original size, scroll horizontally/vertically, switch to fit-to-screen, and close without changing the reading position. Restore link focus and reset the diagram's scroll position on reopening. Existing full-size links remain usable without JavaScript or with modified clicks. |
| Navigation and anchors | Reuse the theme's mobile menu at 768–959px so English task navigation fits. Keep chapter headings clear of the fixed local navigation. |

The implementation extends the installed VitePress 1.6.4 layout and content-update lifecycle, reuses its navigation components, and uses native HTML dialog focus/keyboard behavior. No dependency or illustration asset was added or changed. References: [VitePress theme layout slots](https://vitepress.dev/guide/extending-default-theme#layout-slots), [native dialog behavior](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog).

Validation: `pnpm build` and `git diff --check` passed. All 103 generated HTML pages, 7,120 internal references, 172 table wrappers and 51 locale pairs passed link/anchor and paired-structure checks. The legacy fragment map, redirect function and navigation data are unchanged. All 102 content pages passed overflow and table-hint checks at 320px, 390px, 768px and 1440px (408 page cases). Navigation was also checked at 844px, 959px, 960px, 1024px, 1100px and 1280px. All 74 Chinese/English diagrams passed original-size loading, fit-to-screen and close/focus-restoration checks at 390px. Focused 320px checks confirmed 44px-high viewer buttons, both scroll directions, Escape to close, unchanged reading position and reopening at the origin. Verified horizontal table scrolling, the expanded landscape navigation, mobile/desktop language switching with a retained chapter hash, search results and the viewer after SPA navigation, and representative light/dark mobile layouts. No captured browser warnings/errors remained. These were browser viewport checks, not physical-device gesture tests; publication is verified separately after pushing main.

# English illustration localization — 2026-10-30

Replaced the 37 Chinese-image references in 25 English articles with independently generated English SVGs. Added a public-label translation catalog and `node scripts/render-illustrations.mjs --en`; the default command still regenerates the original Chinese images byte for byte. English callouts, routes, accessible descriptions, captions and full-size links are localized. Wider English text has its own wrapping, field widths and canvas spacing. All images remain explicitly identified as simulations with fictional data.

| Maintained implementation | Committed baseline | English interface checked |
| --- | --- | --- |
| Apple oixCloud | `8219e9cd7bb913e4575c889681458a5c715a37cc` | SwiftUI views and `Shared/Localizable.xcstrings`: Sign In, Proxies/Policies/Chains, filters, DNS, network profiles, modules, MITM, iCloud Sync, Automation and Tailscale |
| FlClash for oixCloud | `0ee1b18dd3099e4c7cc673207877273ccc367d25` | Maintained views and `arb/intl_en.arb`: account/profile menus, proxy chains, Overlay, desktop capture, DNS, Android AccessControl, backup/restore, WebDAV, diagnostics and Tailscale |
| oixCloud Helper | `ff756864a87b154d10463200c70160c53a2fc87b` | English menu strings in MenuBar, Helper and NodeFilter: Connection, mode names, LAN authentication, Apply in Surge and export actions |
| oixClash | `16394d14a3eea7c04348d304923f79b6509bec03` | The maintained software-center page has Chinese-only controls. Its three English reference diagrams retain Chinese control names below English explanations; banners, captions and SVG descriptions explicitly identify this limitation |

Labels preserve client-specific spelling and capitalization, including Apple's Save and Log In versus FlClash's Save and log in. Example node names are fictional English values; switching language does not translate real subscription node names. Client repositories and their unrelated working changes were read only.

Validation: `pnpm build` and `git diff --check` passed. All 74 SVGs parse; all 37 original Chinese SVGs match HEAD exactly. Each English SVG is referenced once, with matching full-size link, dimensions, accessible title and caption. No English article references a Chinese asset. The 34 diagrams for clients with English interfaces contain no Chinese text; only the three explicitly bilingual oixClash references retain it. All 37 English diagrams were visually inspected and passed text overlap/canvas-boundary checks; the final oixClash header adjustment was separately rechecked. The 25 edited articles passed 74 figure-level browser cases at 1440px and 390px, with loaded images, matching enlargement links, no page overflow and no captured browser warnings/errors. Desktop and mobile language switching retained the corresponding article/hash and selected the correct localized image. All 103 generated HTML pages, 7,120 internal references, 172 wrapped tables and 51 locale pairs passed link, anchor and paired-structure checks, with locale image suffixes normalized. Navigation and legacy fragment mappings are unchanged. These are source and documentation checks, not client runtime/VPN acceptance tests; publication is verified after pushing main.

# Bilingual content audit — 2026-10-30

Read all 51 Chinese/English article pairs, including frontmatter, task indexes, steps, conditions, tables, examples, warnings and linked reading. This is a content comparison, with targeted maintained-source checks for ambiguous UI terminology; it is not a new release or cross-platform runtime audit.

| Reviewed group | Pairs | Coverage |
| --- | --- | --- |
| Homepage | 1 | Hero, actions, task table and platform notice |
| Start | 3 | Index, concepts and first connection |
| Client index | 1 | Device guides and download/OS requirements |
| Account | 9 | Index, plans, traffic, fair use, nodes, relays, subscriptions, security and unlock |
| Help | 3 | Index, troubleshooting and support |
| FlClash for oixCloud | 13 | Index and every installation, profile, routing, network, Tailscale and maintenance guide |
| Apple oixCloud | 15 | Index and every phone/tablet, Apple TV, rule, module, DNS, sync, automation and control guide |
| Other clients | 6 | Index, Helper Mac/Linux/ports, OpenClash and oixClash |

| Difference found | Correction |
| --- | --- |
| English concepts omitted the examples column | Restore the five capture/routing/group/node/subscription examples and the domain/IP matching explanation. |
| English Google sign-in sentence could imply an iPhone/iPad FlClash edition | Scope iPhone/iPad to Apple oixCloud, and state FlClash support separately. |
| English subscription guide asserted node names remain Chinese | State that changing interface language does not translate node names; preserve the literal name-matching example. Restore links to the corresponding filter sections. |
| Eligibility and billing wording was narrower or less explicit | Use usage conditions rather than speed-limit conditions, explicitly require enabled auto-renewal, and distinguish no valid plan from merely no active plan. No numeric billing/eligibility rules changed. |
| English Android capture guide omitted battery restrictions and verification detail | Restore the battery/background check, whitelist/blacklist contrast and separate verification step. |
| UI names differed from maintained translations | Use Overlay, Network self-check / Run self-check, Wi-Fi networks that pause the proxy, Minimal Configuration and Save and log in. Update the Chinese SSID menu label and profile-option label too. |
| English Tailscale made Not Applied a diagnosis and omitted the auto-route condition | Treat it as a prompt to check profile membership/names, explicitly require automatic routing to be enabled, and identify the auth-key registration step. |
| Backup and connection troubleshooting lost qualifications | Explicitly exclude Tailscale identity/auth keys from backups, explain that saving is not live cross-device sync, restore TV network/plan checks and expired-auth-link handling. |
| Apple MITM certificate wording suggested sharing to another device | Say to retrieve the account certificate to use the same certificate as the existing device. |
| MITM exclusion table sounded like it removed a whole set | Exclude the host only from the relevant native set; other sources may still process it. |
| Rule updates sounded guaranteed and HTTPS inspection sounded optional | Say updates normally retain local routing choices, distinguish match data from client-selected routing, and require MITM when matching HTTPS content. |
| Module and priority guidance omitted follow-up checks | Restore checks for other modules/manual rules after removal, warnings for unsupported entries, separate groups as outbounds and the single-latency-result caution. |
| English sections merged distinct Chinese operations | Restore headings for verification, sign-out, advanced controls, scripts, disabling MITM/modules, Tailscale limits and troubleshooting. Preserve all old generated anchors with aliases where headings change. |
| OpenClash port-filter wording could imply all downloads were disallowed | Both languages explicitly refer to BT/P2P downloads and account sharing; this changes no permission or service policy. |

Source checks used committed FlClash `b014c82773e4ccd7ad766a0a2906901aec905cae`, Apple oixCloud `8219e9cd7bb913e4575c889681458a5c715a37cc`, and panel `7fc1c5785c6cee4977e0b6bfe3b75a730c6c47b9`. Helper menu source confirms actual bilingual labels, so they were not replaced with guessed Chinese-only paths. The official English panel label is Guangdong–Hong Kong, so that existing translation was retained. Client code and uncommitted sibling work were not changed.

Automated comparison confirms all 51 pairs have matching heading hierarchy, table rows/columns, numbered-step counts, linked article paths and illustration references. Executable/example code blocks match; the fair-use formula and support template intentionally translate prose. Sidebar link order matches across all 50 non-home entries. Shared illustrations remain explicitly labelled as Chinese simulated interfaces on English pages.

Validation: `pnpm build`, `git diff --check`, bilingual structural checks and internal-link checks passed: 103 HTML pages, 7,120 internal references, 172 wrapped tables, 51 locale pairs. All 102 bilingual article pages were checked at 1440 px and 390 px (204 browser cases), with no page overflow or broken images. Representative example and MITM tables were visually inspected. Desktop/mobile language switches retained the matching article and shared section anchors. Every existing generated anchor in edited pages was retained, including the renamed English sections. No navigation or legacy fragment mappings were modified.

# External link audit — 2026-10-30

Inventoried 65 distinct external links in the rendered site, including article links, homepage actions and the shared GitHub navigation. Eleven installer/archive links were covered by the preceding download audit; this pass fetched the other 54 destinations with GET requests and inspected final URLs, titles, page content and fragment targets. Localhost diagnostic commands, DNS endpoint examples and XML namespaces are not website links and were not treated as dead pages.

| Finding | Correction / evidence |
| --- | --- |
| OpenClash maintained installation link points to a missing fragment | The public `pickrui/OpenClash` default branch is `master`, whose README has no `快速开始` section. The public `dev` branch contains the maintained installation instructions and the live `user-content-快速开始` anchor. Both locale guides now use `/tree/dev#快速开始`; the maintained-integration reference also uses `/tree/dev` instead of the older default branch. The upstream installation link has a working section and stays unchanged. |
| English rule reference opens the Chinese mihomo page | Use the official English `/en/config/rules/` counterpart, verified by the Chinese page's language link and the English page title/content. The Chinese reference remains on the Chinese page and its label identifies the official source. |
| Apple certificate guide selects a locale by redirect | Both pages use article 102390, the current manual certificate-trust guide. Link directly to `/zh-cn/102390` in Chinese and `/en-us/102390` in English instead of relying on the locale-neutral redirect. Both official localized pages were verified with GET/content checks. |

Retained working Tailscale subnet-router/exit-node guides, mihomo DNS/TUN pages and strict-route anchors, the DirectX repair author's article, Surge site/update feed, public Helper/Docker guides and their English fragments, GitHub release entry points, the public site terms and homepage/software-center sections. Rolling `/releases/latest` links intentionally redirect to current tags; they should not be pinned to today's version. Microsoft's version-selector redirect also preserves the intended current runtime documentation.

Twenty protected oixCloud URLs (including four settings fragments) correctly redirect unauthenticated visitors to sign-in. All corresponding GET routes and all four settings target IDs were verified against committed panel source `7fc1c5785c6cee4977e0b6bfe3b75a730c6c47b9`; no account operations, credential handling or authenticated page changes were performed. A login redirect alone was not taken as proof of a valid account destination.

Apple App Store remains region-dependent: curl in this environment redirected even the explicit US URL to the China storefront homepage, while the web reader retrieved the intended oixCloud app at the existing US URL. The download instructions already require an Apple Account outside mainland China, so the documented link was preserved rather than replaced on the strength of a region-specific probe. This audit does not establish universal availability across regions or logged-in account permissions.

Validation: `pnpm build` and `git diff --check` passed. The generated site has 103 HTML pages, 7,106 valid internal references, 172 wrapped tables and 51 matching locale pairs. The six edited pages passed desktop (1440 px) and mobile (390 px) inspection: no horizontal page overflow or broken images across 12 cases. Desktop and mobile language switching retained the matching article and common-ports anchor. All five new external URLs returned HTTP 200; the maintained OpenClash section fragment was found in the served page. Locale-specific references increase the final inventory to 67 distinct external URLs. No client, navigation, illustration or legacy fragment-mapping files were changed.

# Download and system requirement audit — 2026-10-30

Audited all Markdown pages in both locales for download links and platform requirements. Updated nine paired pages: client index, first-use guide, FlClash connection guide, Apple connection/TV guides, Helper Mac/Linux guides, OpenClash and oixClash. Existing navigation, legacy fragment mappings and illustrations were preserved.

| Area | Evidence checked | Result |
| --- | --- | --- |
| Apple oixCloud | US App Store `id6782528093` compatibility section; maintained app deployment settings | iOS / iPadOS / tvOS 18.0 minimum; use the explicit US store URL because the regionless URL redirected this environment to the China storefront homepage. TestFlight remains subject to slots, expiry and per-build requirements. Store availability was checked independently of newer local source builds. |
| FlClash v0.9.2 | Current GitHub release/tag `cee40decdb9210d512db80232f49b524e9de93a6`, release notes, Android version catalog, macOS deployment settings and Windows README | Android API 24 / Android 7.0; Windows 10+, x64 / ARM64; ordinary macOS builds require 13.0+. Explicitly link the two unmaintained `macos12-final` DMGs and distinguish their checksum file. |
| FlClash Linux | Both current released DEBs, version `0.9.2+2026103000`, package control data and bundled ELF version references | amd64 / arm64; glibc 2.35 runtime baseline, graphical desktop/GTK 3; DEB dependencies include libayatana-appindicator3-1 and libsecret-1-0. Explain that AppImage does not remove system-library requirements. RPM/AppImage ARM64 assets exist on GitHub even though the software center lists fewer formats. |
| Helper v0.0.50 | Public release assets, public Homebrew formula, launcher instructions, maintained release script / Package.swift | Main ARM64 / Intel builds require macOS 14+; Legacy is universal for macOS 12 / 13. The public launcher ZIP differs from the raw Release executables. Preserve the public warning that Legacy lacks full physical-device validation. |
| Helper Linux | Public Docker instructions and Compose service `helper`; anonymous GHCR latest OCI index | GitHub Release executables are macOS-only. Replace the misleading Linux binary download path with the published Compose workflow. Image supports linux/amd64 and linux/arm64; configuration checks operate inside a temporary container, not on host ports. Preserve UID 10001 file access and LAN-authentication requirements. |
| Surge Mac | Official website download and signed appcast | Latest stable feed entry 6.10.0, minimum macOS 12.0. Link official download and requirement sources separately from Helper. |
| OpenClash | Software center's actual destination, maintained/upstream README and upstream v0.48.002 assets | Explicit `.ipk` versus `.apk`, firewall/feed/core-architecture requirements. Do not promise that an upstream download includes the maintained oixCloud account tab. The old Wiki URL redirects to the repository; link the current installation section instead. |
| oixClash v0.0.14 | Five platform assets, public checksum file and software-center CDN | Keep working direct downloads and add the current GitHub release as a fallback. CDN checksum file equals public SHA256SUMS. |

All 16 software-center CDN installers (11 FlClash and five oixClash) were streamed in full and their sizes and SHA-256 digests matched the latest GitHub asset metadata. Both Microsoft VC++ runtime links resolve to vendor executables. Existing Docker guides, third-party DLL repair information and new release/launcher links returned successful GET responses. A Python HEAD probe returned CDN 403 responses, but actual curl GET/range requests and full installer digest comparisons succeeded; those links were not incorrectly removed. Current software-center anchors are `apple`, `macos` and `router`; legacy redirect paths were normalized.

Source review used committed snapshots and public release artifacts only; sibling working changes were excluded and no client code was modified. This is a download/requirements and documentation-render audit, not installation/runtime testing on every listed OS. Public release URLs remain rolling unless intentionally pinned to the final macOS 12 compatibility artifacts.

Validation: `pnpm build` passed; generated output contains 103 HTML pages, 7,106 valid internal references and 172 wrapped tables, with 51 matching locale pairs. The 18 edited pages passed desktop (1440 px) and mobile (390 px) checks in both languages: no page overflow or broken images across 36 cases. Relevant desktop/mobile tables were visually inspected. Desktop English and mobile Chinese switching retained the shared downloads/requirements anchors. Existing explicit anchors, navigation and legacy fragment mappings were preserved. `git diff --check` passed. No cross-platform client runtime installation or signed-in account calls were performed.

# Complete illustration audit — 30 October 2026

Checked all 37 Chinese simulated illustrations, including the three revised in the preceding pass, against committed client UI and localization sources. Revised 29 scene definitions and regenerated all 37 SVGs with updated shared navigation and an explicit operation-diagram label. Updated the image revision to `20261030-2` in all 25 paired articles (50 pages), including full-size links, so cached old illustrations are replaced. Images remain diagrams with fictional values, not screenshots or a claim of identical styling across operating systems and themes.

The largest corrections are FlClash's Status-card start control, title-bar form confirmations and DNS add/remove controls, current sidebar DNS Queries entry, mode-card order, URL-profile menu order, macOS-only system DNS placement, Android More/Settings/Mode workflow and bottom status bar, and the two clients' different Tailscale forms. Apple figures now use the current Home label, correct login labels, group underlying-proxy section, chain route preview, network-preset Save action, module creation/import/subscription/hub entries, certificate login states and JavaScript-before-Run-Now order. The sync figure and prose distinguish MITM rule sets from device-local certificates. Smart is included among eligible Apple chain-entry groups. Merlin now shows the common-port row in its real order and refers to the page-bottom apply action instead of drawing it immediately after the cropped login/run area.

Per-illustration checks (filenames below are under `docs/public/illustrations/` and end in `-zh.svg`):

| Client | Illustration | Maintained UI checked / result |
| --- | --- | --- |
| Apple | oixcloud-login | CloudLoginView; email-password and Create Account translations |
| Apple | oixcloud-connect | HomeView/HomeWorkbench; status, power, node card and mode controls |
| Apple | oixcloud-proxies | NodePickerView; Done, search and directly selectable automatic/group rows |
| Apple | oixcloud-filter | CloudNodeFilterView; tri-state filters, preview search and save |
| Apple | oixcloud-policies | PolicyGroupEditorView; members, underlying proxy and health-check order |
| Apple | oixcloud-chains | ChainEditorView; title, first-hop groups, reorder and route preview |
| Apple | oixcloud-rules | RoutingRuleEditorView; match/value/action and add confirmation |
| Apple | oixcloud-dns | DNSSettingsView rule editor; enabled, match, action and save |
| Apple | oixcloud-networks | NetworkProfileEditorView; Save, inherited DNS and per-network controls |
| Apple | oixcloud-mitm | MITMCertificateView; generated local certificate and signed-out account actions |
| Apple | oixcloud-mitm-generate | MITMCertificateView; empty local state and Generate Certificate |
| Apple | oixcloud-modules | ModuleListView; creation/import/subscription/hub, toggles and order |
| Apple | oixcloud-sync | SettingsView/ICloudSyncCategory; categories, default choices and certificate scope |
| Apple | oixcloud-tailscale | TailscaleSettingsView/TailscaleEditorForm; interactive login and Save and Log In |
| Apple | oixcloud-automation | AutomationSettingsView; name-based title, triggers, code and Run Now |
| Apple | oixcloud-requests | RequestDetailView; Host field and connection/decision sections |
| FlClash | flclash-login | CloudLoginPage/CloudFormSheet; title-bar confirmation and fields |
| FlClash | flclash-connect | Dashboard/CurrentOutboundCard; start control inside Status card |
| FlClash | flclash-proxies | ProxiesView/card/list; selectable groups and example delay cards |
| FlClash | flclash-profiles | Profile menu; URL profile example distinct from managed controls |
| FlClash | flclash-filter | NodeFilterPage; title-bar reset/save and side-by-side preview |
| FlClash | flclash-chains | ProxyChainEditView; warning, name, selected chain and candidates |
| FlClash | flclash-override | OverwriteView; mode order and check/apply controls |
| FlClash | flclash-rules | CustomRuleEditor; form/raw, basic information, preview and confirmation |
| FlClash | flclash-capture | NetworkListView; macOS System/Options sections and platform-specific DNS |
| FlClash | flclash-dns | OverrideView/DnsOverrideSpec; add, remove, quick edit and field grouping |
| FlClash | flclash-backup | BackupAndRestore; unbound WebDAV state and restore strategy |
| FlClash | flclash-restore | Restore dialog; separate configuration-only/all-data choices |
| FlClash | flclash-webdav | WebDAVForm/FormPage; grouped fields and title-bar confirmation |
| FlClash | flclash-tailscale | Network editor; segmented login methods and lower login controls |
| FlClash | flclash-android | AccessControlView; More menu, mode submenu, save and status |
| FlClash | flclash-diagnostics | NetworkDiagnosticsPage; top actions and actual check labels |
| Helper | helper-surge | MenuBar connection submenu; labels and order retained |
| Helper | helper-lan | MenuBar/Legacy; local ports, LAN access and authentication retained |
| Merlin | oixclash-login | Module_oixclash.asp; login methods and cropped Run section |
| Merlin | oixclash-running | Module_oixclash.asp; common ports, UDP, QUIC and memory optimization order |
| Merlin | oixclash-rules | Module_oixclash.asp; read/save-account-rules workflow retained |

Source snapshots: `oixCloud 8219e9cd7bb913e4575c889681458a5c715a37cc`, `FlClash 5cde0769ff2a9b7ece3ca21151a4b05c821f03fa`, `oixClash 16394d14a3eea7c04348d304923f79b6509bec03`, `oixCloud-Helper 71087638df26dfd7f0b9e16d7d455c3ecac31eeb`, `oixCloud-Helper-legacy 1ced3ade2afd89915da1e30824f8b9bfec71513f`. Additional related UI forms were read at the same committed revisions. Helper advanced to `50151de1543dfc812f392fe053370e26cd6d2717` during the audit; its illustrated graphical menu files did not change. Uncommitted client work was excluded and no client files were edited. Public release metadata was rechecked for FlClash v0.9.2, oixClash v0.0.14 and Helper v0.0.50. This source/diagram audit does not establish App Store availability or exercise every distributed binary.

Validation: `pnpm build` and `git diff --check` passed. All 37 SVGs parse; each was visually inspected and browser geometry checks found no overlapping text or text outside its canvas. The 50 affected Chinese/English pages passed 100 layout cases at 390px/1440px after client-side hydration, without page overflow, broken loaded images, old illustration revisions or browser warnings/errors. Desktop/mobile language switching retained the paired sync article and shared folder section. All 103 generated HTML pages, 7,076 internal references, 162 tables and 51 locale pairs passed link/anchor/locale checks; image/full-size-link revisions are paired. Navigation and legacy fragment mappings are unchanged. Preview servers were restarted after the final build to clear their asset index; no production client login, VPN connection, certificate installation or account operation was performed. Publication is checked separately after pushing main.

---

# Site-wide factual audit — 30 October 2026

Reviewed all 51 Chinese/English guide pairs against maintained implementation and official references. Corrected 13 paired topics (26 pages), with three regenerated Chinese simulated illustrations shared by both locales:

- Dedicated IP expiry is an upper bound: it must not exceed active-plan expiry plus consecutively activatable queued duration. Corrected the previously reversed inequality, purchase/renewal instructions and automatic-renewal recovery. Added the 12-month operation limit, new-purchase minimum versus one-month renewal, and supported-node dedicated IPv6 scope.
- Account cleanup starts from the later of last activity and expired-plan time, with pending-plan/payment/withdrawal deferrals. Support now documents the three creation confirmations, calendar-year allowances, continuing existing tickets and input limits.
- FlClash DNS uses individual override entries instead of a master switch. Desktop TUN exposes Strict route, with custom-profile settings taking precedence. Proxy chains accept eligible groups and use derived `Node (via Previous hop)` exits without changing the original node's route.
- Apple oixCloud supports eligible first-hop policy groups and group underlying proxies. English uses the current Best Available label. MITM exclusions distinguish shared Surge-style modules from native embedded and standalone sets; exclusion-only Surge modules can contribute. Apple TV local control has its own settings path and QR workflow, distinct from iPhone/iPad controls.
- Router guidance documents default common-port capture, UDP scope, the current Memory Optimization label and failed-apply recovery. Removed the fixed package-download size. Added account-wide STUN and YouTube-background compatibility settings and their defaults.

The remaining guides were checked for plan billing and annual benefit-credit eligibility, stock/activation/refund distinctions, crypto-feedback timing, published low-speed rates and fair-use calculations, credential changes and subscription filters, client import/update/sync/recovery, DNS and IPv6 boundaries, Android access, Tailscale, diagnostics, and Helper modes/ports/Linux deployment. Their verified instructions and published numeric tables were retained. No internal abuse criteria, private source or credentials were added.

Source references included panel DedicatedIpPlanPolicy, UserController, DedicatedIpJob, AccountDeletionPolicy/UserJob, Ticket, AccountSettingsService and bilingual UI; Apple routing/MITM/runtime stores and iOS/tvOS views/localizations; FlClash DNS/TUN override editors, profile assembly, backup and pinned core; router defaults/LuCI/Merlin UI; and both Helper variants. Source snapshots inspected: dler-panel `347090e998933af06d7c06c88725f8b08ffec1fc` through `7fc1c5785c6cee4977e0b6bfe3b75a730c6c47b9`, oix-server `05daf63285cc20b65cb9cc778fab45651e69715f`, oixCloud `8219e9cd7bb913e4575c889681458a5c715a37cc`, FlClash `6e6795bde2268ee2ab78750a45a6357d2b7ee2ea` through `5c8ae83f6206bf878e930662e13adc412c5ad11b`, Helper `0d9583e89e5106c335f265379bdc39c913d99ef7` through `71087638df26dfd7f0b9e16d7d455c3ecac31eeb`, Legacy Helper `1ced3ade2afd89915da1e30824f8b9bfec71513f`, OpenClash `82ba13993c3ccd3ae627da89022ed01c3cd12fe0` and oixClash `16394d14a3eea7c04348d304923f79b6509bec03`. Uncommitted work in those repositories was not treated as released behavior or modified. Public GitHub releases report FlClash v0.9.2 and oixClash v0.0.14; the reviewed FlClash DNS/TUN and chain changes are ancestors of the current v0.9.2 tag. Official mihomo TUN documentation was also checked.

Validation: `pnpm build` and `git diff --check` passed. All 103 generated HTML pages, 7,076 internal references, 162 tables and 51 locale pairs passed link/anchor, paired table/callout and existing explicit-anchor checks; navigation and legacy fragment mappings are unchanged. The 26 edited pages passed 390px/1440px checks (52 cases), without horizontal page overflow, broken images or browser warnings/errors. Desktop and mobile language switching retained the same new/shared section anchors. Visually inspected the MITM comparison table and all three regenerated illustrations; all 37 SVGs parse. A temporary PHP fixture executed the actual maintained DedicatedIpPlanPolicy with isolated model/query stubs: 13 scenarios and 104 assertions passed, covering equality, one-second boundaries, active-plan requirements, queued plans and invalid queue gaps, with/without transaction locks. No database or live account was used and fixture files remain outside the repository.

This audit verifies source-backed guidance and local rendering. It does not exercise production purchases, account deletion, payments, device traffic or every distributed client binary. Source commits do not establish production deployment; GitHub Pages publication is checked separately after pushing.

---

# Quarterly and semiannual upgrade eligibility — 30 October 2026

Corrected the paired Plans guides: quarterly, semiannual and annual plans may upgrade or exchange when eligible; monthly plans cannot. The target must offer the original billing period, which remains unchanged. Active plans require a higher tier and at least 60 remaining days under the system calculation. Never-used queued plans may exchange; previously used queued plans must be activated before upgrade eligibility is checked. Target purchase eligibility, stock, funds and the Plan Management preview still apply. Annual benefit-credit eligibility is a separate rule and was not broadened.

Verified `Bought::isUpgradeableBilling`, `ShopPolicy::canUpgrade`, `PurchaseService::validateUpgradeEligibility`, `PriceCalculator` and the upgrade transaction, plus the bilingual panel labels. The change was introduced by dler-panel `04af57481`; the inspected source HEAD `347090e998933af06d7c06c88725f8b08ffec1fc` matched remote main during this audit. No panel files were changed and no account purchase or upgrade was performed. Source publication does not establish production deployment.

Validation: `pnpm build` and `git diff --check` passed. All 103 generated HTML pages, 7,056 internal references, 154 tables and 51 locale pairs passed the local link/anchor and table checks. Rechecked the corrected Chinese and English Plans pages at 390px and 1440px: the new eligibility text rendered without horizontal page overflow.

---

# Site-wide reading layout and node comparison — 30 October 2026

Reorganized 27 Chinese/English page pairs: the homepage and seven category indexes now offer task-to-guide lookup tables; topic pages use tables for node types, ingress lines, renewal conditions, credentials, configuration sources and recovery choices. Existing procedures remain numbered steps. Consequences of replacement, deletion, credential changes and public exposure are highlighted using VitePress callouts. The seven Chinese node descriptions match the current official homepage; dedicated-line directions are presented separately without adding inferred use cases.

The shared theme applies to all 51 locale pairs. Tables retain native table semantics inside focusable horizontal-scroll containers, with consistent headers, spacing, borders and light/dark colors. Updated indexes retain the full client display names and platform boundaries. Existing article paths, explicit anchors, sidebar categories and legacy panel fragment mappings are preserved. New paired sections share explicit anchors. Removed the homepage/footer's blanket historical verification date so a layout update does not imply a new audit of every client release.

Validation: `pnpm build` and `git diff --check` passed. All 103 generated HTML pages, 7,056 internal references, 152 tables and 51 locale pairs passed link/anchor and table-wrapper checks. Edited pairs have matching table counts, callout types and explicit heading anchors. Browser layout checks covered all 102 localized pages at 390px and 1440px (204 cases), with no horizontal page overflow, failed loaded images or browser warnings/errors. Inspected representative light/dark homepage, category and node tables; verified keyboard table scrolling, mobile and desktop language links retaining the node article/section, local search for Fusion and representative legacy fragment redirects. The final node-table wording and width adjustment were rechecked separately.

This pass updates documentation layout and presentation, with homepage-backed node descriptions. It does not re-audit client implementation, measure production routes or verify deployment. No commit, push or publication was performed.

---

# Panel guidance and account protection — 23 October 2026

Updated six paired topics: account security, nodes, traffic, fair use, troubleshooting and support. The guides now match the panel's token creation/regeneration labels, Telegram binding without a username, daily-notification save states, TOTP wording and member service-status page. Published points tables, calculation examples and recovery conditions remain available. The account-protection notice explains automated abnormal-use detection and human review without publishing ban criteria or detection details. Current low-speed rate tiers remain documented; additional resource restrictions are described without internal trigger values.

Validation: `pnpm build` passed in an isolated source copy using the repository's installed dependencies. All 103 generated HTML pages, 6,990 internal links and 51 locale pairs passed link/anchor checks. The 12 edited guide pages were checked at 390px and 1440px without horizontal page overflow or browser script errors; desktop and mobile language switching retained the fair-use article and recovery section. A temporary PHP 8.5.12 check compared 888 boundary cases from the bilingual points tables with the maintained implementation. Low-speed rate tiers were checked against current server source. No live account, production configuration, payment, database or notification was used.

These checks establish local source and documentation behavior only. They do not verify production deployment, live network speeds or GitHub Pages publication. No commit, push or deployment was performed in this pass.

---

# Low-speed traffic documentation — 22 October 2026

Added paired 32/128/256 KiB/s low-speed rate tables and scope, further reductions, gaming-node and pay-as-you-go restrictions, connection limits and recovery steps. Updated Fair use and Troubleshooting cross-references while preserving existing section anchors and legacy panel fragment mappings.

Source checks used dler-server `f7a000b` (rate selection, shared upload/download limiter, connection admission and UDP handling) and dler-panel `b30e4b6a` (plan names/ranks, node category and traffic-state recovery). Public pages contain user-facing behavior only, with no private source code or account data.

Validation: `pnpm build` and `git diff --check` passed. All 103 generated HTML pages and 6,980 internal links resolved; all 51 locale paths matched. The six edited pages were checked at 390px and 1440px, with no horizontal page overflow or browser errors. Desktop/mobile language switching retained the paired traffic article, and both language rate tables were visually inspected. Speed values and restrictions were verified against maintained source, not measured on production accounts. The paired server change passed race-enabled tests for ratelimit, rate-limiter, repo, tunnel and the proxy transport; additional restrictions apply to severe overuse. Source publication does not confirm deployment to running nodes.

---

# Documentation update — 17 October 2026

Completed the eight follow-up topics in paired Chinese/English articles: password-change consequences and Passkey/TOTP management; module/native/device MITM exclusion scopes; folder sync compatibility; folder operations and wrapped imports; uncredited crypto payment feedback; activity-driven Auto Select retesting; rule-driven process lookup; and centralized external-resource updates. Added concrete Activity and diagnostic-export paths, corrected the nonexistent diagnostic-range selection step, aligned FlClash for oixCloud's current General menu paths, and refined ordinary connection terminology.

Source checks used oixCloud `21587040`, FlClash for oixCloud `c008592c7` and dler-panel `f4a1e4ed`. Verified the folder editor/store and sync schema, import parser, Auto Select scheduler, MITM policy and inspector, external-resource view, Activity/export UI, process-lookup configuration and translations, password/token/main-link handling, Passkey registration, TOTP validation, payment timing and feedback UI. Other repositories contain unrelated local work; no client or panel files were changed. Public prose contains no private implementation code or real credentials.

Folder instructions explicitly start at 2.1.6 (520) on supporting iPhone/iPad builds, with release-channel availability left to the installed version. The guide does not assume equivalent Apple TV management or claim current App Store approval. Payment submission, review, credit and plan activation remain separate outcomes.

Validation: `pnpm build` passed; 103 generated HTML pages and 8,021 internal references resolved. All 51 locale paths, navigation structure and explicit paired section anchors matched. Checked 32 relevant pages at 390 and 1440 pixels (64 cases), without horizontal page overflow or browser warnings/errors. Visually inspected password-change instructions, the MITM comparison table, folder steps and payment feedback. Desktop/mobile language switches preserved the paired article and section; local search found the new folder and sync sections. `git diff --check` passed. Legacy fragment mappings are unchanged.

This is source-backed documentation and local-site validation. No live password changes, Passkey registration, payments, production account tests or client release/deployment checks were performed. Pushing `main` triggers the repository's GitHub Pages publication workflow; its result is separate from these local checks.

---

# Fair-use and inventory documentation — 16 October 2026

Updated five paired topics: Fair use, Plans, Traffic, Troubleshooting and Support. Fair use now documents account-wide activity aggregation, the plan multiplier, both scoring tables with exact boundaries, Beijing-time off-peak hours, score clamping, warnings and recovery. Ban criteria and detection details remain undisclosed.

Inventory wording follows the implementation: disabling renewal does not immediately return stock, and switching, upgrading or refunding does not return the original stock. Eligible expired-plan termination/cleanup returns stock; normal automatic renewal does not deduct again, while early renewal does. The operator's policy is normally not to replenish limited plans manually, with no fixed restocking schedule.

Source basis: dler-panel `0d733f60` (`UserJob`, `Tools`, `Boot`, `FinanceJob`, `OrderService`, `PurchaseService`, plan operations and shop templates); dler-server `3c6c1fd` (request counters and traffic reporting). The accompanying panel changes replace outdated inline rules with a bilingual summary and guide link, and add a stock explanation/link to sold-out cards. No scoring, inventory or account-state behavior was changed.

Validation: `pnpm build` passed; 103 generated pages and 7,967 internal references resolved. Ten numerical examples and time/threshold boundaries matched the current PHP methods without loading runtime configuration or a database. Both changed Smarty templates compiled under PHP 7.4.33; new translation keys resolved. Checked the ten guide pages and two fictional panel previews at 390 and 1440 pixels (24 cases), without horizontal page overflow or browser console warnings/errors. Visually inspected both language tables, the stock explanation and panel snippets; the language switch retained the paired article and section.

Pre-push review: generated 516 quantity and time-boundary cases from the bilingual scoring tables; all matched the maintained PHP implementation. Rebuilt the site and rechecked 103 pages, 7,967 internal references, paired section anchors, translation keys and Smarty compilation. The panel documentation patch is isolated on a branch based on remote `2fa6532e`, leaving 24 existing local commits unpublished. The guide describes maintained `0d733f60`; deployment must include its lower-speed preservation changes, which are outside this documentation patch. Neither documentation push publishes the site or deploys the panel.

Checks used a temporary source copy and fictional panel data. No live account, database, production configuration, purchase, notification or deployment was used. This record confirms local documentation validation only; GitHub Pages and the panel are published separately.

---

# Documentation update — 16 October 2026

Reviewed the maintained clients and panel for changes since the earlier guide review. Updated 14 paired topic/index pages, added the paired Local Controller article and its navigation, and refreshed the two sign-in illustrations. The guide now contains 43 tutorial topics and 51 pages per language. Earlier review records below remain historical evidence, not a statement of current release availability.

## Source baselines for this update

| Component | Revision examined | Relevant behavior |
| --- | --- | --- |
| dler-panel | `7c28cf15` plus this audit's sign-in wording correction | Existing-account Google client sign-in, token reuse, password-only restriction and authorization failure behavior |
| oixCloud | `d1297aa3` | iPhone/iPad Google sign-in, Strict DNS, independent IPv6 controls, persistent MITM exclusions, module categories and Local Controller |
| FlClash for oixCloud | `2cf21720d` | Google sign-in, desktop diagnostic actions, recognized local BitTorrent processes using DIRECT, script refresh and restored-script handling |
| oixCloud Helper | `3daa929` | Existing email/password and token account flow |
| OpenClash integration | `e2502195` | Existing integrated account flow and dedicated token |
| oixClash for Merlin | `cf102f3` | Existing integrated account flow and dedicated token |

Client repositories were read only. Source support can precede a stable/App Store binary or a deployed panel. The guide describes available menu entries and does not imply Apple TV, Android, desktop and router feature parity.

## Corrections and additions

- Explain Google client sign-in for existing accounts, browser return and expired-flow recovery. Preserve Apple TV's iPhone sync flow and the actual Helper/router account methods
- Correct the password restriction: it blocks client/API email-password sign-in, while website sign-in, valid tokens and supported Google sign-in remain available. Preserve the `token-only` anchor and describe the old label for already-deployed pages
- Replace outdated DNS advice with Strict DNS, effective configuration sources, routing-DNS and fallback behavior, and three independent IPv6 controls. Preserve the old DNS-help anchors in both languages
- Describe exact-domain MITM exclusions, their persistence and new-connection behavior; distinguish them from ordinary routing and plaintext HTTP
- Explain module category deletion and the separate Module Order setting
- Add a Local Controller article for HTTPS access on the same LAN, fingerprint/key checks, node selection, profile conflicts and key reset
- Document the desktop-only recognized BitTorrent-process DIRECT policy, diagnostic settings shortcuts, script refresh and restoring scripts without automatically activating them
- Update the two Chinese sign-in simulations and both locales' asset version references; all illustration data remains fictional

## Validation for this update

- `pnpm build` passed; all 103 generated HTML pages and 7,923 internal links, assets and anchors resolved
- All 51 source paths have corresponding Chinese/English pages; all 37 illustration SVGs parsed successfully
- Checked 60 desktop/mobile page cases at 1440 px and 390 px, with no horizontal page overflow or browser errors; checked corresponding language switches and local search for the new article
- Visually inspected the new article on desktop/mobile, mobile account/DNS instructions and both updated sign-in illustrations
- Reviewed the final bilingual changes and `git diff --check`

No client source, live accounts or network settings were changed. The documentation is committed to `codex/client-guides-20261016`; `main` publishes automatically, so this update does not merge to `main` or deploy GitHub Pages. Actual device connectivity and installed-release behavior were not acceptance-tested.

---

# Documentation review — 29 September 2026

Reviewed all 41 tutorial topics in Simplified Chinese and English, their category pages and navigation (49 pages per language), and 34 shared Chinese illustrations. Instructions were compared with maintained application/server implementations and the primary references below. This was a documentation and source review, not a device-by-device VPN acceptance test.

## Source basis

| Component | Baseline examined | Areas checked |
| --- | --- | --- |
| oixCloud | `163a28e6` | Account/node filters, proxy and policy screens, routing/DNS/modules, network profiles, MITM certificates, sync, TV, automation, diagnostics and Tailscale |
| FlClash for oixCloud | `d401258d1` (final source readback) | Account/profile filters, proxy chains, capture/DNS/access controls, restore UI and database behavior, portable backup exclusions, diagnostics and Tailscale |
| dler-panel | `f2adfc44` | Subscription bindings and filter validation, token identity, plan/traffic/renewal policies, dedicated IP, account activity and WARP settings |
| OpenClash integration | `2fdef0bf` | oixCloud tab, configuration creation, node-filter editor and refresh behavior |
| oixCloud Helper | `c0954c7`; public distribution remains `oixcloud-external-proxy-program` | Menu-bar mode selection, filters, Surge integration, local ports/LAN authentication, Linux/container settings and diagnostics |
| Proxy cores | Maintained source at review time | Rule-target validation and server-side WARP fallback |

Client repositories were read only. Concurrent FlClash for oixCloud changes were read back at the final revision; no client source was edited or staged. Source behavior can precede a public binary release; the guide tells readers to check their installed version and download source when an entry is unavailable.

## Findings corrected

| Finding | Correction |
| --- | --- |
| Subscription articles still described removed All Nodes / Overseas Network / Emergency Mode switches | Distinguish official smart defaults from ordinary personal URLs, explain preview/zero-result validation and shared address scope, and document automatic refresh plus client-specific reset behavior |
| Several oixCloud instructions used outdated or incomplete menu paths | Use Network Profiles / 网络预设, Proxies → Policies, Auto Select / 自动优选, and current DNS/routing labels |
| Restoring backups could be mistaken for a nondestructive merge | Explain strategy separately from scope, record replacement/removal, managed-node exclusions, local Tailscale identity and WebDAV-password handling |
| MITM onboarding assumed a certificate already existed | Include first-time generation and the separate installation/trust steps; explain replacement requires trusting the new certificate |
| Generic routing advice treated PROXY as universal | Distinguish oixCloud's current-proxy target from names in a mihomo profile |
| Proxy-chain instructions implied a separately selectable chain node | Historical correction; superseded by the 2026-11-02 chain review above |
| WARP fallback wording could imply local direct access | State that fallback uses the remote node's ordinary outbound |
| Tailscale and router/helper instructions lacked deployment boundaries | Explain outbound-only client integration, remote approval/access requirements, the integrated OpenClash build and helper build compatibility |
| Many topics were too brief to follow without prior knowledge | Add concrete account/plan/traffic/relay workflows, DNS examples, override checks and symptom tables in both languages |
| Helper guidance did not cover current modes or Linux | Add a full Surge workflow plus dedicated local-port/LAN and Linux/diagnostics topics; distinguish liveness, readiness and actual connectivity |
| OpenClash and Windows DLL help remained outside the guide | Expand router installation, profile switching, core checks and updates; add a DLL article that distinguishes runtime, missing app files and TUN issues, with the original DirectX Repair link |
| Illustrations did not resemble current apps closely enough | Rebuild 34 Chinese simulations using current SwiftUI, Material and macOS menu structures, with fictional data and clickable full-size views across 24 paired topics |
| Browser titles repeated the guide name | Home is `使用指南 | oixCloud`; article pages use the article heading followed by `| oixCloud` |

Chinese and English articles were changed together. Both languages continue to use only Chinese schematic illustrations with fictional data. Primary navigation remains organized by task.

## Primary references

- [Apple: trust manually installed certificate profiles](https://support.apple.com/en-us/102390)
- [Tailscale: subnet routers](https://tailscale.com/docs/features/subnet-routers)
- [Tailscale: exit nodes](https://tailscale.com/docs/features/exit-nodes)
- [mihomo: routing rules](https://wiki.metacubex.one/config/rules/)
- [Maintained OpenClash integration](https://github.com/pickrui/OpenClash)
- [Public Surge helper guide](https://github.com/pickrui/oixcloud-external-proxy-program)
- [Microsoft Visual C++ runtime downloads](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist)
- [DirectX Repair author page](https://www.zysoftware.top/post/9.html)
- Former panel OpenClash guide (read from the local template and translations before retirement; its legacy routes now redirect to this documentation article)
- [Surge Mac legacy support](https://kb.nssurge.com/surge-knowledge-base/release-notes/surge-mac-legacy)

These references support platform and server setup details. The client-specific menus and limitations follow each maintained implementation; upstream applications are not assumed to expose identical interfaces.

## Follow-up review and cleanup

- Reproduced legacy `#constructor` / `#toString` fragments resolving through inherited object properties. The mapping now uses a `Map`; unknown fragments remain on the current page
- Legacy links now work after SPA navigation and same-page hash changes as well as initial load; SSR and ordinary article anchors remain unaffected
- Corrected the first-connection and plan guides to distinguish standalone top-ups from checkout that attempts the selected plan purchase after funds arrive, including retries and the stopped-retry notice
- Checked FlClash for oixCloud's configuration views and localization at `d401258d1`: LAN proxy/authentication/port controls belong to Basic configuration; the IP/gateway pause control is Android-only. Added SSID matching, permission and running-state limits, and corrected the Chinese Advanced configuration label to 进阶配置 in text and two illustrations
- Removed unused dashboard-card styles and help-link translations in the panel, and made its public guide footer link visible to guests. Panel deployment remains independent
- Passed 89 isolated legacy-route/hash/unknown-fragment/article/SSR checks and browser checks for SPA Chinese/English links, same-page hash changes and unknown fragments. Verified corresponding article language switching and 390 px mobile layout; all 99 HTML pages and 7,315 internal references passed. The panel passed ten localized guest/member footer cases, language-key parity, Smarty/CSS checks and its static-site build

## Validation

- `pnpm build` passed with paired Chinese/English pages
- Parsed all 99 generated HTML pages: 7,315 internal links, assets and anchors resolved
- Confirmed all 49 paths exist in both locales and all 34 illustration assets are valid Chinese SVG files
- Checked desktop layouts and 390 px mobile layouts, including restore tables, client directory and the Windows DLL article; no horizontal page overflow in those checks
- Switched articles between corresponding Chinese and English paths, including new content; verified local search finds the Windows DLL guide
- Verified legacy subscription fragments resolve to the correct localized article
- Visually reviewed all client simulations and the added Helper scenes, then rechecked filter labels, save markers and full-size image navigation
- `git diff --check` passed

No production accounts, subscriptions or network settings were changed for validation. Actual device permissions, provider access, VPN connectivity and platform-specific runtime behavior still require testing on the user's installed release and network.
