document.querySelectorAll(".nav").forEach(nav=>{const about=Array.from(nav.querySelectorAll("a")).find(a=>/about\.html$/.test(a.getAttribute("href")||""));if(!about)return;const prefix=(about.getAttribute("href")||"").startsWith("../")?"../":"";[["travel-info.html","여행 정보"],["faq.html","FAQ"]].forEach(([path,label])=>{if(!Array.from(nav.querySelectorAll("a")).some(a=>(a.getAttribute("href")||"").endsWith(path))){const link=document.createElement("a");link.href=prefix+path;link.textContent=label;nav.insertBefore(link,about);}});});document.querySelectorAll(".footer-links").forEach(links=>{if(!Array.from(links.querySelectorAll("a")).some(a=>(a.getAttribute("href")||"").endsWith("faq.html"))){const prefix=links.closest("body")?.querySelector(".brand")?.getAttribute("href")?.startsWith("../")?"../":"";const a=document.createElement("a");a.href=prefix+"faq.html";a.textContent="자주 묻는 질문";links.insertBefore(a,links.firstChild);}});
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

/* Affiliate booking layer: Agoda first, provider-neutral for future partners. */
(function(){
  const affiliateConfig={
    priority:["agoda","coupangTravel"],
    providers:{
      agoda:{label:"Agoda",enabled:false,links:{}},
      coupangTravel:{label:"쿠팡 트래블",enabled:false,links:{}}
    }
  };
  const path=window.location.pathname;
  const isHotelDetail=path.includes("/hotels/")&&path.endsWith(".html");
  if(!isHotelDetail)return;
  const slug=path.split("/").pop().slice(0,-5);
  const main=document.querySelector("main");
  if(!main)return;

  if(!document.getElementById("hotel-photo-gallery-style")){
    const style=document.createElement("style");
    style.id="hotel-photo-gallery-style";
    style.textContent=".approved-photo-gallery{margin:28px 0 34px;padding:24px;border:1px solid #dce8df;border-radius:16px;background:#f8fbf8}.approved-photo-gallery h2{margin:0 0 6px}.approved-photo-gallery>p{margin:0 0 18px;color:#687c7c;font-size:13px}.approved-photo-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.approved-photo-grid figure{margin:0;min-width:0}.approved-photo-pending{aspect-ratio:4/3;display:grid;place-items:center;padding:12px;text-align:center;border-radius:10px;background:linear-gradient(135deg,#e6efea,#d7e5dd);color:#627775;font-size:12px}.approved-photo-grid figcaption{margin-top:7px;font-size:12px;font-weight:700;color:#304f4e}@media(max-width:700px){.approved-photo-gallery{padding:16px}.approved-photo-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}";
    document.head.appendChild(style);
  }
  /* Standard four-slot hotel gallery. Only show real photos after written reuse permission. */
  const hasApprovedViceroyPhotos=slug==="viceroy-bali"&&main.querySelectorAll("img").length===4;
  const hasCuratedCapellaGallery=slug==="capella-ubud"&&main.querySelector(".capella-gallery");
  if(!hasApprovedViceroyPhotos&&!hasCuratedCapellaGallery&&!main.querySelector("[data-hotel-photo-gallery]")){
    main.querySelectorAll(".photo-pending").forEach(node=>node.remove());
    const gallery=document.createElement("section");
    gallery.className="approved-photo-gallery";
    gallery.setAttribute("data-hotel-photo-gallery","");
    const heading=document.createElement("h2");
    heading.textContent="호텔 사진";
    const note=document.createElement("p");
    note.textContent="사진은 호텔의 서면 사용 허가와 출처·크레딧 조건을 확인한 뒤 아래 네 가지 대표 장면으로 등록합니다.";
    const grid=document.createElement("div");
    grid.className="approved-photo-grid";
    [["외관·전체 전경","외관 사진 사용 허가 확인 후 등록"],["대표 객실","객실 사진 사용 허가 확인 후 등록"],["수영장","수영장 사진 사용 허가 확인 후 등록"],["레스토랑·다이닝","다이닝 사진 사용 허가 확인 후 등록"]].forEach(([label,alt])=>{
      const figure=document.createElement("figure");
      const placeholder=document.createElement("div");
      placeholder.className="approved-photo-pending";
      placeholder.setAttribute("role","img");
      placeholder.setAttribute("aria-label",alt);
      placeholder.textContent="사진 사용 허가 확인 후 등록";
      const caption=document.createElement("figcaption");
      caption.textContent=label;
      figure.append(placeholder,caption);
      grid.append(figure);
    });
    gallery.append(heading,note,grid);
    const hero=main.querySelector(".hero,.alaya-hero,.indi-hero,.nv-hero,.wd-hero");
    if(hero)hero.insertAdjacentElement("afterend",gallery);
    else main.insertAdjacentElement("afterbegin",gallery);
  }
  if(main.querySelector("[data-affiliate-booking-panel]"))return;
  const panel=document.createElement("section");
  panel.className="affiliate-booking-panel";
  panel.setAttribute("data-affiliate-booking-panel","");
  const heading=document.createElement("h2");
  heading.textContent="예약 사이트에서 조건 비교하기";
  const intro=document.createElement("p");
  intro.textContent="객실 유형, 조식, 세금·봉사료, 취소 및 환불 조건을 같은 기준으로 비교한 뒤 예약하세요.";
  panel.append(heading,intro);
  let activeCount=0;
  affiliateConfig.priority.forEach(key=>{
    const provider=affiliateConfig.providers[key];
    const href=provider&&provider.enabled&&provider.links[slug];
    if(!href)return;
    const link=document.createElement("a");
    link.href=href;
    link.textContent=provider.label+"에서 예약 조건 확인";
    link.target="_blank";
    link.rel="sponsored nofollow noopener";
    panel.append(link);
    activeCount++;
  });
  if(activeCount===0){
    const pending=document.createElement("p");
    pending.className="affiliate-pending";
    pending.textContent="Agoda 제휴 승인 및 호텔별 추적 링크 발급 후 이곳에 예약 버튼을 연결합니다. 현재 이 사이트에는 제휴 추적 링크가 적용되어 있지 않습니다.";
    panel.append(pending);
  }else{
    const note=document.createElement("p");
    note.className="affiliate-disclosure-inline";
    note.textContent="일부 링크는 제휴 링크일 수 있으며, 예약이 완료되면 운영자가 수수료를 받을 수 있습니다. 예약 금액과 조건은 각 예약 사이트에서 확인하세요.";
    panel.append(note);
  }
  const existing=main.querySelector(".hotel-booking");
  if(existing)existing.insertAdjacentElement("afterend",panel);
  else main.append(panel);
})();
