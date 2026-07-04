// Bridgewoods Weekly Builder — UI primitives, icons, and the AI "polish" helper.
const { useState, useEffect, useRef, useCallback } = React;

/* ---------------- Icons (simple, single-path) ---------------- */
const I = {
  check:  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3.5 3.5L13 4"/></svg>,
  arrowR: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>,
  arrowL: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 8H3M7 4L3 8l4 4"/></svg>,
  plus:   <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 3v10M3 8h10"/></svg>,
  trash:  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 4h11M6 4V2.7h4V4M4 4l.6 9.3h6.8L12 4"/></svg>,
  star:   <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.6l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3 4.2 13.4l.7-4.3-3.1-3 4.3-.6z"/></svg>,
  starO:  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M8 1.9l1.8 3.7 4 .6-2.9 2.8.7 4L8 11.2 4.4 13l.7-4-2.9-2.8 4-.6z"/></svg>,
  spark:  <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l1.3 3.5L13 6 9.3 7.4 8 11 6.7 7.4 3 6l3.7-1.5z"/><path d="M13 10l.6 1.7L15 12l-1.4.6L13 14l-.6-1.4L11 12l1.4-.3z"/></svg>,
  lock:   <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3.5" y="7" width="9" height="6.5" rx="1.2"/><path d="M5.3 7V5.2a2.7 2.7 0 0 1 5.4 0V7"/></svg>,
  photo:  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="5.5" cy="6.5" r="1.1"/><path d="M2.5 11l3-3 2.5 2.5L11 7l3 3"/></svg>,
  x:      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>,
  eye:    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M1 8s2.7-4.5 7-4.5S15 8 15 8s-2.7 4.5-7 4.5S1 8 1 8z"/><circle cx="8" cy="8" r="1.9"/></svg>,
  send:   <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2L7 9M14 2l-4.5 12-2.5-5-5-2.5L14 2z"/></svg>,
  pdf:    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 1.5h5l3 3v10H4z"/><path d="M9 1.5v3h3"/><path d="M8 7v4M6 9l2 2 2-2"/></svg>,
  cal:    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="12" height="11" rx="1.5"/><path d="M2 6h12M5.5 1.5v3M10.5 1.5v3"/></svg>,
  calM:   <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="12" height="11" rx="1.5"/><path d="M2 6h12M5.5 1.5v3M10.5 1.5v3"/><rect x="4.2" y="8" width="2.2" height="2.2" rx=".4" fill="currentColor" stroke="none"/></svg>,
};

function Field({ label, hint, children }) {
  return (
    <div className="field">
      {label && <label>{label}{hint && <span className="hint">{hint}</span>}</label>}
      {children}
    </div>
  );
}
function Input(props){ return <input className="input" {...props} />; }
function Textarea(props){ return <textarea className="textarea" {...props} />; }
function Select({ options, ...props }){
  return (
    <select className="select" {...props}>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
function Btn({ kind='primary', sm, icon, iconRight, children, ...props }){
  const cls = `btn btn-${kind}${sm ? ' btn-sm' : ''}`;
  return (
    <button className={cls} {...props}>
      {icon && <span className="bi">{icon}</span>}
      {children}
      {iconRight && <span className="bi">{iconRight}</span>}
    </button>
  );
}

/* ---------------- AI polish ----------------
   Calls window.claude.complete; falls back to a tidy deterministic rewrite
   if the helper is unavailable or errors (so the prototype always works). */
function cap(s){ s=(s||'').trim(); return s ? s[0].toUpperCase()+s.slice(1) : s; }

async function callAI(prompt){
  // 1) Preview/sandbox path — the built-in helper (works inside this design tool).
  if (window.claude && typeof window.claude.complete === 'function') {
    const out = await window.claude.complete({ messages: [{ role:'user', content: prompt }] });
    const t = (out || '').trim().replace(/^["“]|["”]$/g,'');
    if (!t) throw new Error('empty');
    return t;
  }
  // 2) Production path — our own serverless function (see api/polish.js on Vercel).
  const res = await fetch('/api/polish', {
    method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ prompt }),
  });
  if (!res.ok) throw new Error('api ' + res.status);
  const j = await res.json();
  const t = (j.text || '').trim().replace(/^["“]|["”]$/g,'');
  if (!t) throw new Error('empty');
  return t;
}

const PROMPTS = {
  class: (d) => `You are helping a UK primary-school teacher write the weekly class newsletter for parents. Rewrite the rough notes below into ONE warm, specific, parent-facing sentence (max two). British English. No emoji, no exclamation overload, no preamble — return only the sentence.\nSubject: ${d.subject}\nActivity type: ${d.activityType}\nWhat we did: ${d.description}\nWhat they learned: ${d.takeaway}\nStar moment: ${d.starMoment}`,
  shout: (d) => `Rewrite this into ONE celebratory, warm one-line shout-out for a UK school newsletter. British English, no emoji, no preamble — return only the sentence.\nStudent: ${d.studentName}\nCategory: ${d.category}\nReason: ${d.reason}`,
  ask:   (d) => `Turn this into ONE friendly dinner-table conversation starter a parent can ask their child, for a UK school newsletter "Ask your child about…" section. British English, one sentence, warm, no preamble — return only the question.\nTopic: ${d.text}`,
  para:  (d) => `You are helping a UK school write a short intro blurb for a class/school newsletter. Rewrite the rough notes below into a warm, welcoming 2–3 sentence paragraph for parents. British English, no emoji, no preamble — return only the paragraph.\nHeadline: ${d.headline}\nNotes: ${d.body}`,
  closing: (d) => `You are helping write the closing message of a UK school special-edition newsletter (e.g. Sports Day, Annual Day). Rewrite the notes into a warm, heartfelt 2–3 sentence closing message from the organiser to families. British English, no emoji, no preamble — return only the message.\nFrom: ${d.name}, ${d.role}\nNotes: ${d.message}`,
};

// deterministic fallbacks
const FALLBACK = {
  class: (d) => cap(`In ${d.subject}, the class ${(d.description||'explored something new').replace(/^(we|the class|they)\s+/i,'')}${d.takeaway?`, learning ${d.takeaway.replace(/^(about|that)\s+/i,'about ')}`:''}.${d.starMoment?` A highlight: ${d.starMoment.replace(/\.$/,'')}.`:''}`),
  shout: (d) => cap(`A big well done to ${d.studentName||'our pupil'} for ${(d.reason||'a brilliant week').replace(/^(for|being)\s+/i,'')} — wonderful ${(''+d.category).toLowerCase()}.`),
  ask:   (d) => { let t=(d.text||'their week').trim().replace(/\?$/,''); return cap(`Ask them about ${t.replace(/^(the|their|about)\s+/i,'')}?`); },
  para:  (d) => cap(`${d.body || d.headline || 'It has been a wonderful time in our classroom, full of curiosity and effort.'}`),
  closing: (d) => cap(`${d.message || 'Thank you to everyone who made this such a special occasion.'}${d.name?` — ${d.name}${d.role?`, ${d.role}`:''}`:''}`),
};

async function polish(kind, data){
  try { return await callAI(PROMPTS[kind](data)); }
  catch(e){ await new Promise(r=>setTimeout(r, 550)); return FALLBACK[kind](data); }
}

/* Reusable polish panel + button hook */
function usePolish(kind){
  const [busy,setBusy] = useState(false);
  const run = useCallback(async (data, onDone) => {
    setBusy(true);
    const t = await polish(kind, data);
    setBusy(false);
    onDone(t);
  }, [kind]);
  return [busy, run];
}

function PolishPanel({ text, busy, verb='Polish for parents', noun='Parent-facing version', hint='Tap the polish button to turn your notes into a warm blurb families will read.' }){
  if (busy) return (
    <div className="polished"><div className="pl">{I.spark} Polishing…</div>
      <div className="pt" style={{display:'flex',alignItems:'center',gap:9,color:'#86796d'}}><span className="spinner"></span> writing a warm version…</div></div>
  );
  if (!text) return (
    <div className="polished empty"><div className="pl" style={{color:'#86796d'}}>{noun}</div>
      <div className="pt">{hint}</div></div>
  );
  return (
    <div className="polished"><div className="pl">{I.spark} {noun}</div><div className="pt">{text}</div></div>
  );
}

Object.assign(window, { I, Field, Input, Textarea, Select, Btn, polish, usePolish, PolishPanel, cap });
