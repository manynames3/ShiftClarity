# Product screenshots

## December 12, 2026 · Live product

Captured from [ShiftClarity](https://shiftclarity.pages.dev/) with fictional records. The public file review and private pilot use different examples.

| Public review | What to look for |
|---|---|
| [Desktop landing page](agency-landing-desktop.png) · [Phone](agency-landing-mobile.png) | Entry points for the demo, file review and walkthrough |
| [Select files](agency-files.png) · [Map columns on a phone](guided-import-mobile.png) | Excel selection and field confirmation |
| [Summary](agency-summary.png) · [Full review](agency-local-review.png) · [Phone](agency-review-mobile.png) | Six of eight shifts evaluated, $460 potential underbilling and $24 potential overbilling |
| [Evidence](agency-evidence.png) | Eight approved hours at $48 with no corresponding posted charge |

[PDF review](../examples/agency-local-billing-review.pdf) · [Excel workbook](../examples/agency-local-billing-review.xlsx) · [Expected results](../../public/examples/agency-evaluation/EXPECTED_RESULTS.md)

### Invite-only pilot

The private review uses a separate fictional $200 rate difference. Captures show the signed-in workflow with synthetic accounts.

| File | View/state |
|---|---|
| [mvp-onboarding.png](mvp-onboarding.png) | Facility/period setup, export guidance and registered-rate reuse, 1440×1000 |
| [mvp-mapping.png](mvp-mapping.png) | Real XLSX worksheet/header, column suggestions and value mappings, 1440×1000 viewport |
| [mvp-workspace.png](mvp-workspace.png) | Nineteen accepted source records; 6/8 work evaluated; $200 derived potential difference; persisted confirmation, report controls and period/team navigation |
| [mvp-import-mobile.png](mvp-import-mobile.png) | Import workflow at 390px |
| [workflow-followup-mobile.png](workflow-followup-mobile.png) | Resolved case, actual correction reference, verification-run link and complete retained event history, 390px |

### Earlier report examples

| File | View |
|---|---|
| [mvp-report.png](mvp-report.png) | Page one of the actual three-page compact PDF |
| [realistic-billing-review.png](realistic-billing-review.png) | Page one of the varied seven-page fictional PDF |

These images were inspected. Reports come from actual server review state. See the [compact PDF](../examples/fictional-billing-review.pdf), [nine-sheet Excel](../examples/fictional-billing-review.xlsx), and [varied PDF](../examples/realistic-billing-review.pdf). Worker identity fields and reviewer notes are omitted by default. Earlier images below remain historical.


## Previous overview · October 16, 2026

These are unmodified 1505×1045 browser captures of the production frontend build running locally with the standalone synthetic fixture. They show the approved open overview and shared horizontal navigation. They do not depict an authenticated or persisted pilot session. The signed-in pilot shares these components and styles.

| File | View and state |
|---|---|
| [review-workspace.png](review-workspace.png) | Two findings awaiting review, prominent potential-underbilling summary, coverage in the right margin |
| [finding-evidence.png](finding-evidence.png) | $2,600 expected, $2,400 invoiced, $200 potential difference, source text and decision controls |
| [review-coverage.png](review-coverage.png) | 12/14 records and 124/148 hours checked; unsupported callback and pending approval retain unknown value |
| [approved-inputs.png](approved-inputs.png) | Validated synthetic source batches and immutable rule versions |
| [rule-approval.png](rule-approval.png) | Pending October 13 proposal with source/predecessor and self-approval denial |

The [approved image](../design-reference/README.md) is stored separately from implemented screenshots. Dates, SVG branding and role labels in the app come from the real fixture and product semantics rather than generated concept text.

## October 15 standalone demo polish · before and after

The before captures show the local standalone demo before the eight-item polish. The after captures show the finished local demo with the same fictional records; all outcome values and engine behavior remain unchanged. The 1440×1080 Workspace captures show the complete findings table in the first viewport. Evidence and Coverage are full-page captures; mobile Workspace is a 390×844 viewport capture. The additional 1920×1080 Workspace capture verifies the wide desktop layout.

| View | Before | After |
|---|---|---|
| Workspace | [1440×1080](before-demo-workspace-1440.png) | [1440×1080](after-demo-workspace-1440.png) · [1920×1080](after-demo-workspace-1920.png) |
| Evidence | [1440×1080](before-demo-evidence-1440.png) | [full page, 1440px wide](after-demo-evidence-1440.png) |
| Coverage | [1440×1080](before-demo-coverage-1440.png) | [full page, 1440px wide](after-demo-coverage-1440.png) |
| Workspace · mobile | [390×844](before-demo-workspace-390.png) | [390×844](after-demo-workspace-390.png) |

The standalone demo’s owner, priority and age labels are illustrative workflow metadata for the two fictional findings only. They do not change the calculation. The historical October 13 AWS captures remain in local ignored artifacts; the published current images above replace those older images.
