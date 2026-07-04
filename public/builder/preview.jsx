// Bridgewoods Weekly Builder — newsletter renderers (standard + special) + preview step + PDF.
const { Btn, I } = window;

const PREVIEW_CSS = `
.nlP{--maroon:#6f0120;--gold:#d1b283;--green:#016F50;--crimson:#A2012F;--plum:#6F0157;--olive:#576F01;--indigo:#19016F;
  --bg:#f5efe4;--ink:#332a26;--muted:#7c7167;
  width:816px;background:var(--bg);color:var(--ink);font-family:'Mulish',sans-serif;
  padding:24px;display:flex;flex-direction:column;gap:16px;box-shadow:0 10px 40px rgba(51,42,38,.18);}
.nlP *{box-sizing:border-box;}
.nlP .mast{background:var(--maroon);border-radius:18px;padding:20px 26px;color:#fff;display:flex;align-items:center;gap:18px;position:relative;overflow:hidden;}
.nlP .mast::after{content:"";position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:rgba(209,178,131,.16);}
.nlP .crest{width:60px;height:60px;border-radius:16px;background:#faf6ee;border:2px solid var(--gold);display:flex;align-items:center;justify-content:center;flex:0 0 auto;overflow:hidden;}
.nlP .crest img{width:82%;height:82%;object-fit:contain;display:block;}
.nlP .crest span{font-family:'Jost',sans-serif;font-weight:700;font-size:21px;color:var(--gold);letter-spacing:1px;}
.nlP .mast .tt{flex:1;min-width:0;}
.nlP .mast .school{font-family:'Jost',sans-serif;font-size:11px;letter-spacing:4px;color:var(--gold);margin:0 0 3px;font-weight:500;}
.nlP .mast h1{font-family:'Jost',sans-serif;font-weight:700;font-size:27px;letter-spacing:.3px;margin:0;line-height:1.05;}
.nlP .mast .meta{font-size:11.5px;color:rgba(255,255,255,.8);margin-top:6px;letter-spacing:.3px;}
.nlP .mottoPill{flex:0 0 auto;background:var(--gold);color:var(--maroon);border-radius:999px;padding:8px 16px;font-family:'Jost',sans-serif;font-weight:600;font-size:11px;letter-spacing:.5px;text-align:center;line-height:1.3;max-width:150px;position:relative;z-index:1;}
.nlP .card{background:#fff;border-radius:16px;box-shadow:0 1px 2px rgba(51,42,38,.06),0 6px 18px rgba(51,42,38,.06);overflow:hidden;display:flex;flex-direction:column;}
.nlP .tab{padding:10px 18px;display:flex;align-items:center;gap:9px;}
.nlP .tab h2{font-family:'Jost',sans-serif;font-weight:600;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#fff;margin:0;white-space:nowrap;}
.nlP .tab .ic{width:18px;height:18px;border-radius:6px;background:rgba(255,255,255,.22);flex:0 0 auto;}
.nlP .cbody{padding:15px 18px 17px;}
.nlP .photo{height:300px;border-radius:16px;overflow:hidden;position:relative;background:#efe3cf;display:flex;align-items:flex-end;border:1px solid rgba(111,1,32,.12);}
.nlP .photo.ph{background:repeating-linear-gradient(135deg,rgba(111,1,32,.06) 0 12px,rgba(111,1,32,0) 12px 24px),#efe3cf;align-items:center;justify-content:center;}
.nlP .photo .img{position:absolute;inset:0;background-size:cover;background-position:center;}
.nlP .photo .cap{position:relative;z-index:1;width:100%;background:linear-gradient(transparent,rgba(0,0,0,.62));color:#fff;padding:30px 20px 14px;font-size:13px;font-weight:600;}
.nlP .photo .phtxt{font-family:'Jost',monospace;font-size:11px;letter-spacing:1px;color:rgba(111,1,32,.55);background:#fff;padding:5px 12px;border-radius:6px;border:1px dashed rgba(111,1,32,.3);}
.nlP .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;align-items:start;}
.nlP .col{display:flex;flex-direction:column;gap:16px;}
/* masonry: blocks self-adjust to their content and auto-balance across columns */
.nlP .masonry{column-count:2;column-gap:16px;}
.nlP .masonry>.card{break-inside:avoid;-webkit-column-break-inside:avoid;page-break-inside:avoid;margin-bottom:16px;}
.nlP .lead{font-family:'Jost',sans-serif;font-weight:600;font-size:17px;line-height:1.25;color:var(--ink);margin:0 0 7px;}
.nlP p{font-size:13px;line-height:1.55;color:#564b43;margin:0;}
.nlP .classes{display:flex;flex-direction:column;gap:11px;}
.nlP .cls{display:flex;gap:11px;align-items:flex-start;}
.nlP .pill{flex:0 0 auto;font-family:'Jost',sans-serif;font-weight:600;font-size:9.5px;letter-spacing:.5px;text-transform:uppercase;color:#fff;border-radius:6px;padding:4px 8px;line-height:1;white-space:nowrap;margin-top:1px;}
.nlP .cls .ct{font-size:12.5px;line-height:1.4;color:#564b43;}
.nlP .cls .ct .st{color:var(--gold);font-weight:700;}
.nlP .clubs{list-style:none;margin:0;padding:0;}
.nlP .clubs li{font-size:12.5px;line-height:1.45;color:#564b43;padding:8px 0;position:relative;border-bottom:1px dashed rgba(51,42,38,.12);}
.nlP .clubs li:last-child{border-bottom:none;}
.nlP .dates{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px;}
.nlP .dates li{display:flex;gap:11px;align-items:flex-start;}
.nlP .chip{flex:0 0 auto;width:42px;text-align:center;color:#fff;border-radius:8px;padding:4px 0;font-family:'Jost',sans-serif;line-height:1;}
.nlP .chip .d{font-weight:700;font-size:15px;}
.nlP .chip .m{font-size:8px;letter-spacing:1px;text-transform:uppercase;display:block;margin-top:2px;opacity:.9;}
.nlP .dates .t{font-size:12.5px;line-height:1.3;color:#564b43;display:flex;flex-direction:column;gap:1px;min-width:0;flex:1;}
.nlP .dates .t b{color:var(--ink);font-weight:700;}
.nlP .dates .t .tg{font-size:9px;letter-spacing:.5px;text-transform:uppercase;color:var(--muted);font-weight:600;}
.nlP .shouts{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px;}
.nlP .shouts li{font-size:12.5px;line-height:1.4;color:#564b43;padding-left:22px;position:relative;}
.nlP .shouts li::before{content:"\\2605";position:absolute;left:0;top:0;color:var(--gold);font-size:13px;}
.nlP .ask{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;}
.nlP .ask li{font-size:12.5px;line-height:1.4;color:var(--ink);padding-left:18px;position:relative;font-weight:500;}
.nlP .ask li::before{content:"";position:absolute;left:0;top:5px;width:8px;height:8px;border-radius:50%;border:2px solid var(--plum);}
.nlP .gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;}
.nlP .gal .g{aspect-ratio:4/3;border-radius:12px;background-size:cover;background-position:center;background-color:#efe3cf;position:relative;overflow:hidden;}
.nlP .gal .g .gc{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(transparent,rgba(0,0,0,.6));color:#fff;font-size:11px;padding:18px 10px 8px;line-height:1.25;}
.nlP .muted{color:var(--muted);font-size:12px;font-style:italic;}
.nlP .foot{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:2px 6px;}
.nlP .foot .l{font-family:'Jost',sans-serif;font-size:10.5px;letter-spacing:1.5px;text-transform:uppercase;color:var(--maroon);font-weight:600;}
.nlP .foot .r{font-size:10.5px;color:var(--muted);}
/* special */
.nlP .mast.evt{flex-direction:column;align-items:flex-start;gap:8px;padding:24px 28px;}
.nlP .mast.evt .toprow{display:flex;align-items:center;gap:14px;width:100%;}
.nlP .mast.evt h1{font-size:34px;letter-spacing:.2px;margin-top:4px;}
.nlP .mast.evt .theme{font-family:'Jost',sans-serif;font-weight:600;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:var(--gold);}
.nlP .reslist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;}
.nlP .reslist li{display:flex;gap:11px;align-items:flex-start;}
.nlP .medal{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Jost',sans-serif;font-weight:700;font-size:10px;color:#fff;}
.nlP .medal.g1{background:#c99a2e;}.nlP .medal.g2{background:#9aa0a6;}.nlP .medal.g3{background:#b06a3b;}.nlP .medal.g0{background:var(--maroon);}
.nlP .reslist .rt b{font-family:'Jost',sans-serif;font-weight:700;font-size:12.5px;color:var(--ink);display:block;}
.nlP .reslist .rt span{font-size:12px;color:#564b43;}
.nlP .thankslist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px;}
.nlP .thankslist li{font-size:12.5px;line-height:1.4;color:#564b43;padding-left:20px;position:relative;}
.nlP .thankslist li::before{content:"\\2665";position:absolute;left:0;top:0;color:var(--crimson);font-size:12px;}
.nlP .thankslist b{color:var(--ink);font-weight:700;}
.nlP .closing p{font-size:13.5px;line-height:1.6;color:#4c443d;}
.nlP .closing .sig{margin-top:9px;font-family:'Jost',sans-serif;font-weight:600;font-size:12.5px;color:var(--maroon);}
.nlP .closing .sig span{display:block;font-weight:400;font-size:11px;color:var(--muted);}
`;

const PILL_COLORS = { English:'#A2012F', Maths:'#19016F', Science:'#016F50', Humanities:'#6F0157', Geography:'#016F50', History:'#6F0157', 'Art & Design':'#A2012F', Music:'#6F0157', Drama:'#A2012F', PE:'#576F01', Computing:'#19016F', Languages:'#576F01', PSHE:'#6F0157', Other:'#6f0120' };
const CYCLE = ['#A2012F','#016F50','#19016F','#576F01','#6F0157'];

function fmtDate(iso){ if(!iso) return ''; const d=new Date(iso+'T00:00:00'); if(isNaN(d)) return iso; return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}); }
function fmtMonth(iso){ if(!iso) return ''; const d=new Date(iso+'-01T00:00:00'); if(isNaN(d)) return iso; return d.toLocaleDateString('en-GB',{month:'long',year:'numeric'}); }
function yearOf(iso){ if(!iso) return ''; const d=new Date(iso+'T00:00:00'); return isNaN(d)?'':d.getFullYear(); }
function chip(iso){ if(!iso) return {d:'—',m:''}; const d=new Date(iso+'T00:00:00'); if(isNaN(d)) return {d:'·',m:''}; return { d:d.getDate(), m:d.toLocaleDateString('en-GB',{weekday:'short'}) }; }
function isoWeek(iso){ if(!iso) return ''; const d=new Date(iso+'T00:00:00'); if(isNaN(d)) return ''; const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())); const dn=(t.getUTCDay()+6)%7; t.setUTCDate(t.getUTCDate()-dn+3); const f=new Date(Date.UTC(t.getUTCFullYear(),0,4)); return 1+Math.round(((t-f)/86400000-3+((f.getUTCDay()+6)%7))/7); }
function composeClass(it){ return window.cap(`In ${it.subject}, the class explored ${it.activityType.toLowerCase()} work${it.takeaway?`, learning about ${it.takeaway}`:''}.`); }

const LABELS = {
  weekly:  { kind:'Weekly Newsletter', classTab:'Class Highlights', comingTab:'Coming Up' },
  monthly: { kind:'Monthly Newsletter', classTab:'Highlights This Month', comingTab:'Coming Up Next Month' },
};

/* ---------------- STANDARD (weekly / monthly) ---------------- */
function NewsletterStandard({ doc }){
  const { type, session, intro, classHighlights, shoutouts, photos, comingUp, askChild } = doc;
  const L = LABELS[type] || LABELS.weekly;
  const feat = photos.slots[photos.featured];
  const gallery = photos.slots.filter((s,i)=>s.img && i!==photos.featured);
  const acts = classHighlights.filter(a=>a.description.trim() || a.polished);
  const shouts = shoutouts.filter(s=>s.studentName.trim());
  const events = comingUp.filter(e=>e.eventName.trim());
  const asks = askChild.filter(a=>a.text.trim());
  const meta = type==='monthly'
    ? `${fmtMonth(session.date)} · ${session.yearGroup}`
    : `Week ending ${fmtDate(session.date)} · ${session.yearGroup}`;
  return (
    <div className="nlP">
      <style dangerouslySetInnerHTML={{__html: PREVIEW_CSS}} />
      <div className="mast">
        <div className="crest"><img src="builder/bis-logo.png" alt="Bridgewoods International School crest" /></div>
        <div className="tt">
          <p className="school">BRIDGEWOODS INTERNATIONAL SCHOOL</p>
          <h1>{session.className} · {L.kind}</h1>
          <div className="meta">{meta}</div>
        </div>
        <div className="mottoPill">Rise with Resilience, Lead with Purpose</div>
      </div>

      <div className={`photo${feat && feat.img?'':' ph'}`}>
        {feat && feat.img
          ? (<><div className="img" style={{backgroundImage:`url(${feat.img})`}}></div>{feat.caption && <div className="cap">{feat.caption}</div>}</>)
          : (<span className="phtxt">[ featured photo — add one in the Photos step ]</span>)}
      </div>

      <div className="masonry">
        <div className="card">
          <div className="tab" style={{background:'var(--maroon)'}}><i className="ic"></i><h2>Highlight</h2></div>
          <div className="cbody">
            {(intro.headline || intro.body || intro.polished)
              ? (<><p className="lead">{intro.headline}</p><p>{intro.polished || intro.body}</p></>)
              : <p className="muted">Add your headline in the Highlight step.</p>}
          </div>
        </div>
        <div className="card">
          <div className="tab" style={{background:'var(--olive)'}}><i className="ic"></i><h2>{L.classTab}</h2></div>
          <div className="cbody">
            {acts.length ? (
              <div className="classes">
                {acts.map((it,i)=>(
                  <div className="cls" key={i}>
                    <span className="pill" style={{background: PILL_COLORS[it.subject]||CYCLE[i%5]}}>{it.subject}</span>
                    <span className="ct">{it.polished || composeClass(it)}{it.starMoment && !it.polished ? <span className="st"> ★ {it.starMoment}</span> : null}</span>
                  </div>
                ))}
              </div>
            ) : <p className="muted">Add class activities in the Class step.</p>}
          </div>
        </div>
        <div className="card">
          <div className="tab" style={{background:'var(--green)'}}><i className="ic"></i><h2>{L.comingTab}</h2></div>
          <div className="cbody">
            {events.length ? (
              <ul className="dates">
                {events.map((e,i)=>{ const c=chip(e.date); return (
                  <li key={i}><span className="chip" style={{background:CYCLE[i%5]}}><span className="d">{c.d}</span><span className="m">{c.m}</span></span>
                    <span className="t"><b>{e.eventName}</b><span className="tg">{e.tag}{e.prepNote?` · ${e.prepNote}`:''}</span></span></li>
                );})}
              </ul>
            ) : <p className="muted">Add dates in the Coming up step.</p>}
          </div>
        </div>
        <div className="card">
          <div className="tab" style={{background:'var(--crimson)'}}><i className="ic"></i><h2>Shout-Outs</h2></div>
          <div className="cbody">
            {shouts.length ? (
              <ul className="shouts">{shouts.map((s,i)=>(<li key={i}>{s.polished || `${s.studentName} — ${s.reason} (${s.category}).`}</li>))}</ul>
            ) : <p className="muted">Add shout-outs in the Shout-outs step.</p>}
          </div>
        </div>
        <div className="card">
          <div className="tab" style={{background:'var(--plum)'}}><i className="ic"></i><h2>Ask Your Child About…</h2></div>
          <div className="cbody">
            {asks.length ? (<ul className="ask">{asks.map((a,i)=>(<li key={i}>{a.polished || a.text}</li>))}</ul>)
              : <p className="muted">Add prompts in the Ask your child step.</p>}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="tab" style={{background:'var(--indigo)'}}><i className="ic"></i><h2>{type==='monthly'?'From the Month':'From the Week'}</h2></div>
        <div className="cbody">
          {gallery.length ? (
            <div className="gal">{gallery.slice(0,6).map((g,i)=>(
              <div className="g" key={i} style={{backgroundImage:`url(${g.img})`}}>{g.caption && <div className="gc">{g.caption}</div>}</div>
            ))}</div>
          ) : <p className="muted">Add more photos and they’ll gallery here.</p>}
        </div>
      </div>

      <div className="foot">
        <span className="l">Bridgewoods International School</span>
        <span className="r">{session.teacherName} · {session.className} · admin@bridgewoods.edu · portal.bridgewoods.edu</span>
      </div>
    </div>
  );
}

/* ---------------- SPECIAL EDITION ---------------- */
function NewsletterSpecial({ doc }){
  const { session, event, results, thanks, photos, closing } = doc;
  const name = window.occasionName(session);
  const feat = photos.slots[photos.featured];
  const gallery = photos.slots.filter((s,i)=>s.img && i!==photos.featured);
  const res = results.filter(r=>r.title.trim() || r.detail.trim());
  const thx = thanks.filter(t=>t.name.trim());
  const medalCls = (r)=> r==='1st'?'g1':r==='2nd'?'g2':r==='3rd'?'g3':'g0';
  return (
    <div className="nlP">
      <style dangerouslySetInnerHTML={{__html: PREVIEW_CSS}} />
      <div className="mast evt">
        <div className="toprow">
          <div className="crest"><img src="builder/bis-logo.png" alt="Bridgewoods International School crest" /></div>
          <div className="tt">
            <p className="school">BRIDGEWOODS INTERNATIONAL SCHOOL</p>
            {event.theme && <div className="theme">{event.theme}</div>}
          </div>
          <div className="mottoPill">Rise with Resilience, Lead with Purpose</div>
        </div>
        <h1>{name} {yearOf(session.date)}</h1>
        <div className="meta">{fmtDate(session.date)} · {session.className}</div>
      </div>

      <div className={`photo${feat && feat.img?'':' ph'}`} style={{height:340}}>
        {feat && feat.img
          ? (<><div className="img" style={{backgroundImage:`url(${feat.img})`}}></div>{feat.caption && <div className="cap">{feat.caption}</div>}</>)
          : (<span className="phtxt">[ photo of the day — add one in the Photos step ]</span>)}
      </div>

      <div className="card">
        <div className="tab" style={{background:'var(--maroon)'}}><i className="ic"></i><h2>The Day in Review</h2></div>
        <div className="cbody">
          {(event.headline || event.body || event.polished)
            ? (<><p className="lead">{event.headline}</p><p>{event.polished || event.body}</p></>)
            : <p className="muted">Add your recap in the Event step.</p>}
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <div className="tab" style={{background:'var(--olive)'}}><i className="ic"></i><h2>Results &amp; Winners</h2></div>
          <div className="cbody">
            {res.length ? (
              <ul className="reslist">{res.map((r,i)=>(
                <li key={i}><span className={`medal ${medalCls(r.rank)}`}>{r.rank==='—'?'★':r.rank}</span>
                  <span className="rt"><b>{r.title}</b><span>{r.detail}</span></span></li>
              ))}</ul>
            ) : <p className="muted">Add results in the Results step.</p>}
          </div>
        </div>
        <div className="card">
          <div className="tab" style={{background:'var(--crimson)'}}><i className="ic"></i><h2>Special Thanks</h2></div>
          <div className="cbody">
            {thx.length ? (
              <ul className="thankslist">{thx.map((t,i)=>(<li key={i}><b>{t.name}</b>{t.note?` — ${t.note}`:''}</li>))}</ul>
            ) : <p className="muted">Add thank-yous in the Thanks step.</p>}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="tab" style={{background:'var(--indigo)'}}><i className="ic"></i><h2>Gallery</h2></div>
        <div className="cbody">
          {gallery.length ? (
            <div className="gal">{gallery.slice(0,6).map((g,i)=>(
              <div className="g" key={i} style={{backgroundImage:`url(${g.img})`}}>{g.caption && <div className="gc">{g.caption}</div>}</div>
            ))}</div>
          ) : <p className="muted">Add photos and they’ll gallery here.</p>}
        </div>
      </div>

      {(closing.message || closing.polished) && (
        <div className="card">
          <div className="tab" style={{background:'var(--plum)'}}><i className="ic"></i><h2>A Word to Families</h2></div>
          <div className="cbody closing">
            <p>{closing.polished || closing.message}</p>
            {closing.name && <div className="sig">— {closing.name}<span>{closing.role}</span></div>}
          </div>
        </div>
      )}

      <div className="foot">
        <span className="l">Bridgewoods International School</span>
        <span className="r">{session.teacherName} · {name} · admin@bridgewoods.edu · portal.bridgewoods.edu</span>
      </div>
    </div>
  );
}

function Newsletter({ doc }){
  return doc.type === 'special' ? <NewsletterSpecial doc={doc} /> : <NewsletterStandard doc={doc} />;
}

/* ---------------- PREVIEW STEP ---------------- */
function StepPreview({ doc, onGenerate }){
  return (
    <div>
      <div className="stephead">
        <div className="kk">Preview</div>
        <h2>Here’s your newsletter</h2>
        <p>This is exactly what families will see. Jump back to any step to tweak, then download it as a PDF to print or email.</p>
      </div>
      <div style={{display:'flex',justifyContent:'center'}}>
        <div style={{transform:'scale(.86)',transformOrigin:'top center',marginBottom:-140}}>
          <Newsletter doc={doc} />
        </div>
      </div>
      <div style={{display:'flex',justifyContent:'center',gap:10,marginTop:20}}>
        <Btn kind="primary" icon={I.pdf} onClick={onGenerate}>Download PDF</Btn>
      </div>
      <p style={{textAlign:'center',color:'var(--muted)',fontSize:12,marginTop:10}}>Opens your browser’s print dialog — choose “Save as PDF”. It saves as one continuous page, ideal for emailing.</p>
    </div>
  );
}

Object.assign(window, { Newsletter, NewsletterStandard, NewsletterSpecial, StepPreview, fmtDate, fmtMonth });
