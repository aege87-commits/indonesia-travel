/* Build a compact four-photo hotel gallery from verified image sources already present on each page. */
(() => {
  const root = document.querySelector("main") || document.body;
  const candidates = Array.from(root.querySelectorAll("img"))
    .filter(img => img.src && !img.closest(".curated-gallery") && !img.hidden);
  const categoryRules = [
    ["exterior", /외관|전경|숲|정글|해변|비치|바다|계곡|garden|exterior|resort|landscape|aerial|beach|ocean|view/i],
    ["room", /객실|룸|침실|침대|빌라|텐트|room|bedroom|suite|villa|tent|accommodation/i],
    ["pool", /수영장|풀|pool/i],
    ["dining", /레스토랑|다이닝|식당|카페|바\b|restaurant|dining|cafe|bar/i]
  ];
  const personAlt = /woman|man\b|people|person|guest|staff|chef|child|children|kid|여성|남성|인물|직원|셰프|어린이|아이들/i;
  const seen = new Set();
  const safe = candidates.filter(img => {
    const alt = img.alt || "";
    const src = img.currentSrc || img.src;
    if (personAlt.test(alt) || seen.has(src)) return false;
    seen.add(src);
    return true;
  });
  const chosen = [];
  const used = new Set();
  categoryRules.forEach(([name, pattern]) => {
    const found = safe.find(img => !used.has(img) && pattern.test(img.alt || ""));
    if (found) { chosen.push(found); used.add(found); }
  });
  safe.forEach(img => {
    if (chosen.length < 4 && !used.has(img)) { chosen.push(img); used.add(img); }
  });
  candidates.forEach(img => { img.hidden = true; img.setAttribute("aria-hidden", "true"); });
  const hero = root.querySelector(".hero, .hotel-hero, .hotel-detail-hero, .hero-section");
  const gallery = document.createElement("section");
  gallery.className = "curated-gallery";
  gallery.setAttribute("aria-label", "호텔 대표 사진");
  const heading = document.createElement("div");
  heading.className = "curated-gallery-heading";
  const title = document.createElement("h2");
  title.textContent = "호텔 대표 사진";
  const subtitle = document.createElement("p");
  subtitle.textContent = chosen.length
    ? "외관·객실·수영장·다이닝 중심으로 추린 대표 이미지입니다."
    : "사용 조건을 확인할 수 있는 대표 사진 자료를 확보하는 중입니다.";
  heading.append(title, subtitle);
  gallery.append(heading);
  if (chosen.length) {
    const grid = document.createElement("div");
    grid.className = "curated-gallery-grid";
    chosen.forEach((original, index) => {
      const figure = document.createElement("figure");
      figure.className = "curated-gallery-item";
      const img = document.createElement("img");
      img.src = original.currentSrc || original.src;
      img.alt = original.alt || "호텔 대표 사진";
      img.loading = "lazy";
      img.decoding = "async";
      figure.append(img);
      grid.append(figure);
    });
    gallery.append(grid);
  } else {
    const note = document.createElement("p");
    note.className = "curated-gallery-note";
    note.textContent = "사진을 임의로 대체하지 않습니다. 호텔 공식 이미지와 사용 허가를 확인한 뒤 등록합니다.";
    gallery.append(note);
  }
  const credit = document.createElement("p");
  credit.className = "curated-gallery-credit";
  credit.textContent = "사진 출처는 각 호텔의 공식 이미지 페이지를 기준으로 확인합니다. 재가공·다운로드·상업적 사용은 별도 이용 허가와 출처 조건을 확인해야 합니다.";
  gallery.append(credit);
  if (hero && hero.parentNode) hero.insertAdjacentElement("afterend", gallery);
  else root.insertBefore(gallery, root.firstChild);
})();
