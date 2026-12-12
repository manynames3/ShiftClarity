import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {inspectSource,readSuggestedCsv,suggestPeriod,localToUtc} from './local-guidance';
import {parseCsv,suggestMapping,buildLocalBundle,type LocalSource,type LocalPeriod} from './local-tables';
const root='public/examples/agency-evaluation/';
function source(kind:'work'|'invoices'|'rates',text=readFileSync(root+kind+'.csv','utf8')):LocalSource{const table=readSuggestedCsv(kind+'.csv',text,'',kind);return {kind,table,config:{...suggestMapping(table,kind),confirmed:true}};}
const period:LocalPeriod={from:'2026-10-05',to:'2026-10-11',asOf:'2026-10-14T00:00:00Z',cutoff:'2026-10-13T00:00:00Z',author:'AUTHOR-1',approver:'APPROVER-2',workComplete:true,invoiceComplete:true,workHours:'69',invoiceTotal:'3501.00'};
describe('guided preparation and messy exports',()=>{
 it('suggests a titled, reordered export and preserves every data row',()=>{const text=readFileSync(root+'work.csv','utf8').trim();const lines=text.split(/\r?\n/).map(l=>l.split(',').reverse().join(','));const s=source('work','Agency report\nClosed period\n'+lines.join('\n'));expect(s.table.skipped_rows).toBe(2);expect(s.table.rows).toHaveLength(8);expect(suggestPeriod([s])).toEqual({from:'2026-10-05',to:'2026-10-11'});expect(inspectSource(s).missing).toEqual([]);});
 it('keeps repeated totals and repeated headers as corrections, never silently drops them',()=>{for(const tail of ['TOTAL,,,,,,,,,,,,,',readFileSync(root+'work.csv','utf8').split(/\r?\n/)[0]]){const s=source('work');s.table.rows.push({number:99,values:tail.split(',').slice(0,s.table.headers.length)});expect(()=>buildLocalBundle([s,source('invoices'),source('rates')],period)).toThrow();}});
 it('detects insufficient weekly detail without inventing service dates',()=>{const table=parseCsv('weekly.csv','W/E Date,Trans.Type,Employee ID,Bill Unit\n10/11/2026,REG,C1,40');const s={kind:'work' as const,table,config:suggestMapping(table,'work')};expect(inspectSource(s).weekly).toBe(true);expect(suggestPeriod([s])).toBeNull();});
 it('does not infer ambiguous date conventions',()=>{const s=source('work');const col=s.table.headers.indexOf(s.config.columns.service_date);s.table.rows[0].values[col]='10/05/2026';expect(suggestPeriod([s])).toBeNull();expect(()=>buildLocalBundle([s,source('invoices'),source('rates')],period)).toThrow();});
 it('does not bypass personal-column rejection during header suggestion',()=>{expect(()=>readSuggestedCsv('bad.csv','Title\nWorker Name,Work ID,Service Date,Hours\nA Person,W1,2026-10-05,8','','work')).toThrow();});
 it('rejects unit conflicts, duplicate exports and new unknown codes',()=>{const s=source('work');s.config.unit='hours';expect(()=>buildLocalBundle([s,source('invoices'),source('rates')],period)).toThrow();s.config.unit='minutes';expect(()=>buildLocalBundle([s,s,source('invoices'),source('rates')],period)).toThrow();s.config.values.component={};expect(()=>buildLocalBundle([s,source('invoices'),source('rates')],period)).toThrow();});
 it('converts reporting timezone in winter and summer without manual arithmetic',()=>{expect(localToUtc('2026-01-12T17:00','America/New_York')).toBe('2026-01-12T22:00:00.000Z');expect(localToUtc('2026-07-12T17:00','America/New_York')).toBe('2026-07-12T21:00:00.000Z');expect(localToUtc('2026-07-12T17:00','Asia/Kolkata')).toBe('2026-07-12T11:30:00.000Z');});
 it('blocks nonexistent or ambiguous daylight-saving times and impossible dates',()=>{for(const value of ['2026-03-08T02:30','2026-11-01T01:30','2026-02-30T12:00'])expect(()=>localToUtc(value,'America/New_York')).toThrow();expect(localToUtc('2026-11-01T06:30','UTC')).toBe('2026-11-01T06:30:00.000Z');});
});

describe('compatibility before confirmation',()=>{
 it('explains a missing match once, counts only posted hourly lines and accepts the alternate key',()=>{
  const s=source('invoices');
  delete s.config.columns.shift_ids;
  expect(inspectSource(s)).toMatchObject({blocked:true,status:'Needs clarification'});
  expect(inspectSource(s).diagnostics.join(' ')).toMatch(/7 posted hourly lines.*Map Work ID.*worker ID, service date, role and hourly component/);
  const detail=source('invoices','Line ID,Invoice Number,Facility ID,Worker ID,Service Date,Role,Component,Amount,Minutes,Bill Rate,Status,Document Type\nL1,INV-201,FAC-ALPHA,C101,2026-10-05,RN,REG,840,720,70,Posted,Invoice');
  expect(inspectSource(detail).blocked).toBe(false);
  expect(buildLocalBundle([source('work'),detail,source('rates')],{...period,invoiceTotal:'840'}).inputs.invoices[0].shift_ids).toEqual(['W1']);
 });
 it('finds individual missing links without flagging drafts or fees',()=>{
  const s=source('invoices');s.table.rows[1].values[3]=';';
  expect(inspectSource(s).diagnostics[0]).toContain('1 posted hourly line to shifts (rows 3)');
  s.config.values.state.Posted='draft';expect(inspectSource(s).blocked).toBe(false);
  const fee=source('invoices','Line ID,Invoice Number,Facility ID,Amount,Status,Document Type,Billing Basis\nF1,INV-201,FAC-ALPHA,25,Posted,Invoice,non_hourly');
  expect(inspectSource(fee).blocked).toBe(false);
 });
 it('rejects missing fields, unknown codes and conflicting units before confirming',()=>{
  const s=source('work');s.config.unit='hours';expect(inspectSource(s).blocked).toBe(true);
  s.config.unit='minutes';s.config.values.component.REG='';expect(inspectSource(s).blocked).toBe(true);
  delete s.config.columns.worker_id;expect(inspectSource(s).missing.length).toBeGreaterThan(0);
 });
});
