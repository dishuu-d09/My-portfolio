/* ==========================================================
   PORTFOLIO — GitHub Pages safe version
========================================================== */
(function(){
  "use strict";

  const $  = (s,c=document)=>c.querySelector(s);
  const $$ = (s,c=document)=>[...c.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- LOADER: images ka wait NAHI ----------
     DOM ready hote hi hide, aur max 2.5s failsafe.
     Isse slow network / missing images par bhi loader
     kabhi atka nahi rahega. */
  const loader = $("#loader");
  let loaderHidden = false;
  function hideLoader(){
    if(loaderHidden) return;
    loaderHidden = true;
    loader?.classList.add("done");
  }
  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", ()=>setTimeout(hideLoader, 300));
  } else {
    setTimeout(hideLoader, 300);
  }
  setTimeout(hideLoader, 2500);   /* failsafe — hamesha hide */

  /* ---------- year ---------- */
  const yr = $("#year");
  if(yr) yr.textContent = new Date().getFullYear();

  /* ---------- page navigation ---------- */
  const pages = $$(".page");
  const navAs = $$(".nav-links a");

  function go(id){
    if(!document.getElementById(id)) return;   /* galat id se protect */
    pages.forEach(p=>p.classList.toggle("on", p.id===id));
    navAs.forEach(a=>a.classList.toggle("on", a.dataset.go===id));
    closeMenu();
    window.scrollTo({top:0, behavior: reduced?"auto":"smooth"});
    try{ history.replaceState(null,"","#"+id); }catch(e){}
    requestAnimationFrame(initReveals);
    requestAnimationFrame(initCounters);
  }

  /* ---------- EK delegated click handler ----------
     Nested elements (button ke andar span, tiles, feat)
     sab sahi page kholenge — koi duplicate binding nahi. */
  document.addEventListener("click", function(e){
    const target = e.target.closest ? e.target.closest("[data-go]") : null;
    if(target){
      e.preventDefault();
      go(target.getAttribute("data-go"));
    }
  });

  /* deep-link (#about etc.) */
  const start = location.hash.replace("#","");
  if(start && document.getElementById(start)) go(start);

  /* ---------- mobile menu ---------- */
  const burger = $("#burger"), menu = $("#menu");
  function closeMenu(){
    burger?.classList.remove("open");
    menu?.classList.remove("open");
    document.body.style.overflow = "";
  }
  burger?.addEventListener("click", function(e){
    e.stopPropagation();
    const open = menu.classList.toggle("open");
    burger.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  addEventListener("keydown", e=>{ if(e.key==="Escape") closeMenu(); });

  /* ---------- image guard: onerror infinite loop roko ---------- */
  $$("img").forEach(im=>{
    im.addEventListener("error", function(){ im.onerror = null; }, {once:true});
  });

  /* ---------- scroll reveal ---------- */
  let io;
  function initReveals(){
    if(io) io.disconnect();
    io = new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          en.target.classList.add("in");
          en.target.querySelectorAll?.(".mask").forEach(m=>m.classList.add("in"));
          io.unobserve(en.target);
        }
      });
    },{threshold:.12, rootMargin:"0px 0px -5% 0px"});
    $$(".rv,.rv-l,.rv-r,.mask,.sec-head,.contact-hero").forEach(el=>io.observe(el));
  }

  /* ---------- counters ---------- */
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
    roleEl.style.transition = "opacity .4s ease";
    setInterval(()=>{
      roleEl.style.opacity = 0;
      setTimeout(()=>{ i=(i+1)%roles.length; roleEl.textContent = roles[i]; roleEl.style.opacity = 1; },400);
    },3200);
  }

  /* ---------- contact form ---------- */
  $("#cform")?.addEventListener("submit", e=>{
    e.preventDefault();
    const n=$("#name").value.trim(), em=$("#email").value.trim(), m=$("#msg").value.trim();
    if(!n||!em||!m){ alert("Please fill all the fields."); return; }
    const sub  = encodeURIComponent("Project inquiry — "+n);
    const body = encodeURIComponent("Hi Dishant,\n\n"+m+"\n\n— "+n+"\n"+em);
    location.href = "mailto:dishantprajapat0@gmail.com?subject="+sub+"&body="+body;
    e.target.reset();
  });

  /* ---------- back to top ---------- */
  $("#toTop")?.addEventListener("click", ()=>window.scrollTo({top:0, behavior: reduced?"auto":"smooth"}));

  /* ---------- init ---------- */
  initReveals();
  initCounters();
})();
