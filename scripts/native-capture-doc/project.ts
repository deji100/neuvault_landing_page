// @ts-nocheck -- IO records for the unchanged native document details panel.
export let time=0;
export const setTime=value=>{time=value};
const doc=(id,title,summary,fields={})=>({id,title,summary,_raw:{},type:'document',file_type:'PDF',content_type:'application/pdf',processing_status:'processed',group:'Personal & Family',subgroup:'Documents',tags:[],raw_data:'',extracted_fields:{},processed_at:new Date('2026-11-30T10:00:00Z'),importance:null,importance_reason:null,next_resurface_at:null,resurface_cadence:null,resurface_type:null,linked_groups:[],related_documents:[],...fields});
// Everything here is fictional and matches scripts/create-car-insurance-pdf.py.
export const records=[
 doc('car-insurance','Car insurance policy 2026-27.pdf','Comprehensive car insurance policy from Harbourline Motor Insurance for a 2022 Tessera Aria (KP22 XWD). Cover runs from 3 February 2026 to 2 February 2027; the policy must be renewed on or before 3 February 2027. Total paid 766.08, with a 250 compulsory and 150 voluntary excess.',{group:'Insurance',subgroup:'Vehicle Insurance Record',tags:['Car insurance','Policy','Renewal','Harbourline'],extracted_fields:{renewal_date:'2027-02-03',policy_number:'HL-4471-2093-MX',insurer:'Harbourline Motor Insurance',period_of_cover:'3 Feb 2026 - 2 Feb 2027',vehicle_registration:'KP22 XWD',total_paid:'766.08',has_future_date:true,next_future_date:'2027-02-03'}}),
];
const suggestion=(id,docId,title,date)=>({id,suggestion_id:id,doc_id:docId,title,description:'Date found in the document.',primary_date:date,recommended_remind_at:date,recommended_action:'Review the source document.',priority:'medium',generated_at:'2026-11-30T10:00:00Z',status:'active'});
const detected=[suggestion('car-insurance-renewal','car-insurance','Renew car insurance','2027-02-03T09:00:00+00:00')];
export function dataAt(){return {records,suggestions:detected,manual:[]}}
export const getRecord=id=>records.find(record=>record.id===id);
export const query=()=>({fetch:async()=>records,fetchCount:async()=>0,observe(){return this},observeCount(){return {subscribe(callback){if(typeof callback==='function')callback(0);else callback?.next?.(0);return {unsubscribe(){}}}}},observeWithColumns(){return this},subscribe(callback){if(typeof callback==='function')callback(records);else callback?.next?.(records);return {unsubscribe(){}}}});
export const database={write:async callback=>callback(),get:name=>({find:async id=>{const record=getRecord(id);if(!record)throw Error('Unknown demo document');return {...record,update:async callback=>{const next={...record};callback(next);return next}}},query,findAndObserve:id=>({subscribe(callback){callback(getRecord(id));return {unsubscribe(){}}}})})};
