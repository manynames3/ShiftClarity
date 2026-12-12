# ShiftClarity implementation status

## December 12, 2026 · Live synthetic release

Published the four-step file review and refreshed the public examples. Live testing exposed an expired-import retry problem and intermittent public example downloads. Fresh imports now bypass expired or deleted originals, while active retries preserve the existing import. Pages serves public sample files and brand assets directly.

The corrected application at `804f4fb` passed 82 public browser checks, the signed-in two-period review and the unassigned-account denial check. All 127 backend tests and five routing tests passed. See [release evidence and limits](docs/VERIFICATION.md) and [live screenshots](docs/images/README.md). SC-30 and SC-31 remain open. The hosted pilot is still restricted to fictional records.

## December 12, 2026 · Local browser release candidate

AD-01 through AD-06 and SC-04, SC-20 through SC-23. Split local review into Files, Columns, Period and Review. Added earlier invoice-link diagnostics, guarded empty statements, separated example records from user files through export, and preserved unknown amounts and hourly rate precision. Simplified the workspace and added an addressed walkthrough draft. Updated the adoption guide, README, desktop and mobile captures.

The clean build and all 155 unit/component checks passed. Chrome passed 66 journeys, the local API passed 18 repeat checks, and eight desktop/touch projects verified actual downloaded Excel totals. Chrome and WebKit passed ten landing checks together. See [verification and limits](docs/VERIFICATION.md). The local AMD64 Lambda image passed the emulator checks with a longer startup window. Assembly used the verified web build and rebuilt server engine with the pinned runtime stages after the full Docker build stalled. No publication or deployment for this checkpoint. SC-30 and SC-31 remain open.

## Guided file-first release · October 31, 2026

Deployed the user-requested preparation improvements: files first, CSV header and period suggestions, source/field previews and compatibility diagnostics, direct approved-rate entry, reporting timezones with DST guards, optional totals and actionable readiness/correction guidance. Added messy-export regressions and an honest unassisted customer-evaluation protocol. Build and 150 unit/component checks passed; a 60-test browser pass was followed by 14 final real-header and 14 hosted adoption journeys. Both functions are Active/Successful on verified digest `130fbdfd4348a4e90`; Terraform has no drift and live shells/scripts/styles match the build. README/About, actual mobile preview, ADR 0012 and C4 notes are current. See [verification](docs/VERIFICATION.md). No real agency usability/accuracy result, vendor certification or new customer-cloud approval is claimed.

## Manual release follow-up · October 24, 2026

Completed the approved live manual inspection: landing → local files → mapping/readiness → findings/evidence/coverage → downloaded Excel. Corrected demo-only header controls during own-file setup and made local clearing labels consistent. Production build, 142 unit/component, 14 focused local browser and 12 live own-file checks pass. Both existing functions are verified at digest `c5a61b04ef9fd9f8`; no infrastructure drift. Refreshed the actual hosted README product screenshot. [Verification](docs/VERIFICATION.md) records manual evidence and tooling limits; customer acceptance gates are unchanged.

## Latest release · October 24, 2026

Deployed browser-local agency CSV/XLSX evaluation, source-aware export guidance, explicit mappings and reusable metadata, safe approval/cutoff handling, retained non-hourly charges, useful reports, and an agency-focused landing. Existing private periods, approvals, Cognito permissions, reports and corrections remain verified. [AD-01–AD-06](docs/AGENCY_ADOPTION.md) map implementation to evidence. The included manual kit independently derives $460 potential underbilling and $24 potential overbilling with 6/8 records evaluated; no real agency outcome is claimed.

Final checks: 142 unit, 126 backend, 58 original/demo/own-file browser, 11 additional real-header and live own-file journeys, private local/hosted two-period/correction flows, four landing tests, original handoff/edge checks and exact-image Lambda/offline checks. Both existing functions use verified digest `24978067e020bd31`; Pages release `e5636b43` matches the built landing and Terraform has no drift. Recovery and final publication evidence are in [VERIFICATION](docs/VERIFICATION.md). Original handoff and unrelated untracked concepts/brand/examples were preserved. Customer-cloud records, native connector certification and independent real-agency validation remain gated.

## Varied billing output · October 24, 2026

Added a separate realistic fictional input kit and actual API-generated PDF/Excel reports: two facilities, 18 work records, 20 invoice lines, seven rates, varied 2-12-hour shifts, RN/LPN/CNA roles, overtime/weekend billing, partial/missing billing, overbilling, credit/rebill and void exclusion. Sixteen records evaluate to $905 potential underbilling and $33.25 potential overbilling; eight align and two remain coverage gaps. Three fictional confirmations, one assigned evidence request and three pending findings exercise report states. Five focused import/report API tests passed; all five PDF pages were rendered and inspected. The original quickstart and app calculation/report code are unchanged. The richer kit can be imported through the existing pilot; it does not replace the hosted built-in downloads. No customer data or cloud mutation was used.

## Latest checkpoint · October 23, 2026

All five spreadsheet adoption MVP phases are implemented and deployed to the [assigned-account synthetic pilot](https://shiftclarity.pages.dev/pilot/). CSV/XLSX → confirmed mappings/profiles → independent rate approval → canonical reconciliation/review → Excel/PDF downloads, including repeat-period use. Migrations 004/005 preserved existing record hashes after a restore rehearsal. The final image passed 98 backend regressions, the local MVP browser journey, container checks and a real Cognito/S3/SQS/Neon two-period browser journey with persisted review and both reports. Both functions are Active/Successful at digest `8114bdfc526c79875beead7f116811a432477a9910156b9d7da5205d818e1eba`; Terraform has no drift. Earlier 90 unit/component, 44 original browser and 20 fixture checks remain recorded. See [verification](docs/VERIFICATION.md), [walkthrough](docs/SPREADSHEET_WALKTHROUGH.md) and [Claude disposition](docs/CLAUDE_MVP_REVIEW.md). No real customer data or production acceptance is claimed.

Historical checkpoints follow.

## October 15 standalone demo product polish

Working branch: `codex/demo-product-polish`. This request applies to the standalone `/demo/` experience; the calculation engine and canonical fixture results remain unchanged.

- **Item 1 — demo framing:** completed. Added one dismissible fictional-data disclosure with reset, session-only dismissal, and removed the old persistent demo labels. Baseline “before” screenshots are captured for the final image set.
- **Verification:** `npm test` (70 passed), `npm run build` (passed), `npm run test:e2e` (22 passed).
- **Item 2 — navigation:** completed. Desktop now has one four-link sidebar; mobile uses the same routes in a hamburger drawer. Evidence remains a finding detail with a Workspace breadcrumb. About and parent-brand copy moved to the content footer.
- **Verification:** `npm test` (70 passed), `npm run build` (passed), `npm run test:e2e` (23 passed, including desktop/mobile navigation).
- **Item 3 — workspace hierarchy:** completed. Added the exact-decimal potential-underbilling headline, unique affected-shift count, findings-first layout, compact summary strip, default priority/state and largest-impact ordering, and sortable difference/facility/state headings.
- **Verification:** `npm test` (72 passed), `npm run build` (passed), `npm run test:e2e` (23 passed). At 1920×1080 the findings panel ends at y=733 and page width is 1920; at 390×844 page width remains 390. Both views were inspected.
- **Item 4 — plain language:** replaced visible reason codes with readable labels, clarified missing allocations and source checks, converted source controls to hours and whole-dollar totals, and gave fictional author/approver roles readable names while retaining IDs as secondary metadata.
- **Verification:** `npm test` (72 passed), `npm run build` (passed), `npm run test:e2e` (24 passed), including checks for 148 hours, `$6,240 total`, the readable independent approver, and absence of the raw rate-mismatch code in the workspace.
- **Item 5 — dates:** added shared date/range/timestamp formatters and applied them to workspace, evidence, inputs, coverage, rules, pilot metadata, and the footer. Source data is shown current through 4:00 PM EDT; the fixed review run is 5:00 PM EDT. The fixture data itself is unchanged.
- **Verification:** `npm test` (75 passed, including date boundaries and timezone cases), `npm run build` (passed), `npm run test:e2e` (25 passed, including the source/run timestamp distinction and no raw ISO date on the workspace).

## October 13 Cloudflare full-pilot checkpoint

The user selected the full signed-in pilot at https://shiftclarity.pages.dev/. A fixed-origin Pages Worker forwards to the existing AWS gateway, preserves secure cookies/Origin, avoids private caching and redirect following, and supplies a private edge credential. Backend exact gateway-host/credential checks precede the existing user permissions. Cognito callback/logout URLs use Pages. Terraform changed only its client and the two function images/environments in place; no data resource was replaced. No paid plan or additional Secrets Manager secret was added.

Actual verification: two proxy tests, two gateway tests, frontend build, final Lambda runtime emulator, matching deployed digests, callback settings, anonymous/direct-origin/preview denial, zero drift, and real-browser authenticator sign-in/import/private download/SQS publication/persisted reload all passed. The sample again computed 12 checked records and $1,760.00 potential underbilling. The rendered signed-in product was inspected. Full original backend tests were blocked by local peer authentication, so their earlier results are not presented as rerun. See docs/CLOUDFLARE.md, ADR 0006 and ignored artifacts/cloudflare-browser-verification.json.

Resource-based idle estimate: approximately $0.79/month baseline before credits/free allowances, with small variable requests/storage; budget about $0.60–$1/month at low use. Cloudflare adds no separate subscription within the shared Free allowance. This is not a measured monthly bill or a hard cap. Private sign-in instructions now use the Pages URL.

## October 13 public documentation checkpoint

Public `manynames3/ShiftClarity` was explicitly approved by the user. Publication content includes the application source, unchanged handoff, an outcome-led README, four actual synthetic product screenshots, five ADRs, C4 context/container/component diagrams, and an import/publication sequence. Documentation validation checks 19 Markdown files, 114 local links/images and four Mermaid diagrams. All original 84 handoff hashes still match; the 20 fixture tests were rerun and passed. A public-source audit and Gitleaks scan found no real credentials in the selected files; private configuration/state/backups and raw artifacts are excluded.

Fresh-checkout review found generated-state assumptions in the local launcher. It now builds the shared engine before database seeding and creates the template output directory. Syntax and isolated fresh-workspace engine/template checks passed, including the canonical $1,760.00 potential-underbilling result. Full local service startup was not rerun, and no pilot accounts/databases/cloud resources were changed by these fixes. The existing hosted standalone demo returned HTTP 200 and provides the GitHub website destination. App/data acceptance limits remain as recorded below.

## October 15 demo polish checkpoint · item 6

The standalone demo now uses a minimum 13px support/body type scale, 14px controls and 15px body copy; uppercase tracked labels are at least 12px with 0.04em tracking. The small decision disclaimer is 15px. A Playwright visible-text audit covers all six demo views, and the existing axe WCAG 2.2 AA checks cover all six routes, including the dark sidebar and tagline.

Actual verification: `npm test` **75 passed**, `npm run build` passed, and `npm run test:e2e` **26 passed**, including the new typography audit and six axe checks. No calculation engine, fixture, or expected value changed.

## October 15 demo polish checkpoint · item 7

The workspace content is centered on a 1280px canvas and fills the available desktop width without a dead gutter; the 390px mobile layout remains within the viewport. Local review actions now update the workspace queue/status immediately and offer a timed Undo. Findings, source evidence and the own-data validator expose explicit loading, empty and error states while retaining the last completed result when a refresh fails. `/`, `j`/`k`, Enter and `?` shortcuts are available with dialog/input guards and visible keyboard selection. The theme follows the operating-system setting until a persisted manual light/dark choice is made; the ShiftClarity mark switches to its inverse asset in dark mode.

Actual verification: `npm test` **79 passed**, `npm run build` passed, and `npm run test:e2e` **38 passed**. E2E includes 1920/1440/390 viewport geometry, queue-count updates and Undo for all three review actions, keyboard shortcuts, evidence/validator states, and axe WCAG 2.2 AA scans for all six views plus the dark-mode shortcuts dialog and all six dark-mode views. No calculation engine, fixture or expected value changed.

## October 15 demo polish checkpoint · item 8

Added fictional owner, priority and age metadata for the two synthetic findings in the presentation layer only. The metadata is keyed to the demo finding IDs and appears only when the run is marked synthetic; a non-synthetic preview shows “Not assigned,” “Not set,” and “Not available.” It does not alter engine inputs, priority ordering, fixture records, findings or expected values. Removed visible demo-role IDs from source/approval details and aligned reviewer initials with the readable name. Added matched before/after product captures for Workspace, Evidence, Coverage and mobile Workspace, plus a 1920×1080 Workspace capture. The findings table has no internal horizontal scroll in the 1440×1080 and 1920×1080 screenshots, and both rows fit above the fold.

Actual verification: `npm test` **80 passed**, `npm run build` passed, and `npm run test:e2e` **39 passed**. The screenshot capture check reported no page overflow at 1440×1080, 1920×1080 or 390×844; the findings table ended at y=734 on the 1440 capture and y=743 on the 1920 capture. The mobile viewport has no horizontal page overflow. See [docs/images/README.md](docs/images/README.md) for the before/after set and [docs/DEMO_POLISH_PR_DESCRIPTION.md](docs/DEMO_POLISH_PR_DESCRIPTION.md) for the concise PR body.

Source: ShiftClarity Build Kit v1.0, prepared October 12, 2026. All 84 supplied hashes matched. The kit is preserved unchanged under ./handoff; the original ZIP was also extracted to the requested parent handoff/ directory. Dedicated app workspace: ShiftClarity/.

## Outcome

**Phase 4 synthetic pilot: deployed on AWS with Cognito, private S3 and Neon.** One FastAPI backend serves the branded React app; actual local OIDC/MFA identities, restricted PostgreSQL roles/forced RLS, private normalized imports, immutable revisions/runs/rules/documents, optimistic reviews, durable jobs/replay, source/draft authoring, retention tools and restore rehearsals are working. AWS Lambda/HTTP API/SQS, real Cognito MFA and private S3 are deployed in the approved account. The eight live workflow checks and restore rehearsal passed. See the October 13 checkpoint below.

**Stages 0–3: working local demo, tested.** All SC-01–24 demo behaviors implemented with the SC-17 scope extension described below. Canonical output computes from input records and exactly matches the independent oracle: 14 records / 8,880 minutes received; 12 / 7,440 evaluated; 6 aligned, 6 flagged, 1 abstained, 1 not evaluated; +200.00 and +1560.00 financial findings; two unknown-value coverage tasks. No recovered/collected metric.

**User-authorized extension:** a separate own-data local preview supports manual USD standard-RN entry and normalized JSON bundle import. It validates types, fields, source references, source totals, limits and approval metadata, then requires explicit acceptance before replacing the visible run. It never uploads the file. The canonical fixture loader remains content-restricted. Neither preview nor DEMO roles establish production authorization.

## Checkpoints and evidence

| Checkpoint | Changed areas | Acceptance | Actual verification |
|---|---|---|---|
| 0 | handoff copy, root AGENTS, DECISIONS/status, dedicated directories | Scope/read/data/visual lock | 84 file hashes; 20 supplied fixture-integrity tests. Supporting docs, contracts, synthetic records, golden cases, acceptance spec and reference screens read. |
| 1 | package/config/lock, domain types/engine, adapter, shell/Workspace/components, original assets and CSS | SC-01–11, SC-24 domain/shell | First 34 domain tests plus workspace interaction; exact oracle fields/partitions; production build. 1440/390 shell captures inspected with no page overflow. |
| 2 | demo state, Evidence/Inputs/Rules/Coverage/App, dialogs, decisions, roles, scenarios, exports | SC-12–21 | 50 unit/component tests at gate; eight initial browser workflow/keyboard cases and five targeted accessibility scans. Five routes at 1440/390 captured/inspected. Focus trap/restore, contrast, rule fields and monetary wrapping corrected. |
| 3 | additional negative/property/browser tests, own-data adapter/preview, screenshot suite, final lineage/review corrections, delivery docs | SC-01–24; own-data extension | Final checks below. All G01–G20 exercised in engine/demo tests. |

### Final checks actually run

- `npm run test:fixtures`: **20 passed**.
- `npm test`: **69 passed** in the final rerun recorded in artifacts/final-verification.txt.
- `npm run build`: TypeScript check and Vite production build **passed**; final rerun recorded below.
- `npm run test:e2e`: **21 passed** in installed Google Chrome, isolated test profiles. Includes six axe route checks (core five plus custom preview), full decision/reopen/reset journey, negative import, independent rule approval/rejection, local tasks, CSV download, keyboard focus/trap/return, mobile review and successful own-template import with no non-GET requests. Final rerun passed and is recorded in artifacts/final-verification.txt.
- `npm run screenshots`: **81 captures**, no browser page errors or horizontal page overflow at 1440×1000, 1280×900, 1024×900, 390×844 and 320×844, plus a CSS 200% zoom state. Covers baseline/missing evidence, empty filters/imports, incomplete/partial coverage, failed run, denial/approval, confirmation/dialog and custom preview.
- Visual inspection: all capture layouts reviewed through per-width inspection sheets; core desktop/mobile evidence, rules, workspace and custom preview additionally inspected at full resolution. Table scrolling is contained. This is not a pixel-diff certification or a manual review of every pixel of all 81 files.
- Production bundle scan found no independent oracle-only fields/text after excluding expected_results.json from eager fixture raw imports. Runtime results are computed.
- Local dependency installation audit reported zero vulnerabilities; no claim of a comprehensive security audit.

Captured evidence: artifacts/screenshots/, artifacts/screenshot-manifest.json, artifacts/e2e-results.json. The app preview is running locally at http://127.0.0.1:5178/. Exact commands and walkthrough are in README.md.

## Deliberate differences and limits

- Design-reference toolbar becomes a demo navigation/reset toolbar. Brand board/product intro remain references, not marketing routes. Original SVGs, palette, shell widths and evidence hierarchy are preserved.
- Actual supplied source text, source/line IDs, reason codes and local history are displayed. Extra run/control/scenario details are functional additions and may increase page height. Mobile comparison values use 18px to remain intact; 320px comparisons stack. No generic restyle or fake analytics.
- Canonical fixture-file selection validates the selected supplied file then reloads the complete fixture snapshot; it does not claim incremental/vendor ingestion. Own-data import is the separately approved schema-bound JSON path, not arbitrary vendor CSV/PDF/OCR conversion.
- The original standalone demo/preview remains memory-only. The separate phase 4 pilot now persists through FastAPI/Neon with verified local identities, durable jobs/audit and private local source storage. The separate AWS pilot now uses Cognito/S3 and its own Neon branch; original local history remains intact.
- Plain-text source excerpts and review notes must contain only allowed minimized content; schema validation is not a clinical-data classifier. Do not enter sensitive notes. Raw documents/worker names/contact fields are not exported.
- Reordered/identical sources preserve decisions. Relevant amount, source or rule changes reopen them and preserve history, including regrouping/direction changes. Failed runs retain prior completed results and block review until refreshed.
- Independent Claude review, screen-reader user testing, production accessibility/security audit and real-data evaluation were not run. Synthetic cloud integration and recovery are documented below. Repowise has no registered index for this new workspace; no unrelated index/repository was altered.

## October 12 local phase 4 checkpoint and actual evidence

The user explicitly authorized this synthetic phase 4 build and approved its backend libraries. The conditional Neon request was resolved after verifying the connected organization reports Free. A new isolated project and application branch were created; no existing customer project was modified.

- **Backend:** 34 PostgreSQL/API/security/recovery tests passed. Covers object/action authorization, identity claims, browser-bound PKCE/nonce/state, single-use callbacks, session expiry/revocation, CSRF, self-approval, optimistic conflicts, immutable accepted imports/rules/runs/audit, parser/content/size limits, private storage, source controls, failed-import retention, concurrent quarantine recovery, idempotency, actual killed-worker rollback/replay, retry limits, retention/purge and backup restore.
- **Shared domain/component:** 69 tests passed after the server adapter/context changes. Calculation authority remains the same pure exact-decimal engine; the Node I/O adapter is outside the domain directory.
- **Original fixture/standalone regression:** 20 supplied fixture tests and 21 browser tests passed. The original handoff remains unchanged.
- **Real-provider browser journey:** 8 tests passed against local PostgreSQL, then all 8 passed against the managed synthetic Neon branch. Includes individual required-OTP sign-ins, persisted decisions after reload, real uploads/jobs/private downloads, read-only restrictions, rejected upload diagnostics/stale results, provider sign-out, independent approval, denied outsider, new source/draft authoring and accessible responsive routes.
- **Additional Neon import check:** one targeted live check passed after batching revision writes; amounts, coverage and review history were preserved across a new immutable run.
- **Build/infrastructure:** TypeScript/Vite and shared-engine builds passed. Terraform initialization/format/validation passed with locked AWS provider 6.68.0. No Terraform apply, AWS image push or application deployment ran.
- **Restore:** local test database/source restore matched. A separate Neon-to-isolated-local restore matched 4 imports, 24 source revisions, 72 lineage links, 5 documents, 4 approved versions, 3 jobs, 4 completed runs, the workspace, 28 audit events and 4 write receipts; 8 private source objects matched. The recorded rehearsal took 5.196 seconds. No production RPO/RTO is inferred.
- **Visual:** 25 loaded route captures across 1440/1280/1024/390/320 widths, plus authoring mobile capture. The initial capture waits were corrected to wait for the actual workspace and completed history fetch instead of loading/temporary empty states. Desktop/mobile sheets and representative full images were inspected; no page overflow or browser page errors in the final route check. Full axe checks passed on the five main routes and source authoring. Existing phase 3 zoom/state captures remain historical evidence.

Evidence: artifacts/phase4-backend-tests.txt, artifacts/phase4-domain-tests.txt, artifacts/phase4-browser-tests.txt, artifacts/phase4-neon-browser-tests.txt, artifacts/neon-bulk-import-check.txt, artifacts/phase4-build.txt, artifacts/pilot-recovery.json, artifacts/neon-recovery.json and artifacts/pilot-screenshots/.

## October 12 running environment and limits

Pilot: http://127.0.0.1:5180/pilot/. Backend/frontend and Keycloak run locally; PostgreSQL persistence uses Neon project lively-field-50384173, application branch br-holy-block-b75wbmjb in AWS us-east-1. The seeded base branch is retained and its unused compute suspended. Runtime credentials are ignored, owner-only local files. Both endpoints are capped at 0.25 CU. The observed branch storage limit is 512 MiB, with six-hour history. Free-plan suspension settings could not be edited; manual suspension/resume is tested rather than automatic behavior assumed.

HTTPX transport deprecation warnings remain in the pinned Authlib/Starlette test environment, plus a Mangum event-loop deprecation warning in local tests. Docker became available for the October 13 deployment. No independent security audit, screen-reader user study or real-data evaluation is claimed. Repowise still reports Repository not found for ShiftClarity; no unrelated index was updated. Manual indexing with repowise init --yes would be needed for that tool.

SC-25–29 have synthetic local/cloud implementation evidence; full real-data acceptance still requires discovery/source semantics, authorized data-use/legal scope, operating contacts and retention/backup policy. SC-30 independent measurement and the stage 6 productization gate remain unmeasured/unapproved. The build makes no production-ready, HIPAA, SOC 2, superiority, savings or collected-money claim. No paid Neon upgrade, external communications, commit or push occurred. AWS deployment/spend was explicitly approved on October 13 and uses minimal serverless resources.


## October 13 · verified synthetic AWS deployment

Live app: https://4p30g92j37.execute-api.us-east-1.amazonaws.com/pilot/. Account 636305658578, us-east-1; root can view the account-owned resources. The dedicated shiftclarity-deployer role manages the pilot. Initial credentials established/maintained only that role; no DealFinder resource or long-lived key was created. The user approved Mangum/Lambda/SQS in response to the near-zero-idle preference. No provisioned Lambda capacity, App Runner instance, VM, load balancer, NAT gateway, custom domain, SMS or paid Neon upgrade.

- Verified x86 container: actual AWS runtime emulator at 512 MiB/0.25 CPU, nonroot UID 10001, read-only root, restricted Neon connection, branded interface, denied unauthenticated APIs/host mismatch, and shared Node calculator. The deployed functions use 1024 MiB for CPU availability; no idle reservation. Image ID/digest and scan artifacts identify the actual build.
- Backend: **52 passed**, including cloud token/enrollment/subject checks, host-bound cookies, FIFO delivery/replay/rollback, public-assets-only caching, and rejection-attempt idempotency. The repeated rejected-content bug was reproduced with a failing test, fixed, and exercised on AWS.
- Domain/component: **70 passed**, including a deferred server review that remains visibly pending and blocks duplicate submission. Final TypeScript/Vite build and targeted pending-review check passed after the wording-only correction. Exact decimal calculation authority is unchanged.
- Original fixture/demo regression: **20 fixture tests and 21 browser tests passed** after pending-review changes. No original handoff file was changed.
- Actual AWS journeys: **8 passed in 2.1 minutes** with real Cognito OTP enrollment/sign-in, persisted review/reload, S3 originals and SQS publication, read-only denial, repeated rejection/stale-state recovery, provider sign-out, independent approval, denied outsider, source/draft registration, and full responsive/axe routes. Failures in earlier runs are retained as diagnosis artifacts; the final complete run passed. This run predates only the final wording correction, which received TypeScript/build, targeted component, container and anonymous API/resource checks. The final authenticated manual recheck stopped when the user took control and ended the browser task.
- Visuals: **26 cloud captures** at 1440×1000, 1280×900, 1024×900, 390×844 and 320×844. No page errors/horizontal page overflow and no axe violations in the main five routes and source authoring. Manual AWS workspace and branded Cognito sign-in were inspected. These are synthetic usability checks, not a manual accessibility certification.
- Private S3: public-access blocks, AES256, TLS-only policy, expiry and organization-scoped runtime access verified. Anonymous retrieval of an existing source returned **403**. Authorized source download passed in the live workflow. Confidential responses remain no-store; only content-hashed public build assets are cached.
- Cloud restore: Neon public schema and S3 originals restored into the dedicated local shiftclarity_aws_restore database/directory. Exact financial/state/role row hashes and **7 source objects matched**, including 3 imports, 24 source revisions, 48 lineage records, 5 documents, 4 rule versions, 7 jobs, 8 completed runs, 62 audit records, 13 receipts and 4 memberships. Recorded rehearsal: **8.085 seconds**. No live branch was overwritten or production RPO/RTO inferred.
- ECR basic OS scan: completed with **no reported findings** after applying available AL2023 security updates. This is not an application/third-party dependency audit.
- Neon idle behavior: cloud compute was actually observed idle after suspension at 05:39:16 UTC without an explicit suspension call. Metadata still reports suspend_timeout_seconds=0; the observation confirms idle suspension but not an exact timeout guarantee. Final deployment health access resumed successfully; no exact cold-start or suspend interval commitment is inferred.

Cloud resource metadata, exact image equality, MFA/callbacks, empty queue/dead-letter state and zero Terraform drift passed and are recorded in artifacts/aws-final-resources.json and aws-final-drift.txt. Private sign-in details are in .local/AWS_SIGN_IN.md with mode 600, not in public artifacts.

Evidence: artifacts/aws-backend-tests.txt, aws-domain-tests.txt, aws-fixture-tests.txt, aws-demo-regression-tests.txt, aws-browser-tests.txt, aws-e2e-results.json, lambda-container-verification.json, aws-image.json, aws-image-scan.json, aws-s3-controls.json, aws-recovery.json, aws-neon-idle.json, aws-final-drift.txt and aws-screenshots/.

Actual preflight account state was PAID/ACTIVE with $110.83 credits; credit expiry and eventual billed usage remain unverified. One secret/storage/logging and any exhausted shared free allowances can incur small charges. The $5 account budget and queue alarm have console visibility but no notification recipient or hard spending cap. No customer-data authorization, production certification, independent measurement or stage 6 productization claim is made.

## October 16 · approved visual-reference correction

The user supplied the intended overview image after the first redesign shipped the wrong composition. Earlier exploration filenames called that image A/Horizon and called a queue/evidence split B/Review Studio; implementation followed the stored letter without reconciling the selected image. The supplied image now controls and is preserved at docs/design-reference/approved-overview.png. This explicitly supersedes the earlier sidebar/embedded-evidence layout and original restyling restriction for the user's requested redesign.

The shared shell uses horizontal labeled navigation and an open white canvas. Workspace restores the prominent summary, spacious finding rows and right-hand coverage column. Evidence remains a separate route. Inputs, rules, coverage, dialogs and mobile views share the same typography, color, spacing and surface treatments. Filtering, sorting, shortcut navigation, full review states, truthful synthetic metadata and server permission checks remain available. Reviewed actions return to All findings so the saved state remains visible.

Acceptance mapping: SC-01 disclosure; SC-02/19 filtering and unchanged coverage; SC-12–15 evidence/decisions; SC-18 independent rule approval; SC-21 navigation; SC-22 keyboard, contrast, responsive presentation. The calculation engine and original handoff are unchanged.

Actual verification:
- Production TypeScript/Vite build passed.
- 80 unit/component/domain tests passed.
- 41 Chrome browser checks passed, including all six light/dark route accessibility checks, review/reopen/undo, filters, sorting, downloads, imports, mobile workflow, minimum text scale and viewport overflow.
- A new layout regression first failed on the unwanted sidebar, then passed for horizontal navigation, large summary, separate evidence and the right coverage margin.
- Visual inspection of 1505×1045 desktop Workspace/Evidence/Coverage/Inputs/Rule Approval and 390×844 Workspace/Evidence. Mobile monetary overflow was caught visually, reproduced by a failing text-bounds check, fixed with a stacked comparison, and rechecked successfully.
- Current product captures replace stale README screenshots. Their provenance is explicitly the standalone production-build preview, not an authenticated session. No generated reference dates or approval roles were copied into application data.

Corrective deployment: source commit 01c2ef2 was pushed to codex/demo-product-polish. The exact verified AMD64 Lambda image sha256:b480e18c779cf7293173859be48c89c98d70f3f6529824dd01a004956d3da0c2 was published through the dedicated deployment role. The reviewed Terraform plan updated only the existing web and worker image references (0 added, 2 changed, 0 destroyed). The post-deployment plan reports no changes. A real browser at https://shiftclarity.pages.dev/demo/ confirmed no sidebar, horizontal navigation, two open finding rows, a 106.855px impact heading and coverage in the side margin; the deployed screenshot is artifacts/approved-overview-live.png. Public-origin health and pilot shell returned 200, and anonymous workspace access returned 401. The full authenticated Cognito journey and broader backend suite were not rerun for this frontend-only correction.


## October 16, 2026 · Mobile support sections and explicit theme choice

SC-01/21/22: The overview's coverage follow-ups and source summary now use open sections, shorter headings, separate action links, circular context icons and stacked source counts. This removes the cramped horizontal label/count layout and heavy rectangular panel surfaces on phones while retaining actual run data and working links. The approved light appearance is now the default even when the device prefers dark; an explicitly saved dark choice remains available and persists. System preference no longer silently selects the product theme.

Actual verification: production TypeScript/Vite build and all 80 unit/component/domain tests passed; all 43 Chrome checks passed, including new 320px/390px support-section layout/navigation checks, default-light behavior under a dark device preference, saved theme persistence, and six-route light/dark accessibility checks. Production-preview screenshots were inspected at 390×844 in both themes and 1505×1045 in light mode; text and counts remain inside the viewport. Captures are ignored local artifacts/support-mobile-light.png, support-mobile-dark.png and support-desktop-light.png. The full authenticated Cognito journey and broader backend suite were not rerun for this frontend-only update.

Deployment evidence: source commit 0508e4c was pushed. The actual Lambda runtime emulator verified AMD64 image sha256:fdd7d5c811ff963acdcdf8c005cf71c9f12ce8645e02f8907fa220d3044fcb38 with nonroot/read-only runtime, restricted synthetic Neon, shared engine, UI, host guard and anonymous API denial. The dedicated role published this exact image. The inspected plan updated only existing web/worker image references (0 added, 2 changed, 0 destroyed); post-deployment plan exited 0 with no drift. The live Cloudflare demo rendered the new support sections at 390×844 in light mode while device dark preference was emulated, with no horizontal overflow. Its JavaScript asset was index-Dhm93Nrl.js. The live screenshot was inspected at artifacts/support-mobile-live.png. Public-origin health and pilot shell returned 200; anonymous workspace API returned 401.

## October 16, 2026 · Synthetic exercise and pilot readiness checks

Added a vendor-neutral, fictional healthcare staffing bundle with work records, invoices, agreements, late entry, credit/rebill, unsupported callback and pending approval cases. Its separate expected-results file is exercised by the shared parser and reconciliation engine. The documented baseline is 14 shifts received, 12 evaluated, 6 aligned, 6 flagged, two findings totaling $1,760 potential underbilling, plus two explicitly unestimated records. The README explains the manual walkthrough and the limits of synthetic validation. William's source systems remain unknown, so no vendor connector is assumed.

The signed-in workspace now exposes global sign-out and clear import progress. The live author journey derives its proposed effective date from the selected synthetic rule, so repeated runs do not fail when test state advances. The shared shell uses valid banner and named context landmarks.

Verification: 82 unit/component/domain tests, 44 local Chrome checks (43 standalone cases plus a seven-width signed-in header regression), 54 backend tests, 20 fixture-integrity checks, and the production build passed. The final header correction reran unit/build/browser checks and actual AMD64 Lambda runtime-emulator verification. Backend/fixture results were obtained earlier in this readiness work; no backend or original fixture changed afterward. The container verified restricted Neon access, read-only/nonroot operation, host validation, UI and anonymous API denial.

Deployment completed after the user explicitly approved using the authenticated default profile solely to refresh the dedicated deployment role. All subsequent AWS operations used that role. The first reviewed plan created the alert topic/policy/subscription and updated the budget, alarm and two function images (3 added, 4 changed, 0 destroyed). The live sweep then reproduced a pilot-only header overflow caused by the additional account controls. A focused regression first failed at 1505px (1556px document width), then passed at 320/390/1024/1280/1440/1505/1920px after scoped spacing changes; navigation/account controls also do not overlap. The final plan updated only the two function image references (0 added, 2 changed, 0 destroyed).

Both live functions are Active/Successful at verified digest sha256:7a3c8863e3b10819914339322a893d764e463fb1b3b325de2656d3a4a54f27e0. All eight live Cognito journeys passed against this release, including persisted decisions, the exact sample import/private download, rejected data/stale guards, denied roles/membership, separate approval, source authoring, accessibility, and all five signed-in routes at 1440/1280/1024/390/320px. Local header screenshots and actual deployed desktop/mobile screenshots were inspected. Cloudflare serves the exact local production bundle index-CWGC2Gbc.js; health/demo returned 200 and anonymous workspace access returned 401. The full Terraform plan exited 0 with no drift; job/dead-letter queues were empty.

The owner confirmed the SNS email subscription, and AWS read-back reports it active. Budget notifications at 80% actual and 100% forecasted spend, their subscribers, topic permissions and the dead-letter alarm action were verified. No artificial spend/failure event was sent to test email delivery. Acceptance mapping: SC-01/18/21/22 and synthetic SC-25–29 evidence; customer policies, independent measurement and production approval remain gated. Evidence remains in ignored artifacts/readiness-resources.json, readiness-public-origin.json, aws-e2e-results.json, e2e-results.json, lambda-container-verification.json and aws-screenshots/, with private plan/apply/drift logs under .local. No real data, production accuracy claim, or spend cap is implied.


## October 17, 2026 · Approved public landing page

The user approved the Claude/Codex desktop/mobile concept, then explicitly requested push and deployment. The same bright editorial layout, actual fictional evidence screenshots, $200 worked example, native source-tracing controls, coverage explanation and demo-first navigation are integrated as standalone `landing/` files. `/` and `/landing/` are served directly from Cloudflare Pages; the existing demo, pilot, API and Cognito paths retain their fixed AWS proxy. No application calculations, permissions, backend, database, Lambda image, dependency or paid resource changed. The original handoff and historical untracked design work remain untouched.

Acceptance mapping: SC-01 truthful synthetic scope and unknown collection; SC-21 functional demo/pilot/evidence links; SC-22 keyboard, responsive, bright default and reduced motion. This adds the separately approved public entry point and makes no measured conversion or production-readiness claim.

Verification before deployment: TypeScript/Vite production build and all 82 unit/component/domain tests passed; four Worker routing/security tests passed. Three landing browser checks passed, covering 320/390/768/1024/1440px with zero automated axe violations, dark-system/light-page behavior, keyboard source tracing, fixed financial values, stable caption layout, native coverage disclosure, and no-JavaScript navigation/FAQ. Three focused app regressions passed: approved overview, complete local review/reopen journey, and signed-in header at seven widths. Desktop/mobile landing captures were inspected. The broader backend suite and authenticated Cognito journeys were not rerun for this static-page release.


Deployment evidence: application/source commit `8e3be20` was pushed to `codex/demo-product-polish`, and the Pages production deployment `c18b01eb` completed successfully. Eleven live HTTP checks passed using an explicit release-check user agent. Root HTML, stylesheet, script, font and both evidence images matched committed bytes exactly. Missing landing assets returned 404 with the landing content policy. Demo/pilot shells still serve the unchanged `index-CWGC2Gbc.js` app bundle; health returned 200, anonymous workspace API returned 401, and the deployment preview host returned 403. No AWS, Cognito, S3 or Neon deployment was performed.

The actual browser verified the live root title/heading, Inter font, white background, working source activation/caption, no overflow at 1440px or 390px, the FND-001 evidence deep link with $2,600 expected, and the private pilot sign-in entry. Ego's screenshot capture timed out; the local integrated desktop/mobile captures were inspected and deployed public bytes were checked independently. The full authenticated Cognito journey was not rerun. Browser task 16 was finished. Detailed HTTP checks are in ignored `artifacts/landing-live-http.json`; the approved original concept remains in its separate workspace, and the old untracked design files remain untouched.


## Spreadsheet MVP phase 1 · October 22, 2026

The user approved OpenPyXL, DefusedXML and ReportLab. The bounded parser/confirmed column and value mapping foundation, native CSV/XLSX previews, safe row-error CSV, staged private sources and workspace profiles are implemented. Migration 004 applies forced organization RLS; source mutations remain creator-scoped and existing single-workspace session checks remain intact. Twelve targeted parser/adapter/API tests pass, including malicious ZIP/XML/formulas, hidden sheets, sensitive headers, duplicate/conflicting IDs, confirmed values, and profile/file isolation. Original baseline: 82 unit/component and 54 backend tests passed before changes. The original handoff is untouched. This is a local fictional-data checkpoint; no live deployment or real-data acceptance is claimed.


## Spreadsheet MVP phase 2 · October 22, 2026

Explicit approved hourly components and arbitrary mapped roles now extend the existing exact-decimal engine. Historical source authorization is additive; actual approval time remains unchanged. The independent approval guard is shared by legacy and imported rates. Canonicalization, period-scoped dataset IDs, explicit coverage/cutoff, ambiguity abstention, immutable import acceptance and existing durable job publication are connected. All 90 domain/component tests pass, including the original oracle and eight new component/approval checks. Three new backend journeys pass for file upload through rate approval and real reconciliation, repeat-content reuse, blocked self-approval, rejected rows with retained prior results, and ambiguous references remaining unestimated. An initial legacy error-message regression was fixed while preserving its stable conflict code; the engine was rebuilt before backend verification.

### Spreadsheet MVP phase 3 · October 23, 2026
Guided local pilot flow now covers scope, multiple CSV/XLSX files, sheet/header selection, confirmed column/value mappings, saved profiles, row diagnostics, independent approval, explicit acceptance, queued reconciliation and review. The real local API/browser journey passed once, including separate importer/approver sessions, $200 derived underbilling, 6/8 evaluated records, persisted review, and zero automated accessibility violations at 1440/390/320px. Browser setup provisions sessions only in a disposable local database; this does not verify Cognito. A second pass is checking collapsed confirmed mappings and mobile presentation. Original standalone demo is retained.

### Spreadsheet MVP phase 4 · October 23, 2026
Excel and branded PDF reports are generated on demand from the current reviewed run. All finding states, both financial directions, evaluated-work billing, coverage gaps, exact rate terms, authorization/system approval dates, row/file hashes and decision history are included. Worker identity fields and raw evidence fingerprints are excluded; reviewer free text requires explicit opt-in. Four report integration tests passed, including literal spreadsheet cells, escaped PDF markup and imported-source totals/lineage. The complete browser journey also passed through both actual downloads. The four-page initial PDF was shortened to three pages; rendered pages were inspected with embedded fonts, readable wrapping and repeated table headers. Report generation is local only; no live deployment occurred.


### Spreadsheet MVP phase 5 · October 23, 2026
Read-only Claude code review found cross-session approval, acceptance-error, preview-retention and profile/new-value issues. Codex verified and fixed them; [disposition](docs/CLAUDE_MVP_REVIEW.md) links the regression evidence. Workspace locking now serializes rate registration. Guided source failures return actionable errors without invalidating prior review. Staged previews are role-gated and removed at acceptance. Saved profiles merge current source values. Retention commits retryable download-denial tombstones before byte deletion. Failed parses consume a serialized committed quota. No live data, migration or deployment was performed.

The full new browser journey has passed with first-period XLSX, confirmed/saved mappings, separate-account rate approval, exact $200/6-of-8 result, review decision, both report downloads, and a second-period CSV using a new RG value. It verifies fresh review state and reused rates. Original regressions passed: 90 unit/component tests, 44 browser tests and 20 handoff integrity checks. Final complete backend/browser and packaging results are recorded in docs/VERIFICATION.md after the final checks. The local Lambda image's nonroot/read-only/network-none parser, shared engine and XLSX/PDF smoke passed; no image was pushed. Ego confirmed the local page/1920px bounds but screenshot capture timed out; curated captures come from the passing Chrome tests. Browser task 3 was finished and its announced available update was left unapplied.


### Demo report access · October 24, 2026
The public in-memory demo now exposes **Download report** beside the workspace summary and from inputs/evidence. It previews the current completed engine results, all finding states and coverage gaps, offers native print/save-as-PDF and a formula-safe eight-section CSV for Excel, and sends no records to the server. The private pilot uses the same entry point for its existing authenticated PDF/XLSX API. Worker identity fields and raw fingerprints are omitted; reviewer notes require opt-in, reset on close. Retained stale results are explicitly labeled. No production dependency was added. Deployment and final verification are recorded in docs/VERIFICATION.md. Original handoff and untracked concepts remain untouched.


### Recurring agency workflow · October 24, 2026
Implemented [WF-01–WF-05](docs/E2E_ADOPTION_PLAN.md): selected-period workspaces and historical reports, cross-run case ownership/events, evidence response by assigned colleagues, correction references and conservative rerun verification, private owner-managed access/defaults, first-review guidance, registered-rate reuse and measured bounded capacity. Current rule approval remains tied to the live register while the financial period stays selected. No new production dependency or service was added. Original handoff and unrelated concepts remain untouched.

Full local backend checks pass (118), including migration recovery, provider identity binding and explicit cross-organization owner backfill isolation. All 97 unit checks, 47 original demo browser checks and 20 fixture integrity checks pass. The extended real-browser loop passes through two periods, parallel selected runs, both reports, assignment, correction/reimport and resolved-case history; desktop/320/390px and both themes have no detected axe violations in the checked states. Actual PDFs were rendered and adjusted to keep small calculation groups and report references together, without orphan headings or a trailing stub page.

A predeployment restore rehearsal recovered 34 private source objects and matching database records. Additive migrations 006–009 preserved original evidence hashes/current reviews and opened 24 historical workspaces. The approved private reviewer is the synthetic owner. The final Lambda image was verified and the inspected AWS plan applied with zero creates/destroys; hosted verification/publication is recorded in [VERIFICATION](docs/VERIFICATION.md).


Final recurring-workflow release: the rebuilt local journey and hosted Cloudflare/Cognito billing loop pass after the response-ordering fix. The hosted loop verifies correction to $0 while retaining two gaps and the original historical $200 decision/report. Both functions are Active/Successful on verified image `989c1931adc1f4bb`; production assets match local bytes and Terraform reports no drift. Owner creation/password-change/MFA/reset/revocation and the 1,000-work/2,000-invoice hosted capacity check passed. Post-release recovery matched 19 tables and 54 private sources. README, product screenshots/examples, ADR 0009/0010 and C4 views describe the completed workflow. Real-customer acceptance remains gated.
