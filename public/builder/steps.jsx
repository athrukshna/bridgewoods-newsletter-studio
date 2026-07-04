// Bridgewoods Weekly Builder — Standard steps (weekly & monthly): intro, class, shoutouts, photos, coming up, ask.
const { Field, Input, Textarea, Select, Btn, usePolish, PolishPanel, I, cap } = window;

const SUBJECTS = ['English','Maths','Science','Humanities','Geography','History','Art & Design','Music','Drama','PE','Computing','Languages','PSHE','Other'];
const ACTIVITIES = ['Investigation','Project','Experiment','Discussion','Field trip','Performance','Workshop','Presentation','Reading','Making','Other'];
const CATEGORIES = ['Academic Achievement','Kindness','Perseverance','Creativity','Leadership','Most Improved','Teamwork','Resilience','Curiosity','Helpfulness'];
const YEARGROUPS = ['Reception','Year 1','Year 2','Year 3','Year 4','Year 5','Year 6','Year 7','Year 8','Year 9','Year 10','Year 11','Year 12','Year 13'];

/* ---------------- STEP · INTRO (editable headline + blurb) ---------------- */
function StepIntro({ value, onChange, labels }){
  const [busy, run] = usePolish('para');
  const set = (k)=>(e)=>onChange({ ...value, [k]: e.target.value });
  return (
    <div>
      <div className="stephead">
        <div className="kk">{labels.introKk}</div>
        <h2>{labels.introTitle}</h2>
        <p>{labels.introSub}</p>
      </div>
      <div className="ecard">
        <Field label="Headline" hint="short and punchy">
          <Input value={value.headline} onChange={set('headline')} placeholder="e.g. A week of curiosity, courage and quite a lot of glitter" />
        </Field>
        <Field label="A few lines for families" hint="rough notes are fine">
          <Textarea value={value.body} onChange={set('body')} placeholder="e.g. what stood out this week, the mood in class, anything you want parents to know" />
        </Field>
        <PolishPanel text={value.polished} busy={busy} noun="Warm version for families" hint="Tap “Polish for parents” to shape your notes into a warm welcome." />
        <div style={{marginTop:12}}>
          <Btn kind="gold" sm icon={I.spark} disabled={busy || !value.body.trim()}
            onClick={()=>run(value, t=>onChange({ ...value, polished:t }))}>
            {value.polished ? 'Re-polish for parents' : 'Polish for parents'}
          </Btn>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STEP · CLASS HIGHLIGHTS ---------------- */
function ClassCard({ idx, item, onPatch, onRemove }){
  const [busy, run] = usePolish('class');
  const set = (k)=>(e)=>onPatch({ ...item, [k]: e.target.value });
  return (
    <div className="ecard">
      <div className="ehead">
        <span className="lbl"><span className="num">{idx+1}</span> Activity</span>
        <button className="iconbtn" title="Remove" onClick={onRemove}>{I.trash}</button>
      </div>
      <div className="row2">
        <Field label="Subject"><Select options={SUBJECTS} value={item.subject} onChange={set('subject')} /></Field>
        <Field label="Activity type"><Select options={ACTIVITIES} value={item.activityType} onChange={set('activityType')} /></Field>
      </div>
      <Field label="What did the class do?" hint="rough notes are fine">
        <Textarea value={item.description} onChange={set('description')} placeholder="e.g. built towers from spaghetti and marshmallows and tested them on a wobble board" />
      </Field>
      <div className="row2">
        <Field label="What they learned"><Input value={item.takeaway} onChange={set('takeaway')} placeholder="e.g. triangles make strong structures" /></Field>
        <Field label="Star moment" hint="optional"><Input value={item.starMoment} onChange={set('starMoment')} placeholder="e.g. Group 3’s tower survived the strongest shake" /></Field>
      </div>
      <PolishPanel text={item.polished} busy={busy} />
      <div style={{marginTop:12}}>
        <Btn kind="gold" sm icon={I.spark} disabled={busy || !item.description.trim()}
          onClick={()=>run(item, t=>onPatch({ ...item, polished:t }))}>
          {item.polished ? 'Re-polish for parents' : 'Polish for parents'}
        </Btn>
      </div>
    </div>
  );
}
function StepClass({ value, onChange, labels }){
  const items = value;
  const patch = (i,next)=>onChange(items.map((it,j)=>j===i?next:it));
  return (
    <div>
      <div className="stephead">
        <div className="kk">{labels.classKk}</div>
        <h2>{labels.classTitle}</h2>
        <p>Add an activity for each thing worth sharing. Jot rough notes, then let “Polish for parents” turn them into a warm blurb. Mark a <b>star moment</b> if there was one.</p>
      </div>
      {items.map((it,i)=>(
        <ClassCard key={i} idx={i} item={it} onPatch={(n)=>patch(i,n)} onRemove={()=>onChange(items.filter((_,j)=>j!==i))} />
      ))}
      <button className="btn-add" onClick={()=>onChange([...items, blankActivity()])}>{I.plus} Add another activity</button>
    </div>
  );
}

/* ---------------- STEP · SHOUTOUTS ---------------- */
function ShoutCard({ idx, item, onPatch, onRemove }){
  const [busy, run] = usePolish('shout');
  const set = (k)=>(e)=>onPatch({ ...item, [k]: e.target.value });
  return (
    <div className="ecard">
      <div className="ehead">
        <span className="lbl"><span className="num">{idx+1}</span> Shout-out</span>
        <button className="iconbtn" title="Remove" onClick={onRemove}>{I.trash}</button>
      </div>
      <div className="row2">
        <Field label="Student name"><Input value={item.studentName} onChange={set('studentName')} placeholder="e.g. Aisha R." /></Field>
        <Field label="Category"><Select options={CATEGORIES} value={item.category} onChange={set('category')} /></Field>
      </div>
      <Field label="Why?" hint="a few words">
        <Input value={item.reason} onChange={set('reason')} placeholder="e.g. helped a new classmate settle in all week" />
      </Field>
      <PolishPanel text={item.polished} busy={busy} noun="Celebratory one-liner" hint="Tap to turn this into a warm, celebratory line." />
      <div style={{marginTop:12}}>
        <Btn kind="gold" sm icon={I.spark} disabled={busy || !item.reason.trim()}
          onClick={()=>run(item, t=>onPatch({ ...item, polished:t }))}>
          {item.polished ? 'Re-polish' : 'Polish into a one-liner'}
        </Btn>
      </div>
    </div>
  );
}
function StepShoutouts({ value, onChange, labels }){
  const items = value;
  const patch=(i,n)=>onChange(items.map((it,j)=>j===i?n:it));
  return (
    <div>
      <div className="stephead">
        <div className="kk">{labels.shoutKk}</div>
        <h2>{labels.shoutTitle}</h2>
        <p>Recognise effort, kindness or achievement. Give the name and a quick reason — the AI turns each into a warm, celebratory line.</p>
      </div>
      {items.map((it,i)=>(
        <ShoutCard key={i} idx={i} item={it} onPatch={(n)=>patch(i,n)} onRemove={()=>onChange(items.filter((_,j)=>j!==i))} />
      ))}
      <button className="btn-add" onClick={()=>onChange([...items, blankShout()])}>{I.plus} Add another shout-out</button>
    </div>
  );
}

/* ---------------- STEP · PHOTOS (shared by all types) ---------------- */
function StepPhotos({ value, onChange, labels }){
  const slots = value.slots;
  const pick = (i)=>{
    const inp = document.createElement('input');
    inp.type='file'; inp.accept='image/*';
    inp.onchange = () => {
      const f = inp.files[0]; if(!f) return;
      const r = new FileReader();
      r.onload = () => onChange({ ...value, slots: slots.map((s,j)=>j===i?{ ...s, img:r.result }:s) });
      r.readAsDataURL(f);
    };
    inp.click();
  };
  const setCap = (i)=>(e)=>onChange({ ...value, slots: slots.map((s,j)=>j===i?{ ...s, caption:e.target.value }:s) });
  const clear = (i)=>onChange({ ...value, slots: slots.map((s,j)=>j===i?{ img:null, caption:'' }:s), featured: value.featured===i?firstFilledExcept(slots,i):value.featured });
  const makeFeat = (i)=>onChange({ ...value, featured:i });
  return (
    <div>
      <div className="stephead">
        <div className="kk">{labels.photosKk}</div>
        <h2>{labels.photosTitle}</h2>
        <p>Up to six. Click a tile to add a picture and write a short caption. Pick one as the <b>{labels.featLabel}</b> — it runs large at the top of the newsletter.</p>
      </div>
      <div className="photogrid">
        {slots.map((s,i)=>(
          <div key={i} className={`pslot${value.featured===i && s.img?' feat':''}`}>
            {value.featured===i && s.img && <span className="featbadge">{labels.featLabel}</span>}
            {s.img ? (
              <div className="filled" style={{backgroundImage:`url(${s.img})`}}>
                <button className="rm" title="Remove" onClick={()=>clear(i)}>{I.x}</button>
              </div>
            ) : (
              <div className="drop" onClick={()=>pick(i)}>{I.photo}<span>Add photo</span></div>
            )}
            <div className="cap"><input value={s.caption} onChange={setCap(i)} placeholder="Add a caption…" /></div>
            {s.img && value.featured!==i && (
              <button className="btn-sm btn-ghost" style={{margin:'0 8px 8px',width:'calc(100% - 16px)',justifyContent:'center'}} onClick={()=>makeFeat(i)}>Make {labels.featLabel.toLowerCase()}</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
function firstFilledExcept(slots,i){ const f=slots.findIndex((s,j)=>j!==i && s.img); return f<0?0:f; }

/* ---------------- STEP · COMING UP ---------------- */
function StepComingUp({ value, onChange, labels }){
  const items = value;
  const patch=(i,k)=>(e)=>onChange(items.map((it,j)=>j===i?{ ...it,[k]:e.target.value }:it));
  const setTag=(i,t)=>onChange(items.map((it,j)=>j===i?{ ...it, tag:t }:it));
  return (
    <div>
      <div className="stephead">
        <div className="kk">{labels.comingKk}</div>
        <h2>{labels.comingTitle}</h2>
        <p>Events, trips and reminders. Tag each as <b>class</b> or <b>school-wide</b>, and add a prep note so parents know what to send in.</p>
      </div>
      {items.map((it,i)=>(
        <div className="ecard" key={i}>
          <div className="ehead">
            <span className="lbl"><span className="num">{i+1}</span> Event</span>
            <button className="iconbtn" onClick={()=>onChange(items.filter((_,j)=>j!==i))}>{I.trash}</button>
          </div>
          <div className="row2">
            <Field label="Event"><Input value={it.eventName} onChange={patch(i,'eventName')} placeholder="e.g. Class trip to the Science Museum" /></Field>
            <Field label="Date"><Input type="date" value={it.date} onChange={patch(i,'date')} /></Field>
          </div>
          <div className="row2">
            <Field label="Who"><div className="segs">
              <button className={it.tag==='Class'?'on':''} onClick={()=>setTag(i,'Class')}>Class</button>
              <button className={it.tag==='School-wide'?'on':''} onClick={()=>setTag(i,'School-wide')}>School-wide</button>
            </div></Field>
            <Field label="Prep note" hint="optional"><Input value={it.prepNote} onChange={patch(i,'prepNote')} placeholder="e.g. packed lunch, no nuts" /></Field>
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={()=>onChange([...items, blankEvent()])}>{I.plus} Add another date</button>
    </div>
  );
}

/* ---------------- STEP · ASK YOUR CHILD ---------------- */
function AskRow({ idx, item, onPatch, onRemove }){
  const [busy, run] = usePolish('ask');
  return (
    <div className="ecard">
      <div className="ehead">
        <span className="lbl"><span className="num">{idx+1}</span> Conversation starter</span>
        <button className="iconbtn" onClick={onRemove}>{I.trash}</button>
      </div>
      <Field label="What could a parent ask about?" hint="a topic or a question">
        <Input value={item.text} onChange={(e)=>onPatch({ ...item, text:e.target.value })} placeholder="e.g. their spaghetti tower / what they found out about Romans" />
      </Field>
      <PolishPanel text={item.polished} busy={busy} noun="Friendly question" hint="Tap to shape this into a warm question parents can ask." />
      <div style={{marginTop:12}}>
        <Btn kind="gold" sm icon={I.spark} disabled={busy || !item.text.trim()}
          onClick={()=>run(item, t=>onPatch({ ...item, polished:t }))}>
          {item.polished ? 'Re-polish' : 'Polish into a question'}
        </Btn>
      </div>
    </div>
  );
}
function StepAskChild({ value, onChange }){
  const items = value;
  const patch=(i,n)=>onChange(items.map((it,j)=>j===i?n:it));
  return (
    <div>
      <div className="stephead">
        <div className="kk">Ask your child about…</div>
        <h2>Help conversations carry on at home</h2>
        <p>Up to three prompts. Parents love these — give a topic and the AI shapes it into a friendly question.</p>
      </div>
      {items.map((it,i)=>(
        <AskRow key={i} idx={i} item={it} onPatch={(n)=>patch(i,n)} onRemove={()=>onChange(items.filter((_,j)=>j!==i))} />
      ))}
      {items.length < 3 && (
        <button className="btn-add" onClick={()=>onChange([...items, blankAsk()])}>{I.plus} Add a prompt ({items.length}/3)</button>
      )}
    </div>
  );
}

/* ---------------- blank factories ---------------- */
function blankActivity(){ return { subject:'English', activityType:'Project', description:'', takeaway:'', starMoment:'', polished:'' }; }
function blankShout(){ return { studentName:'', category:'Kindness', reason:'', polished:'' }; }
function blankEvent(){ return { eventName:'', date:'', tag:'Class', prepNote:'' }; }
function blankAsk(){ return { text:'', polished:'' }; }

Object.assign(window, {
  StepIntro, StepClass, StepShoutouts, StepPhotos, StepComingUp, StepAskChild,
  blankActivity, blankShout, blankEvent, blankAsk,
  SUBJECTS, ACTIVITIES, CATEGORIES, YEARGROUPS,
});
