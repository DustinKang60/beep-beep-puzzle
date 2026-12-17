/* =====================================================
   빵빵 퍼즐 — catalog core
   카탈로그 등록 함수와 공통 그림 도우미.
   index.html보다 먼저, 다른 catalog/*.js보다 먼저 읽습니다.
   (file:// 더블클릭으로도 열리도록 module/fetch 없이 전역 BBP 사용)
   ===================================================== */
(function () {
  'use strict';
  const BBP = (window.BBP = window.BBP || {});
  const categories = [], items = [], scenes = {}, homes = {};

  /* ---------- 등록 ---------- */
  // 종류: { id, name:{ko,en,(fr)}, scene, motion:'wheels'|'hop', home }
  BBP.registerCategory = function (c) {
    if (!c || !c.id || !c.name) throw new Error('registerCategory: id, name 필요');
    if (categories.some(x => x.id === c.id)) return;
    categories.push(Object.assign({ scene: null, motion: 'hop', home: null }, c));
  };
  // 항목: { id, category, name:{ko,en}, scene(없으면 종류의 배경), sound, colorable, colors, defaultColor, playColors, art(opts) }
  BBP.registerItem = function (it) {
    if (!it || !it.id || !it.category || !it.name || typeof it.art !== 'function')
      throw new Error('registerItem: id, category, name, art 필요 (' + (it && it.id) + ')');
    if (items.some(x => x.id === it.id)) return;
    const colors = it.colors || [];
    items.push(Object.assign({
      sound: 'pop', colorable: false, colors, defaultColor: colors[0] || null,
      playColors: colors.filter(c => c !== 'white')
    }, it));
  };
  // 퍼즐 풍경: { id, w, h, markup, place:{x,y,w} }  (항목 그림 400×200을 놓을 자리)
  BBP.registerScene = function (s) { scenes[s.id] = s; };
  // 색깔 놀이의 '들어갈 곳': { id, w, h, base:{day,night}, door:{color:{day,night}}, hole:{x,y,w,h}, park:{x,y,w}, open }
  BBP.registerHome = function (h) { homes[h.id] = h; };

  // 소리: 항목의 sound 키가 index.html의 sfx에 없으면 여기서 찾음 → 새 소리도 index.html 수정 없이 추가
  // recipe: [[주파수, 길이(초), 파형, 크기, 시작(초), 끝주파수], ...]
  const sounds = {};
  BBP.registerSound = function (id, recipe) { sounds[id] = recipe; };
  BBP.sound = id => sounds[id];

  BBP.categories = () => categories.slice();
  BBP.items = () => items.slice();
  BBP.item = id => items.find(x => x.id === id);
  BBP.category = id => categories.find(x => x.id === id);
  BBP.scene = id => scenes[id];
  BBP.home = id => homes[id];

  /* ---------- 이름 ---------- */
  // 언어 키가 없으면 영어 → 한국어 순으로 대신 씀 (fr 추가 대비)
  BBP.nm = (obj, lang) => (obj && (obj[lang] || obj.en || obj.ko)) || '';

  /* ---------- 그림 변형: 실루엣 / 밤 ---------- */
  BBP.SIL = '#9AA4AE';
  BBP.NIGHT = { '#FFF1C4': '#8F959C', '#D2463D': '#6E2A27', '#F2A93B': '#8C6A2A', '#D9443B': '#7A3431', '#3A73C9': '#2F4566' };
  const NS = 'http://www.w3.org/2000/svg';
  const cache = new Map();

  function toNight(markup) {
    let s = markup;
    for (const [day, night] of Object.entries(BBP.NIGHT)) s = s.split(day).join(night).split(day.toLowerCase()).join(night);
    return s;
  }
  function toSilhouette(markup) {
    const doc = new DOMParser().parseFromString('<svg xmlns="' + NS + '">' + markup + '</svg>', 'image/svg+xml');
    const root = doc.documentElement;
    root.querySelectorAll('.detail, defs').forEach(n => n.remove());
    const shadow = root.querySelector('ellipse'); // 첫 번째 ellipse = 바닥 그림자 (규칙)
    if (shadow) shadow.remove();
    root.querySelectorAll('*').forEach(n => {
      const f = n.getAttribute('fill'), st = n.getAttribute('stroke');
      if (f !== 'none') n.setAttribute('fill', BBP.SIL);
      if (st && st !== 'none') n.setAttribute('stroke', BBP.SIL);
      n.removeAttribute('opacity'); n.removeAttribute('fill-opacity'); n.removeAttribute('stroke-opacity');
    });
    return Array.from(root.childNodes).map(n => new XMLSerializer().serializeToString(n)).join('')
      .replace(/ xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
  }
  // markup: 항목 원본 그림(안쪽 요소들). opts: {silhouette, night}
  BBP.variant = function (markup, opts) {
    opts = opts || {};
    const key = (opts.silhouette ? 's' : '') + (opts.night ? 'n' : '');
    if (!key) return markup;
    const ck = key + '|' + markup.length + '|' + markup.slice(0, 80) + markup.slice(-80);
    if (cache.has(ck)) return cache.get(ck);
    let s = markup;
    if (opts.night) s = toNight(s);
    if (opts.silhouette) s = toSilhouette(s);
    cache.set(ck, s);
    return s;
  };

  /* ---------- 같은 그림을 여러 번 그려도 id가 겹치지 않게 ---------- */
  // (숨겨진 설정 화면 안의 같은 id 그라데이션을 먼저 참조하면 색이 사라지는 문제 방지)
  let uid = 0;
  BBP.uniq = function (svg) {
    const ids = Array.from(new Set(Array.from(svg.matchAll(/\bid="([^"]+)"/g), m => m[1])));
    if (!ids.length) return svg;
    const n = '_' + (++uid);
    for (const id of ids) {
      svg = svg.split('id="' + id + '"').join('id="' + id + n + '"')
               .split('url(#' + id + ')').join('url(#' + id + n + ')')
               .split('href="#' + id + '"').join('href="#' + id + n + '"');
    }
    return svg;
  };

  /* ---------- 완성된 <svg> 문자열 ---------- */
  // 항목 그림 (viewBox 0 0 400 200, 바닥선 y=183)
  BBP.itemSVG = function (item, opts) {
    opts = Object.assign({ color: item.defaultColor }, opts || {});
    return BBP.uniq('<svg viewBox="0 0 400 200" xmlns="' + NS + '" aria-hidden="true">' + item.art(opts) + '</svg>');
  };
  BBP.itemG = function (item, opts) { // <svg> 안에 넣을 그룹 (id는 호출한 쪽에서 uniq)
    opts = Object.assign({ color: item.defaultColor }, opts || {});
    return item.art(opts);
  };
  // 정면 그림(200×170, 바닥 160)을 옆모습과 같은 400×200 칸에 맞춰 놓음. 없으면 null
  BBP.frontG = function (item, color) {
    const f = item.front && item.front[color];
    return f ? '<g transform="translate(43,-68.4) scale(1.571)">' + f + '</g>' : null;
  };
  // 풍경 안의 항목. sink: 그만큼 내려(빼기면 올려) 물에 맞추고, 그림자(첫 ellipse)는 제자리에 둠
  BBP.placedG = function (item, opts) {
    const g = BBP.itemG(item, opts), d = item.sink;
    return d ? '<g transform="translate(0,' + d + ')">' + g.replace('<ellipse ', '<ellipse transform="translate(0,' + -d + ')" ') + '</g>' : g;
  };
  // 퍼즐 풍경 + 항목
  BBP.sceneSVG = function (sceneId, item, opts, extraClass) {
    const sc = scenes[sceneId] || scenes.road;
    const k = sc.place.w / 400;
    return BBP.uniq('<svg viewBox="0 0 ' + sc.w + ' ' + sc.h + '" preserveAspectRatio="none" xmlns="' + NS + '" aria-hidden="true">' +
      sc.markup + (item ? '<g class="' + (extraClass || '') + '" transform="translate(' + sc.place.x + ',' + sc.place.y + ') scale(' + k + ')">' +
      BBP.placedG(item, opts) + '</g>' : '') + '</svg>');
  };
  // 집(차고) : 바탕 → 주차된 항목 자리 → 문
  BBP.homeSVG = function (homeId, color, opts) {
    const h = homes[homeId]; opts = opts || {};
    const tod = opts.night ? 'night' : 'day';
    const door = (h.door[color] || h.door[Object.keys(h.door)[0]])[tod];
    return BBP.uniq('<svg viewBox="0 0 ' + h.w + ' ' + h.h + '" xmlns="' + NS + '" aria-hidden="true">' +
      h.base[tod] + '<g class="parked"></g>' + door.replace('class="garage-door"', 'class="garage-door' + (opts.closed ? '' : ' open') + '"') + '</svg>');
  };
  BBP.parkedG = function (homeId, item, opts) {
    const h = homes[homeId], k = h.park.w / 400;
    return BBP.uniq('<g transform="translate(' + h.park.x + ',' + h.park.y + ') scale(' + k + ')">' + ((opts && opts.front && BBP.frontG(item, opts.color)) || BBP.itemG(item, opts)) + '</g>');
  };
})();
