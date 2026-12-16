/* Build a compact four-photo hotel gallery from existing image sources already present on each page. */
(() => {
  const root = document.querySelector("main") || document.body;
  const slug = window.location.pathname.split("/").pop().slice(0, -5);
  const rightsApprovedSlugs = new Set(["viceroy-bali"]);
  const rightsApproved = rightsApprovedSlugs.has(slug);
  if (slug === "capella-ubud" && root.querySelector(".capella-gallery")) return;
  if (root.querySelector(".curated-gallery")) return;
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
  const safe = (rightsApproved ? candidates : []).filter(img => {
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
  root.querySelectorAll(".photo-pending").forEach(node => node.remove());
  if (!chosen.length) return;
  const hero = root.querySelector(".hero, .hotel-hero, .hotel-detail-hero, .hero-section, .alaya-hero, .indi-hero, .nv-hero, .wd-hero");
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
    : "호텔의 서면 사진 사용 허가를 확인한 뒤 네 가지 대표 장면을 등록합니다.";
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
    const grid = document.createElement("div");
    grid.className = "curated-gallery-grid";
    [["외관·전체 전경","외관 사진 사용 허가 확인 후 등록"],["대표 객실","객실 사진 사용 허가 확인 후 등록"],["수영장","수영장 사진 사용 허가 확인 후 등록"],["레스토랑·다이닝","다이닝 사진 사용 허가 확인 후 등록"]].forEach(([label,alt]) => {
      const figure = document.createElement("figure");
      figure.className = "curated-gallery-item curated-gallery-pending-item";
      const placeholder = document.createElement("div");
      placeholder.className = "curated-gallery-pending";
      placeholder.setAttribute("role","img");
      placeholder.setAttribute("aria-label",alt);
      placeholder.textContent = "사진 사용 허가 확인 후 등록";
      const caption = document.createElement("figcaption");
      caption.textContent = label;
      figure.append(placeholder,caption);
      grid.append(figure);
    });
    gallery.append(grid);
  }
  const credit = document.createElement("p");
  credit.className = "curated-gallery-credit";
  credit.textContent = "사진은 사용 허가가 확인된 호텔만 게시합니다. 이미지 내 인물 노출은 alt 문구만으로 판별할 수 없으므로, 식별 가능한 인물이 포함된 사진은 별도 검수 전 게시하지 않습니다.";
  gallery.append(credit);
  if (hero && hero.parentNode) hero.insertAdjacentElement("afterend", gallery);
  else root.insertBefore(gallery, root.firstChild);
})();
