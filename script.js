document.querySelectorAll(".nav").forEach(nav=>{const about=Array.from(nav.querySelectorAll("a")).find(a=>/about\.html$/.test(a.getAttribute("href")||""));if(!about)return;const prefix=(about.getAttribute("href")||"").startsWith("../")?"../":"";[["travel-info.html","여행 정보"],["health.html","건강"],["season.html","날씨"],["budget.html","예산"],["culture.html","문화·회화"],["faq.html","FAQ"]].forEach(([path,label])=>{if(!Array.from(nav.querySelectorAll("a")).some(a=>(a.getAttribute("href")||"").endsWith(path))){const link=document.createElement("a");link.href=prefix+path;link.textContent=label;nav.insertBefore(link,about);}});});document.querySelectorAll(".footer-links").forEach(links=>{if(!Array.from(links.querySelectorAll("a")).some(a=>(a.getAttribute("href")||"").endsWith("faq.html"))){const prefix=links.closest("body")?.querySelector(".brand")?.getAttribute("href")?.startsWith("../")?"../":"";const a=document.createElement("a");a.href=prefix+"faq.html";a.textContent="자주 묻는 질문";links.insertBefore(a,links.firstChild);}});
document.querySelectorAll(".menu-toggle").forEach((btn,index)=>{
  const nav=btn.parentElement?.querySelector(".nav")||document.querySelector(".nav");
  if(!nav)return;
  if(!nav.id)nav.id="site-nav-"+(index+1);
  btn.setAttribute("type","button");
  btn.setAttribute("aria-controls",nav.id);
  btn.setAttribute("aria-expanded",nav.classList.contains("open")?"true":"false");
  const closeMenu=()=>{
    nav.classList.remove("open");
    btn.setAttribute("aria-expanded","false");
    btn.setAttribute("aria-label","메뉴 열기");
  };
  btn.addEventListener("click",()=>{
    const isOpen=nav.classList.toggle("open");
    btn.setAttribute("aria-expanded",String(isOpen));
    btn.setAttribute("aria-label",isOpen?"메뉴 닫기":"메뉴 열기");
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&nav.classList.contains("open")){
      closeMenu();
      btn.focus();
    }
  });
});