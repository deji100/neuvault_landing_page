// @ts-nocheck -- native desktop types and IO are supplied by the bundle adapter.
// The capture tour's PDF scene: the real document details panel, then its real preview.
import {useEffect,useState} from 'react';import {createRoot} from 'react-dom/client';
import GlobalIntakePreview from '@desktop/src/components/intake/GlobalIntakePreview';
import {DesktopThemeProvider} from '@desktop/src/lib/desktopTheme';
import '@desktop/src/styles.css';import '@desktop/src/document-preview.css';import '@desktop/src/isolated-controls.css';import '@desktop/src/notes-voice-workspace.css';
import {records} from './project';import './frame.css';
const PDF='/desktop-tour-media/car-insurance-policy.pdf';
// Read-only file bridge: the one sample PDF, nothing else.
window.desktop={...window.desktop,system:{...window.desktop?.system,
 pathExists:async path=>path===PDF,
 fileStat:async path=>{if(path!==PDF)return null;const response=await fetch(path,{method:'HEAD'});return response.ok?{isFile:true,size:Number(response.headers.get('content-length'))||6730,mtimeMs:1796032800000}:null},
 readFileBase64:async path=>{if(path!==PDF)return null;const bytes=new Uint8Array(await(await fetch(path)).arrayBuffer());return btoa(Array.from(bytes,value=>String.fromCharCode(value)).join(''))},
}};
// A fixed "today" so dates on the panel read the same on every visit.
const RealDate=Date,base=new RealDate('2026-11-30T10:05:00Z').getTime();
class TourDate extends RealDate{constructor(...args){super(...(args.length?args:[base]))}static now(){return base}}
window.Date=TourDate;
// The scene is a picture of the app: visitors cannot change the sample record.
for(const name of ['pointerdown','mousedown','click','dblclick','keydown','beforeinput','dragstart','drop'])window.addEventListener(name,event=>{if(event.isTrusted){event.preventDefault();event.stopImmediatePropagation()}},{capture:true});
// Scrolling the document is allowed; tell the tour so it pauses instead of closing the preview mid-read.
let told=0;for(const name of ['wheel','touchmove'])window.addEventListener(name,()=>{const now=performance.now();if(now-told<800)return;told=now;parent.postMessage({type:'nv-capture-doc-interact'},location.origin)},{passive:true,capture:true});
const report=()=>{const targets=Array.from(document.querySelectorAll('button,[role="button"]')).map(el=>{const box=el.getBoundingClientRect();return {label:(el.getAttribute('aria-label')||el.getAttribute('title')||el.textContent||'').trim().slice(0,60),x:box.left+box.width/2,y:box.top+box.height/2,w:box.width,h:box.height}}).filter(target=>target.w>0&&target.label);parent.postMessage({type:'nv-capture-doc-targets',targets},location.origin)};
// The preview's own scroll area: the tallest scrollable element once the page has rendered.
const scroller=()=>{let best=null,room=0;for(const el of document.querySelectorAll('*')){const extra=el.scrollHeight-el.clientHeight;if(extra>room+1&&/auto|scroll/.test(getComputedStyle(el).overflowY)){best=el;room=extra}}return best};
function App(){
 const [phase,setPhase]=useState('closed'),[scroll,setScroll]=useState(0);
 useEffect(()=>{const receive=event=>{if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='nv-capture-doc')return;setPhase(event.data.phase==='preview'?'preview':event.data.phase==='details'?'details':'closed');setScroll(Math.max(0,Math.min(1,Number(event.data.scroll)||0)))};window.addEventListener('message',receive);parent.postMessage({type:'nv-capture-doc-ready'},location.origin);return()=>window.removeEventListener('message',receive)},[]);
 useEffect(()=>{const timers=[120,500,1100].map(delay=>setTimeout(report,delay));return()=>timers.forEach(clearTimeout)},[phase]);
 // The tour scrolls the document down and back up; 0 is the top, 1 the bottom.
 useEffect(()=>{if(phase!=='preview')return;const el=scroller();if(el)el.scrollTop=scroll*(el.scrollHeight-el.clientHeight)},[phase,scroll]);
 const open=phase!=='closed';
 return <DesktopThemeProvider><div className="desktop-app-root relative h-screen overflow-hidden" data-capture-doc-phase={phase}><GlobalIntakePreview item={open?records[0]:null} open={open} initialView={phase==='preview'?'document':'metadata'} sessionKey={phase==='preview'?1:0} onClose={()=>{}}/></div></DesktopThemeProvider>
}
createRoot(document.getElementById('root')!).render(<App/>);
