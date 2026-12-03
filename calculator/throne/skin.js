// skin.js: every pop-up on an island wears that island's own look, not just its colour (Thea, 3 Dec 2026: "make the pop
// ups feel more like in game and connected with the actual branding of the islands (not just colors but the look
// itself)"). Winnow's spec, round 2: one material per island for the panels, one plate style for the small kicker
// labels, one pressed game button. Applies to the room plaque and person card (#card), the walk bubble (#wkb), the
// pill (#wk) and the timeline sheet (#wtl). Texture stays faint and away from reading text; every button and plate
// colour here was checked for 4.5:1 text contrast. The person card's "Their day" track is styled here too.
let done='';
export function skin(isle){if(done===isle)return;done=isle;
 document.body.classList.add('sk-'+isle);
 if(document.getElementById('sk-css'))return;
 const s=document.createElement('style');s.id='sk-css';s.textContent=CSS;document.head.appendChild(s);}

const P=':is(#card.paper,#wtl,#wkb)';                 // the panels
const K=':is(.rp-k,#card.paper .k,#wtl .tl-k,#wtl .tl-det .dk)';  // the kicker plates
const B=':is(.wk-do,.wk-go,#card.plq .rp-go:not(.quiet))';        // the primary buttons
// a fine engraved pattern for the bank's plate header (interlocking waves, like the edge of a banknote)
const GUIL="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='40' viewBox='0 0 120 40'%3E%3Cg fill='none' stroke='%23A8842F' stroke-opacity='.22' stroke-width='.8'%3E%3Cpath d='M0 20 Q15 2 30 20 T60 20 T90 20 T120 20'/%3E%3Cpath d='M0 20 Q15 38 30 20 T60 20 T90 20 T120 20'/%3E%3Cpath d='M0 14 Q15 -2 30 14 T60 14 T90 14 T120 14'/%3E%3Cpath d='M0 26 Q15 42 30 26 T60 26 T90 26 T120 26'/%3E%3C/g%3E%3C/svg%3E\")";
const rivet=(x,y)=>`radial-gradient(circle at ${x} ${y},#F6E3A6 0 2px,#A07C2C 2.6px,rgba(80,60,20,.25) 3.4px,transparent 4.2px)`;
// liquid glass (Thea, 3 Dec: "i want the bg of the pop ups to still have that tedxture but more liquid glass base", and
// "make the cream lighter, so much lighter"): a light see-through tint over a blurred, saturated view of the island,
// a white sheen from the top left and a bright rim; each island's texture still sits on top
const GL='linear-gradient(160deg,rgba(255,255,255,.62),rgba(255,255,255,.16) 32%,rgba(255,255,255,0) 58%),var(--gl-t,rgba(255,255,255,.74))';
const RIM='inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(255,255,255,.6)';
const CSS=`
/* ---- the person card: quieter, one clear "Their day" track ---- */
#card.paper .ch .now{display:none}
#card.paper .k{display:block;margin:16px 0 6px;font:600 13px/16px 'Olivera','Literata',serif;letter-spacing:.1em;text-transform:uppercase;color:var(--ac-d)}
#card.paper .loop{position:relative;display:flex;flex-direction:column;flex-wrap:nowrap;gap:2px;padding:8px 8px 8px 34px;border-radius:16px;background:rgba(60,40,10,.045)}
#card.paper .loop::before{content:"";position:absolute;left:19px;top:24px;bottom:24px;border-left:2px dotted var(--ac-40)}
#card.paper .loop span{position:relative;display:flex;align-items:center;gap:8px;min-height:36px;margin:0;padding:6px 10px;border-radius:11px;background:none;box-shadow:none;font:600 15px/19px 'Hanken Grotesk',sans-serif;color:#6E6454;white-space:normal;transition:background .35s,color .35s,box-shadow .35s}
#card.paper .loop span::before{content:"";position:absolute;left:-20px;top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:#FFF8EA;box-shadow:inset 0 0 0 2px var(--ac-40)}
#card.paper .loop span.on{background:#fff;color:#1E1B16;box-shadow:0 0 0 1.5px var(--ac-40),0 2px 0 rgba(60,40,10,.08)}
#card.paper .loop span.on::before{background:var(--ac);box-shadow:0 0 0 3px #fff,0 0 0 5px var(--ac-40);animation:sklp 1.8s ease-in-out infinite}
#card.paper .loop span.on::after{content:"now";margin-left:auto;padding:0 7px;border-radius:8px;background:var(--ac);color:var(--ac-ink);font:800 10px/17px 'Hanken Grotesk',sans-serif;letter-spacing:.06em;text-transform:uppercase}
@keyframes sklp{50%{box-shadow:0 0 0 3px #fff,0 0 0 9px rgba(0,0,0,0)}}
#card.paper .ch h2{font-family:'Literata',serif}
@media (prefers-reduced-motion:reduce){#card.paper .loop span.on::before{animation:none}}

/* ---- shared: plates read as small signs, primary buttons are pressed game buttons ---- */
body[class*="sk-"] ${B}{background:var(--sk-btn);color:var(--sk-btn-ink);border-radius:var(--sk-r);box-shadow:0 4px 0 var(--sk-btn-d)}
body[class*="sk-"] ${B}:active{transform:translateY(2px);box-shadow:0 1px 0 var(--sk-btn-d)}
body[class*="sk-"] #wkb::before{background:var(--sk-tail,#FFF8EA)}
body[class*="sk-"] #wk{background:var(--sk-pill,rgba(255,248,234,.97))}
${K}{max-width:calc(100% - 44px);box-sizing:border-box}

/* ---- content studio: white render, fluted pilaster edges, a gold arch, a sign on a gold double rule,
        a terracotta button with arched top corners ---- */
body.sk-studio{--sk-btn:#B4553A;--sk-btn-d:#86391F;--sk-btn-ink:#fff;--sk-r:22px 22px 10px 10px;--sk-tail:rgba(255,254,251,.92);--sk-pill:rgba(255,254,251,.8);--gl-t:rgba(253,250,244,.86)}
.sk-studio ${P}{background:repeating-linear-gradient(90deg,rgba(176,140,90,.17) 0 2px,transparent 2px 5px) left top/13px 100% no-repeat,repeating-linear-gradient(90deg,rgba(176,140,90,.17) 0 2px,transparent 2px 5px) right top/13px 100% no-repeat,${GL};box-shadow:${RIM},0 0 0 1px #E8DCC6,0 14px 34px rgba(60,40,10,.22)}
.sk-studio #card.paper,.sk-studio #wtl{border-radius:40px 40px 22px 22px}
.sk-studio #card.paper::before,.sk-studio #wtl .tl-grab{content:"";display:block;width:46px;height:16px;margin:-8px auto 8px;border:2px solid #C9A55A;border-bottom:0;border-radius:23px 23px 0 0;background:linear-gradient(90deg,transparent 21px,#C9A55A 21px 23px,transparent 23px) bottom/100% 100% no-repeat}
.sk-studio ${K}{display:inline-block;padding-bottom:5px;border-bottom:3px double #C9A55A;color:#8A5A2E}
.sk-studio #card.paper .k{display:inline-block}

/* ---- post office: an air-mail edge, a postmark for the kicker, a postal blue button with the stripe ---- */
body.sk-post{--sk-btn:#2F5E9E;--sk-btn-d:#1F4275;--sk-btn-ink:#fff;--sk-r:12px;--sk-tail:rgba(253,252,248,.92);--sk-pill:rgba(253,252,248,.8);--gl-t:rgba(253,252,248,.74)}
.sk-post ${P}{background:repeating-linear-gradient(135deg,#C8463C 0 12px,#FBF7EF 12px 20px,#2F5E9E 20px 32px,#FBF7EF 32px 40px) top/100% 7px no-repeat,${GL};box-shadow:${RIM},0 0 0 1px #E3D8C5,0 14px 34px rgba(40,50,80,.22)}
.sk-post #card.paper,.sk-post #wtl{padding-top:24px}
.sk-post #wkb{padding-top:17px}
.sk-post ${K}{display:inline-block;padding:3px 9px;border:2px solid #B23A30;border-radius:7px;box-shadow:inset 0 0 0 2px #FBF7EF,inset 0 0 0 3px rgba(178,58,48,.55);color:#B23A30;transform:rotate(-1.5deg);transform-origin:left center}
.sk-post #card.paper .k{display:inline-block}
body.sk-post ${B}{background:repeating-linear-gradient(135deg,#C8463C 0 8px,#fff 8px 12px,#2F5E9E 12px 20px,#fff 20px 24px) bottom/100% 5px no-repeat,#2F5E9E}

/* ---- the throne: red velvet edge under a gilt rim, a gold plate with a dark ink, a gilded button ---- */
body.sk-throne{--sk-btn:#B8862A;--sk-btn-d:#7A2234;--sk-btn-ink:#2A0E14;--sk-r:16px;--sk-tail:rgba(253,250,246,.92);--sk-pill:rgba(253,250,246,.8);--gl-t:rgba(253,250,246,.76)}
.sk-throne ${P}{background:linear-gradient(#8E2338,#8E2338) top/100% 6px no-repeat,linear-gradient(#D9B45A,#D9B45A) 0 6px/100% 2px no-repeat,${GL};box-shadow:${RIM},0 0 0 1.5px #C9A24A,0 14px 34px rgba(80,20,30,.22)}
.sk-throne #card.paper,.sk-throne #wtl{padding-top:22px}.sk-throne #wkb{padding-top:16px}
.sk-throne ${K}{color:#7A2234;text-shadow:0 1px 0 rgba(255,255,255,.85)}
body.sk-throne ${B}{background:linear-gradient(#EBD38A,#C9A24A 55%,#A9842F);box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 0 0 1px #8C6A22,0 4px 0 #7A2234}
/* ---- results bank: a brass plate with rivets, a double engraved border, a guilloche band and a brass button ---- */
body.sk-bank{--sk-btn:#C9A24A;--sk-btn-d:#7A5C1E;--sk-btn-ink:#2E2206;--sk-r:10px;--sk-tail:rgba(253,251,246,.92);--sk-pill:rgba(253,251,246,.8);--gl-t:rgba(253,251,246,.74)}
.sk-bank ${P}{background:${rivet('11px','11px')},${rivet('calc(100% - 11px)','11px')},${rivet('11px','calc(100% - 11px)')},${rivet('calc(100% - 11px)','calc(100% - 11px)')},${GUIL} top/120px 40px repeat-x,${GL};box-shadow:${RIM},0 0 0 1.5px #B08D3C,inset 0 0 0 5px rgba(255,255,255,.32),inset 0 0 0 6.5px rgba(176,141,60,.55),0 14px 34px rgba(60,45,10,.25)}
.sk-bank #card.paper,.sk-bank #wtl,.sk-bank #wkb{border-radius:14px}
.sk-bank ${K}{color:#7A5C1E;text-shadow:0 1px 0 rgba(255,255,255,.85)}
body.sk-bank ${B}{background:linear-gradient(#EBD38A,#C9A24A 55%,#A9842F);box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 0 0 1px #8C6A22,0 4px 0 #7A5C1E}

/* ---- planning office: blueprint paper, graph grid, a dashed inner rule, a title-block kicker ---- */
body.sk-plan{--sk-btn:#3E52A0;--sk-btn-d:#27367A;--sk-btn-ink:#fff;--sk-r:8px;--sk-tail:rgba(249,251,255,.92);--sk-pill:rgba(249,251,255,.8);--gl-t:rgba(249,251,255,.74)}
.sk-plan ${P}{background:linear-gradient(rgba(62,82,160,.07) 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,rgba(62,82,160,.07) 1px,transparent 1px) 0 0/18px 18px,${GL};box-shadow:${RIM},0 0 0 1px #D3DAF0,0 14px 34px rgba(30,40,90,.22);outline:1.5px dashed rgba(62,82,160,.42);outline-offset:-8px}
.sk-plan #card.paper,.sk-plan #wtl,.sk-plan #wkb{border-radius:12px}
.sk-plan ${K}{display:inline-block;padding:2px 8px;border:1.5px solid #3E52A0;border-radius:2px;background:#fff;color:#2E3F86}
.sk-plan #card.paper .k{display:inline-block}

/* ---- offer workshop: a kraft tag with a punched hole, stitching, a leather plate and a wood button ---- */
body.sk-offer{--sk-btn:#93602F;--sk-btn-d:#6A4119;--sk-btn-ink:#fff;--sk-r:12px;--sk-tail:rgba(253,250,244,.92);--sk-pill:rgba(253,250,244,.8);--gl-t:rgba(253,250,244,.74)}
.sk-offer ${P}{background:radial-gradient(rgba(120,80,30,.10) 1px,transparent 1.5px) 0 0/9px 9px,radial-gradient(rgba(120,80,30,.07) 1px,transparent 1.5px) 4px 5px/13px 13px,${GL};box-shadow:${RIM},0 0 0 1px #DCC59C,0 14px 34px rgba(70,45,15,.25);outline:2px dashed rgba(122,78,34,.42);outline-offset:-9px}
.sk-offer #card.paper::before{content:"";display:block;width:14px;height:14px;margin:-6px auto 8px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#4A3520,#2B2118);box-shadow:0 0 0 4px #E2CBA0,0 0 0 5px rgba(122,78,34,.35)}
.sk-offer ${K}{display:inline-block;padding:3px 10px;border-radius:6px;background:#7B4A22;color:#F7E7C8;outline:1.5px dashed rgba(247,231,200,.55);outline-offset:-4px}
.sk-offer #card.paper .k{display:inline-block}
body.sk-offer ${B}{background:linear-gradient(#A86E38,#8A5A2A);box-shadow:inset 0 1px 0 rgba(255,220,170,.35),0 4px 0 #6A4119}

/* ---- live stage: a marquee of bulbs across the top, light-on-dark plates, a red velvet button with a gold edge ---- */
body.sk-live{--sk-btn:#A8392C;--sk-btn-d:#5E1D16;--sk-btn-ink:#fff;--sk-r:14px;--sk-tail:rgba(255,251,248,.92);--sk-pill:rgba(255,251,248,.8);--gl-t:rgba(255,251,248,.84)}
.sk-live ${P}{background:${GL};box-shadow:${RIM},0 0 0 1px #E9D4C2,0 14px 34px rgba(60,20,20,.26)}
.sk-live #card.paper::before,.sk-live #wtl .tl-grab{content:"";display:block;height:18px;margin:-18px -18px 14px;background:radial-gradient(circle,#FFF1C4 0 2.4px,#E2B85A 3px,transparent 3.8px) 4px 50%/17px 18px repeat-x,#2A1D22}
.sk-live #wtl .tl-grab{width:auto;border-radius:0;margin:-8px -18px 12px}
.sk-live ${K}{display:inline-block;padding:3px 10px;border-radius:4px;background:#2A1D22;color:#E8C46A;box-shadow:inset 0 0 0 1px #E2B85A}
.sk-live #card.paper .k{display:inline-block}
body.sk-live ${B}{background:linear-gradient(#B8453A,#8E2F24);box-shadow:inset 0 0 0 2px #E2B85A,0 4px 0 #5E1D16}

/* ---- the shop: a striped awning with scallops, a price-tag kicker, a rose pill button ---- */
body.sk-shop{--sk-btn:#BE4469;--sk-btn-d:#8E2E4D;--sk-btn-ink:#fff;--sk-r:999px;--sk-tail:rgba(255,250,251,.92);--sk-pill:rgba(255,250,251,.8);--gl-t:rgba(255,250,251,.74)}
.sk-shop ${P}{background:radial-gradient(circle at 10px 0,#DE7F9A 9.4px,transparent 10px) 0 12px/40px 10px repeat-x,radial-gradient(circle at 30px 0,#FFF1F4 8.4px,#DE7F9A 9px 9.6px,transparent 10.2px) 0 12px/40px 10px repeat-x,repeating-linear-gradient(90deg,#DE7F9A 0 20px,#FFF1F4 20px 40px) top/100% 12px no-repeat,${GL};box-shadow:${RIM},0 0 0 1px #F1D3DC,0 14px 34px rgba(90,30,50,.22)}
.sk-shop #card.paper,.sk-shop #wtl{padding-top:36px}
.sk-shop #wkb{padding-top:30px}
.sk-shop #wkb::before{display:none}
.sk-shop ${K}{display:inline-block;padding:3px 10px 3px 20px;border-radius:0 6px 6px 0;background:radial-gradient(circle at 10px 50%,#FFF8F9 2.6px,transparent 3.2px),#BE4469;color:#fff;clip-path:polygon(9px 0,100% 0,100% 100%,9px 100%,0 50%)}
.sk-shop #card.paper .k{display:inline-block}
/* ==== Winnow R1 (3 Dec): the person card ==== */
/* "Their day": the past and coming rows were the grey of placeholder text; now ink, a little bigger, tighter */
#card.paper .loop{gap:4px;padding-top:10px;padding-bottom:10px}
#card.paper .loop span{min-height:0;padding:7px 12px;font:600 17px/22px 'Hanken Grotesk',sans-serif;color:#4A4036}
#card.paper .loop span.on{color:#1E1B16}
/* the pricing table: only the VIP column lists what it includes, and the table fades out instead of being cut */
#card.paper .mk-spt .c:not(.lift) .inc,#card.paper .mk-spt .c:not(.lift) .ck{display:none}
#card.paper .mk-spt::after{content:"";position:absolute;left:0;right:0;bottom:0;height:24px;background:linear-gradient(rgba(94,122,90,0),#5E7A5A);pointer-events:none}
#card.paper .mock{max-height:300px}
/* a mock never repeats across islands: the offer workshop shows Rocco's VIP column on its own (the studio has the
   whole table), the shop shows the "how the 3 days run" tile on its own (the bank has the whole Notion page) */
.sk-offer #card.paper .mk-spt .tg,.sk-offer #card.paper .mk-spt .c:not(.lift),.sk-offer #card.paper .mk-spt .cursor,.sk-offer #card.paper .mk-spt::after{display:none}
.sk-offer #card.paper .mk-spt{height:auto;padding:16px 18px 18px}
.sk-offer #card.paper .mk-spt .cols{grid-template-columns:1fr}
.sk-offer #card.paper .mk-spt .c.lift{animation:none;display:grid;grid-template-columns:72px minmax(0,1fr);column-gap:16px;align-items:start}
.sk-offer #card.paper .mk-spt .c.lift>*{grid-column:2}.sk-offer #card.paper .mk-spt .c.lift>.art{grid-column:1;grid-row:1/span 8;width:72px;height:72px;border-radius:8px}
.sk-offer #card.paper .mk-spt .c.lift>b{margin-top:0;font-size:17px;line-height:21px}.sk-offer #card.paper .mk-spt .c.lift>p{font-size:12.5px;line-height:16px}
.sk-offer #card.paper .mk-spt .pr .slot{font-size:13px;padding:2px 8px}.sk-offer #card.paper .mk-spt .pr small{font-size:11px;line-height:12px}
.sk-offer #card.paper .mk-spt .sub{height:30px;font-size:13px;margin:10px 0 8px}
.sk-offer #card.paper .mk-spt .inc{font-size:11.5px}.sk-offer #card.paper .mk-spt .ck{font-size:12px;line-height:16px}
.sk-shop #card.paper .mk-ntn{height:auto}
.sk-shop #card.paper .mk-ntn .cols{grid-template-columns:1fr}
.sk-shop #card.paper .mk-ntn .lc,.sk-shop #card.paper .mk-ntn .rc .card:first-child,.sk-shop #card.paper .mk-ntn .cm{display:none}
.sk-shop #card.paper .mk-ntn .pg{padding:10px 12px 14px}.sk-shop #card.paper .mk-ntn .card{padding:10px 12px}
.sk-shop #card.paper .mk-ntn .ct{font-size:15px;padding:6px 9px}
.sk-shop #card.paper .mk-ntn .days{gap:8px;margin:12px 0 10px}.sk-shop #card.paper .mk-ntn .days span{font-size:14px;padding:16px 0;border-radius:8px}
.sk-shop #card.paper .mk-ntn .op{font-size:12px;padding:2px 6px}
/* each card body wears a trace of its island (under 8%, kept off the reading text): bank ledger lines behind
   "Their day", a velvet edge on the live NOW row, the post envelope stripe at the foot too, the shop awning
   stripe at the foot too; studio, plan and offer already carry flutes, graph paper and kraft */
.sk-bank #card.paper .loop{background:repeating-linear-gradient(180deg,transparent 0 21px,rgba(122,92,30,.08) 21px 22px),rgba(60,40,10,.035)}
.sk-live #card.paper .loop span.on{box-shadow:inset 6px 0 0 #8E2F24,0 0 0 1.5px var(--ac-40),0 2px 0 rgba(60,40,10,.08)}
.sk-post #card.paper{background:repeating-linear-gradient(135deg,#C8463C 0 12px,#FBF7EF 12px 20px,#2F5E9E 20px 32px,#FBF7EF 32px 40px) top/100% 7px no-repeat,repeating-linear-gradient(135deg,#C8463C 0 12px,#FBF7EF 12px 20px,#2F5E9E 20px 32px,#FBF7EF 32px 40px) bottom/100% 7px no-repeat,#FBF7EF}
.sk-shop #card.paper{background:radial-gradient(circle at 10px 0,#DE7F9A 9.4px,transparent 10px) 0 12px/40px 10px repeat-x,radial-gradient(circle at 30px 0,#FFF1F4 8.4px,#DE7F9A 9px 9.6px,transparent 10.2px) 0 12px/40px 10px repeat-x,repeating-linear-gradient(90deg,#DE7F9A 0 20px,#FFF1F4 20px 40px) top/100% 12px no-repeat,repeating-linear-gradient(90deg,#DE7F9A 0 20px,#FFF1F4 20px 40px) bottom/100% 6px no-repeat,#FFF8F9}
/* studio (fix 9): the flutes were invisible at 2x; 3px gold flutes on both edges, and the gold arch on the walk bubble */
.sk-studio ${P}{background:repeating-linear-gradient(90deg,rgba(201,162,75,.34) 0 3px,transparent 3px 6px) left top/15px 100% no-repeat,repeating-linear-gradient(270deg,rgba(201,162,75,.34) 0 3px,transparent 3px 6px) right top/15px 100% no-repeat,${GL}}
.sk-studio #wkb .wk-say::before{content:"";display:block;width:30px;height:12px;margin:0 0 7px;border:2px solid #C9A55A;border-bottom:0;border-radius:15px 15px 0 0;background:linear-gradient(90deg,transparent 13px,#C9A55A 13px 15px,transparent 15px)}

/* ---- liquid glass on every panel (see GL above); insides lighter so nothing reads cream-dark ---- */
body[class*="sk-"] ${P}{-webkit-backdrop-filter:blur(26px) saturate(1.8) brightness(1.05);backdrop-filter:blur(26px) saturate(1.8) brightness(1.05)}
body[class*="sk-"] #wk{-webkit-backdrop-filter:blur(18px) saturate(1.7);backdrop-filter:blur(18px) saturate(1.7);box-shadow:${RIM},0 10px 26px rgba(40,30,10,.18)}
body[class*="sk-"] #card.paper .loop{background:rgba(255,255,255,.5);box-shadow:inset 0 0 0 1px rgba(255,255,255,.7)}
body[class*="sk-"] #card.paper .loop span::before{background:#fff}
body[class*="sk-"] #wtl .tl-det{background:rgba(255,255,255,.72);box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgba(255,255,255,.8),0 4px 14px rgba(40,30,10,.08)}
body[class*="sk-"] :is(#wtl .tl-room,#wtl .wk-isl,#wtl .dmore summary){background:rgba(255,255,255,.7)}
/* studio (Winnow R2 fix 6): the white render behind the card greyed the glass; a whiter tint and a darker role line */
.sk-studio #card.paper .ch p.role{color:#5A4F44}

`;
