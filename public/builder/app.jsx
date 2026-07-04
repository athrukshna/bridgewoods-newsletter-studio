// Bridgewoods Weekly Builder — app shell: type-driven flow, PDF, persistence.
const { useState, useEffect } = React;
const {
  Start, StepIntro, StepClass, StepShoutouts, StepPhotos, StepComingUp, StepAskChild,
  StepEvent, StepResults, StepThanks, StepClosing,
  StepPreview, Newsletter, Btn, I, fmtDate,
} = window;

const STORE = 'bw_studio_v2';

const STEP_DEFS = {
  weekly: [
    { key:'intro',   t:'Highlight',       s:'the big one' },
    { key:'class',   t:'Class highlights',s:'what we did' },
    { key:'shout',   t:'Shout-outs',      s:'celebrate pupils' },
    { key:'photos',  t:'Photos',          s:'up to six' },
    { key:'coming',  t:'Coming up',       s:'dates & trips' },
    { key:'ask',     t:'Ask your child',  s:'conversation' },
    { key:'preview', t:'Preview & PDF',   s:'download' },
  ],
  monthly: [
    { key:'intro',   t:'Highlight',       s:'the month' },
    { key:'class',   t:'Class highlights',s:'this month' },
    { key:'shout',   t:'Students of the month', s:'celebrate pupils' },
    { key:'photos',  t:'Photos',          s:'the month' },
    { key:'coming',  t:'Coming up',       s:'next month' },
    { key:'ask',     t:'Ask your child',  s:'conversation' },
    { key:'preview', t:'Preview & PDF',   s:'download' },
  ],
  special: [
    { key:'event',   t:'Event & recap',   s:'what happened' },
    { key:'results', t:'Results & winners', s:'highlights' },
    { key:'thanks',  t:'Special thanks',  s:'volunteers' },
    { key:'photos',  t:'Photos',          s:'gallery' },
    { key:'closing', t:'Closing message', s:'sign off' },
    { key:'preview', t:'Preview & PDF',   s:'download' },
  ],
};

const STEP_LABELS = {
  weekly: {
    introKk:'Highlight of the week', introTitle:'This week’s highlight', introSub:'The one thing you’d tell a parent at the gate — a headline and a couple of lines.',
    classKk:'Class highlights', classTitle:'What happened in class this week',
    shoutKk:'Shout-outs', shoutTitle:'Celebrate a few pupils',
    photosKk:'Photos', photosTitle:'A few photos from the week', featLabel:'Photo of the week',
    comingKk:'Coming up', comingTitle:'Dates for the diary',
  },
  monthly: {
    introKk:'Highlight of the month', introTitle:'This month’s highlight', introSub:'The headline moment of the month — a title and a couple of lines for families.',
    classKk:'Highlights this month', classTitle:'What the class got up to this month',
    shoutKk:'Students of the month', shoutTitle:'Celebrate a few pupils',
    photosKk:'Photos', photosTitle:'A few photos from the month', featLabel:'Photo of the month',
    comingKk:'Coming up', comingTitle:'Looking ahead to next month',
  },
};

function defaultDoc(){
  return {
    type:'weekly', occasion:'',
    session: { teacherName:'', yearGroup:'Year 4', className:'4 Maple', date:'2026-06-12', occasion:'', occasionCustom:'' },
    intro: { headline:'A week of curiosity, courage and quite a lot of glitter', body:'It has been a busy, joyful week in class. The children have thrown themselves into everything from tower-building to myth-writing, and their kindness to one another has been a joy to watch.', polished:'' },
    classHighlights: [
      { subject:'Science', activityType:'Experiment', description:'built towers from spaghetti and marshmallows and tested them on a wobble board', takeaway:'why triangles make strong, stable structures', starMoment:'Group 3’s tower survived the strongest shake of all', polished:'' },
      { subject:'English', activityType:'Project', description:'wrote and performed their own short myths inspired by cultures around the world', takeaway:'how stories travel and change between countries', starMoment:'', polished:'' },
    ],
    shoutouts: [
      { studentName:'Aisha R.', category:'Perseverance', reason:'kept going with her times tables until every one finally clicked', polished:'' },
      { studentName:'Tom B.', category:'Kindness', reason:'looked after a new classmate all week and showed him the ropes', polished:'' },
    ],
    photos: { featured:0, slots: Array.from({length:6}, ()=>({ img:null, caption:'' })) },
    comingUp: [
      { eventName:'Whole-School Sports Day', date:'2026-06-17', tag:'School-wide', prepNote:'PE kit + water bottle' },
      { eventName:'Class Trip to the Science Museum', date:'2026-06-24', tag:'Class', prepNote:'packed lunch, no nuts' },
    ],
    askChild: [
      { text:'their spaghetti-and-marshmallow tower and what made it strong', polished:'' },
      { text:'the myth they wrote and which culture inspired it', polished:'' },
    ],
    // special
    event: { theme:'Faster · Higher · Stronger', headline:'A record-breaking Sports Day under clear blue skies', body:'Every house competed across a full programme of track and field, with families cheering from the stands from the very first whistle. The tug-of-war final went to a nail-biting third pull, and the day closed with the whole school singing together on the field.', polished:'' },
    results: [
      { rank:'1st', title:'House Championship', detail:'Red House — 412 points' },
      { rank:'1st', title:'Under-11 100m Sprint', detail:'Aisha R. — 14.2s, a new school record' },
      { rank:'—',   title:'Spirit of the Day', detail:'Year 3, for the loudest cheering all afternoon' },
    ],
    thanks: [
      { name:'The PTA & parent volunteers', note:'running the refreshments stall all day' },
      { name:'Mr Okafor & the PE team', note:'a faultless programme from start to finish' },
    ],
    closing: { name:'Mr D. Owusu', role:'Head of School', message:'thank you to every family who came along — what a day. I could not be prouder of how every child took part, cheered each other on and showed such resilience.', polished:'' },
  };
}

function load(){ try { const r=JSON.parse(localStorage.getItem(STORE)); if(r&&r.doc&&r.doc.intro) return r; } catch(e){} return null; }

function App(){
  const saved = load();
  const [phase, setPhase] = useState(saved ? saved.phase : 'start');   // start | build
  const [stepIdx, setStepIdx] = useState(saved ? saved.stepIdx : 0);
  const [doc, setDoc] = useState(saved ? saved.doc : defaultDoc());

  useEffect(()=>{ try{ localStorage.setItem(STORE, JSON.stringify({ phase, stepIdx, doc })); }catch(e){} }, [phase, stepIdx, doc]);

  const slice = (k) => (v) => setDoc(d => ({ ...d, [k]: v }));
  const steps = STEP_DEFS[doc.type] || STEP_DEFS.weekly;
  const labels = STEP_LABELS[doc.type] || STEP_LABELS.weekly;
  const last = steps.length - 1;

  // Download as a SINGLE continuous page (no A4 pagination / no bottom whitespace).
  // We measure the newsletter at its design width and set @page to that exact size,
  // so the PDF is one tall sheet that matches the on-screen preview 1:1.
  const generate = () => {
    try {
      const pl = document.querySelector('.printlayer');
      const nl = pl && pl.querySelector('.nlP');
      let styleEl = null;
      if (nl) {
        // Temporarily lay the (normally hidden) print copy out off-screen to measure it.
        const prev = pl.getAttribute('style') || '';
        pl.style.cssText = 'display:block;position:absolute;left:-10000px;top:0;';
        const hpx = nl.scrollHeight;               // height in CSS px at the 816px design width
        pl.style.cssText = prev;                   // restore (back to display:none)
        const PX_TO_MM = 25.4 / 96;
        const wmm = (816 * PX_TO_MM).toFixed(1);   // ≈ 215.9mm — matches the design width
        const hmm = (hpx * PX_TO_MM + 2).toFixed(1); // +2mm safety so nothing clips onto a 2nd page
        styleEl = document.createElement('style');
        styleEl.id = 'dyn-continuous-page';
        styleEl.textContent =
          '@page{size:' + wmm + 'mm ' + hmm + 'mm;margin:0;}' +
          '@media print{.printlayer .nlP{width:816px!important;min-height:0!important;' +
          'padding:24px!important;background:var(--bg)!important;box-shadow:none!important;gap:16px!important;}}';
        document.head.appendChild(styleEl);
      }
      window.print();
      const cleanup = () => { if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl); window.removeEventListener('afterprint', cleanup); };
      window.addEventListener('afterprint', cleanup);
      setTimeout(cleanup, 60000);
    } catch(e){}
  };

  if (phase === 'start') {
    return <Start value={{ ...doc.session, type:doc.type }}
      onChange={(sv)=>setDoc(d=>({ ...d, type:sv.type||d.type, session:{ teacherName:sv.teacherName, yearGroup:sv.yearGroup, className:sv.className, date:coerceDate(sv.date, sv.type), occasion:sv.occasion, occasionCustom:sv.occasionCustom } }))}
      onStart={()=>{ setPhase('build'); setStepIdx(0); }} />;
  }

  const renderStep = () => {
    const key = steps[stepIdx].key;
    switch(key){
      case 'intro':   return <StepIntro value={doc.intro} onChange={slice('intro')} labels={labels} />;
      case 'class':   return <StepClass value={doc.classHighlights} onChange={slice('classHighlights')} labels={labels} />;
      case 'shout':   return <StepShoutouts value={doc.shoutouts} onChange={slice('shoutouts')} labels={labels} />;
      case 'photos':  return <StepPhotos value={doc.photos} onChange={slice('photos')} labels={labels} />;
      case 'coming':  return <StepComingUp value={doc.comingUp} onChange={slice('comingUp')} labels={labels} />;
      case 'ask':     return <StepAskChild value={doc.askChild} onChange={slice('askChild')} />;
      case 'event':   return <StepEvent value={doc.event} onChange={slice('event')} session={doc.session} />;
      case 'results': return <StepResults value={doc.results} onChange={slice('results')} />;
      case 'thanks':  return <StepThanks value={doc.thanks} onChange={slice('thanks')} />;
      case 'closing': return <StepClosing value={doc.closing} onChange={slice('closing')} />;
      case 'preview': return <StepPreview doc={doc} onGenerate={generate} />;
      default: return null;
    }
  };

  return (
    <React.Fragment>
      <div className="app">
        <Sidebar doc={doc} steps={steps} stepIdx={stepIdx} go={setStepIdx} editCtx={()=>setPhase('start')} />
        <div className="main">
          <div className="topbar">
            <div className="tt"><div className="k">Bridgewoods · {typeName(doc)} · Step {stepIdx+1} of {steps.length}</div><h1>{steps[stepIdx].t}</h1></div>
            <div className="actions">
              <div className="progresswrap">
                <span>{Math.round((stepIdx/last)*100)}% ready</span>
                <div className="progressbar"><i style={{width:`${(stepIdx/last)*100}%`}}></i></div>
              </div>
            </div>
          </div>
          <div className="scroll"><div className="canvas">{renderStep()}</div></div>
          <div className="navbar">
            <Btn kind="ghost" icon={I.arrowL} disabled={stepIdx===0} onClick={()=>setStepIdx(i=>Math.max(0,i-1))}>Back</Btn>
            {stepIdx < last
              ? <Btn kind="primary" iconRight={I.arrowR} onClick={()=>setStepIdx(i=>Math.min(last,i+1))}>Next: {steps[stepIdx+1].t}</Btn>
              : <Btn kind="primary" icon={I.pdf} onClick={generate}>Download PDF</Btn>}
          </div>
        </div>
      </div>
      <div className="printlayer"><Newsletter doc={doc} /></div>
    </React.Fragment>
  );
}

function coerceDate(date, type){
  if (!date) return date;
  if (type==='monthly') return date.length>7 ? date.slice(0,7) : date;
  return date.length===7 ? date+'-15' : date;
}
function typeName(doc){ return doc.type==='special' ? (window.occasionName(doc.session)) : (doc.type==='monthly'?'Monthly':'Weekly'); }

function Sidebar({ doc, steps, stepIdx, go, editCtx }){
  const meta = doc.type==='monthly' ? window.fmtMonth(doc.session.date) : fmtDate(doc.session.date);
  return (
    <div className="side">
      <div className="brand">
        <div className="crest"><img src="builder/bis-logo.png" alt="Bridgewoods International School crest" /></div>
        <div className="bt"><div className="s">Bridgewoods</div><div className="n">Newsletter Studio</div></div>
      </div>
      <div className="ctx">
        <div className="lbl">{typeName(doc)} edition</div>
        <div><b>{doc.session.className}</b> · {doc.session.yearGroup}</div>
        <div>{doc.session.teacherName || 'You'}</div>
        <div style={{color:'rgba(255,255,255,.6)',marginTop:2}}>{meta}</div>
        <button className="edit" onClick={editCtx}>Change type / details</button>
      </div>
      <ul className="steps">
        {steps.map((s,i)=>(
          <li key={i} className={`${i===stepIdx?'active':''} ${i<stepIdx?'done':''}`} onClick={()=>go(i)}>
            <span className="dot">{i<stepIdx ? I.check : i+1}</span>
            <span className="tx">{s.t}<small>{s.s}</small></span>
          </li>
        ))}
      </ul>
      <div className="foot">Drafts save automatically · v2 prototype</div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
