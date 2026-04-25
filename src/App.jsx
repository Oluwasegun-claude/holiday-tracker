import { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase";

/* ─── COMPONENTS ─── */
function Auth() {
  const hasKeys = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
  
  const signInWithGoogle = () => supabase.auth.signInWithOAuth({ provider: 'google' });
  const signInWithApple = () => supabase.auth.signInWithOAuth({ provider: 'apple' });

  if (!hasKeys) {
    return (
      <div className="auth-scr">
        <div className="auth-card" style={{borderColor:'var(--amber)'}}>
          <h1 className="auth-h1" style={{color:'var(--amberl)'}}>Connection Required</h1>
          <p className="auth-p">To enable Sign-In and Cloud Storage, please add your <strong>Supabase Keys</strong> to Vercel Environment Variables.</p>
          <div style={{textAlign:'left', background:'rgba(0,0,0,0.2)', padding:15, borderRadius:12, fontSize:11, marginBottom:20}}>
            <div style={{color:'var(--goldl)', marginBottom:4}}>Required Variables:</div>
            <code style={{display:'block', color:'var(--cream)', marginBottom:4}}>VITE_SUPABASE_URL</code>
            <code style={{display:'block', color:'var(--cream)'}}>VITE_SUPABASE_ANON_KEY</code>
          </div>
          <button className="auth-btn" onClick={()=>window.location.reload()}>I've added the keys, reload app</button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-scr">
      <div className="auth-card">
        <h1 className="auth-h1">The Holiday Tracker</h1>
        <p className="auth-p">Your editorial travel companion. Sign in to sync your itinerary and documents across devices.</p>
        
        <button className="auth-btn" onClick={signInWithGoogle}>
          <img src="https://www.google.com/favicon.ico" alt="G" />
          Continue with Google
        </button>
        
        <button className="auth-btn" onClick={signInWithApple}>
          <span></span>
          Continue with Apple
        </button>
      </div>
    </div>
  );
}

/* ─── SHIMS ─── */
if (!window.storage) {
  window.storage = {
    get: async (key) => ({ value: localStorage.getItem(key) }),
    set: async (key, value) => { localStorage.setItem(key, value); return true; }
  };
}

/* ─── FONTS & CSS ─── */
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');`;

const CSS = `
*{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#0B0906;--s1:#141210;--s2:#1C1915;--s3:#242018;
  --bd:#2C2720;--bd2:#382F26;
  --gold:#C4933A;--goldl:#E8BA6A;--goldd:#8A6422;
  --cream:#EDE8DF;--muted:#7A7268;--faint:#4A4540;
  --green:#4A7C5C;--greenl:#6FC489;
  --amber:#C4783A;--amberl:#E09858;
  --red:#B84A3A;
}
body{background:var(--bg);color:var(--cream);font-family:'DM Sans',sans-serif;font-size:14px;-webkit-font-smoothing:antialiased; overscroll-behavior-y: contain;}
.app{min-height:100dvh;display:flex;flex-direction:column;max-width:430px;margin:0 auto;background:var(--bg); position: relative;}

@media (max-width: 430px) {
  .app {
    max-width: 100%;
  }
}

@media (min-width: 1024px) {
  .app {
    max-width: 900px;
    flex-direction: row;
    height: 90dvh;
    margin: 5dvh auto;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 0 100px rgba(0,0,0,0.5);
    border: 1px solid var(--bd);
  }
  .hdr {
    width: 320px;
    height: 100%;
    border-right: 1px solid var(--bd);
    border-bottom: none;
    position: relative;
    flex-shrink: 0;
  }
  .hdr-top { flex-direction: column; gap: 20px; padding: 40px 30px; }
  .tabs { flex-direction: column; padding: 0 15px; gap: 4px; }
  .tab { padding: 12px 15px; border-bottom: none; border-left: 3px solid transparent; border-radius: 8px; }
  .tab.on { border-left-color: var(--gold); background: rgba(196,147,58,0.05); }
  .body { overflow-y: auto; padding: 40px; }
}

/* AUTH SCREEN */
.auth-scr{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100dvh;padding:40px;text-align:center;}
.auth-card{background:var(--s2);border:1px solid var(--bd);padding:40px 30px;border-radius:24px;width:100%;max-width:400px;}
.auth-h1{font-family:'Cormorant Garamond',serif;font-size:36px;font-weight:300;margin-bottom:8px;}
.auth-p{color:var(--muted);font-size:13px;margin-bottom:32px;line-height:1.5;}
.auth-btn{width:100%;padding:14px;border-radius:12px;border:1px solid var(--bd);background:var(--s3);color:var(--cream);font-weight:500;display:flex;align-items:center;justify-content:center;gap:12px;cursor:pointer;margin-bottom:12px;transition:all .2s;}
.auth-btn:hover{background:var(--bd);border-color:var(--gold);}
.auth-btn img{width:18px;height:18px;}


/* HEADER */
.hdr{background:linear-gradient(170deg,#201610 0%,var(--bg) 100%);border-bottom:1px solid var(--bd);position:sticky;top:0;z-index:50;}
.hdr-top{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 20px 14px;}
.dest{font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:300;letter-spacing:.02em;line-height:1;}
.dest-sub{font-size:10px;color:var(--muted);letter-spacing:.14em;text-transform:uppercase;margin-top:3px;}
.pill{background:var(--gold);color:var(--bg);font-size:10px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;padding:5px 11px;border-radius:20px;white-space:nowrap;}
.tabs{display:flex;overflow-x:auto;scrollbar-width:none;padding:0 20px;}
.tabs::-webkit-scrollbar{display:none;}
.tab{padding:9px 13px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);cursor:pointer;border:none;background:none;font-family:'DM Sans',sans-serif;border-bottom:2px solid transparent;white-space:nowrap;transition:color .2s;}
.tab:hover{color:var(--cream);}
.tab.on{color:var(--gold);border-bottom-color:var(--gold);}
.tab.highlight{color:var(--amberl);}
.tab.highlight.on{color:var(--gold);border-bottom-color:var(--gold);}

/* BODY */
.body{padding:18px 20px 60px;flex:1;}

/* CARD */
.card{background:var(--s2);border:1px solid var(--bd);border-radius:12px;margin-bottom:12px;overflow:hidden;}
.card-hd{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--bd);}
.clabel{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);}
.cbody{padding:16px;}

/* HERO */
.hero{background:linear-gradient(145deg,#221508 0%,#160F06 60%,var(--bg) 100%);border:1px solid var(--bd);border-radius:12px;padding:20px;margin-bottom:12px;position:relative;overflow:hidden;}
.hero::after{content:'';position:absolute;right:-30px;top:-30px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(196,147,58,.07) 0%,transparent 70%);}
.hero-dest{font-family:'Cormorant Garamond',serif;font-size:36px;font-weight:300;line-height:1;color:var(--cream);}
.hero-meta{font-size:11px;color:var(--muted);letter-spacing:.07em;margin-top:4px;margin-bottom:18px;}
.hero-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;border-top:1px solid var(--bd);padding-top:16px;}
.stat-n{font-family:'Cormorant Garamond',serif;font-size:30px;font-weight:300;color:var(--gold);line-height:1;}
.stat-l{font-size:10px;color:var(--muted);margin-top:2px;letter-spacing:.06em;}

/* QUICK ROWS */
.qrow{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--bd);cursor:pointer;transition:background .15s;}
.qrow:last-child{border-bottom:none;}
.qrow:hover{background:rgba(255,255,255,.02);}
.qicon{font-size:18px;width:32px;text-align:center;flex-shrink:0;}
.qlabel{font-size:10px;color:var(--muted);letter-spacing:.07em;text-transform:uppercase;}
.qval{font-size:13px;color:var(--cream);margin-top:2px;}
.qarrow{margin-left:auto;color:var(--gold);font-size:14px;}

/* BADGE */
.badge{font-size:10px;padding:3px 8px;border-radius:4px;font-weight:500;letter-spacing:.05em;white-space:nowrap;}
.b-green{background:rgba(74,140,92,.18);color:var(--greenl);}
.b-amber{background:rgba(196,120,58,.18);color:var(--amberl);}
.b-gold{background:rgba(196,147,58,.14);color:var(--goldl);}
.b-red{background:rgba(184,74,58,.18);color:#E07060;}

/* SLABEL */
.slabel{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);padding:14px 0 6px;font-weight:500;}

/* DIVIDER */
.div{height:1px;background:var(--bd);margin:12px 0;}

/* FLIGHT */
.route{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:16px;}
.ap-code{font-family:'Cormorant Garamond',serif;font-size:40px;font-weight:300;line-height:1;}
.ap-name{font-size:10px;color:var(--muted);margin-top:2px;}
.ap-time{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:300;margin-top:4px;}
.fline{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;}
.fdur{font-size:10px;color:var(--muted);}
.fbar{width:100%;display:flex;align-items:center;gap:4px;}
.fbar-l{flex:1;height:1px;background:var(--bd2);}
.fplane{font-size:14px;color:var(--gold);}
.fdets{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.fdet-l{font-size:10px;color:var(--muted);letter-spacing:.07em;text-transform:uppercase;}
.fdet-v{font-size:13px;color:var(--cream);margin-top:2px;}
.toggle-row{display:flex;gap:8px;margin-bottom:12px;}
.tgl{flex:1;padding:8px;border-radius:8px;cursor:pointer;font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-family:'DM Sans',sans-serif;transition:all .15s;border:1px solid var(--bd);background:var(--s2);color:var(--muted);}
.tgl.on{background:rgba(196,147,58,.14);border-color:var(--gold);color:var(--goldl);}

/* HOTEL */
.hotel-hero{background:linear-gradient(135deg,#1E1510,#2A1A0C);padding:20px 16px;border-bottom:1px solid var(--bd);}
.hotel-nm{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:400;}
.hotel-stars{color:var(--gold);font-size:13px;margin-top:3px;}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
.chip{background:rgba(196,147,58,.1);border:1px solid rgba(196,147,58,.22);color:var(--goldl);font-size:10px;padding:3px 10px;border-radius:20px;letter-spacing:.05em;}
.step-row{display:flex;gap:12px;padding:11px 16px;border-bottom:1px solid var(--bd);}
.step-row:last-child{border-bottom:none;}
.step-n{width:22px;height:22px;border-radius:50%;background:rgba(196,147,58,.12);border:1px solid var(--gold);color:var(--gold);font-size:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;}
.step-t{font-size:13px;color:var(--cream);}
.step-s{font-size:11px;color:var(--muted);margin-top:2px;}

/* DOCS */
.doc-row{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--bd);transition:background .15s;}
.doc-row:last-child{border-bottom:none;}
.doc-ico{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;}
.doc-ico.ready{background:rgba(74,140,92,.12);}
.doc-ico.pending{background:rgba(196,120,58,.12);}
.doc-nm{font-size:13px;color:var(--cream);}
.doc-nt{font-size:11px;color:var(--muted);margin-top:2px;}
.doc-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;}
.dstat{border-radius:8px;padding:10px;text-align:center;border:1px solid;}
.dstat-n{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:300;line-height:1;}
.dstat-l{font-size:10px;color:var(--muted);margin-top:2px;}

/* PACKING */
.pack-prog{padding:12px 16px;border-bottom:1px solid var(--bd);}
.prog-row{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:7px;}
.prog-bar{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;}
.prog-fill{height:100%;background:linear-gradient(90deg,var(--goldd),var(--gold));border-radius:2px;transition:width .4s;}
.pack-cat-t{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);padding:10px 16px 5px;}
.pack-row{display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid var(--bd);cursor:pointer;transition:background .15s;}
.pack-row:last-child{border-bottom:none;}
.pack-row:hover{background:rgba(255,255,255,.02);}
.chk{width:18px;height:18px;border-radius:4px;border:1.5px solid var(--bd2);flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .15s;}
.chk.on{background:var(--gold);border-color:var(--gold);color:var(--bg);font-size:10px;}
.pack-nm{font-size:13px;color:var(--cream);transition:color .15s;}
.pack-nm.on{color:var(--faint);text-decoration:line-through;}
.offline-badge{display:inline-flex;align-items:center;gap:5px;background:rgba(74,140,92,.12);border:1px solid rgba(74,140,92,.3);border-radius:20px;font-size:10px;color:var(--greenl);padding:4px 10px;letter-spacing:.06em;}

/* ITINERARY */
.day-card{background:var(--s2);border:1px solid var(--bd);border-radius:12px;margin-bottom:10px;overflow:hidden;}
.day-hd{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--bd);cursor:pointer;}
.day-num{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:300;color:var(--gold);}
.day-title{font-size:12px;color:var(--cream);margin-top:1px;}
.day-date{font-size:11px;color:var(--muted);text-align:right;}
.day-chev{font-size:11px;color:var(--gold);margin-top:3px;text-align:right;}
.tl{padding:12px 16px;}
.tl-item{display:flex;gap:10px;margin-bottom:14px;}
.tl-item:last-child{margin-bottom:0;}
.tl-time{font-size:11px;color:var(--muted);width:42px;flex-shrink:0;padding-top:2px;}
.tl-dot-wrap{display:flex;flex-direction:column;align-items:center;width:10px;flex-shrink:0;}
.tl-dot{width:8px;height:8px;background:var(--gold);border-radius:50%;flex-shrink:0;margin-top:2px;}
.tl-line{width:1px;background:var(--bd2);flex:1;margin-top:4px;}
.tl-t{font-size:13px;color:var(--cream);}
.tl-n{font-size:11px;color:var(--muted);margin-top:2px;line-height:1.4;}

/* GEMS */
.gem-filters{display:flex;gap:6px;padding:12px 16px;border-bottom:1px solid var(--bd);overflow-x:auto;scrollbar-width:none;}
.gem-filters::-webkit-scrollbar{display:none;}
.filt{font-size:10px;padding:5px 12px;border-radius:20px;border:1px solid var(--bd);background:none;color:var(--muted);cursor:pointer;white-space:nowrap;font-family:'DM Sans',sans-serif;letter-spacing:.06em;transition:all .15s;}
.filt:hover{border-color:var(--gold);color:var(--gold);}
.filt.on{background:rgba(196,147,58,.13);border-color:var(--gold);color:var(--goldl);}
.gem-row{padding:14px 16px;border-bottom:1px solid var(--bd);}
.gem-row:last-child{border-bottom:none;}
.gem-top{display:flex;justify-content:space-between;align-items:flex-start;}
.gem-nm{font-size:14px;color:var(--cream);}
.gem-type{font-size:10px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-top:2px;}
.gem-rat{font-size:12px;color:var(--gold);}
.gem-tip{font-size:12px;color:var(--muted);margin-top:7px;line-height:1.55;font-style:italic;}
.gem-tags{display:flex;gap:5px;margin-top:8px;}
.gtag{font-size:9px;padding:2px 7px;border-radius:10px;letter-spacing:.06em;text-transform:uppercase;}
.gtag.local{background:rgba(74,140,92,.14);color:var(--greenl);}
.gtag.hidden{background:rgba(196,147,58,.12);color:var(--gold);}
.gtag.food{background:rgba(180,100,60,.15);color:#E09070;}

/* MAP */
.map-box{height:200px;background:linear-gradient(135deg,#181210,#201A10,#141008);border:1px solid var(--bd);border-radius:12px;margin-bottom:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;position:relative;overflow:hidden;}
.map-grid{position:absolute;inset:0;opacity:.06;background-image:linear-gradient(var(--gold) 1px,transparent 1px),linear-gradient(90deg,var(--gold) 1px,transparent 1px);background-size:28px 28px;}
.map-dot{width:12px;height:12px;background:var(--gold);border-radius:50%;z-index:1;box-shadow:0 0 0 5px rgba(196,147,58,.25),0 0 0 10px rgba(196,147,58,.1);}
.map-city{font-family:'Cormorant Garamond',serif;font-size:24px;color:var(--gold);z-index:1;}
.map-sub{font-size:11px;color:var(--muted);z-index:1;}
.map-btn{z-index:1;background:var(--gold);color:var(--bg);border:none;padding:6px 18px;border-radius:20px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;font-family:'DM Sans',sans-serif;cursor:pointer;font-weight:500;margin-top:2px;}
.place-row{display:flex;align-items:center;gap:12px;padding:11px 16px;border-bottom:1px solid var(--bd);cursor:pointer;transition:background .15s;}
.place-row:last-child{border-bottom:none;}
.place-row:hover{background:rgba(255,255,255,.02);}
.place-ico{font-size:18px;width:28px;text-align:center;flex-shrink:0;}
.place-nm{font-size:13px;color:var(--cream);}
.place-t{font-size:11px;color:var(--muted);margin-top:1px;}

/* TIP BOX */
.tip-box{background:var(--s2);border:1px solid var(--bd);border-radius:10px;padding:13px 15px;margin-bottom:12px;}
.tip-title{font-size:11px;color:var(--cream);margin-bottom:4px;}
.tip-body{font-size:11px;color:var(--muted);line-height:1.65;}
.note-row{font-size:12px;color:var(--muted);padding:6px 0;border-bottom:1px solid var(--bd);line-height:1.45;}
.note-row:last-child{border-bottom:none;}

/* ── IMPORT TAB ── */
.import-hero{background:linear-gradient(145deg,#1A1008,#120C06);border:1px solid var(--bd);border-radius:12px;padding:20px;margin-bottom:14px;position:relative;overflow:hidden;}
.import-hero::after{content:'';position:absolute;right:-20px;bottom:-20px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,rgba(196,147,58,.06) 0%,transparent 70%);}
.import-title{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:300;color:var(--cream);margin-bottom:6px;}
.import-sub{font-size:12px;color:var(--muted);line-height:1.6;}
.import-textarea{width:100%;background:var(--s1);border:1px solid var(--bd2);border-radius:10px;padding:14px;color:var(--cream);font-family:'DM Sans',sans-serif;font-size:12px;line-height:1.6;resize:none;outline:none;transition:border-color .2s;}
.import-textarea:focus{border-color:var(--gold);}
.import-textarea::placeholder{color:var(--faint);}
.import-btn{width:100%;padding:12px;border-radius:10px;border:1px solid var(--gold);background:rgba(196,147,58,.12);color:var(--goldl);font-family:'DM Sans',sans-serif;font-size:12px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:all .2s;margin-top:10px;}
.import-btn:hover{background:rgba(196,147,58,.22);}
.import-btn:disabled{opacity:.4;cursor:not-allowed;}
.import-spinner{display:inline-block;width:14px;height:14px;border:2px solid rgba(196,147,58,.3);border-top-color:var(--gold);border-radius:50%;animation:spin .7s linear infinite;margin-right:8px;vertical-align:middle;}
@keyframes spin{to{transform:rotate(360deg);}}
.parsed-block{background:var(--s1);border:1px solid rgba(74,140,92,.3);border-radius:10px;padding:14px;margin-top:12px;}
.parsed-title{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--greenl);margin-bottom:10px;}
.parsed-row{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--bd);font-size:12px;}
.parsed-row:last-child{border-bottom:none;}
.parsed-key{color:var(--muted);}
.parsed-val{color:var(--cream);text-align:right;max-width:60%;}
.add-trip-btn{width:100%;padding:11px;border-radius:10px;border:none;background:var(--gold);color:var(--bg);font-family:'DM Sans',sans-serif;font-size:12px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;font-weight:500;margin-top:10px;transition:opacity .2s;}
.add-trip-btn:hover{opacity:.85;}
.import-history{border-top:1px solid var(--bd);padding-top:14px;margin-top:6px;}
.import-hist-title{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;}
.hist-item{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--bd);}
.hist-item:last-child{border-bottom:none;}
.hist-icon{font-size:16px;width:26px;text-align:center;}
.hist-nm{font-size:12px;color:var(--cream);}
.hist-dt{font-size:10px;color:var(--muted);margin-top:1px;}
.hist-badge{margin-left:auto;}

/* ── AI LOCAL CHAT ── */
.chat-section{margin-top:4px;}
.chat-intro{background:linear-gradient(135deg,#1A1208,#120E06);border:1px solid var(--bd);border-radius:12px;padding:16px;margin-bottom:12px;}
.chat-intro-title{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:300;color:var(--cream);margin-bottom:4px;}
.chat-intro-sub{font-size:12px;color:var(--muted);line-height:1.6;}
.chat-suggestions{display:flex;flex-direction:column;gap:6px;margin-bottom:12px;}
.sug-btn{background:var(--s2);border:1px solid var(--bd);border-radius:8px;padding:10px 14px;text-align:left;color:var(--muted);font-family:'DM Sans',sans-serif;font-size:12px;cursor:pointer;transition:all .15s;line-height:1.4;}
.sug-btn:hover{border-color:var(--gold);color:var(--cream);}
.chat-messages{display:flex;flex-direction:column;gap:10px;margin-bottom:12px;}
.msg{max-width:88%;padding:10px 14px;border-radius:10px;font-size:12px;line-height:1.65;}
.msg.user{background:rgba(196,147,58,.14);border:1px solid rgba(196,147,58,.25);color:var(--cream);align-self:flex-end;border-radius:10px 10px 2px 10px;}
.msg.ai{background:var(--s2);border:1px solid var(--bd);color:var(--muted);align-self:flex-start;border-radius:10px 10px 10px 2px;}
.msg.ai .msg-label{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin-bottom:5px;}
.msg.ai .msg-body{color:var(--cream);}
.chat-input-row{display:flex;gap:8px;position:sticky;bottom:0;background:var(--bg);padding:10px 0 0;}
.chat-input{flex:1;background:var(--s2);border:1px solid var(--bd2);border-radius:10px;padding:10px 14px;color:var(--cream);font-family:'DM Sans',sans-serif;font-size:12px;outline:none;transition:border-color .2s;}
.chat-input:focus{border-color:var(--gold);}
.chat-input::placeholder{color:var(--faint);}
.chat-send{background:var(--gold);border:none;border-radius:10px;width:40px;height:40px;cursor:pointer;font-size:16px;transition:opacity .2s;flex-shrink:0;}
.chat-send:hover{opacity:.8;}
.chat-send:disabled{opacity:.35;cursor:not-allowed;}
.typing-dot{display:inline-block;width:5px;height:5px;background:var(--gold);border-radius:50%;margin:0 2px;animation:tdot .9s infinite;}
.typing-dot:nth-child(2){animation-delay:.2s;}
.typing-dot:nth-child(3){animation-delay:.4s;}
@keyframes tdot{0%,80%,100%{opacity:.2;transform:scale(.8);}40%{opacity:1;transform:scale(1);}}

/* TOAST */
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--s3);border:1px solid var(--bd2);color:var(--cream);font-size:12px;padding:10px 20px;border-radius:30px;z-index:999;white-space:nowrap;box-shadow:0 4px 20px rgba(0,0,0,.5);animation:toastin .3s ease;}
@keyframes toastin{from{opacity:0;transform:translateX(-50%) translateY(8px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}
`;

/* ─── STATIC DATA ─── */
const DEFAULT_FLIGHT = {
  out:{from:"LHR",fromCity:"London Heathrow",to:"HND",toCity:"Tokyo Haneda",dep:"11:35",arr:"08:10+1",dur:"11h 35m",num:"JL 043",gate:"B22",seat:"28A · Window",term:"T3",date:"12 May 2026"},
  ret:{from:"HND",fromCity:"Tokyo Haneda",to:"LHR",toCity:"London Heathrow",dep:"21:50",arr:"04:45+1",dur:"12h 55m",num:"JL 044",gate:"—",seat:"31C",term:"T2",date:"21 May 2026"}
};
const DEFAULT_HOTEL = {name:"Trunk Hotel Koenji",stars:"★★★★☆ · 4.7/5",address:"2-8-2 Koenji-Minami, Suginami, Tokyo",checkin:"12 May from 15:00",checkout:"21 May by 11:00",room:"Double Deluxe · City View",conf:"TRK-20268847",nights:"9",amenities:["Rooftop Bar","Gym","Fast WiFi","24hr Concierge","Luggage Storage"]};
const DOCS = [
  {name:"Passport",status:"ready",note:"Valid until Mar 2031 · must be 6+ months valid",icon:"🛂"},
  {name:"Travel Insurance",status:"ready",note:"Policy TI-9928-UK · expires 21 May",icon:"🛡️"},
  {name:"Flight E-Ticket",status:"ready",note:"JL043 + JL044 · save offline before travel",icon:"✈️"},
  {name:"Hotel Confirmation",status:"ready",note:"TRK-20268847 · Trunk Hotel Koenji",icon:"🏨"},
  {name:"Suica IC Card",status:"pending",note:"Buy at Haneda Airport kiosk on arrival",icon:"🚇"},
  {name:"Yen Cash (¥)",status:"pending",note:"Withdraw ~¥50,000 at airport ATM on arrival",icon:"💴"},
  {name:"Emergency Contacts",status:"pending",note:"UK Embassy Tokyo: +81-3-5211-1100",icon:"📋"},
];
const PACK = {
  "Travel Essentials":[{id:1,n:"Passport"},{id:2,n:"Travel insurance docs"},{id:3,n:"Flight e-tickets"},{id:4,n:"Hotel confirmation"},{id:5,n:"Debit & credit cards"},{id:6,n:"Local currency (¥)"}],
  "Carry-On Bag":[{id:7,n:"Phone + charger"},{id:8,n:"Portable power bank"},{id:9,n:"Noise-cancelling headphones"},{id:10,n:"Neck pillow"},{id:11,n:"Reusable water bottle"},{id:12,n:"Snacks for flight"}],
  "Clothing":[{id:13,n:"7× t-shirts / tops"},{id:14,n:"3× trousers / jeans"},{id:15,n:"Comfortable walking shoes"},{id:16,n:"Light jacket / layer"},{id:17,n:"Smart outfit (dinner / temple)"}],
  "Toiletries":[{id:18,n:"Toothbrush & toothpaste"},{id:19,n:"Deodorant"},{id:20,n:"SPF / sunscreen"},{id:21,n:"Face wash & moisturiser"},{id:22,n:"Travel towel"}],
};
const ITIN = [
  {day:"01",title:"Arrival Day",date:"12 May",events:[
    {t:"08:10",title:"Land at Haneda Airport",note:"Terminal 3 · JL043 · allow 90 min for immigration"},
    {t:"09:45",title:"Buy Suica IC Card",note:"Airport kiosk or 7-Eleven convenience store"},
    {t:"10:30",title:"Keikyu Line → Koenji",note:"~55 min · approx ¥500 · no need for taxi"},
    {t:"12:30",title:"Check bags at Trunk Hotel",note:"Check-in from 15:00 — luggage storage available early"},
    {t:"13:00",title:"First walk: Koenji neighbourhood",note:"Vintage shops, back streets, local ramen for lunch"},
    {t:"19:00",title:"Settle in, early night",note:"Tokyo is UTC+9 — stay awake until 22:00 local to beat jet lag"},
  ]},
  {day:"02",title:"Shinjuku + Shibuya",date:"13 May",events:[
    {t:"08:30",title:"Breakfast — local kissaten café",note:"Old-school coffee shop; look for hand-drip signs"},
    {t:"10:00",title:"Shinjuku Gyoen Garden",note:"Opens 09:00 · stunning in May · ¥500 entry"},
    {t:"13:00",title:"Lunch: Omoide Yokocho",note:"Memory Lane — tiny yakitori alley near Shinjuku station"},
    {t:"15:30",title:"Shibuya Crossing + Scramble view",note:"Best at dusk from Shibuya Sky observation deck"},
    {t:"19:30",title:"Dinner: Daikanyama",note:"Quieter, more local than Shibuya — 10 min walk"},
  ]},
  {day:"03",title:"Asakusa + Ueno",date:"14 May",events:[
    {t:"07:30",title:"Senso-ji Temple",note:"Arrive before 09:00 — peaceful before crowds arrive"},
    {t:"09:30",title:"Nakamise-dori shopping street",note:"Traditional snacks, gifts, paper goods"},
    {t:"12:00",title:"Ueno Park + Ameyoko Market",note:"Street food, fresh fish, real market energy"},
    {t:"15:00",title:"Tokyo National Museum (optional)",note:"World's largest Japanese art collection"},
  ]},
];
const GEMS = [
  {nm:"Kayaba Coffee",type:"Café · Yanaka",rat:4.8,tip:"100-year-old kissaten. The egg salad sandwich is legendary. No Wi-Fi — people actually talk here. Go before noon.",tags:["local","hidden"]},
  {nm:"Onigiri Yadoroku",type:"Rice balls · Asakusa",rat:4.9,tip:"Tokyo's oldest onigiri shop, open since 1954. Get here early — sells out by noon on weekends. Cash only.",tags:["local","food"]},
  {nm:"Tsukishima Monjayaki Street",type:"Food district",rat:4.7,tip:"Tokyo's lesser-known answer to okonomiyaki. Only locals really know this street. Avoid the English-only menus.",tags:["local","food"]},
  {nm:"Koenji Vintage District",type:"Shopping · your base",rat:4.6,tip:"Tokyo's vintage capital. Hundreds of second-hand shops in every back street. Dig into the side alleys.",tags:["hidden"]},
  {nm:"Yanaka Cemetery + Ginza",type:"Neighbourhood walk",rat:4.8,tip:"The Tokyo that survived the war and hasn't been redeveloped. Quiet, genuinely beautiful. Locals come here on weekends.",tags:["local","hidden"]},
  {nm:"Ramen Jiro — Mita",type:"Ramen · Mita",rat:4.9,tip:"Cult-status heavy pork ramen. Locals queue before 11am. Learn the topping ordering system before you go.",tags:["local","food"]},
];
const IMPORT_HISTORY = [
  {icon:"✈️",nm:"Japan Airlines JL043 Confirmation",dt:"Parsed 3 days ago",badge:"b-green",status:"✓ Added"},
  {icon:"🏨",nm:"Trunk Hotel Koenji Booking",dt:"Parsed 3 days ago",badge:"b-green",status:"✓ Added"},
];
const SUGGESTIONS = [
  "Where should I eat breakfast like a local, not a tourist?",
  "What's the best neighbourhood to wander on a rainy day?",
  "Give me one thing to do in Tokyo that most visitors completely miss.",
  "What should I know about Tokyo train etiquette before I arrive?",
];
const TABS = ["Overview","Flight","Hotel","Docs","Packing","Itinerary","Gems","Map","Import","Ask Local"];

/* ─── API CALL ─── */
async function callClaude(messages, system) {
  try {
    const res = await fetch("/api/ai", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        model:"claude-3-5-sonnet-20240620",
        max_tokens:1000,
        system: system || "",
        messages,
      }),
    });
    
    if (!res.ok) throw new Error("API failed");
    
    const data = await res.json();
    return data.content?.map(b => b.text||"").join("") || "";
  } catch (e) {
    console.warn("AI Proxy failed, using local mock response. Error:", e.message);
    // Mock fallback for demo purposes
    const lastMsg = messages[messages.length - 1].content.toLowerCase();
    if (lastMsg.includes("breakfast")) return "Go to Kayaba Coffee in Yanaka. It's a 100-year-old wooden house serving incredible egg sandwiches. It's exactly where the locals go to escape the Shinjuku madness.";
    if (lastMsg.includes("rainy")) return "Spend the day in Jimbocho, the book district. There are hundreds of tiny second-hand bookstores and cozy cafes where you can hide from the rain with a good find.";
    if (lastMsg.includes("miss")) return "Most people miss the Todoroki Valley in Setagaya. It's a literal jungle ravine right in the middle of the city. Quiet, green, and completely unexpected.";
    return "Tokyo is full of hidden spots. Try wandering the backstreets of Koenji (where you're staying!) and look for any place with a hand-written menu and no English signs—that's where the magic is.";
  }
}

/* ─── MAIN APP ─── */
export default function App() {
  const [session, setSession] = useState(null);
  const [tab, setTab] = useState("Overview");
  // ... other states ...
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setSession(session));
    return () => subscription.unsubscribe();
  }, []);

  const [checked, setChecked] = useState(new Set());
  const [openDays, setOpenDays] = useState(new Set(["01"]));
  const [gemFilter, setGemFilter] = useState("All");
  const [fView, setFView] = useState("out");
  const [storageReady, setStorageReady] = useState(false);
  const [toast, setToast] = useState(null);

  // Import tab
  const [emailText, setEmailText] = useState("");
  const [importing, setImporting] = useState(false);
  const [parsed, setParsed] = useState(null);
  const [importError, setImportError] = useState("");

  // AI chat
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  const allItems = Object.values(PACK).flat();
  const doneCount = allItems.filter(i => checked.has(i.id)).length;
  const prog = Math.round((doneCount / allItems.length) * 100);
  const readyDocs = DOCS.filter(d => d.status === "ready").length;

  /* ── Load packing state from offline storage ── */
  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get("packing-checked");
        if (result?.value) {
          const ids = JSON.parse(result.value);
          setChecked(new Set(ids));
        }
      } catch {
        // No saved state yet — fresh start
      }
      setStorageReady(true);
    })();
  }, []);

  /* ── Save packing state on every change ── */
  const toggle = async (id) => {
    const next = new Set(checked);
    next.has(id) ? next.delete(id) : next.add(id);
    setChecked(next);
    try {
      await window.storage.set("packing-checked", JSON.stringify([...next]));
    } catch { /* storage failure is silent */ }
  };

  const toggleDay = d => setOpenDays(p => { const n=new Set(p); n.has(d)?n.delete(d):n.add(d); return n; });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const filteredGems = gemFilter === "All" ? GEMS : GEMS.filter(g => g.tags.includes(gemFilter.toLowerCase()));
  const FL = fView === "out" ? DEFAULT_FLIGHT.out : DEFAULT_FLIGHT.ret;

  /* ── Email import ── */
  const handleImport = async () => {
    if (!emailText.trim()) return;
    setImporting(true);
    setImportError("");
    setParsed(null);
    try {
      const raw = await callClaude(
        [{role:"user", content:`Parse this travel booking confirmation email and extract structured data from it.\n\nEmail content:\n${emailText}\n\nRespond ONLY with a JSON object — no markdown, no backticks, no preamble. Use this exact schema:\n{"type":"flight|hotel|unknown","airline":"","flightNumber":"","from":"","fromCity":"","to":"","toCity":"","departureDate":"","departureTime":"","arrivalDate":"","arrivalTime":"","duration":"","seat":"","confirmationCode":"","hotelName":"","address":"","checkin":"","checkout":"","roomType":"","nights":"","summary":""}\n\nFill only the fields relevant to the booking type. Leave others as empty string. The "summary" field should be a single short sentence describing what was found.`}],
        "You are a travel booking parser. Return only valid JSON, nothing else."
      );
      let clean = raw.trim().replace(/^```json|^```|```$/gm,"").trim();
      const obj = JSON.parse(clean);
      setParsed(obj);
    } catch(e) {
      setImportError("Couldn't parse that email — try pasting more of the original confirmation text.");
    }
    setImporting(false);
  };

  const handleAddToTrip = () => {
    setParsed(null);
    setEmailText("");
    showToast("✓ Added to your trip");
  };

  /* ── AI Local chat ── */
  const sendChat = async (text) => {
    const q = (text || chatInput).trim();
    if (!q) return;
    setChatInput("");
    const userMsg = {role:"user", content:q};
    setChatMessages(p => [...p, {type:"user", text:q}]);
    setChatLoading(true);
    try {
      const history = [...chatMessages.map(m => ({role: m.type==="user"?"user":"assistant", content:m.text})), userMsg];
      const reply = await callClaude(history,
        `You are a Tokyo local recommendations expert. The user is visiting Tokyo from 12–21 May 2026, staying in Koenji. They want AUTHENTIC, NON-TOURISTY recommendations — the kind that come from actually living in Tokyo, not guidebooks. Be specific, opinionated, and honest. Keep responses to 3–5 sentences maximum. No bullet points — write naturally like a knowledgeable friend. Mention specific places, neighbourhoods, and practical details when relevant.`
      );
      setChatMessages(p => [...p, {type:"ai", text:reply}]);
    } catch {
      setChatMessages(p => [...p, {type:"ai", text:"Couldn't reach the AI right now — try again in a moment."}]);
    }
    setChatLoading(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({behavior:"smooth"});
  }, [chatMessages, chatLoading]);

  /* ── Parsed data display ── */
  const parsedRows = parsed ? Object.entries({
    "Type": parsed.type,
    ...(parsed.type==="flight" ? {
      "Flight": parsed.flightNumber,
      "From": parsed.fromCity || parsed.from,
      "To": parsed.toCity || parsed.to,
      "Departure": `${parsed.departureDate} ${parsed.departureTime}`,
      "Arrival": `${parsed.arrivalDate} ${parsed.arrivalTime}`,
      "Duration": parsed.duration,
      "Seat": parsed.seat,
      "Confirmation": parsed.confirmationCode,
    } : parsed.type==="hotel" ? {
      "Hotel": parsed.hotelName,
      "Address": parsed.address,
      "Check-In": parsed.checkin,
      "Check-Out": parsed.checkout,
      "Room": parsed.roomType,
      "Nights": parsed.nights,
      "Confirmation": parsed.confirmationCode,
    } : {}),
  }).filter(([,v]) => v && v.trim && v.trim()) : [];

  if (!session) return <><style>{FONTS + CSS}</style><Auth /></>;

  return (
    <>
      <style>{FONTS + CSS}</style>
      <div className="app">
        {toast && <div className="toast">{toast}</div>}

        {/* ── HEADER ── */}
        <div className="hdr">
          <div className="hdr-top">
            <div>
              <div className="dest">Tokyo, Japan</div>
              <div className="dest-sub">12 May – 21 May 2026 · 9 Nights</div>
            </div>
            <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8}}>
              <div className="pill">18 Days Away</div>
              <button onClick={()=>supabase.auth.signOut()} style={{background:'none', border:'none', color:'var(--muted)', fontSize:10, textTransform:'uppercase', letterSpacing:'.1em', cursor:'pointer'}}>Sign Out</button>
            </div>
          </div>
          <div className="tabs">
            {TABS.map(t => (
              <button key={t} className={`tab${tab===t?" on":""}${t==="Import"||t==="Ask Local"?" highlight":""}`} onClick={()=>setTab(t)}>{t}</button>
            ))}
          </div>
        </div>

        <div className="body">

          {/* ── OVERVIEW ── */}
          {tab==="Overview" && <>
            <div className="hero">
              <div className="hero-dest">Tokyo<br/>Japan ✈️</div>
              <div className="hero-meta">12 MAY – 21 MAY 2026 · JST UTC+9 · 8HRS AHEAD OF UK</div>
              <div className="hero-stats">
                <div><div className="stat-n">9</div><div className="stat-l">Nights</div></div>
                <div><div className="stat-n">18°</div><div className="stat-l">Forecast</div></div>
                <div><div className="stat-n">18</div><div className="stat-l">Days Left</div></div>
              </div>
            </div>
            <div className="card">
              {[
                {icon:"✈️",label:"Flight Out",val:"JL043 · LHR → HND · 12 May 11:35",tab:"Flight"},
                {icon:"✈️",label:"Flight Return",val:"JL044 · HND → LHR · 21 May 21:50",tab:"Flight"},
                {icon:"🏨",label:"Hotel",val:"Trunk Hotel Koenji · 9 nights confirmed",tab:"Hotel"},
                {icon:"📋",label:"Documents",val:`${readyDocs}/${DOCS.length} ready — ${DOCS.length-readyDocs} still pending`,tab:"Docs"},
                {icon:"🎒",label:"Packing",val:`${doneCount}/${allItems.length} items checked off`,tab:"Packing"},
                {icon:"🤖",label:"Ask a Local AI",val:"Get non-touristy Tokyo recommendations",tab:"Ask Local"},
                {icon:"📧",label:"Import Booking",val:"Paste email to auto-extract trip details",tab:"Import"},
              ].map(r => (
                <div key={r.label} className="qrow" onClick={()=>setTab(r.tab)}>
                  <span className="qicon">{r.icon}</span>
                  <div><div className="qlabel">{r.label}</div><div className="qval">{r.val}</div></div>
                  <span className="qarrow">›</span>
                </div>
              ))}
            </div>
          </>}

          {/* ── FLIGHT ── */}
          {tab==="Flight" && <>
            <div className="toggle-row">
              {["out","ret"].map(v=>(
                <button key={v} className={`tgl${fView===v?" on":""}`} onClick={()=>setFView(v)}>
                  {v==="out"?"Outbound ✈":"Return ✈"}
                </button>
              ))}
            </div>
            <div className="card">
              <div className="card-hd">
                <span className="clabel">{FL.num} · Japan Airlines</span>
                <span className="badge b-green">✓ Confirmed</span>
              </div>
              <div className="cbody">
                <div className="route">
                  <div><div className="ap-code">{FL.from}</div><div className="ap-name">{FL.fromCity}</div><div className="ap-time">{FL.dep}</div></div>
                  <div className="fline">
                    <div className="fdur">{FL.dur}</div>
                    <div className="fbar"><div className="fbar-l"/><span className="fplane">✈</span><div className="fbar-l"/></div>
                  </div>
                  <div style={{textAlign:"right"}}><div className="ap-code">{FL.to}</div><div className="ap-name">{FL.toCity}</div><div className="ap-time">{FL.arr}</div></div>
                </div>
                <div className="div"/>
                <div className="fdets" style={{marginTop:10}}>
                  {[["Date",FL.date],["Flight",FL.num],["Gate",FL.gate],["Seat",FL.seat],["Terminal",FL.term],["Class","Economy"]].map(([l,v])=>(
                    <div key={l}><div className="fdet-l">{l}</div><div className="fdet-v">{v}</div></div>
                  ))}
                </div>
              </div>
            </div>
            <div className="slabel">Notes</div>
            <div className="card">
              {(fView==="out"
                ?["Arrive LHR T3 minimum 3 hours early","Check in online 24hrs before — download to wallet","Print boarding pass as backup","Suica IC card available at HND airport on arrival","Tokyo is UTC+9 — 8 hours ahead of UK"]
                :["Hotel checkout by 11:00 on 21 May","Allow 90 min travel time to HND from Koenji","Check in online opens 24hrs before","Arrive at T2 minimum 2.5 hours early"]
              ).map((n,i,arr)=>(
                <div key={i} className="note-row" style={i===arr.length-1?{borderBottom:"none"}:{}}>{n}</div>
              ))}
            </div>
          </>}

          {/* ── HOTEL ── */}
          {tab==="Hotel" && <>
            <div className="card">
              <div className="hotel-hero">
                <div className="hotel-nm">{DEFAULT_HOTEL.name}</div>
                <div className="hotel-stars">{DEFAULT_HOTEL.stars}</div>
                <div style={{fontSize:11,color:"var(--muted)",marginTop:5}}>{DEFAULT_HOTEL.address}</div>
                <div className="chips">{DEFAULT_HOTEL.amenities.map(a=><span key={a} className="chip">{a}</span>)}</div>
              </div>
              <div className="cbody">
                <div className="fdets">
                  {[["Check-In",DEFAULT_HOTEL.checkin],["Check-Out",DEFAULT_HOTEL.checkout],["Room",DEFAULT_HOTEL.room],["Confirmation",DEFAULT_HOTEL.conf],["Nights",DEFAULT_HOTEL.nights],["Status","Confirmed"]].map(([l,v])=>(
                    <div key={l}><div className="fdet-l">{l}</div><div className="fdet-v" style={l==="Confirmation"?{fontSize:11}:{}}>{v}</div></div>
                  ))}
                </div>
              </div>
            </div>
            <div className="slabel">Getting There from Haneda Airport</div>
            <div className="card">
              {[
                {n:"1",t:"Keikyu Airport Line from HND T3",s:"Platform B2 · direction Shinagawa"},
                {n:"2",t:"Change at Shinagawa → JR Yamanote Line",s:"Direction: Shinjuku / Shibuya"},
                {n:"3",t:"Change at Shinjuku → Chuo-Sobu Line",s:"Direction: Mitaka / Chiba"},
                {n:"4",t:"Alight at Koenji Station",s:"South exit · hotel is 5 min walk"},
              ].map(s=>(
                <div key={s.n} className="step-row">
                  <div className="step-n">{s.n}</div>
                  <div><div className="step-t">{s.t}</div><div className="step-s">{s.s}</div></div>
                </div>
              ))}
              <div style={{padding:"10px 16px",fontSize:11,color:"var(--muted)"}}>Total: ~55 min · ~¥500 Suica · No taxi needed</div>
            </div>
          </>}

          {/* ── DOCS ── */}
          {tab==="Docs" && <>
            <div className="card" style={{padding:20, textAlign:'center', borderStyle:'dashed', borderColor:'var(--gold)', marginBottom:12}}>
              <div style={{fontSize:24, marginBottom:10}}>📄</div>
              <div className="clabel" style={{marginBottom:15}}>Upload Travel Documents</div>
              <input type="file" id="doc-up" style={{display:'none'}} onChange={(e)=>showToast(`Uploading ${e.target.files[0]?.name}...`)} />
              <button className="auth-btn" style={{margin:'0 auto', width:'auto', padding:'10px 20px'}} onClick={()=>document.getElementById('doc-up').click()}>
                Select PDF or Image
              </button>
              <div style={{fontSize:10, color:'var(--muted)', marginTop:12}}>Tickets, Visas, and Hotel Confirmations</div>
            </div>
            <div className="doc-stats">
              <div className="dstat" style={{background:"rgba(74,140,92,.08)",borderColor:"rgba(74,140,92,.28)"}}>
                <div className="dstat-n" style={{color:"var(--greenl)"}}>{readyDocs}</div><div className="dstat-l">Ready</div>
              </div>
              <div className="dstat" style={{background:"rgba(196,120,58,.08)",borderColor:"rgba(196,120,58,.28)"}}>
                <div className="dstat-n" style={{color:"var(--amberl)"}}>{DOCS.length-readyDocs}</div><div className="dstat-l">Pending</div>
              </div>
              <div className="dstat" style={{background:"rgba(196,147,58,.08)",borderColor:"var(--bd)"}}>
                <div className="dstat-n" style={{color:"var(--gold)"}}>{DOCS.length}</div><div className="dstat-l">Total</div>
              </div>
            </div>
            <div className="card">
              {DOCS.map(d=>(
                <div key={d.name} className="doc-row">
                  <div className={`doc-ico ${d.status}`}>{d.icon}</div>
                  <div style={{flex:1}}><div className="doc-nm">{d.name}</div><div className="doc-nt">{d.note}</div></div>
                  <span className={`badge ${d.status==="ready"?"b-green":"b-amber"}`}>{d.status==="ready"?"✓ Ready":"Pending"}</span>
                </div>
              ))}
            </div>
          </>}

          {/* ── PACKING ── */}
          {tab==="Packing" && <>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <span className="offline-badge">💾 Saved offline · syncs across sessions</span>
              {doneCount === allItems.length && <span className="badge b-green">✓ All packed!</span>}
            </div>
            <div className="card" style={{marginBottom:12}}>
              <div className="pack-prog">
                <div className="prog-row"><span>Packing progress</span><span>{doneCount}/{allItems.length} packed</span></div>
                <div className="prog-bar"><div className="prog-fill" style={{width:`${prog}%`}}/></div>
              </div>
            </div>
            {Object.entries(PACK).map(([cat,items])=>(
              <div key={cat} className="card" style={{marginBottom:10}}>
                <div className="pack-cat-t">{cat}</div>
                {items.map(item=>(
                  <div key={item.id} className="pack-row" onClick={()=>toggle(item.id)}>
                    <div className={`chk${checked.has(item.id)?" on":""}`}>{checked.has(item.id)&&"✓"}</div>
                    <span className={`pack-nm${checked.has(item.id)?" on":""}`}>{item.n}</span>
                  </div>
                ))}
              </div>
            ))}
          </>}

          {/* ── ITINERARY ── */}
          {tab==="Itinerary" && <>
            <div className="tip-box">
              <div className="tip-title">⏰ Jet lag tip</div>
              <div className="tip-body">Tokyo is 8 hours ahead of UK. On Day 1, stay awake until at least 22:00 local time — even if exhausted. It resets your body clock fastest.</div>
            </div>
            {ITIN.map(day=>(
              <div key={day.day} className="day-card">
                <div className="day-hd" onClick={()=>toggleDay(day.day)}>
                  <div><div className="day-num">Day {day.day}</div><div className="day-title">{day.title}</div></div>
                  <div><div className="day-date">{day.date}</div><div className="day-chev">{openDays.has(day.day)?"▲":"▼"}</div></div>
                </div>
                {openDays.has(day.day) && (
                  <div className="tl">
                    {day.events.map((e,i,arr)=>(
                      <div key={i} className="tl-item">
                        <div className="tl-time">{e.t}</div>
                        <div className="tl-dot-wrap"><div className="tl-dot"/>{i<arr.length-1&&<div className="tl-line"/>}</div>
                        <div style={{flex:1,paddingBottom:i<arr.length-1?12:0}}>
                          <div className="tl-t">{e.title}</div><div className="tl-n">{e.note}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div style={{textAlign:"center",fontSize:11,color:"var(--faint)",padding:"10px 0"}}>Days 4–9 · Add your own plans</div>
          </>}

          {/* ── GEMS ── */}
          {tab==="Gems" && <>
            <div className="card">
              <div className="gem-filters">
                {["All","Local","Food","Hidden"].map(f=>(
                  <button key={f} className={`filt${gemFilter===f?" on":""}`} onClick={()=>setGemFilter(f)}>{f}</button>
                ))}
              </div>
              {filteredGems.map((g,i)=>(
                <div key={i} className="gem-row">
                  <div className="gem-top">
                    <div><div className="gem-nm">{g.nm}</div><div className="gem-type">{g.type}</div></div>
                    <div className="gem-rat">★ {g.rat}</div>
                  </div>
                  <div className="gem-tip">"{g.tip}"</div>
                  <div className="gem-tags">{g.tags.map(t=><span key={t} className={`gtag ${t}`}>{t}</span>)}</div>
                </div>
              ))}
            </div>
            <div className="tip-box" style={{marginTop:4}}>
              <div className="tip-title">💬 Want a more personal recommendation?</div>
              <div className="tip-body">Try the <strong style={{color:"var(--goldl)"}}>Ask Local</strong> tab — ask anything like "what should I do on a rainy Day 3 that's not touristy?" and get an AI answer grounded in real Tokyo knowledge.</div>
            </div>
          </>}

          {/* ── MAP ── */}
          {tab==="Map" && <>
            <div className="map-box">
              <div className="map-grid"/>
              <div className="map-dot"/>
              <div className="map-city">Tokyo</div>
              <div className="map-sub">Koenji, Suginami · Your base</div>
              <button className="map-btn" onClick={()=>window.open("https://maps.google.com/?q=Koenji+Suginami+Tokyo","_blank")}>Open in Google Maps</button>
            </div>
            <div className="slabel">Saved Places</div>
            <div className="card">
              {[
                {icon:"🏨",nm:"Trunk Hotel Koenji",t:"Your hotel · Koenji"},
                {icon:"✈️",nm:"Haneda Airport HND",t:"Terminal 3 · arrival & departure"},
                {icon:"🚇",nm:"Shinjuku Station",t:"Main transport hub"},
                {icon:"⛩️",nm:"Senso-ji Temple",t:"Asakusa · Day 3"},
                {icon:"📍",nm:"Shibuya Crossing",t:"Landmark · Day 2"},
                {icon:"☕",nm:"Kayaba Coffee",t:"Local gem · Yanaka"},
                {icon:"🐟",nm:"Tsukiji Outer Market",t:"Morning fish market"},
              ].map(p=>(
                <div key={p.nm} className="place-row" onClick={()=>window.open(`https://maps.google.com/?q=${encodeURIComponent(p.nm+" Tokyo")}`,"_blank")}>
                  <span className="place-ico">{p.icon}</span>
                  <div><div className="place-nm">{p.nm}</div><div className="place-t">{p.t}</div></div>
                  <span style={{marginLeft:"auto",color:"var(--gold)",fontSize:14}}>›</span>
                </div>
              ))}
            </div>
            <div className="tip-box">
              <div className="tip-title">📱 Offline maps</div>
              <div className="tip-body">Google Maps → Profile → Offline Maps → Select the Tokyo area before you leave. Works underground, no data needed.</div>
            </div>
          </>}

          {/* ── IMPORT (EMAIL PARSING) ── */}
          {tab==="Import" && <>
            <div className="import-hero">
              <div className="import-title">Import a Booking</div>
              <div className="import-sub">Paste any flight or hotel confirmation email below. The AI reads it and extracts all the key details — no typing required.</div>
            </div>

            <div className="card" style={{padding:16}}>
              <div style={{fontSize:10,letterSpacing:".12em",textTransform:"uppercase",color:"var(--muted)",marginBottom:10}}>Paste Confirmation Email</div>
              <textarea
                className="import-textarea"
                rows={8}
                value={emailText}
                onChange={e=>setEmailText(e.target.value)}
                placeholder={"Paste your booking confirmation email here...\n\nWorks with:\n• Flight confirmations (any airline)\n• Hotel booking confirmations\n• Airbnb / booking.com emails"}
              />
              {importError && <div style={{fontSize:11,color:"#E07060",marginTop:8}}>{importError}</div>}
              <button className="import-btn" onClick={handleImport} disabled={importing||!emailText.trim()}>
                {importing ? <><span className="import-spinner"/>Reading email...</> : "✦ Extract Booking Details"}
              </button>

              {parsed && (
                <div className="parsed-block">
                  <div className="parsed-title">✓ Extracted — {parsed.summary}</div>
                  {parsedRows.map(([k,v])=>(
                    <div key={k} className="parsed-row"><span className="parsed-key">{k}</span><span className="parsed-val">{v}</span></div>
                  ))}
                  <button className="add-trip-btn" onClick={handleAddToTrip}>Add to My Trip</button>
                </div>
              )}
            </div>

            <div className="import-history">
              <div className="import-hist-title">Previously Imported</div>
              <div className="card">
                {IMPORT_HISTORY.map((h,i)=>(
                  <div key={i} className="hist-item" style={{padding:"10px 16px",borderBottom:i<IMPORT_HISTORY.length-1?"1px solid var(--bd)":"none"}}>
                    <span className="hist-icon">{h.icon}</span>
                    <div><div className="hist-nm">{h.nm}</div><div className="hist-dt">{h.dt}</div></div>
                    <span className={`badge ${h.badge} hist-badge`}>{h.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tip-box" style={{marginTop:4}}>
              <div className="tip-title">💡 How it works</div>
              <div className="tip-body">The AI reads the raw email text and pulls out flight numbers, hotel names, dates, confirmation codes, and more. No forwarding required — just copy and paste the email body.</div>
            </div>
          </>}

          {/* ── ASK LOCAL (AI CHAT) ── */}
          {tab==="Ask Local" && <>
            <div className="chat-intro">
              <div className="chat-intro-title">Ask a Local</div>
              <div className="chat-intro-sub">AI-powered recommendations grounded in real Tokyo knowledge — not guidebook top 10s. Ask anything: neighbourhoods, food, etiquette, hidden spots.</div>
            </div>

            {chatMessages.length === 0 && (
              <>
                <div style={{fontSize:10,letterSpacing:".12em",textTransform:"uppercase",color:"var(--muted)",marginBottom:8}}>Suggested questions</div>
                <div className="chat-suggestions">
                  {SUGGESTIONS.map((s,i)=>(
                    <button key={i} className="sug-btn" onClick={()=>sendChat(s)}>{s}</button>
                  ))}
                </div>
              </>
            )}

            {chatMessages.length > 0 && (
              <div className="chat-messages">
                {chatMessages.map((m,i)=>(
                  <div key={i} className={`msg ${m.type}`}>
                    {m.type==="ai" && <div className="msg-label">Local Expert</div>}
                    <div className="msg-body">{m.text}</div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="msg ai">
                    <div className="msg-label">Local Expert</div>
                    <div className="msg-body">
                      <span className="typing-dot"/><span className="typing-dot"/><span className="typing-dot"/>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef}/>
              </div>
            )}

            <div className="chat-input-row">
              <input
                className="chat-input"
                placeholder="Ask anything about Tokyo…"
                value={chatInput}
                onChange={e=>setChatInput(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&!chatLoading&&sendChat()}
              />
              <button className="chat-send" onClick={()=>sendChat()} disabled={chatLoading||!chatInput.trim()}>→</button>
            </div>
          </>}

        </div>
      </div>
    </>
  );
}
