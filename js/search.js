/* ─────────────────────────────────────────────
   안내문 검색 모듈
   - 모든 페이지 상단(첫 버튼 그리드 위)에 검색창을 붙인다.
   - 검색 목록은 components/*.html 의 버튼(data-ko / data-en)에서 자동으로 만든다.
     → 버튼을 추가·수정하면 검색에도 자동 반영된다. (아래 SEARCH_SOURCES 에 없는 새 페이지만 추가)
   - 연관 키워드는 SEARCH_KEYWORDS 에 버튼의 data-ko 값을 키로 적는다.
   - 결과 선택 시:
       · 지금 페이지에 있는 버튼 → 그 자리에서 열기
       · 다른 페이지의 버튼     → goPage('x.html?open=<data-ko>') 로 이동 후 자동으로 열기
       · 페이지 이동 버튼       → 그 페이지로 이동
       · 지점 링크(카카오 등)   → openClinicLink
   - clinic.js / i18n.js / viewer.js 다음, main.js 앞에서 로드한다.
   ───────────────────────────────────────────── */

/* 검색 대상 컴포넌트 → 그 컴포넌트가 들어 있는 페이지.
   hygiene 은 stretch-guide 안에 같은 버튼이 있으므로 중복을 피하려고 넣지 않는다. */
const SEARCH_SOURCES = [
  ['nav',           'index.html'],
  ['injection',     'injection.html'],
  ['medication',    'medication.html'],
  ['bodyparts',     'bodyparts.html'],
  ['trauma',        'trauma.html'],
  ['brace',         'brace.html'],
  ['stretch',       'stretch.html'],
  ['stretch-guide', 'stretch-guide.html'],
  ['fees',          'fees.html']
];

/* 한 페이지에 섹션이 둘 이상일 때 결과 옆에 보여줄 섹션 이름 (그리드 id 기준) */
const SEARCH_GRID_LABELS = {
  hygieneGrid: { ko: '위생교육', en: 'Health education' }
};

/* 연관 키워드: 버튼 data-ko 값 → 키워드 목록 (한/영 섞어서 적어도 된다) */
const SEARCH_KEYWORDS = {
  /* ── 홈 ── */
  '주사치료 후 주의사항': ['주사', '주사 후', '샤워', '목욕', '음주', '술', '사우나', '수영', 'injection', 'shower', 'alcohol'],
  '치료기간': ['치료 기간', '얼마나', '언제까지', '몇 번', '몇번', '통원', '내원', '병원 오는', 'how long', 'visits', 'duration'],
  '주사치료 및 시술 안내': ['주사', '시술', '뼈주사', '신경차단술', '연골주사', 'injection', 'procedure'],
  '혈압 측정 전 안내': ['혈압', '고혈압', '혈압계', '측정', 'blood pressure', 'bp'],
  '의약품 투약 및 식이요법': ['약', '복용', '처방', '통풍', '음식', '식단', 'medicine', 'drug', 'diet'],
  '부위별 맞춤 치료 방법': ['부위', '통증', '관절', '아파요', 'body part', 'pain'],
  '외상 및 일반 처치 안내': ['상처', '소독', '실밥', '흉터', '드레싱', 'wound', 'stitches', 'scar'],
  '보조기 착용 방법': ['보조기', '보호대', '붕대', '깁스', '목발', '팔걸이', 'brace', 'bandage', 'cast', 'crutch'],
  '재활 및 물리치료실 이용 방법': ['재활', '물리치료', '운동', '스트레칭', '찜질', 'rehab', 'physical therapy', 'exercise'],
  '비급여 및 서류 비용 안내': ['비용', '가격', '금액', '요금', '얼마', '서류', '진단서', '실비', '보험', 'fee', 'price', 'cost', 'insurance', 'document'],
  '안내문 추후 확인방법': ['카카오', '카톡', '다시 보기', '나중에', '저장', 'kakao', 'later'],
  '카카오 채널 추가': ['카카오', '카톡', '채널', '친구추가', 'kakao', 'channel'],

  /* ── 주사치료 및 시술 ── */
  '신경차단술이란?': ['뼈주사', '신경주사', '신경차단', '주사', 'nerve block', 'injection'],
  '신경차단술에 대한 오해와 진실': ['뼈주사', '스테로이드', '부작용', '오해', '진실', 'steroid', 'side effect', 'myth'],
  '연골주사란?': ['연골', '히알루론산', '무릎주사', '관절주사', '관절염', '퇴행성관절염', 'cartilage', 'hyaluronic', 'knee injection', 'arthritis'],

  /* ── 의약품 투약 및 식이요법 ── */
  '투약안내문': ['약', '복용', '복용법', '처방약', '진통제', '소염제', '부작용', 'medicine', 'painkiller', 'pill'],
  '통풍 식이요법': ['통풍', '요산', '음식', '식단', '맥주', '퓨린', 'gout', 'uric acid', 'diet', 'food'],

  /* ── 부위별 맞춤 치료 ── */
  '목': ['경추', '목디스크', '거북목', '일자목', '목통증', 'neck', 'cervical'],
  '어깨': ['오십견', '회전근개', '석회성건염', '충돌증후군', '어깨통증', 'shoulder', 'frozen shoulder', 'rotator cuff'],
  '팔꿈치': ['테니스엘보', '골프엘보', '엘보', '외상과염', 'elbow', 'tennis elbow', 'golfer'],
  '손목': ['손목터널증후군', '터널증후군', '건초염', '드퀘르벵', 'wrist', 'carpal tunnel'],
  '손가락': ['방아쇠수지', '손가락관절', '수지', 'finger', 'trigger finger'],
  '허리': ['요추', '허리디스크', '디스크', '협착증', '척추관협착증', '좌골신경통', '요통', 'back', 'lumbar', 'disc', 'sciatica'],
  '고관절': ['엉덩이', '골반', '대퇴골두', 'hip', 'pelvis'],
  '무릎': ['퇴행성관절염', '관절염', '연골', '반월상연골', '슬개골', 'knee', 'arthritis', 'meniscus'],
  '발목': ['발목염좌', '염좌', '삐었', '접질', '인대', 'ankle', 'sprain', 'ligament'],
  '발가락': ['무지외반증', '엄지발가락', 'toe', 'bunion'],
  '족저근막염': ['발바닥', '뒤꿈치', '발뒤꿈치', '발통증', 'plantar', 'heel', 'foot pain'],

  /* ── 외상 및 일반 처치 ── */
  '소독 및 실밥 제거 후 안내': ['소독', '실밥', '봉합', '상처', '드레싱', '샤워', 'wound', 'stitches', 'dressing'],
  '흉터 연고 사용법': ['흉터', '연고', '켈로이드', '흉', 'scar', 'ointment'],

  /* ── 보조기 착용 방법 ── */
  '쿨밴드 · 코반 착용 후 붓기관리법': ['붓기', '부종', '부었', '냉찜질', '압박', '쿨밴드', '코반', 'swelling', 'ice', 'compression'],
  '쇄골 붕대 착용법': ['쇄골', '쇄골골절', '8자붕대', '붕대', 'clavicle', 'collarbone'],
  '어깨 보조기(벨포밴드) 착용 방법': ['어깨', '보조기', '벨포', '팔걸이', 'shoulder', 'sling', 'velpo'],
  '어깨 보조기(벨포밴드) 푸는 방법': ['어깨', '보조기', '벨포', '벗는', '풀기', '푸는', 'shoulder', 'velpo', 'remove'],
  '어깨 보조기(울트라슬링) 착용 방법': ['어깨', '보조기', '울트라슬링', '팔걸이', '수술 후', 'shoulder', 'sling'],
  '손목 붕대 감는 방법': ['손목', '붕대', '압박붕대', 'wrist', 'bandage'],
  '손가락 붕대 감는 법': ['손가락', '붕대', 'finger', 'bandage'],
  '가슴 · 허리 보호대 착용 방법': ['허리보호대', '보호대', '흉요추', '압박골절', '허리', 'back brace', 'lumbar'],
  '복대 착용법': ['복대', '허리', '보호대', 'belt', 'abdominal binder'],
  '무릎 붕대 감는 법': ['무릎', '붕대', '압박붕대', 'knee', 'bandage'],
  '발목 붕대 감는 법': ['발목', '붕대', '염좌', 'ankle', 'bandage'],
  '발가락 붕대 감는 법': ['발가락', '붕대', 'toe', 'bandage'],
  '한쪽 목발 사용 방법': ['목발', '지팡이', '걷기', '걷는 법', 'crutch', 'walking'],
  '양쪽 목발 사용 방법': ['목발', '걷기', '걷는 법', 'crutches', 'walking'],
  '발목 반깁스 착용 시 걷는 법': ['깁스', '반깁스', '석고', '걷기', '발목', 'cast', 'splint', 'walking'],

  /* ── 재활 및 물리치료실 ── */
  '운동교육': ['운동', '재활운동', '홈트', 'exercise'],
  '스트레칭 가이드': ['스트레칭', '운동', '체조', 'stretching', 'exercise'],
  '기본 물리치료': ['물리치료', '전기치료', '온열치료', '찜질', '초음파', 'physical therapy', 'heat'],
  '신장분사치료': ['냉각스프레이', '스프레이', '쿨링', '냉각', 'spray', 'cryo'],
  '체외충격파치료': ['충격파', '쇼크웨이브', '석회', 'shockwave', 'eswt'],
  '고출력레이저치료': ['레이저', 'laser'],
  '온찜질 기간': ['온찜질', '찜질', '핫팩', '냉찜질', '얼음찜질', 'heat', 'hot pack', 'warm compress', 'ice'],

  /* ── 스트레칭 가이드 ── */
  '목 스트레칭 1': ['목', '경추', '거북목', '일자목', 'neck'],
  '목 스트레칭 2': ['목', '경추', '거북목', '일자목', 'neck'],
  '어깨 스트레칭': ['어깨', '오십견', '회전근개', 'shoulder'],
  '팔꿈치 스트레칭': ['팔꿈치', '엘보', '테니스엘보', '골프엘보', 'elbow', 'tennis elbow'],
  '손가락 스트레칭': ['손가락', '손', '손바닥', '뻣뻣', 'finger', 'hand'],
  '허리 스트레칭': ['허리', '디스크', '요통', 'back', 'lumbar'],
  '허리·고관절 스트레칭': ['허리', '고관절', '엉덩이', '골반', '폼롤러', 'hip', 'foam roller'],
  '허리·엉덩이 근육 운동': ['허리', '엉덩이', '코어', '근력', '둔근', 'glute', 'core'],
  '무릎 스트레칭': ['무릎', '관절염', '허벅지', 'knee'],
  '발목 스트레칭 1': ['발목', '종아리', '염좌', 'ankle', 'calf'],
  '발목 스트레칭 2': ['발목', '종아리', '염좌', 'ankle', 'calf'],

  /* ── 위생교육 (생활습관·자세·금지동작) ── */
  '목 위생교육': ['위생교육', '생활습관', '자세', '금지동작', '주의', '거북목', '목', 'posture', 'habits', 'neck'],
  '무릎 위생교육': ['위생교육', '생활습관', '자세', '금지동작', '주의', '관절염', '무릎', 'posture', 'habits', 'knee'],
  '발 위생교육': ['위생교육', '생활습관', '신발', '족저근막염', '발바닥', '발', 'foot', 'shoes', 'habits'],
  '팔꿈치 위생교육': ['위생교육', '생활습관', '금지동작', '주의', '엘보', '팔꿈치', 'elbow', 'habits'],
  '허리 위생교육': ['위생교육', '생활습관', '자세', '금지동작', '주의', '디스크', '허리', 'posture', 'habits', 'back'],
  '손목 위생교육': ['위생교육', '생활습관', '금지동작', '주의', '손목터널증후군', '손목', 'wrist', 'habits'],

  /* ── 비급여 및 서류 비용 ── */
  '비급여 항목 안내': ['비급여', '가격', '비용', '금액', '얼마', '도수치료', '충격파', '주사비', '실비', 'price', 'cost', 'fee'],
  '서류 비용 안내': ['서류', '진단서', '소견서', '영수증', '진료확인서', '진료비', '실비', '보험청구', 'document', 'certificate', 'receipt', 'insurance']
};

const SEARCH_OPEN_PARAM = 'open';
const SEARCH_MAX_RESULTS = 15;

let _searchIndexPromise = null;
let _searchResults = [];

/* 공백·가운뎃점·문장부호를 지우고 소문자로 → "쿨밴드 · 코반" 과 "쿨밴드코반" 이 같게 */
function searchNorm(s){
  return String(s || '').toLowerCase().replace(/[\s·・,.\-()?!/&'"]+/g, '');
}

function searchCurrentPage(){
  const last = location.pathname.split('/').pop();
  return last || 'index.html';
}

/* ── 검색 목록 만들기 (처음 검색할 때 한 번만) ── */
function loadSearchIndex(){
  if(_searchIndexPromise) return _searchIndexPromise;

  const ver = (typeof BANNER_VER !== 'undefined') ? ('?v=' + BANNER_VER) : '';
  _searchIndexPromise = Promise.all(SEARCH_SOURCES.map(([name, page]) =>
    fetch(`components/${name}.html${ver}`)
      .then(r => r.ok ? r.text() : '')
      .catch(() => '')
      .then(html => ({ page, html }))
  )).then(sources => {
    const entries = [];
    const seen    = new Set();
    const titles  = { 'index.html': { ko: '홈', en: 'Home' } };

    sources.forEach(({ page, html }) => {
      if(!html) return;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      doc.querySelectorAll('.nav-btn[data-ko]').forEach(btn => {
        const ko = btn.getAttribute('data-ko').trim();
        const en = (btn.getAttribute('data-en') || ko).trim();
        const onclick = btn.getAttribute('onclick') || '';
        const pageMatch = onclick.match(/openPage\('([^']+)'\)/);
        const linkMatch = onclick.match(/openClinicLink\('([^']+)'\)/);

        let entry;
        if(pageMatch){
          entry = { type: 'page', target: pageMatch[1] };
          if(!titles[pageMatch[1]]) titles[pageMatch[1]] = { ko, en };
        } else if(linkMatch){
          entry = { type: 'link', target: linkMatch[1] };
        } else {
          entry = { type: 'item', target: page };
        }

        const key = entry.type + ':' + (entry.type === 'item' ? ko : entry.target);
        if(seen.has(key)) return;
        seen.add(key);

        const grid = btn.closest('.nav-buttons');
        entry.ko      = ko;
        entry.en      = en;
        entry.page    = page;
        entry.section = grid && SEARCH_GRID_LABELS[grid.id] || null;
        entry.keys    = (SEARCH_KEYWORDS[ko] || []).map(searchNorm).filter(Boolean);
        entry.nko     = searchNorm(ko);
        entry.nen     = searchNorm(en);
        entries.push(entry);
      });
    });

    entries.forEach(e => { e.pageTitle = titles[e.page] || { ko: '', en: '' }; });
    return entries;
  });
  return _searchIndexPromise;
}

/* ── 점수: 낮을수록 위에 ── */
function searchScore(e, q){
  if(e.nko.startsWith(q) || e.nen.startsWith(q))       return 0;
  if(e.nko.includes(q)   || e.nen.includes(q))         return 1;
  if(e.keys.some(k => k === q))                         return 2;
  if(e.keys.some(k => k.includes(q)))                   return 3;
  /* "무릎이 아파요" 처럼 검색어가 더 긴 경우: 검색어 안에 이름·키워드가 들어 있으면 */
  if(e.nko.length >= 2 && q.includes(e.nko))            return 4;
  if(e.keys.some(k => k.length >= 2 && q.includes(k)))  return 5;
  const pt = e.pageTitle;
  if(searchNorm(pt.ko).includes(q) || searchNorm(pt.en).includes(q)) return 6;
  return -1;
}

function searchQuery(entries, raw){
  const q = searchNorm(raw);
  if(!q) return [];
  const clinic = (typeof getClinic === 'function') ? getClinic() : {};
  return entries
    .filter(e => e.type !== 'link' || clinic[e.target])          /* 이 지점에 없는 링크는 숨김 */
    .map((e, i) => ({ e, i, s: searchScore(e, q) }))
    .filter(r => r.s >= 0)
    .sort((a, b) => a.s - b.s || a.i - b.i)
    .slice(0, SEARCH_MAX_RESULTS)
    .map(r => r.e);
}

/* ── 화면 ── */
function searchLang(){
  return (typeof currentLangCode === 'function') ? currentLangCode() : 'ko';
}

function searchTexts(lang){
  return lang === 'en'
    ? { placeholder: 'Search guides (e.g. knee, injection, fee)', empty: 'No matching guide.', loading: 'Loading…', open: 'Open page', clear: 'Clear' }
    : { placeholder: '안내문 검색 (예: 무릎, 주사, 비용)',          empty: '찾는 안내문이 없어요.',  loading: '불러오는 중…', open: '페이지 이동', clear: '지우기' };
}

function mountSearch(){
  if(document.querySelector('.search-box')) return;
  const container = document.querySelector('.container');
  if(!container) return;

  const box = document.createElement('div');
  box.className = 'search-box';
  box.innerHTML = `
    <div class="search-field">
      <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>
      </svg>
      <input type="search" class="search-input" autocomplete="off" enterkeyhint="search">
      <button type="button" class="search-clear" hidden>×</button>
    </div>
    <ul class="search-results" role="listbox" hidden></ul>`;

  /* 첫 버튼 그리드 바로 위(홈: 배너 아래). 버튼이 없는 페이지는 상단 바 아래. */
  const firstGrid = container.querySelector('.nav-buttons');
  const topbar    = container.querySelector('.page-topbar');
  if(firstGrid)   firstGrid.insertAdjacentElement('beforebegin', box);
  else if(topbar) topbar.insertAdjacentElement('afterend', box);
  else            container.insertAdjacentElement('afterbegin', box);

  const input = box.querySelector('.search-input');
  const clear = box.querySelector('.search-clear');

  input.addEventListener('focus', loadSearchIndex, { once: true });
  input.addEventListener('input', () => {
    clear.hidden = !input.value;
    renderSearchResults();
  });
  input.addEventListener('keydown', ev => {
    if(ev.key === 'Enter'){
      ev.preventDefault();
      if(_searchResults[0]) selectSearchResult(_searchResults[0]);
    } else if(ev.key === 'Escape'){
      resetSearch();
      input.blur();
    }
  });
  clear.addEventListener('click', () => { resetSearch(); input.focus(); });

  box.querySelector('.search-results').addEventListener('click', ev => {
    const li = ev.target.closest('[data-idx]');
    if(li) selectSearchResult(_searchResults[Number(li.dataset.idx)]);
  });

  /* 바깥을 누르면 결과 닫기 */
  document.addEventListener('click', ev => {
    if(!box.contains(ev.target)) hideSearchResults();
  });

  applySearchLanguage(searchLang());
}

function hideSearchResults(){
  const list = document.querySelector('.search-results');
  if(list) list.hidden = true;
}

function resetSearch(){
  const input = document.querySelector('.search-input');
  const clear = document.querySelector('.search-clear');
  if(input) input.value = '';
  if(clear) clear.hidden = true;
  _searchResults = [];
  hideSearchResults();
}

function renderSearchResults(){
  const input = document.querySelector('.search-input');
  const list  = document.querySelector('.search-results');
  if(!input || !list) return;
  const raw  = input.value;
  const lang = searchLang();
  const t    = searchTexts(lang);

  if(!searchNorm(raw)){ _searchResults = []; list.hidden = true; return; }

  list.hidden = false;
  list.innerHTML = `<li class="search-msg">${t.loading}</li>`;

  loadSearchIndex().then(entries => {
    if(input.value !== raw) return;          /* 그 사이 더 입력했으면 버린다 */
    _searchResults = searchQuery(entries, raw);
    if(!_searchResults.length){
      list.innerHTML = `<li class="search-msg">${t.empty}</li>`;
      return;
    }
    list.innerHTML = _searchResults.map((e, i) => {
      const label = lang === 'en' ? e.en : e.ko;
      const where = e.type === 'page'
        ? t.open
        : [e.pageTitle[lang], e.section && e.section[lang]].filter(Boolean).join(' › ');
      return `<li class="search-item" role="option" data-idx="${i}">
          <span class="search-item-label">${escapeHtml(label)}</span>
          <span class="search-item-where">${escapeHtml(where)}</span>
        </li>`;
    }).join('');
  });
}

/* 언어 전환 시 i18n.js 의 applyLanguage 가 호출 */
function applySearchLanguage(lang){
  const t = searchTexts(lang);
  const input = document.querySelector('.search-input');
  const clear = document.querySelector('.search-clear');
  if(input){
    input.placeholder = t.placeholder;
    input.setAttribute('aria-label', t.placeholder);
  }
  if(clear) clear.setAttribute('aria-label', t.clear);
  if(input && input.value) renderSearchResults();
}

/* ── 선택 ── */
function findGuideButton(ko){
  const sel = '.nav-btn[data-ko="' + CSS.escape(ko) + '"]';
  return Array.from(document.querySelectorAll(sel))
    .find(b => b.offsetParent !== null) || null;   /* 지점 설정으로 숨겨진 버튼 제외 */
}

function revealGuideButton(btn){
  btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  btn.classList.add('search-hit');
  setTimeout(() => btn.classList.remove('search-hit'), 2200);
  /* 이미 열려 있으면 다시 누르면 닫히므로 그대로 둔다 */
  if(!btn.classList.contains('active')) btn.click();
}

function selectSearchResult(e){
  if(!e) return;
  resetSearch();
  document.querySelector('.search-input')?.blur();

  if(e.type === 'link'){ openClinicLink(e.target); return; }
  if(e.type === 'page'){ goPage(e.target); return; }

  /* 지금 페이지에 같은 버튼이 있으면 그 자리에서 연다 (예: 홈과 주사 페이지에 모두 있는 안내) */
  const here = findGuideButton(e.ko);
  if(here){ revealGuideButton(here); return; }

  goPage(e.page + '?' + SEARCH_OPEN_PARAM + '=' + encodeURIComponent(e.ko));
}

/* 검색으로 들어온 경우(?open=) 해당 버튼 자동 열기 */
function openFromSearchParam(){
  const url = new URL(location.href);
  const ko  = url.searchParams.get(SEARCH_OPEN_PARAM);
  if(!ko) return;
  /* 새로고침 시 다시 열리지 않도록 주소에서 지운다 (지점·언어 파라미터는 유지) */
  url.searchParams.delete(SEARCH_OPEN_PARAM);
  history.replaceState(null, '', url);

  const btn = findGuideButton(ko);
  if(btn) setTimeout(() => revealGuideButton(btn), 100);
}

/* main.js 가 컴포넌트 조립을 마치면 보내는 신호 */
document.addEventListener('components:ready', () => {
  mountSearch();
  openFromSearchParam();
});
