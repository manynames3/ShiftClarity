import { inspectSource, suggestPeriod, readSuggestedCsv, localToUtc } from './adapters/local-guidance';
import { RateEntry } from './RateEntry';
import { SourceGuide } from './SourceGuide';
import { profileText, parseProfiles, applyLocalProfile, type LocalProfile } from './adapters/local-profiles';
import { readBrowserWorkbook } from './adapters/browser-workbook';
import { workbookTable } from './adapters/workbook-table';
import type { LocalWorkbook } from './adapters/workbook';
import { useState, useEffect, useRef, useMemo } from 'react';
import type { Inputs } from './domain/types';
import { fileExampleId } from './domain/demo';
import { reconcile } from './domain/engine';
import {
  fields,
  valueChoices,
  parseCsv,
  suggestMapping,
  refreshValues,
  buildLocalBundle,
  LocalImportError,
  type Kind,
  type LocalSource,
  type LocalPeriod,
  type Mapping,
  type RowIssue,
} from './adapters/local-tables';
import { Icon, Pill } from './components';
import { count, formatMoney } from './presentation';
import { safeCell } from './domain/demo';
import './local-files.css';
type StagedWorkbook = { kind: Kind; name: string; hash: string; workbook: LocalWorkbook };
const kinds: Kind[] = ['work', 'invoices', 'rates'];
const names = { work: 'Approved work', invoices: 'Posted invoices & credits', rates: 'Approved contract rates' };
const fixedAllowed = new Set([
  'facility_id',
  'role',
  'component',
  'approval_state',
  'approval_observed_at',
  'state',
  'document_kind',
  'billing_basis',
  'contract_id',
  'authorization_date',
  'currency',
]);
function utcToLocal(value: string, zone: string) {
  if (!value) return '';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
const initialPeriod: LocalPeriod = {
  from: '',
  to: '',
  asOf: '',
  cutoff: '',
  workComplete: false,
  invoiceComplete: false,
  workHours: '',
  invoiceTotal: '',
  author: '',
  approver: '',
};
function download(text: string, name: string, type = 'text/csv;charset=utf-8') {
  const href = URL.createObjectURL(new Blob([text], { type })),
    a = document.createElement('a');
  a.href = href;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}
export function LocalFiles({ onPublish }: { onPublish: (inputs: Inputs) => void }) {
  const [workbooks, setWorkbooks] = useState<StagedWorkbook[]>([]),
    [headerRows, setHeaderRows] = useState<Record<Kind, number>>({ work: 1, invoices: 1, rates: 1 }),
    [profiles, setProfiles] = useState<LocalProfile[]>([]),
    [sources, setSources] = useState<LocalSource[]>([]),
    [period, setPeriod] = useState(initialPeriod),
    [zone, setZone] = useState('UTC'),
    [timeErrors, setTimeErrors] = useState<Record<string, string>>({}),
    [timeValues, setTimeValues] = useState<Record<string, string>>({}),
    [error, setError] = useState(''),
    [issues, setIssues] = useState<RowIssue[]>([]),
    [busy, setBusy] = useState(false),
    [attested, setAttested] = useState(false),
    [preview, setPreview] = useState<ReturnType<typeof buildLocalBundle> | null>(null),
    [accepted, setAccepted] = useState(false);
  useEffect(() => {
    if (error) document.querySelector<HTMLElement>('.local-files [role="alert"]')?.focus();
  }, [error]);
  const abortRef = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    abortRef.current = controller;
    return () => controller.abort();
  }, []);
  function changePeriod(key: keyof LocalPeriod, value: string | boolean) {
    setPeriod((p) => ({ ...p, [key]: value }));
    setError('');
    setPreview(null);
    setAccepted(false);
  }
  async function read(kind: Kind, files: FileList | null) {
    if (!files) return;
    const selected = Array.from(files);
    if (!selected.length) return;
    setBusy(true);
    setError('');
    setPreview(null);
    try {
      if (sources.length + workbooks.length + selected.length > 9)
        throw Error('Use up to nine source files per review.');
      const added: LocalSource[] = [],
        staged: StagedWorkbook[] = [];
      for (const file of selected) {
        if (!/\.(csv|xlsx)$/i.test(file.name))
          throw Error('Use UTF-8 CSV or values-only XLSX. Legacy XLS and macro workbooks are not accepted.');
        if (file.size > 2 * 1024 * 1024) throw Error('Use files no larger than 2 MiB.');
        const data = await file.arrayBuffer(),
          hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), (n) =>
            n.toString(16).padStart(2, '0'),
          ).join('');
        if (/\.xlsx$/i.test(file.name)) {
          staged.push({
            kind,
            name: file.name.slice(0, 60),
            hash,
            workbook: await readBrowserWorkbook(data, abortRef.current?.signal),
          });
        } else {
          const table = readSuggestedCsv(
            file.name.slice(0, 80),
            new TextDecoder('utf-8', { fatal: true }).decode(data),
            hash,
            kind,
            headerRows[kind],
          );
          added.push({ kind, table, config: suggestMapping(table, kind) });
        }
      }
      if (kind === 'invoices') setEmptyLedger(false);
      setSources((old) => [...old, ...added]);
      setWorkbooks((old) => [...old, ...staged]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function sample() {
    setBusy(true);
    setError('');
    try {
      const added: LocalSource[] = [];
      for (const kind of kinds) {
        const response = await fetch('/examples/agency-evaluation/' + kind + '.csv');
        if (!response.ok) throw Error('Example files are unavailable.');
        const data = await response.arrayBuffer(),
          hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), (n) =>
            n.toString(16).padStart(2, '0'),
          ).join(''),
          table = parseCsv(kind + '.csv', new TextDecoder().decode(data), hash);
        added.push({ kind, table, config: suggestMapping(table, kind) });
      }
      setStep(1);
      setExample(true);
      setActive(0);
      requestAnimationFrame(focusHeading);
      setSources(added);
      setWorkbooks([]);
      setZone('UTC');
      setTimeErrors({});
      setTimeValues({});
      setPeriod({
        from: '2026-10-05',
        to: '2026-10-11',
        asOf: '2026-10-14T00:00:00Z',
        cutoff: '2026-10-13T00:00:00Z',
        workComplete: true,
        invoiceComplete: true,
        workHours: '69',
        invoiceTotal: '3501.00',
        author: 'AUTHOR-1',
        approver: 'APPROVER-2',
      });
      setAttested(false);
      setPreview(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function validate() {
    setError('');
    setIssues([]);
    setPreview(null);
    try {
      setPreview(buildLocalBundle(sources, period));
      setAccepted(false);
    } catch (e) {
      if (e instanceof LocalImportError) {
        const file = sources.findIndex((s) => s.table.name === e.issues[0].file);
        setActive(Math.max(0, file));
        setStep(1);
        setIssues(e.issues);
        setError(
          'Check the highlighted rows against your export. Correct the file or mapping, then validate again.',
        );
      } else setError((e as Error).message);
    }
  }
  const timeError = Object.values(timeErrors).join(' ');
  const run = useMemo(() => (preview ? reconcile(preview.inputs) : null), [preview]);
  const [step, setStep] = useState(0),
    [active, setActive] = useState(0);
  const [example, setExample] = useState(false);
  const [emptyLedger, setEmptyLedger] = useState(false);
  const progress = useRef<HTMLHeadingElement>(null);
  const checks = useMemo(() => sources.map(inspectSource), [sources]);
  const has = (kind: Kind) => sources.some((s) => s.kind === kind);
  const empty = emptyLedger && !has('invoices');
  const ready = !busy && !workbooks.length && has('work') && has('rates') && (has('invoices') || empty);
  const mapped = ready && sources.every((s, i) => s.config.confirmed && !checks[i].blocked);
  const dates = useMemo(() => suggestPeriod(sources), [sources]);
  const periodProblem =
    timeError ||
    (!period.from || !period.to
      ? 'Enter both service dates.'
      : period.from > period.to || Date.parse(period.to) - Date.parse(period.from) > 92 * 86400000
        ? 'Choose 1 to 93 days, with the end on or after the start.'
        : !period.asOf || !period.cutoff
          ? 'Enter when the reports were current and the billing period closed.'
          : Date.parse(period.cutoff) < Date.parse(period.to) + 86400000
            ? 'Choose a billing cutoff after the selected service period ends.'
            : period.invoiceComplete && Date.parse(period.cutoff) > Date.parse(period.asOf)
              ? 'The invoice report must cover the billing cutoff to be marked complete.'
              : ![period.author, period.approver].every((v) => /^[a-zA-Z0-9_-]{1,80}$/.test(v))
                ? 'Enter both rate references using letters, numbers, hyphens or underscores.'
                : period.author === period.approver
                  ? 'The author and approver must be different people.'
                  : empty && (!period.invoiceComplete || !/^0+(\.0{1,2})?$/.test(period.invoiceTotal))
                    ? 'For an empty ledger, confirm invoice completeness and enter a posted total of zero.'
                    : '');
  const steps = ['Files', 'Columns', 'Period', 'Review'];
  const headings = [
    'Add your exports',
    'Confirm what each column means',
    'Confirm period and evidence',
    'Check readiness and run',
  ];
  const allowed = [true, sources.length > 0 && !workbooks.length, mapped, mapped && !periodProblem];
  const descriptions = {
    work: 'Dated shifts, worker IDs, time and approval status.',
    invoices: 'Posted detail with shift references, credits and rebills.',
    rates: 'Approved bill rates and dates from your agreements.',
  };
  useEffect(() => {
    setAccepted(false);
    setAttested(false);
    setPreview(null);
    setIssues([]);
    setError('');
  }, [sources, period, timeValues, zone, emptyLedger]);

  function focusHeading() {
    progress.current?.focus({ preventScroll: true });
    progress.current?.scrollIntoView({ block: 'start' });
  }
  function go(next: number) {
    setError('');
    setStep(next);
    if (next === 1)
      setActive(
        Math.max(
          0,
          sources.findIndex((s) => !s.config.confirmed),
        ),
      );
    requestAnimationFrame(focusHeading);
  }
  function resetSample() {
    setExample(false);
    setSources([]);
    setPeriod(initialPeriod);
    setProfiles([]);
    setTimeValues({});
    setTimeErrors({});
    setZone('UTC');
    setEmptyLedger(false);
    go(0);
  }
  function remove(index: number) {
    setPeriod(initialPeriod);
    setTimeErrors({});
    setTimeValues({});
    setSources((old) => old.filter((_, i) => i !== index));
    setActive(0);
    go(0);
  }
  const current = sources[active];
  function update(config: Mapping) {
    setSources((old) => old.map((s, i) => (i === active ? { ...s, config } : s)));
    if (config.confirmed) {
      const next = sources.findIndex((s, i) => i !== active && !s.config.confirmed);
      if (next >= 0) setActive(next);
      requestAnimationFrame(focusHeading);
    }
  }
  const next = (step: number, label: string) => (
    <button className="btn btn-primary" disabled={!allowed[step] || busy} onClick={() => go(step)}>
      {label} <Icon name="arrow" />
    </button>
  );
  const back = step > 0 && (
    <button className="btn" disabled={busy} onClick={() => go(step - 1)}>
      Back to {steps[step - 1].toLowerCase()}
    </button>
  );
  return (
    <div className="import-workbench local-files">
      <header className="import-heading">
        <h1 tabIndex={-1}>Test your own files</h1>
      </header>
      <nav className="local-progress" aria-label="Billing review steps">
        {steps.map((label, i) => (
          <button
            key={label}
            disabled={!allowed[i] || busy}
            aria-current={step === i ? 'step' : undefined}
            onClick={() => go(i)}
          >
            <span>{i + 1}</span>
            {label}
          </button>
        ))}
      </nav>
      <h2 ref={progress} tabIndex={-1} className="step-heading">
        {step + 1}. {headings[step]}
      </h2>
      {example && (
        <div className="sample-notice">
          <strong>Fictional example · Sample dates and approvals</strong>
          <button className="text-link" onClick={resetSample}>
            Start with my files
          </button>
        </div>
      )}
      {busy && <p role="status">Checking files in this tab…</p>}
      {error && (
        <div className="warning-box" role="alert" tabIndex={-1}>
          <strong>Review paused</strong>
          <p>{error}</p>
          {step === 3 && (
            <div className="local-actions">
              <button className="btn" onClick={() => go(1)}>
                Review columns
              </button>
              <button className="btn" onClick={() => go(2)}>
                Check period and totals
              </button>
            </div>
          )}
        </div>
      )}
      <div hidden={step !== 0}>
        <p className="local-note">
          <strong>Start with one facility and a closed billing period.</strong> Files stay in this tab and clear on
          refresh. Use authorized files with worker IDs. Remove names, contact details and patient or clinical data
          first.
        </p>
        <div className="import-drop-grid">
          {kinds.map((kind) => (
            <section className="import-drop" key={kind}>
              <h3>{names[kind]}</h3>
              <p>{descriptions[kind]}</p>
              <label className="btn">
                Choose {kind === 'invoices' ? 'invoice' : kind === 'rates' ? 'rate' : kind} files
                <input
                  className="import-file-input"
                  type="file"
                  multiple
                  accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                  aria-label={'Local ' + names[kind]}
                  disabled={busy || example}
                  onChange={(e) => {
                    void read(kind, e.target.files);
                    e.target.value = '';
                  }}
                />
              </label>
              {sources.map(
                ({ kind: k, table }, i) =>
                  kind === k && (
                    <div key={i} className="chosen-source">
                      <strong>{table.name}</strong> · {table.rows.length}{' '}
                      {table.rows.length === 1 ? 'row' : 'rows'}
                      <div className="local-actions">
                        <button
                          className="text-link"
                          disabled={busy || !!workbooks.length}
                          onClick={() => {
                            go(1);
                            setActive(i);
                          }}
                        >
                          {checks[i].blocked ? 'Resolve mapping' : 'Inspect columns'}
                        </button>
                        <button
                          className="text-link"
                          disabled={busy}
                          hidden={example}
                          aria-label={'Remove ' + table.name}
                          onClick={() => remove(i)}
                        >
                          Remove
                        </button>
                      </div>
                      {checks[i].blocked && (
                        <div role="status" className="source-warning">
                          {checks[i].diagnostics[0] ||
                            (checks[i].weekly
                              ? 'Export dated work detail with worker IDs. Weekly totals cannot establish service dates.'
                              : checks[i].missing.length
                                ? 'Map or supply ' + checks[i].missing.join(', ') + '.'
                                : 'Check these codes: ' + checks[i].unresolved.slice(0, 3).join(', '))}
                        </div>
                      )}
                    </div>
                  ),
              )}
            </section>
          ))}
        </div>
        <p className="format-hint">CSV or values-only Excel (.xlsx) · 2 MiB per file · USD hourly rates</p>
        {workbooks.map((book, index) => (
          <WorkbookPicker
            key={book.hash + index}
            book={book}
            onUse={(sheet, header) => {
              try {
                const table = workbookTable(
                  book.name,
                  book.workbook.sheets.find((s) => s.name === sheet)!,
                  header,
                  book.hash,
                );
                const config = suggestMapping(table, book.kind);
                setSources((old) => [...old, { kind: book.kind, table, config }]);
                setWorkbooks((old) => old.filter((_, i) => i !== index));
                setError('');
                setPreview(null);
              } catch (e) {
                setError((e as Error).message);
              }
            }}
            onRemove={() => setWorkbooks((old) => old.filter((_, i) => i !== index))}
          />
        ))}{' '}
        <div hidden={example}>
          <RateEntry
            onUse={(source) => {
              if (example) throw Error('Start with your own files before adding approved terms.');
              if (sources.length + workbooks.length >= 9) throw Error('Use up to nine sources per review.');
              setSources((old) => [...old, source]);
              setPreview(null);
            }}
          />
        </div>
        {!has('invoices') && !workbooks.some((w) => w.kind === 'invoices') && (
          <label className="import-attestation">
            <input
              type="checkbox"
              checked={emptyLedger}
              onChange={(e) => {
                setEmptyLedger(e.target.checked);
                setPeriod((p) => ({ ...p, invoiceComplete: false, invoiceTotal: '' }));
              }}
            />
            My complete posted invoice report has zero lines. I’ll confirm its total in step 3.
          </label>
        )}
        <div className="step-controls">
          {ready ? (
            next(1, 'Review columns')
          ) : (
            <span>
              {workbooks.length
                ? 'Choose your worksheets before continuing.'
                : 'Still needed · ' +
                  kinds
                    .filter((k) => !has(k) && !(k === 'invoices' && empty))
                    .map((k) => names[k])
                    .join(', ')}
            </span>
          )}
          {!sources.length && !workbooks.length && (
            <button className="btn" disabled={busy} onClick={() => void sample()}>
              Load realistic fictional files
            </button>
          )}
        </div>
        <SourceGuide />
        <details>
          <summary>File limits and CSV header settings</summary>
          <p>
            Up to nine files, 1,000 work records, 2,000 invoice lines and 150 rate versions. Use UTF-8 CSV or
            values-only Excel without formulas, hidden data, merged cells or external links. Choose a worksheet
            after adding an Excel file.
          </p>
          <p>
            We suggest CSV headers in the first 20 rows. To override the suggestion, set the header row before
            choosing the file.
          </p>
          <div className="import-form-grid">
            {kinds.map((kind) => (
              <label key={kind}>
                {names[kind]}
                <input
                  aria-label={'Header row for ' + kind}
                  type="number"
                  min={1}
                  max={20}
                  value={headerRows[kind]}
                  onChange={(e) => setHeaderRows((current) => ({ ...current, [kind]: Number(e.target.value) }))}
                />
              </label>
            ))}
          </div>
        </details>
        <details>
          <summary>Download sample files and expected results</summary>
          <div className="local-actions">
            <a href="/examples/agency-evaluation/EXPECTED_RESULTS.md" target="_blank" rel="noreferrer">
              Expected results & manual checks ↗
            </a>
            {kinds.map((k) => (
              <a key={k} href={'/examples/agency-evaluation/' + k + '.csv'} download>
                {k} CSV ↓
              </a>
            ))}
            {kinds.map((k) => (
              <a key={k} href={'/examples/agency-evaluation/' + k + '.xlsx'} download>
                {k} Excel ↓
              </a>
            ))}
          </div>
          <p>
            Invented examples guided by published vendor fields; not actual customer exports or certified
            integrations.
          </p>
        </details>
      </div>
      {step === 1 && current && (
        <>
          <p>Check the highlighted file against the original. Confirming moves to the next file.</p>
          <div className="source-switch" role="group" aria-label="Selected files">
            {sources.map((source, i) => (
              <button key={i} className="btn" aria-pressed={i === active} onClick={() => setActive(i)}>
                {source.table.name} ·{' '}
                {source.config.confirmed ? 'Confirmed' : checks[i].blocked ? 'Needs attention' : 'Check'}
              </button>
            ))}
          </div>
          <div className="local-actions profile-options">
            <button
              className="btn"
              disabled={!sources.some((s) => s.config.confirmed)}
              onClick={() => download(profileText(sources), 'ShiftClarity-mappings.json', 'application/json')}
            >
              Download confirmed mappings
            </button>
            <label className="btn">
              Load saved mappings
              <input
                type="file"
                className="import-file-input"
                aria-label="Saved local mapping profiles"
                accept=".json"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    if (f.size > 128 * 1024) setError('Mapping profiles must be under 128 KiB.');
                    else
                      void f
                        .text()
                        .then((text) => {
                          setProfiles(parseProfiles(text));
                          setError('');
                        })
                        .catch((error) => setError((error as Error).message));
                  }
                  e.target.value = '';
                }}
              />
            </label>
          </div>
          {profiles.length > 0 && (
            <p role="status">Saved mappings loaded. Reuse a matching layout below and confirm the values again.</p>
          )}
          <details>
            <summary>What is saved?</summary>
            <p>
              Keep mapping files private. They include column names, code translations and fixed values, without
              source rows. Approval dates and status or scope declarations must be confirmed again.
            </p>
          </details>
          {issues.length > 0 && (
            <section className="import-section" role="alert">
              <h2>
                {issues.length} row correction{issues.length === 1 ? '' : 's'}
              </h2>
              <ul>
                {Object.entries(
                  issues.reduce<Record<string, RowIssue[]>>((groups, i) => {
                    const key =
                      i.file +
                      ' · ' +
                      (fields[sources.find((s) => s.table.name === i.file)?.kind || 'work'][i.field]?.[0] ||
                        i.field.replaceAll('_', ' ')) +
                      ' · ' +
                      i.message;
                    (groups[key] ??= []).push(i);
                    return groups;
                  }, {}),
                ).map(([group, items]) => (
                  <li key={group}>
                    <strong>
                      {items!.length} {items!.length === 1 ? 'row' : 'rows'}
                    </strong>{' '}
                    · {group}
                    <br />
                    Rows{' '}
                    {items!
                      .slice(0, 10)
                      .map((i) => i.row)
                      .join(', ')}
                    {items!.length > 10 ? '…' : ''}
                  </li>
                ))}
              </ul>
              <button
                className="btn"
                onClick={() =>
                  download(
                    [
                      ['File', 'Row', 'Field', 'Correction'],
                      ...issues.map((i) => [i.file, String(i.row), i.field, i.message]),
                    ]
                      .map((r) => r.map(safeCell).join(','))
                      .join('\r\n'),
                    'ShiftClarity-corrections.csv',
                  )
                }
              >
                Download all corrections
              </button>
            </section>
          )}
          {mapped && (
            <div className="step-controls">
              <strong>All files confirmed</strong>
              {next(2, 'Confirm period')}
            </div>
          )}
          <LocalMapping
            key={current.table.sha256 + active}
            source={current}
            profiles={profiles}
            onChange={update}
            onRemove={example ? resetSample : () => remove(active)}
            example={example}
          />
          <div className="step-controls">
            {back}
            {!mapped && (
              <span>
                {sources.filter((s) => s.config.confirmed).length} of {sources.length} confirmed
              </span>
            )}
          </div>
        </>
      )}
      {step === 2 && (
        <section id="period-confirmation">
          <p>
            Use the service dates covered by your reports. The first and last shifts may cover only part of a
            billing period.
          </p>
          {dates && (
            <button
              className="btn"
              onClick={() => {
                setPeriod((p) => ({ ...p, ...dates }));
                setPreview(null);
                setAccepted(false);
              }}
            >
              Use dates found in work records
            </button>
          )}
          <label>
            Reporting timezone
            <select
              aria-label="Reporting timezone"
              value={zone}
              onChange={(e) => {
                setZone(e.target.value);
                setPreview(null);
                if (Object.keys(timeErrors).length) {
                  setPeriod((previous) => ({
                    ...previous,
                    ...Object.fromEntries(Object.keys(timeErrors).map((key) => [key, ''])),
                  }));
                }
                setTimeErrors({});
                setTimeValues({});
              }}
            >
              {[
                ...new Set([
                  'UTC',
                  Intl.DateTimeFormat().resolvedOptions().timeZone,
                  'America/New_York',
                  'America/Chicago',
                  'America/Denver',
                  'America/Los_Angeles',
                  'America/Phoenix',
                  'America/Anchorage',
                  'Pacific/Honolulu',
                ]),
              ].map((z) => (
                <option key={z}>{z}</option>
              ))}
            </select>
          </label>
          <div className="import-form-grid">
            {(
              [
                ['from', 'Period starts', 'date'],
                ['to', 'Period ends (inclusive)', 'date'],
                ['asOf', `Files current through (${zone})`, 'datetime-local'],
                ['cutoff', `Billing cutoff (${zone})`, 'datetime-local'],
                ['author', 'Rate author reference', 'text'],
                ['approver', 'Independent approver reference', 'text'],
              ] as const
            ).map(([key, label, type]) => (
              <label key={key}>
                {label}
                <input
                  type={type}
                  required
                  value={
                    type === 'datetime-local' ? (timeValues[key] ?? utcToLocal(period[key], zone)) : period[key]
                  }
                  onChange={(e) => {
                    if (type === 'datetime-local') setTimeValues((old) => ({ ...old, [key]: e.target.value }));
                    try {
                      changePeriod(
                        key,
                        type === 'datetime-local' ? localToUtc(e.target.value, zone) : e.target.value,
                      );
                      setTimeErrors((old) => {
                        const next = { ...old };
                        delete next[key];
                        return next;
                      });
                    } catch (error) {
                      setTimeErrors((old) => ({ ...old, [key]: (error as Error).message }));
                      setPreview(null);
                    }
                  }}
                />
              </label>
            ))}
          </div>
          <p>
            “Files current through” is the last time covered by your exports. “Billing cutoff” is when charges were
            due for this period. Use the report’s timezone. Enter IDs for the two people who wrote and approved the
            rates, without names. These references are self-declared.
          </p>
          <div className="import-checks">
            <label>
              <input
                type="checkbox"
                checked={period.workComplete}
                onChange={(e) => changePeriod('workComplete', e.target.checked)}
              />
              Work exports include all records for this facility and service period.
            </label>
            <label>
              <input
                type="checkbox"
                checked={period.invoiceComplete}
                onChange={(e) => changePeriod('invoiceComplete', e.target.checked)}
              />
              Invoice exports include all posted lines, credits and rebills through this cutoff for the same scope.
            </label>
          </div>
          <p>
            Leave unchecked if unsure: incomplete evidence becomes a coverage gap, without a financial estimate.
          </p>
          {timeError && <p role="alert">{timeError}</p>}
          <details open={empty || undefined}>
            <summary>Optional independent control totals</summary>
            <p>Use these to check the import against the original report.</p>
            <div className="import-form-grid">
              <label>
                Independent work hours (optional)
                <input
                  inputMode="decimal"
                  value={period.workHours}
                  onChange={(e) => changePeriod('workHours', e.target.value)}
                />
              </label>
              <label>
                Independent signed posted total USD (optional)
                <input
                  inputMode="decimal"
                  value={period.invoiceTotal}
                  onChange={(e) => changePeriod('invoiceTotal', e.target.value)}
                />
              </label>
            </div>
            <p>
              Use totals from the original source report, including non-hourly invoice lines. For a genuinely empty
              invoice export, declare complete coverage and enter zero here.
            </p>
          </details>
          {periodProblem && !timeError && <p role="status">{periodProblem}</p>}
          <div className="step-controls">
            {back}
            {next(3, 'Review setup')}
          </div>
        </section>
      )}
      {step === 3 && (
        <section>
          <p>
            {period.from} – {period.to} · {zone}
          </p>
          <ul className="review-checks" aria-label="Review preparation checklist">
            {kinds.map((kind) => (
              <li key={kind}>
                <strong>{names[kind]}</strong>{' '}
                {count(
                  sources.filter((s) => s.kind === kind).reduce((sum, s) => sum + s.table.rows.length, 0),
                  'row',
                )}{' '}
                ·{' '}
                {kind === 'rates'
                  ? 'Terms supplied'
                  : (kind === 'work' ? period.workComplete : period.invoiceComplete)
                    ? 'Declared complete'
                    : 'Coverage unconfirmed'}
              </li>
            ))}
          </ul>
          <p>
            Reports current through {utcToLocal(period.asOf, zone).replace('T', ' ')} · Billing cutoff{' '}
            {utcToLocal(period.cutoff, zone).replace('T', ' ')} · {zone}
          </p>
          <p>
            Rate author {period.author} · Independent approver {period.approver}
          </p>
          {(!period.workComplete || !period.invoiceComplete) && (
            <p className="warning-box">Coverage is unconfirmed. Missing evidence will limit the review.</p>
          )}
          <label className="import-attestation">
            <input type="checkbox" checked={attested} onChange={(e) => setAttested(e.target.checked)} />
            I’m authorized to test these minimized records, and I checked the supplied rate terms and declarations.
          </label>
          <button className="btn btn-primary" disabled={!allowed[3] || busy || !attested} onClick={validate}>
            Validate files locally <Icon name="arrow" />
          </button>
          {run && preview && (
            <>
              <dl className="import-totals" aria-live="polite">
                {[
                  ['Work received', run.coverage.received_records],
                  ['Work evaluated', run.coverage.evaluated_records],
                  [
                    'Potential underbilling',
                    run.coverage.evaluated_records ? formatMoney(run.totals.underbilling) : 'Not estimated',
                  ],
                  [
                    'Potential overbilling',
                    run.coverage.evaluated_records ? formatMoney(run.totals.overbilling) : 'Not estimated',
                  ],
                  ['Coverage gaps', run.tasks.length],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                {sources.reduce((s, f) => s + f.table.rows.length, 0)} source rows accounted for. Differences are
                candidates for review, not recovered revenue. Unknown evidence has no estimate.
              </p>
              {preview.warnings.length > 0 && (
                <ul className="import-warnings">
                  {preview.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              )}
              <label className="import-attestation">
                <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />I
                checked the counts, totals and evidence limits.
              </label>
              <button
                className="btn btn-primary"
                disabled={!accepted}
                onClick={() =>
                  onPublish(
                    example
                      ? {
                          ...preview.inputs,
                          manifest: { ...preview.inputs.manifest, dataset_id: fileExampleId },
                        }
                      : preview.inputs,
                  )
                }
              >
                Open findings & report <Icon name="arrow" />
              </button>
            </>
          )}
          <div className="step-controls">{back}</div>
        </section>
      )}
    </div>
  );
}
function LocalMapping({
  source,
  profiles,
  onChange,
  onRemove,
  example,
}: {
  example: boolean;
  source: LocalSource;
  profiles: LocalProfile[];
  onChange: (c: Mapping) => void;
  onRemove: () => void;
}) {
  const { table, config: c, kind } = source;
  const guidance = inspectSource(source);
  const [profileError, setProfileError] = useState('');
  const [editingColumns, setEditingColumns] = useState(
    guidance.missing.length > 0 || guidance.diagnostics.length > 0,
  );
  function set(next: Mapping) {
    onChange({ ...next, confirmed: false });
  }
  function column(field: string, value: string) {
    const next = { ...c, columns: { ...c.columns }, fixed: { ...c.fixed } };
    delete next.columns[field];
    delete next.fixed[field];
    if (value === '__fixed') next.fixed[field] = '';
    else if (value) next.columns[field] = value;
    try {
      onChange(refreshValues(table, next));
      setProfileError('');
    } catch (e) {
      setProfileError((e as Error).message);
    }
  }
  return (
    <details className="local-mapping" open={!c.confirmed}>
      <summary>
        <span>
          <strong>{table.name}</strong> · {names[kind]} · {table.rows.length}{' '}
          {table.rows.length === 1 ? 'row' : 'rows'}
        </span>
        <Pill type={c.confirmed ? 'ok' : 'attention'}>
          {c.confirmed ? 'Mapping confirmed' : 'Needs confirmation'}
        </Pill>
      </summary>
      <div className="local-mapping-body">
        <p>
          <strong>{guidance.status}</strong> · {guidance.recipe}
        </p>
        {guidance.diagnostics.map((message) => (
          <p key={message} role="alert" className="warning-box">
            {message}
          </p>
        ))}
        {guidance.weekly && (
          <p className="warning-box">
            This report has weekly dates, not dated work records. Export transaction detail containing service
            dates and stable worker IDs. Assignment dates and payment dates cannot replace service dates.
          </p>
        )}
        {guidance.unresolved.length > 0 && (
          <p>Confirm these source meanings below: {guidance.unresolved.join(', ')}.</p>
        )}
        {/qty|unit/i.test(c.columns.hours || '') && (
          <p className="warning-box">
            This quantity column may contain hours, days, miles or other units. Confirm actual hourly time before
            using hours or minutes. Keep non-hourly charges outside the hourly comparison.
          </p>
        )}
        {guidance.missing.length > 0 && (
          <p>
            Still needed: {guidance.missing.join(', ')}. Map a source column, or explicitly supply an allowed fixed
            value.
          </p>
        )}
        {!!table.skipped_rows && (
          <p>
            {table.skipped_rows} nonblank title {table.skipped_rows === 1 ? 'row' : 'rows'} excluded above the
            header. Check that only titles were skipped.
          </p>
        )}
        <div className="local-preview" role="region" aria-label={'Sample rows for ' + table.name} tabIndex={0}>
          <table>
            <caption>Sample rows · scroll for more columns</caption>
            <thead>
              <tr>
                {table.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.slice(0, 3).map((row) => (
                <tr key={row.number}>
                  {row.values.map((v, i) => (
                    <td key={i}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {profiles.length > 0 && (
          <button
            className="btn"
            onClick={() => {
              try {
                onChange(applyLocalProfile(source, profiles));
                setProfileError('');
              } catch (e) {
                setProfileError((e as Error).message);
              }
            }}
          >
            Reuse matching saved mapping
          </button>
        )}
        {profileError && (
          <p className="error" role="alert">
            {profileError}
          </p>
        )}
        <details>
          <summary>Source fingerprint</summary>
          <p>
            File SHA-256:{' '}
            <code className="local-hash">{table.sha256 || 'Not applicable: manually entered terms'}</code>
          </p>
        </details>
        <details open={editingColumns} onToggle={(event) => setEditingColumns(event.currentTarget.open)}>
          <summary>Review or change column mappings</summary>
          <div className="import-form-grid">
            {Object.entries(fields[kind]).map(([key, [label, required]]) => (
              <label key={key}>
                {label}
                {required ? ' *' : ''}
                <select
                  value={Object.hasOwn(c.fixed, key) ? '__fixed' : c.columns[key] || ''}
                  onChange={(e) => column(key, e.target.value)}
                >
                  <option value="">Not mapped</option>
                  {fixedAllowed.has(key) && <option value="__fixed">Use a fixed value for every row</option>}
                  {table.headers.map((h) => (
                    <option key={h}>{h}</option>
                  ))}
                </select>
                {c.columns[key] && (
                  <small>
                    Example: {table.rows[0]?.values[table.headers.indexOf(c.columns[key])] || 'Empty cell'}
                  </small>
                )}
                {Object.hasOwn(c.fixed, key) &&
                  (valueChoices[key] ? (
                    <select
                      aria-label={label + ' fixed value'}
                      value={c.fixed[key]}
                      onChange={(e) => set({ ...c, fixed: { ...c.fixed, [key]: e.target.value } })}
                    >
                      <option value="">Choose value</option>
                      {Object.keys(valueChoices[key]).map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      aria-label={label + ' fixed value'}
                      type={key.includes('date') || key === 'approval_observed_at' ? 'date' : 'text'}
                      value={c.fixed[key]}
                      onChange={(e) => set({ ...c, fixed: { ...c.fixed, [key]: e.target.value } })}
                    />
                  ))}
              </label>
            ))}
          </div>
        </details>
        <div className="import-form-grid">
          <label>
            Date convention
            <select value={c.date} onChange={(e) => set({ ...c, date: e.target.value as Mapping['date'] })}>
              <option value="ISO">YYYY-MM-DD</option>
              <option value="MDY">MM/DD/YYYY</option>
              <option value="DMY">DD/MM/YYYY</option>
            </select>
          </label>
          <label>
            Decimal convention for text cells
            <select
              value={c.decimal}
              onChange={(e) => set({ ...c, decimal: e.target.value as Mapping['decimal'] })}
            >
              <option value="dot">Decimal point · 1,234.50</option>
              <option value="comma">Decimal comma · 1.234,50</option>
            </select>
          </label>
          {kind !== 'rates' ? (
            <label>
              Time unit
              <select value={c.unit} onChange={(e) => set({ ...c, unit: e.target.value as Mapping['unit'] })}>
                <option value="hours">Hours</option>
                <option value="minutes">Minutes</option>
              </select>
            </label>
          ) : (
            <label>
              Rate end date
              <select value={c.end} onChange={(e) => set({ ...c, end: e.target.value as Mapping['end'] })}>
                <option value="exclusive">End exclusive</option>
                <option value="inclusive">End inclusive</option>
              </select>
            </label>
          )}
        </div>
        <div className="value-groups">
          {Object.entries(c.values).map(([field, values]) => (
            <fieldset className="local-values" key={field}>
              <legend>{fields[kind][field]?.[0] || field} · source values</legend>
              {Object.entries(values).map(([raw, value]) => (
                <label key={raw}>
                  <span>{raw}</span>
                  {field === 'role' ? (
                    <input
                      aria-label={field + ' ' + raw}
                      value={value}
                      onChange={(e) =>
                        set({ ...c, values: { ...c.values, [field]: { ...values, [raw]: e.target.value } } })
                      }
                    />
                  ) : (
                    <select
                      aria-label={field + ' ' + raw}
                      value={value}
                      onChange={(e) =>
                        set({ ...c, values: { ...c.values, [field]: { ...values, [raw]: e.target.value } } })
                      }
                    >
                      <option value="">Choose meaning</option>
                      {Object.keys(valueChoices[field]).map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  )}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        <p>
          Unmapped columns stay out of calculations.{' '}
          {kind === 'work'
            ? 'If the approval date is missing, supply the date you observed the status. Never infer approval from a service date.'
            : kind === 'invoices'
              ? 'Classify fees as non-hourly to keep them in source totals without an hourly estimate.'
              : 'Use approved contract terms, never wage or invoice rates.'}
        </p>
        <div className="local-actions">
          <button
            className="btn btn-primary"
            disabled={guidance.blocked}
            onClick={() => onChange({ ...c, confirmed: true })}
          >
            Confirm {table.name} mapping
          </button>
          <button className="btn" onClick={onRemove}>
            {example ? 'Exit example' : 'Remove file'}
          </button>
        </div>
      </div>
    </details>
  );
}

function WorkbookPicker({
  book,
  onUse,
  onRemove,
}: {
  book: StagedWorkbook;
  onUse: (sheet: string, header: number) => void;
  onRemove: () => void;
}) {
  function suggestedHeader(name: string) {
    const sheet = book.workbook.sheets.find((s) => s.name === name)!;
    let best = 1,
      score = -1;
    sheet.rows.slice(0, 20).forEach((row, index) => {
      const current =
        row.filter((v) =>
          Object.entries(fields[book.kind]).some(([key, [, , aliases]]) =>
            [key, ...aliases].some(
              (alias) =>
                alias.toLowerCase().replace(/[^a-z0-9]/g, '') === v.toLowerCase().replace(/[^a-z0-9]/g, ''),
            ),
          ),
        ).length *
          100 +
        row.filter(Boolean).length;
      if (current > score) {
        score = current;
        best = index + 1;
      }
    });
    return best;
  }
  const [selected, setSelected] = useState(book.workbook.sheets[0]?.name || ''),
    [header, setHeader] = useState(() => suggestedHeader(book.workbook.sheets[0]?.name || ''));
  return (
    <section className="import-section">
      <h2>Choose a worksheet · {book.name}</h2>
      <p>
        {count(book.workbook.sheets.length, 'worksheet')} read locally. Only the selected sheet is included. Add
        this file again to include another sheet; avoid duplicate billing ledgers.
      </p>
      <div className="import-form-grid">
        <label>
          Worksheet for {book.name}
          <select
            value={selected}
            onChange={(e) => {
              setSelected(e.target.value);
              setHeader(suggestedHeader(e.target.value));
            }}
          >
            {book.workbook.sheets.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </label>
        <label>
          Header row for {book.name}
          <input
            type="number"
            min={1}
            max={20}
            value={header}
            onChange={(e) => setHeader(Number(e.target.value))}
          />
        </label>
      </div>
      <p>
        Check the suggested header row:{' '}
        {book.workbook.sheets
          .find((s) => s.name === selected)
          ?.rows[header - 1]?.filter(Boolean)
          .join(' · ') || 'No headers at this row'}
      </p>
      <div className="local-actions">
        <button className="btn btn-primary" onClick={() => onUse(selected, header)}>
          Use selected worksheet
        </button>
        <button className="btn" onClick={onRemove}>
          Remove workbook
        </button>
      </div>
    </section>
  );
}
