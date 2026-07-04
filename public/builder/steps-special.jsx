// Bridgewoods Weekly Builder — Start screen (type picker) + special-edition steps.
const { Field, Input, Textarea, Select, Btn, usePolish, PolishPanel, I } = window;
const { useState } = React;

const YEARGROUPS_S = ['Reception','Year 1','Year 2','Year 3','Year 4','Year 5','Year 6','Year 7','Year 8','Year 9','Year 10','Year 11','Year 12','Year 13','Whole School'];
const OCCASIONS = ['Annual Day','Sports Day','Cultural Festival','Graduation','Science Fair','Book Week','Founders’ Day','Prize Giving','Other'];

const TYPE_META = {
  weekly:  { icon:I.cal, name:'Weekly', desc:'Your class’s week in review' },
  monthly: { icon:I.calM, name:'Monthly', desc:'A round-up of the whole month' },
  special: { icon:I.starO, name:'Special edition', desc:'A special day or week — Sports Day, Annual Day…' },
};

/* ---------------- START SCREEN ---------------- */
function Start({ value, onChange, onStart }){
  const v = value;
  const set = (k) => (e) => onChange({ ...v, [k]: e.target.value });
  const setType = (t) => onChange({ ...v, type:t });
  const isSpecial = v.type === 'special';
  const dateLabel = v.type==='monthly' ? 'Month' : isSpecial ? 'Event date' : 'Week ending';
  const dateType  = v.type==='monthly' ? 'month' : 'date';
  const occasionSet = isSpecial ? (v.occasion && (v.occasion!=='Other' || v.occasionCustom.trim())) : true;
  const ready = v.teacherName.trim() && v.className.trim() && v.date && occasionSet;
  return (
    <div className="login">
      <div className="card wide">
        <div className="top">
          <div className="crest"><img src="builder/bis-logo.png" alt="Bridgewoods International School crest" /></div>
          <div className="s">Bridgewoods International School</div>
          <h1>Newsletter Studio</h1>
          <div className="sub">Create a newsletter any time — pick a type to begin</div>
        </div>
        <div className="body">
          <div className="motto">Rise with Resilience, Lead with Purpose</div>

          <div className="typepick">
            {Object.keys(TYPE_META).map(k=>{
              const m = TYPE_META[k];
              return (
                <button key={k} className={`tcard${v.type===k?' on':''}`} onClick={()=>setType(k)}>
                  <span className="tick">{I.check}</span>
                  <span className="tic" style={{background: k==='weekly'?'var(--maroon)':k==='monthly'?'var(--indigo)':'var(--plum)'}}>{m.icon}</span>
                  <div className="tn">{m.name}</div>
                  <div className="td">{m.desc}</div>
                </button>
              );
            })}
          </div>

          {isSpecial && (
            <Field label="What’s the occasion?">
              <div className="occasions">
                {OCCASIONS.map(o=>(
                  <button key={o} className={`ochip${v.occasion===o?' on':''}`} onClick={()=>onChange({ ...v, occasion:o })}>{o}</button>
                ))}
              </div>
              {v.occasion==='Other' && (
                <div style={{marginTop:10}}><Input value={v.occasionCustom} onChange={set('occasionCustom')} placeholder="Name the occasion, e.g. International Week" /></div>
              )}
            </Field>
          )}

          <Field label={isSpecial ? 'Your name / organiser' : 'Your name'}>
            <Input value={v.teacherName} onChange={set('teacherName')} placeholder="e.g. Ms Priya Nair" />
          </Field>
          <div className="row2">
            <Field label={isSpecial ? 'Year group / audience' : 'Year group'}>
              <Select options={YEARGROUPS_S} value={v.yearGroup} onChange={set('yearGroup')} />
            </Field>
            <Field label={isSpecial ? 'Class or “Whole School”' : 'Class name'}>
              <Input value={v.className} onChange={set('className')} placeholder={isSpecial?'e.g. Whole School':'e.g. 4 Maple'} />
            </Field>
          </div>
          <Field label={dateLabel} hint={v.type==='weekly'?'Friday of this newsletter':undefined}>
            <Input type={dateType} value={v.date} onChange={set('date')} />
          </Field>
          <div style={{marginTop:6}}>
            <Btn kind="primary" iconRight={I.arrowR} disabled={!ready} onClick={onStart} style={{width:'100%',justifyContent:'center'}}>
              Start building
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SPECIAL · EVENT & RECAP ---------------- */
function StepEvent({ value, onChange, session }){
  const [busy, run] = usePolish('para');
  const set = (k)=>(e)=>onChange({ ...value, [k]: e.target.value });
  return (
    <div>
      <div className="stephead">
        <div className="kk">Step 1 · Event & recap</div>
        <h2>Set the scene for {occasionName(session)}</h2>
        <p>A theme or tagline, a headline, and a short recap of the day. This runs across the top of the newsletter.</p>
      </div>
      <div className="ecard">
        <Field label="Theme or tagline" hint="optional — appears near the title">
          <Input value={value.theme} onChange={set('theme')} placeholder="e.g. Faster · Higher · Stronger" />
        </Field>
        <Field label="Headline">
          <Input value={value.headline} onChange={set('headline')} placeholder="e.g. A record-breaking Sports Day under clear blue skies" />
        </Field>
        <Field label="Recap — what happened?" hint="rough notes are fine">
          <Textarea value={value.body} onChange={set('body')} style={{minHeight:104}} placeholder="e.g. every house competed across track and field, parents cheered from the stands, the tug-of-war final went to a third pull…" />
        </Field>
        <PolishPanel text={value.polished} busy={busy} noun="Polished recap" hint="Tap “Polish” to shape your notes into a warm recap for families." />
        <div style={{marginTop:12}}>
          <Btn kind="gold" sm icon={I.spark} disabled={busy || !value.body.trim()}
            onClick={()=>run(value, t=>onChange({ ...value, polished:t }))}>
            {value.polished ? 'Re-polish' : 'Polish the recap'}
          </Btn>
        </div>
      </div>
    </div>
  );
}
function occasionName(s){ return s.occasion==='Other' ? (s.occasionCustom||'the occasion') : (s.occasion||'the occasion'); }

/* ---------------- SPECIAL · RESULTS & WINNERS ---------------- */
const RANKS = ['1st','2nd','3rd','—'];
function StepResults({ value, onChange }){
  const items = value;
  const patch=(i,k)=>(e)=>onChange(items.map((it,j)=>j===i?{ ...it,[k]:e.target.value }:it));
  const setRank=(i,r)=>onChange(items.map((it,j)=>j===i?{ ...it, rank:r }:it));
  return (
    <div>
      <div className="stephead">
        <div className="kk">Step 2 · Results & winners</div>
        <h2>Celebrate the achievements</h2>
        <p>Races, houses, prizes, standout performances. Add a placing if it’s a competition, or use “—” for a general highlight.</p>
      </div>
      {items.map((it,i)=>(
        <div className="ecard" key={i}>
          <div className="ehead">
            <span className="lbl"><span className="num">{i+1}</span> Result</span>
            <button className="iconbtn" onClick={()=>onChange(items.filter((_,j)=>j!==i))}>{I.trash}</button>
          </div>
          <Field label="Placing">
            <div className="rankseg">
              {RANKS.map((r,ri)=>(
                <button key={r} className={`${it.rank===r?`on g${ri===3?0:ri+1}`:''}`} onClick={()=>setRank(i,r)}>{r}</button>
              ))}
            </div>
          </Field>
          <Field label="Title" hint="event, category or award">
            <Input value={it.title} onChange={patch(i,'title')} placeholder="e.g. Under-11 100m Sprint" />
          </Field>
          <Field label="Who / detail">
            <Input value={it.detail} onChange={patch(i,'detail')} placeholder="e.g. Aisha R. — Red House, 14.2s" />
          </Field>
        </div>
      ))}
      <button className="btn-add" onClick={()=>onChange([...items, blankResult()])}>{I.plus} Add another result</button>
    </div>
  );
}

/* ---------------- SPECIAL · THANKS ---------------- */
function StepThanks({ value, onChange }){
  const items = value;
  const patch=(i,k)=>(e)=>onChange(items.map((it,j)=>j===i?{ ...it,[k]:e.target.value }:it));
  return (
    <div>
      <div className="stephead">
        <div className="kk">Step 3 · Special thanks</div>
        <h2>Thank the people who made it happen</h2>
        <p>Volunteers, staff, PTA, sponsors — a name and a short note of thanks for each.</p>
      </div>
      {items.map((it,i)=>(
        <div className="ecard" key={i}>
          <div className="ehead">
            <span className="lbl"><span className="num">{i+1}</span> Thank you</span>
            <button className="iconbtn" onClick={()=>onChange(items.filter((_,j)=>j!==i))}>{I.trash}</button>
          </div>
          <div className="row2">
            <Field label="Who"><Input value={it.name} onChange={patch(i,'name')} placeholder="e.g. The PTA & parent volunteers" /></Field>
            <Field label="For…"><Input value={it.note} onChange={patch(i,'note')} placeholder="e.g. running the refreshments stall all day" /></Field>
          </div>
        </div>
      ))}
      <button className="btn-add" onClick={()=>onChange([...items, blankThanks()])}>{I.plus} Add another thank-you</button>
    </div>
  );
}

/* ---------------- SPECIAL · CLOSING MESSAGE ---------------- */
function StepClosing({ value, onChange }){
  const [busy, run] = usePolish('closing');
  const set = (k)=>(e)=>onChange({ ...value, [k]: e.target.value });
  return (
    <div>
      <div className="stephead">
        <div className="kk">Step 5 · Closing message</div>
        <h2>A word to send families off with</h2>
        <p>A short, heartfelt message from you or the head. The AI can warm it up if you’d like.</p>
      </div>
      <div className="ecard">
        <div className="row2">
          <Field label="From"><Input value={value.name} onChange={set('name')} placeholder="e.g. Mr D. Owusu" /></Field>
          <Field label="Role"><Input value={value.role} onChange={set('role')} placeholder="e.g. Head of School" /></Field>
        </div>
        <Field label="Message" hint="rough notes are fine">
          <Textarea value={value.message} onChange={set('message')} placeholder="e.g. thank you to everyone who came, what a day, proud of every child…" />
        </Field>
        <PolishPanel text={value.polished} busy={busy} noun="Polished message" hint="Tap “Polish” to warm up your closing message." />
        <div style={{marginTop:12}}>
          <Btn kind="gold" sm icon={I.spark} disabled={busy || !value.message.trim()}
            onClick={()=>run(value, t=>onChange({ ...value, polished:t }))}>
            {value.polished ? 'Re-polish' : 'Polish the message'}
          </Btn>
        </div>
      </div>
    </div>
  );
}

function blankResult(){ return { rank:'1st', title:'', detail:'' }; }
function blankThanks(){ return { name:'', note:'' }; }

Object.assign(window, {
  Start, StepEvent, StepResults, StepThanks, StepClosing,
  blankResult, blankThanks, occasionName, OCCASIONS,
});
