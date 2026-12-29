document.querySelectorAll(".nav").forEach(nav=>{const about=Array.from(nav.querySelectorAll("a")).find(a=>/about\.html$/.test(a.getAttribute("href")||""));if(!about)return;const prefix=(about.getAttribute("href")||"").startsWith("../")?"../":"";[["travel-info.html","여행 정보"],["faq.html","FAQ"]].forEach(([path,label])=>{if(!Array.from(nav.querySelectorAll("a")).some(a=>(a.getAttribute("href")||"").endsWith(path))){const link=document.createElement("a");link.href=prefix+path;link.textContent=label;nav.insertBefore(link,about);}});});document.querySelectorAll(".footer-links").forEach(links=>{const prefix=window.location.pathname.includes("/hotels/")?"../":"";const items=[["travel-info.html","여행 정보"],["itineraries.html","추천 일정"],["season.html","여행 시기"],["budget.html","여행 예산"],["faq.html","자주 묻는 질문"],["disclosure.html","제휴·광고 고지"],["privacy.html","개인정보 안내"]];items.forEach(([path,label])=>{if(!Array.from(links.querySelectorAll("a")).some(a=>(a.getAttribute("href")||"").endsWith(path))){const a=document.createElement("a");a.href=prefix+path;a.textContent=label;links.appendChild(a);}});});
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
    priority:["agoda","tripcom","coupangTravel"],
    providers:{
      agoda:{label:"Agoda",enabled:true,links:{}},
      tripcom:{label:"Trip.com",enabled:true,links:{"capella-ubud":"https://kr.trip.com/hotels/bali-hotel-detail-21877118/capella-ubud-bali/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","viceroy-bali":"https://kr.trip.com/hotels/bali-hotel-detail-992135/viceroy-bali/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","alaya-resort-ubud":"https://kr.trip.com/hotels/bali-hotel-detail-687306/alaya-resort-ubud/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","como-canggu":"https://kr.trip.com/hotels/bali-hotel-detail-15772747/como-canggu/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","hotel-indigo-seminyak":"https://kr.trip.com/hotels/bali-hotel-detail-7599479/hotel-indigo-bali-seminyak-beach-by-ihg/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","alila-seminyak":"https://kr.trip.com/hotels/bali-hotel-detail-2887711/alila-seminyak-bali/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","andaz-bali":"https://kr.trip.com/hotels/bali-hotel-detail-58756252/andaz-bali-by-hyatt/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","apurva-kempinski":"https://kr.trip.com/hotels/bali-hotel-detail-25195229/the-apurva-kempinski-bali/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","sofitel-nusa-dua":"https://kr.trip.com/hotels/bali-hotel-detail-925187/sofitel-bali-nusa-dua-beach-resort/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","novotel-bali-benoa":"https://kr.trip.com/hotels/bali-hotel-detail-1460767/novotel-bali-benoa/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","westin-nusa-dua":"https://kr.trip.com/hotels/bali-hotel-detail-992162/the-westin-resort-nusa-dua-bali/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","the-langham-jakarta":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-76173465/the-langham-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","langham-jakarta":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-76173465/the-langham-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","ritz-carlton-jakarta-pacific-place":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-2550924/the-residences-at-the-ritz-carlton-jakarta-pacific-place/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","four-seasons-hotel-jakarta":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-2198756/four-seasons-hotel-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","four-seasons-jakarta":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-2198756/four-seasons-hotel-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","shangri-la-jakarta":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-994035/shangri-la-hotel-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","jw-marriott-jakarta":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-2134606/jw-marriott-hotel-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","fairmont-jakarta":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-1876303/fairmont-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","ritz-carlton-jakarta-mega-kuningan":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-2322320/the-ritz-carlton-jakarta-mega-kuningan/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","ritz-carlton-jakarta":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-2322320/the-ritz-carlton-jakarta-mega-kuningan/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","st-regis-jakarta":"https://kr.trip.com/hotels/south-jakarta-city-hotel-detail-95292432/the-st-regis-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","hotel-indonesia-kempinski-jakarta":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-689188/hotel-indonesia-kempinski-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","kempinski-jakarta":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-689188/hotel-indonesia-kempinski-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","the-hermitage-jakarta":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-1547271/the-hermitage-a-tribute-portfolio-hotel-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","ascott-jakarta":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-689110/ascott-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","pullman-jakarta-indonesia":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-1618742/pullman-jakarta-indonesia-thamrin-cbd/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","pullman-jakarta-thamrin":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-1618742/pullman-jakarta-indonesia-thamrin-cbd/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","grand-hyatt-jakarta":"https://kr.trip.com/hotels/central-jakarta-city-hotel-detail-1889014/grand-hyatt-jakarta/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","oberoi-lombok":"https://kr.trip.com/hotels/sigar-penjalin-hotel-detail-690527/the-oberoi-lombok/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","jeeva-klui-resort":"https://kr.trip.com/hotels/malaka-hotel-detail-2030779/jeeva-klui-resort/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","the-lombok-lodge":"https://kr.trip.com/hotels/sigar-penjalin-hotel-detail-1486391/the-lombok-lodge-suites-private-villas/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","katamaran-hotel-resort-lombok":"https://kr.trip.com/hotels/senggigi-hotel-detail-5610998/katamaran-hotel-resort-lombok/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","katamaran-lombok":"https://kr.trip.com/hotels/senggigi-hotel-detail-5610998/katamaran-hotel-resort-lombok/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","qunci-villas-resort":"https://kr.trip.com/hotels/senggigi-hotel-detail-690501/qunci-villas-resort/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","qunci-villas-lombok":"https://kr.trip.com/hotels/senggigi-hotel-detail-690501/qunci-villas-resort/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","sheraton-senggigi-beach-resort":"https://kr.trip.com/hotels/senggigi-hotel-detail-690498/sheraton-senggigi-beach-resort/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","sheraton-senggigi":"https://kr.trip.com/hotels/senggigi-hotel-detail-690498/sheraton-senggigi-beach-resort/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","novotel-lombok-resort-villas":"https://kr.trip.com/hotels/pujut-hotel-detail-1460785/novotel-lombok-resort-and-villas/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","novotel-lombok":"https://kr.trip.com/hotels/pujut-hotel-detail-1460785/novotel-lombok-resort-and-villas/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","pullman-lombok-mandalika-beach-resort":"https://kr.trip.com/hotels/pujut-hotel-detail-80938654/pullman-lombok-mandalika-beach-resort/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","pullman-lombok-mandalika":"https://kr.trip.com/hotels/pujut-hotel-detail-80938654/pullman-lombok-mandalika-beach-resort/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","the-sira-lombok":"https://kr.trip.com/hotels/sigar-penjalin-hotel-detail-120343018/the-sira-a-luxury-collection-resort-and-spa-lombok/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","holiday-resort-lombok":"https://kr.trip.com/hotels/senggigi-hotel-detail-1485508/holiday-resort-lombok/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","sudamala-resort-senggigi":"https://kr.trip.com/hotels/senggigi-hotel-detail-2198437/sudamala-suites-and-villas-senggigi/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576","sudamala-senggigi":"https://kr.trip.com/hotels/senggigi-hotel-detail-2198437/sudamala-suites-and-villas-senggigi/?Allianceid=11346875&SID=335981290&trip_sub1=&trip_sub3=D21840576"}},
      coupangTravel:{label:"쿠팡 트래블",enabled:false,links:{}}
    }
  };
  const path=window.location.pathname;
  const isHotelDetail=path.includes("/hotels/")&&path.endsWith(".html");
  if(!isHotelDetail)return;
  const slug=path.split("/").pop().slice(0,-5);
  const main=document.querySelector("main");
  if(!main)return;

  const tripUrl=affiliateConfig.providers.tripcom.enabled
    ? affiliateConfig.providers.tripcom.links[slug]
    : "";

  /* Remove legacy hotel-specific booking CTA cards on every hotel detail page.
     Preserve informational sections (room policies, reservation checklist, contact details)
     and all hotel facts/photos. Existing affiliate panels are rebuilt below. */
  main.querySelectorAll(
    ".vb-cta, .hotel-booking, .booking, .hotel-official-link, " +
    ".capella-book, .alaya-book, .como-book, " +
    "[data-old-booking-panel], [data-legacy-booking-panel]"
  ).forEach(el=>el.remove());

  /* Remove only heading-led booking CTA sections, not informational checklists. */
  main.querySelectorAll("h1,h2,h3,h4").forEach(heading=>{
    const title=(heading.textContent||"").replace(/\\s+/g," ").trim();
    if(/^(객실 확인 및 예약|공식 홈페이지에서 객실·예약 정보 확인|호텔 공식 홈페이지 및 예약|예약하기)$/i.test(title)){
      const panel=heading.closest("section, .vb-cta, .hotel-booking, .hotel-official-link");
      if(panel && !panel.matches("[data-affiliate-booking-panel]"))panel.remove();
    }
  });

  /* Rebuild the affiliate panels after legacy cleanup so stale panels cannot bypass removal. */
  main.querySelectorAll("[data-affiliate-booking-panel]").forEach(el=>el.remove());

  /* Agoda (CJ) region links: one tracked link per region, opens Agoda's Korean region hotel list. */
  const cj="https://www.anrdoezrs.net/click-101969673-17364407?url=";
  const agodaRegions={
    bali:{label:"발리",url:cj+encodeURIComponent("https://www.agoda.com/ko-kr/city/bali-id.html")},
    jakarta:{label:"자카르타",url:cj+encodeURIComponent("https://www.agoda.com/ko-kr/city/jakarta-id.html")},
    lombok:{label:"롬복",url:cj+encodeURIComponent("https://www.agoda.com/ko-kr/city/lombok-id.html")}
  };
  const slugRegion={
    "alaya-resort-ubud":"bali","alila-seminyak":"bali","andaz-bali":"bali","apurva-kempinski":"bali","capella-ubud":"bali","como-canggu":"bali","hotel-indigo-seminyak":"bali","novotel-bali-benoa":"bali","sofitel-nusa-dua":"bali","viceroy-bali":"bali","westin-nusa-dua":"bali",
    "fairmont-jakarta":"jakarta","four-seasons-jakarta":"jakarta","grand-hyatt-jakarta":"jakarta","jw-marriott-jakarta":"jakarta","kempinski-jakarta":"jakarta","langham-jakarta":"jakarta","mandarin-oriental-jakarta":"jakarta","pullman-jakarta-thamrin":"jakarta","ritz-carlton-jakarta":"jakarta","shangri-la-jakarta":"jakarta",
    "holiday-resort-lombok":"lombok","katamaran-lombok":"lombok","novotel-lombok":"lombok","oberoi-lombok":"lombok","pondok-santi-gili":"lombok","pullman-lombok-mandalika":"lombok","qunci-villas-lombok":"lombok","sheraton-senggigi":"lombok","sudamala-senggigi":"lombok","the-sira-lombok":"lombok"
  };

  /* Hotel-specific Agoda pages (each opened and confirmed on Agoda KR). Others fall back to the region list. */
  const agodaHotels={
    "sofitel-nusa-dua":"https://www.agoda.com/ko-kr/sofitel-bali-nusa-dua-beach-resort/hotel/bali-id.html",
    "grand-hyatt-jakarta":"https://www.agoda.com/ko-kr/grand-hyatt-jakarta/hotel/jakarta-id.html",
    "fairmont-jakarta":"https://www.agoda.com/ko-kr/fairmont-jakarta-hotel/hotel/jakarta-id.html",
    "capella-ubud":"https://www.agoda.com/ko-kr/capella-ubud/hotel/bali-id.html",
    "alila-seminyak":"https://www.agoda.com/ko-kr/alila-seminyak/hotel/bali-id.html",
    "westin-nusa-dua":"https://www.agoda.com/ko-kr/the-westin-resort-nusa-dua-bali/hotel/bali-id.html",
    "andaz-bali":"https://www.agoda.com/ko-kr/andaz-bali/hotel/bali-id.html",
    "apurva-kempinski":"https://www.agoda.com/ko-kr/the-apurva-kempinski-bali_2/hotel/bali-id.html",
    "como-canggu":"https://www.agoda.com/ko-kr/como-uma-canggu_5/hotel/bali-id.html",
    "hotel-indigo-seminyak":"https://www.agoda.com/ko-kr/hotel-indigo-bali-seminyak-beach/hotel/bali-id.html",
    "novotel-bali-benoa":"https://www.agoda.com/ko-kr/novotel-bali-benoa-hotel/hotel/bali-id.html",
    "viceroy-bali":"https://www.agoda.com/ko-kr/viceroy-bali_15/hotel/bali-id.html",
    "alaya-resort-ubud":"https://www.agoda.com/ko-kr/alaya-resort-ubud/hotel/bali-id.html",
    "four-seasons-jakarta":"https://www.agoda.com/ko-kr/hotel-four-season-gatot-subroto/hotel/all/jakarta-id.html",
    "jw-marriott-jakarta":"https://www.agoda.com/ko-kr/jw-marriott-hotel-jakarta_11/hotel/jakarta-id.html",
    "kempinski-jakarta":"https://www.agoda.com/ko-kr/hotel-indonesia-kempinski-jakarta/hotel/jakarta-id.html",
    "langham-jakarta":"https://www.agoda.com/ko-kr/the-langham-jakarta/hotel/jakarta-id.html",
    "mandarin-oriental-jakarta":"https://www.agoda.com/ko-kr/mandarin-oriental-jakarta/hotel/jakarta-id.html",
    "pullman-jakarta-thamrin":"https://www.agoda.com/ko-kr/pullman-jakarta-indonesia/hotel/jakarta-id.html",
    "shangri-la-jakarta":"https://www.agoda.com/ko-kr/shangri-la-hotel-jakarta_9/hotel/jakarta-id.html",
    "katamaran-lombok":"https://www.agoda.com/ko-kr/katamaran-hotel-resort/hotel/lombok-id.html",
    "qunci-villas-lombok":"https://www.agoda.com/ko-kr/qunci-villas-hotel/hotel/lombok-id.html",
    "sheraton-senggigi":"https://www.agoda.com/ko-kr/sheraton-senggigi-beach-resort/hotel/lombok-id.html",
    "novotel-lombok":"https://www.agoda.com/ko-kr/novotel-lombok-resort-villas/hotel/lombok-id.html",
    "holiday-resort-lombok":"https://www.agoda.com/ko-kr/holiday-resort-lombok/hotel/lombok-id.html",
    "oberoi-lombok":"https://www.agoda.com/ko-kr/the-oberoi-lombok/hotel/lombok-id.html",
    "pondok-santi-gili":"https://www.agoda.com/ko-kr/pondok-santi-estate/hotel/lombok-id.html",
    "pullman-lombok-mandalika":"https://www.agoda.com/ko-kr/pullman-lombok-mandalika-beach-resort/hotel/lombok-id.html",
    "sudamala-senggigi":"https://www.agoda.com/ko-kr/sudamala-suites-villas-senggigi/hotel/lombok-id.html",
    "the-sira-lombok":"https://www.agoda.com/ko-kr/the-sira-a-luxury-collection-resort-and-spa-lombok/hotel/lombok-id.html",
    "ritz-carlton-jakarta":"https://www.agoda.com/ko-kr/the-ritz-carlton-jakarta-mega-kuningan/hotel/jakarta-id.html"
  };

  function makePanel(provider,title,introText,linkText,url){
    const panel=document.createElement("section");
    panel.className="affiliate-booking-panel";
    panel.setAttribute("data-affiliate-booking-panel",provider);
    const heading=document.createElement("h2");
    heading.textContent=title;
    const intro=document.createElement("p");
    intro.textContent=introText;
    const link=document.createElement("a");
    link.href=url;
    link.textContent=linkText;
    link.target="_blank";
    link.rel="sponsored nofollow noopener";
    const note=document.createElement("p");
    note.className="affiliate-disclosure-inline";
    const adLabel=document.createElement("b");
    adLabel.textContent="[광고]";
    note.append(adLabel," 아래 버튼은 제휴 링크입니다. 이 링크로 예약하시면 운영자가 수수료를 받습니다. 추천 순위와 호텔 설명은 제휴 여부와 무관합니다.");
    panel.append(heading,intro,note,link);
    return panel;
  }

  const panels=[];
  const region=agodaRegions[slugRegion[slug]];
  if(affiliateConfig.providers.agoda.enabled && agodaHotels[slug]){
    panels.push(makePanel(
      "agoda",
      "Agoda에서 요금 확인",
      "이 호텔의 Agoda 예약 페이지로 이동합니다. 투숙 날짜와 인원을 선택해 객실 요금, 조식 포함 여부, 세금 및 취소·환불 조건을 확인하세요.",
      "Agoda에서 이 호텔 요금 보기 ↗",
      cj+encodeURIComponent(agodaHotels[slug])
    ));
  }else if(affiliateConfig.providers.agoda.enabled && region){
    const h1=document.querySelector("main h1");
    const hotelName=h1?(h1.textContent||"").replace(/\s+/g," ").trim():"";
    panels.push(makePanel(
      "agoda",
      "Agoda에서 요금 확인",
      "Agoda의 "+region.label+" 호텔 목록 페이지로 이동합니다."+(hotelName?" 검색창에 ‘"+hotelName+"’을 입력한 뒤 ":" ")+"투숙 날짜와 인원을 선택해 객실 요금, 조식 포함 여부, 세금 및 취소·환불 조건을 확인하세요.",
      "Agoda "+region.label+" 호텔 목록 보기 ↗",
      region.url
    ));
  }
  if(tripUrl){
    panels.push(makePanel(
      "tripcom",
      "Trip.com 객실 예약",
      "투숙 날짜와 인원을 선택해 객실 요금, 조식 포함 여부, 세금 및 취소·환불 조건을 확인하세요.",
      "Trip.com에서 객실 요금 및 예약 확인 ↗",
      tripUrl
    ));
  }
  panels.forEach(p=>main.append(p));
})();
