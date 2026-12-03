document.querySelectorAll(".nav").forEach(nav=>{const about=Array.from(nav.querySelectorAll("a")).find(a=>/about\.html$/.test(a.getAttribute("href")||""));if(about&&!Array.from(nav.querySelectorAll("a")).some(a=>/travel-info\.html$/.test(a.getAttribute("href")||""))){const prefix=(about.getAttribute("href")||"").startsWith("../")?"../":"";const link=document.createElement("a");link.href=prefix+"travel-info.html";link.textContent="여행 정보";nav.insertBefore(link,about);}});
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