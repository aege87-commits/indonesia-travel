/*
 * 호텔 사진 대신 쓰는 전통 문양 배너를 10종 중에서 골라 넣습니다.
 * HTML에는 <div class="photo-placeholder" aria-hidden="true"></div> 한 줄만 있으면 됩니다.
 * 자바스크립트가 꺼져 있어도 placeholder.css의 기본 문양(01)이 보입니다.
 */
(function () {
  // true : 페이지를 열 때마다 문양이 바뀝니다.
  // false: 페이지마다 문양이 정해져 있어 같은 호텔은 항상 같은 문양입니다(호텔끼리는 서로 다름).
  var RANDOM_EACH_VISIT = true;

  // 문양 폴더 위치: 이 스크립트(js/placeholder.js)가 있는 곳을 기준으로 자동 계산합니다.
  var me = document.currentScript;
  var BASE = window.PLACEHOLDER_BASE ||
    (me && me.src ? me.src.replace(/js\/placeholder\.js.*$/, 'images/patterns/') : '/images/patterns/');
  var FILES = [
    'pattern-01-kawung.svg',
    'pattern-02-parang.svg',
    'pattern-03-mendung.svg',
    'pattern-04-ceplok.svg',
    'pattern-05-truntum.svg',
    'pattern-06-ikat.svg',
    'pattern-07-songket.svg',
    'pattern-08-tumpal.svg',
    'pattern-09-sasirangan.svg',
    'pattern-10-lattice.svg'
  ];

  function hash(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = (h * 31 + str.charCodeAt(i)) >>> 0;
    }
    return h;
  }

  function run() {
    var els = document.querySelectorAll('.photo-placeholder');
    if (!els.length) return;
    var base = RANDOM_EACH_VISIT
      ? Math.floor(Math.random() * FILES.length)
      : hash(location.pathname) % FILES.length;
    for (var i = 0; i < els.length; i++) {
      // 한 페이지에 배너가 여러 개여도 서로 다른 문양이 나오도록 3칸씩 건너뜁니다.
      var idx = (base + i * 3) % FILES.length;
      els[i].style.backgroundImage = 'url("' + BASE + FILES[idx] + '")';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
