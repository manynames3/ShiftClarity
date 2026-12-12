import {it,expect} from 'vitest';
import {render,screen} from '@testing-library/react';
import {Evidence,SourceDocument} from './Evidence';
import {manualInputs} from './adapters/custom';
import {initialDemo} from './domain/demo';
import {freshInputs,draftRule} from './adapters/fixtures';

const noop=()=>{};

it('item 7: evidence reports loading, unavailable and refresh-error states',()=>{
 const state=initialDemo(freshInputs(),draftRule);state.run=null;
 const view=render(<Evidence state={state} finding={undefined} onAction={noop} onExport={noop} loading/>);
 expect(screen.getByRole('status')).toHaveTextContent('Loading linked evidence');
 view.rerender(<Evidence state={state} finding={undefined} onAction={noop} onExport={noop} error="Source service unavailable."/>);
 expect(screen.getByRole('alert')).toHaveTextContent('Source service unavailable.');
 view.rerender(<Evidence state={initialDemo(freshInputs(),draftRule)} finding={undefined} onAction={noop} onExport={noop}/>);
 expect(screen.getByRole('status')).toHaveTextContent('Finding is outside the current run');
});

it('item 7: an unregistered agreement excerpt is shown as an evidence error',()=>{
 const inputs=freshInputs(),rule={...inputs.rules[0],source_excerpt_id:'EX-MISSING'};
 render(<SourceDocument inputs={inputs} rule={rule}/>);
 expect(screen.getByRole('alert')).toHaveTextContent('Source excerpt unavailable');
});

it('keeps supplied rates precise and fixture labels out of local findings',()=>{
 const inputs=manualInputs({minutes:60,rate:'65.1257',billed:'60.00',serviceDate:'2026-10-06',approved:true,complete:true,excerpt:'Approved hourly rate USD 65.1257',author:'REF-A',approver:'REF-B'},freshInputs());
 for(const row of [...inputs.work,...inputs.rules,...inputs.invoices])row.facility_id='FAC-001';
 const state=initialDemo(inputs,draftRule);
 const finding=state.run!.findings.find(f=>f.facility_id==='FAC-001')!;
 const {container}=render(<Evidence state={state} finding={finding} onAction={noop} onExport={noop}/>);
 expect(container.querySelector('.comparison')).toHaveTextContent('$65.1257');
 expect(container.querySelector('.case-subtitle')).toHaveTextContent('FAC-001');
 expect(container).not.toHaveTextContent('Pinehaven Care Center');
 expect(container).not.toHaveTextContent('Aligned controls');
 expect(container).not.toHaveTextContent('Not set');
});
