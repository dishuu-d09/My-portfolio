/* ==========================================================
   PORTFOLIO — interactions
========================================================== */
(function(){
  "use strict";

  const $  = (s,c=document)=>c.querySelector(s);
  const $$ = (s,c=document)=>[...c.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- loader ---------- */
  window.addEventListener("load",()=>{
    setTimeout(()=>$("#loader")?.classList.add("done"), reduced?0:1200);
  });

  /* ---------- year ---------- */
  const yr = $("#year");
  if(yr) yr.textContent = new Date().getFullYear();

  /* ---------- page navigation ---------- */
  const pages = $$(".page");
  const navAs = $$(".nav-links a");

  function go(id){
    pages.forEach(p=>p.classList.toggle("on", p.id===id));
    navAs.forEach(a=>a.classList.toggle("on", a.dataset.go===id));
    closeMenu();
    window.scrollTo({top:0, behavior: reduced?"auto":"smooth"});
    history.replaceState(null,"","#"+id);
    requestAnimationFrame(initReveals);
    requestAnimationFrame(initCounters);
  }

  $$("[data-go]").forEach(el=>{
    el.addEventListener("click",()=>go(el.dataset.go));
  });

  const start = location.hash.replace("#","");
  if(start && document.getElementById(start)) go(start);

  /* ---------- mobile menu ---------- */
  const burger = $("#burger"), menu = $("#menu");
  function closeMenu(){
    burger?.classList.remove("open");
    menu?.classList.remove("open");
    document.body.style.overflow="";
  }
  burger?.addEventListener("click",()=>{
    const open = menu.classList.toggle("open");
    burger.classList.toggle("open",open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  addEventListener("keydown",e=>{ if(e.key==="Escape") closeMenu(); });

  /* ---------- scroll reveal ---------- */
  let io;
  function initReveals(){
    if(io) io.disconnect();
    io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add("in");
          e.target.querySelectorAll?.(".mask").forEach(m=>m.classList.add("in"));
          io.unobserve(e.target);
        }
      });
    },{threshold:.15, rootMargin:"0px 0px -6% 0px"});

    $$(".rv,.rv-l,.rv-r,.mask,.sec-head,.contact-hero").forEach(el=>io.observe(el));
  }

  /* ---------- animated counters ---------- */
  let cio;
  function initCounters(){
    if(cio) cio.disconnect();
    cio = new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(!en.isIntersecting) return;
        const el = en.target, target = +el.dataset.n;
        cio.unobserve(el);
        if(reduced){ el.textContent = target; return; }
        const t0 = performance.now(), dur = 1400;
        const ease = t=>1-Math.pow(1-t,3);
        (function step(now){
          const p = Math.min((now-t0)/dur,1);
          el.textContent = Math.round(ease(p)*target);
          if(p<1) requestAnimationFrame(step);
        })(t0);
      });
    },{threshold:.6});
    $$(".count").forEach(el=>cio.observe(el));
  }

  /* ---------- hero role swap ---------- */
  const roleEl = $("#roleSwap");
  const roles = ["Generative AI Specialist","Web Developer","AI Integrator","Video Editor","BCA Student @ GTU"];
  if(roleEl && !reduced){
    let i=0;
    roleEl.style.transition="opacity .4s ease";
    setInterval(()=>{
      roleEl.style.opacity=0;
      setTimeout(()=>{ i=(i+1)%roles.length; roleEl.textContent=roles[i]; roleEl.style.opacity=1; },400);
    },3200);
  }

  /* ---------- contact form ---------- */
  $("#cform")?.addEventListener("submit",e=>{
    e.preventDefault();
    const n=$("#name").value.trim(), em=$("#email").value.trim(), m=$("#msg").value.trim();
    if(!n||!em||!m){ alert("Please fill all the fields."); return; }
    const sub = encodeURIComponent("Project inquiry — "+n);
    const body = encodeURIComponent("Hi Dishant,\n\n"+m+"\n\n— "+n+"\n"+em);
    location.href = "mailto:dishantprajapat0@gmail.com?subject="+sub+"&body="+body;
    e.target.reset();
  });

  /* ---------- back to top ---------- */
  $("#toTop")?.addEventListener("click",()=>window.scrollTo({top:0,behavior:reduced?"auto":"smooth"}));

  /* ---------- init ---------- */
  initReveals();
  initCounters();
})();