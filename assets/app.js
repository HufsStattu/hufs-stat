/* 한국외국어대학교 통계학과 웹사이트
   내용은 구글 시트에서 읽어옵니다. 시트 연결은 config.js 에서 합니다. */
(function () {
  'use strict';

  var CFG = window.SITE_CONFIG || {};
  var SHEET_ID = (CFG.SHEET_ID || '').trim();
  var PAGE = document.body.getAttribute('data-page');

  /* ---------- 예시 데이터 (시트를 연결하기 전 미리보기용) ---------- */
  var EVENTS = ['새내기 새로배움터', '우리가 만날 확률', '개강총회', '신구대면식', '통계 WORKSHOP (MT)', '간식행사', '해오름식', '스승의 날', '자연과학대학 체육대전', '졸업자 선배특강'];
  var SAMPLE = {
    '설정': [
      ['학생회 기수', '제33대'], ['학생회 이름', '[학생회 이름]'], ['슬로건', '[학생회 슬로건 · 한두 문장 소개]'],
      ['임기', '[2026.00 – 2026.00]'], ['학생회실', '[건물 · 호수]'], ['인스타그램', '[@계정]'],
      ['학생회 로고 링크', 'assets/img/axis-logo-dark.png'],
      ['학생회 이메일', '[학생회 이메일]'], ['학과 사무실', '[학과 사무실 위치]'], ['학과 전화번호', '[전화번호]'],
      ['STAT-UP 소개', '[STAT-UP 소개 문구]'], ['STAT-UP 설문 링크', 'https://forms.gle/AkF1GBHXHND8t6FN9']
    ].map(function (r) { return { '항목': r[0], '값': r[1] }; }),
    '공지': [
      { '분류': '공지', '제목': '이번 학기 학생회 활동은 3월 3일에 시작됩니다!', '작성': '학생회', '날짜': '2025-03-03', '본문': '[본문 내용]' },
      { '분류': '공지', '제목': '[공지 제목]', '작성': '학생회', '날짜': '[날짜]', '본문': '[본문 내용]' },
      { '분류': '회의록', '제목': '[회의록 제목]', '작성': '총무부', '날짜': '[날짜]', '본문': '[회의 내용]' },
      { '분류': '회의록', '제목': '[회의록 제목]', '작성': '총무부', '날짜': '[날짜]', '본문': '[회의 내용]' },
      { '분류': '학과소식', '제목': '[학과 소식 제목]', '작성': '과대', '날짜': '[날짜]', '본문': '[본문 내용]' },
      { '분류': '자유', '제목': '[게시글 제목]', '작성': '익명', '날짜': '[날짜]', '본문': '[본문 내용]' }
    ],
    '일정': [],
    '행사목록': EVENTS.map(function (e) { return { '행사': e, '시기': '', '대표 사진 링크': '' }; }),
    '갤러리': EVENTS.slice(0, 6).map(function (e) { return { '행사': e, '사진 링크': '', '설명': '' }; }),
    '학생회': [
      { '구분': '임원', '직책·부서': '학생회장', '이름': '[이름]', '소개': '[학번 · 한 줄 인사]', '사진 링크': '' },
      { '구분': '임원', '직책·부서': '부학생회장', '이름': '[이름]', '소개': '[학번 · 한 줄 인사]', '사진 링크': '' },
      { '구분': '부서', '직책·부서': '총무부', '이름': '부장 [이름]', '소개': '부원 [이름, 이름]' },
      { '구분': '부서', '직책·부서': '기획부', '이름': '부장 [이름]', '소개': '부원 [이름, 이름]' },
      { '구분': '부서', '직책·부서': '홍보부', '이름': '부장 [이름]', '소개': '부원 [이름, 이름]' },
      { '구분': '부서', '직책·부서': '복지부', '이름': '부장 [이름]', '소개': '부원 [이름, 이름]' },
      { '구분': '부서', '직책·부서': '과대', '이름': '[이름]', '소개': '[학년별 과대]' }
    ],
    '공약': [1, 2, 3].map(function () { return { '제목': '[공약 제목]', '설명': '[공약 설명]' }; }),
    'STAT-UP': [
      { '제목': '통계학과 졸업자 선배 강연 1', '날짜': '3월 7일', '링크': '' },
      { '제목': '통계학과 졸업자 선배 강연 2', '날짜': '5월 20일', '링크': '' }
    ],
    '역대학생회': [
      { '기수': '제32대', '이름': 'AXIS', '임기': '[임기]', '로고 링크': 'assets/img/axis-logo-dark.png', '슬로건': '[슬로건]', '학생회장': '[이름]', '부학생회장': '[이름]', '주요 활동': '새내기 새로배움터\n개강총회\n통계 WORKSHOP (MT)\n졸업자 선배특강', '기록 링크': 'https://app.notion.com/p/32-AXIS-310254f1981f80be9750c69ca609590c' },
      { '기수': '제31대', '이름': '[학생회 이름]', '임기': '[임기]', '로고 링크': '', '슬로건': '[슬로건]', '학생회장': '[이름]', '부학생회장': '[이름]', '주요 활동': '[주요 활동]', '기록 링크': '' }
    ],
    '문구': [{"페이지": "홈", "위치": "첫 화면 · 작은 라벨", "키": "홈.첫화면.라벨", "문구": "한국외국어대학교 자연과학대학"}, {"페이지": "홈", "위치": "첫 화면 · 큰 제목", "키": "홈.첫화면.제목", "문구": "숫자 너머의\n이야기를 읽다."}, {"페이지": "홈", "위치": "첫 화면 · 설명", "키": "홈.첫화면.설명", "문구": "한국외국어대학교 통계학과의 공지와 행사, 학생회, 선배들의 이야기를 한곳에서 만나보세요."}, {"페이지": "홈", "위치": "첫 화면 · 검은 버튼", "키": "홈.첫화면.버튼1", "문구": "최신 소식 보기"}, {"페이지": "홈", "위치": "첫 화면 · 회색 버튼", "키": "홈.첫화면.버튼2", "문구": "행사 갤러리"}, {"페이지": "홈", "위치": "공지 섹션 · 제목", "키": "홈.공지.제목", "문구": "놓치면 안 될\n학과 소식"}, {"페이지": "홈", "위치": "학생회 배너 · 제목 ({기수}는 설정 탭 값으로 바뀜)", "키": "홈.학생회.제목", "문구": "{기수} 통계학과 학생회를\n소개합니다"}, {"페이지": "홈", "위치": "학생회 배너 · 설명", "키": "홈.학생회.설명", "문구": "학생회 구성, 공약, 행사 일정과 회의록을 확인해보세요."}, {"페이지": "홈", "위치": "학회 섹션 · 제목", "키": "홈.학회.제목", "문구": "함께 공부하는 학회"}, {"페이지": "홈", "위치": "행사 아카이브 · 제목", "키": "홈.행사.제목", "문구": "함께한 순간들"}, {"페이지": "홈", "위치": "STAT-UP · 제목", "키": "홈.STATUP.제목", "문구": "먼저 걸어간 선배들이\n들려주는 진로 이야기"}, {"페이지": "홈", "위치": "STAT-UP · 설문 버튼", "키": "홈.STATUP.버튼", "문구": "다음 강연 수요 조사 참여"}, {"페이지": "홈", "위치": "Q&A · 제목", "키": "홈.QNA.제목", "문구": "궁금한 건 익명으로 편하게"}, {"페이지": "홈", "위치": "Q&A · 설명", "키": "홈.QNA.설명", "문구": "이름 없이 질문하고, 재학생과 졸업생 선배가 답해요."}, {"페이지": "홈", "위치": "Q&A · 첫째 카드 제목", "키": "홈.QNA.카드1제목", "문구": "재학생 간 Q&A"}, {"페이지": "홈", "위치": "Q&A · 첫째 카드 설명", "키": "홈.QNA.카드1설명", "문구": "수강신청, 전공 수업, 학교생활"}, {"페이지": "홈", "위치": "Q&A · 둘째 카드 제목", "키": "홈.QNA.카드2제목", "문구": "졸업생 · 재학생 Q&A"}, {"페이지": "홈", "위치": "Q&A · 둘째 카드 설명", "키": "홈.QNA.카드2설명", "문구": "진로, 취업, 대학원"}, {"페이지": "학생회", "위치": "공약 · 제목", "키": "학생회.공약.제목", "문구": "우리가 약속한 것들"}, {"페이지": "학생회", "위치": "조직도 · 제목", "키": "학생회.조직도.제목", "문구": "함께하는 사람들"}, {"페이지": "학생회", "위치": "행사 일정 · 제목", "키": "학생회.일정.제목", "문구": "행사 일정"}, {"페이지": "학생회", "위치": "행사 일정 · 설명", "키": "학생회.일정.설명", "문구": "날짜를 누르면 그날의 일정을 볼 수 있어요."}, {"페이지": "학생회", "위치": "문의 · 제목", "키": "학생회.문의.제목", "문구": "학생회에 하고 싶은 말이\n있나요?"}, {"페이지": "학생회", "위치": "문의 · 버튼", "키": "학생회.문의.버튼", "문구": "건의하기"}, {"페이지": "역대 학생회", "위치": "제목", "키": "역대.제목", "문구": "역대 학생회"}, {"페이지": "역대 학생회", "위치": "설명", "키": "역대.설명", "문구": "통계학과를 이끌어 온 학생회들의 이름과 활동을 모아뒀어요. 카드를 누르면 자세히 볼 수 있어요."}, {"페이지": "학회", "위치": "제목", "키": "학회.제목", "문구": "학회"}, {"페이지": "학회", "위치": "설명", "키": "학회.설명", "문구": "통계학과 학생들이 함께 공부하고 프로젝트하는 학회를 소개해요."}, {"페이지": "공지·게시판", "위치": "제목", "키": "공지.제목", "문구": "공지·게시판"}, {"페이지": "공지·게시판", "위치": "설명", "키": "공지.설명", "문구": "학생회 공지와 회의록, 학과 소식을 모아봤어요."}, {"페이지": "갤러리", "위치": "제목", "키": "갤러리.제목", "문구": "함께한 순간들"}, {"페이지": "갤러리", "위치": "설명", "키": "갤러리.설명", "문구": "통계학과의 1년을 사진으로 남겼어요."}],
    '학회': [
      { '이름': 'HUFS DATA LAB', '분야': '[분야]', '한 줄 소개': '[한 줄 소개]', '소개': '[학회 소개 · 어떤 공부와 프로젝트를 하는지]', '주요 활동': '[활동 1]\n[활동 2]\n[활동 3]', '모집 상태': '모집 예정', '모집 시기': '[모집 시기]', '모집 대상': '[모집 대상]', '지원 링크': '', '인스타그램 링크': '', '로고 링크': '', '대표 사진 링크': '' },
      { '이름': '[보험학회 이름]', '분야': '보험', '한 줄 소개': '[한 줄 소개]', '소개': '[학회 소개 · 어떤 공부와 프로젝트를 하는지]', '주요 활동': '[활동 1]\n[활동 2]\n[활동 3]', '모집 상태': '모집 예정', '모집 시기': '[모집 시기]', '모집 대상': '[모집 대상]', '지원 링크': '', '인스타그램 링크': '', '로고 링크': '', '대표 사진 링크': '' }
    ]
  };

  /* ---------- 도우미 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function isUrl(s) { return /^https?:\/\//i.test(String(s || '').trim()); }
  function safeUrl(s) { s = String(s || '').trim(); return isUrl(s) ? s : ''; }
  function linkify(text) {
    return esc(text).replace(/https?:\/\/[^\s<]+/g, function (u) {
      return '<a href="' + u + '" target="_blank" rel="noopener">' + u + '</a>';
    });
  }
  // 구글 드라이브 공유 링크 → 이미지 주소
  function img(url) {
    url = String(url || '').trim();
    if (/^assets\/[\w\/.-]+$/.test(url)) return url;
    if (!isUrl(url)) return '';
    var m = url.match(/\/d\/([\w-]{20,})/) || url.match(/[?&]id=([\w-]{20,})/);
    if (/drive\.google\.com|docs\.google\.com/.test(url) && m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1600';
    return url;
  }
  function bg(url) { var u = img(url); return u ? ' style="background-image:url(\'' + u.replace(/'/g, '%27') + '\')"' : ''; }
  function parseDate(s) {
    var m = String(s || '').trim().match(/^(\d{4})[-.\/](\d{1,2})[-.\/](\d{1,2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function fmtDate(s) {
    var d = parseDate(s);
    if (!d) return String(s || '');
    return d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0');
  }
  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function nonEmpty(rows) { return rows.filter(function (r) { return Object.keys(r).some(function (k) { return String(r[k] || '').trim(); }); }); }
  function lines(s) { return String(s || '').split(/\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function histLink(h) { return safeUrl(h['기록 링크'] || h['링크']); }
  function badge(st) {
    st = String(st || '').trim(); if (!st) return '';
    var c = /중/.test(st) ? 'open' : /예정/.test(st) ? 'soon' : 'closed';
    return '<span class="badge ' + c + '">' + esc(st) + '</span>';
  }
  function initials(name) { return esc(String(name || '').replace(/[\[\]]/g, '').trim().slice(0, 2) || '?'); }
  function param(k) { return new URLSearchParams(location.search).get(k) || ''; }

  // CSV 해석 (따옴표·줄바꿈 처리)
  function parseCSV(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    if (!rows.length) return [];
    var head = rows[0].map(function (h) { return h.trim(); });
    return rows.slice(1).map(function (r) {
      var o = {}; head.forEach(function (h, j) { o[h] = (r[j] || '').trim(); }); return o;
    });
  }

  var cache = {};
  function load(name) {
    if (cache[name]) return cache[name];
    if (!SHEET_ID) return (cache[name] = Promise.resolve(SAMPLE[name] || []));
    var url = 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(SHEET_ID) +
      '/gviz/tq?tqx=out:csv&headers=1&sheet=' + encodeURIComponent(name);
    return (cache[name] = fetch(url)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { return nonEmpty(parseCSV(t)); })
      .catch(function (e) { console.warn('[시트] "' + name + '" 탭을 읽지 못했어요:', e); return []; }));
  }
  function loadAll(names) { return Promise.all(names.map(load)); }
  function settingsMap(rows) { var m = {}; rows.forEach(function (r) { if (r['항목']) m[r['항목']] = r['값'] || ''; }); return m; }

  /* ---------- 머리글·바닥글 ---------- */
  var NAV = [
    ['council', 'council.html', '학생회', 'history'],
    ['clubs', 'clubs.html', '학회'],
    ['notice', 'notice.html', '공지·게시판'],
    ['gallery', 'gallery.html', '갤러리'],
    ['statup', 'index.html#statup', 'STAT-UP'],
    ['qna', 'index.html#qna', 'Q&amp;A']
  ];
  var LOGO = '<img src="assets/img/stat-logo-dark.png" alt="" width="84" height="30">';

  function header() {
    var links = NAV.map(function (n) {
      return '<a href="' + n[1] + '"' + (n[0] === PAGE || n[3] === PAGE ? ' aria-current="page"' : '') + '>' + n[2] + '</a>';
    }).join('');
    var el = document.createElement('header');
    el.className = 'hd';
    el.innerHTML =
      '<div class="wrap hd-in">' +
        '<a class="brand" href="index.html" aria-label="한국외국어대학교 통계학과 홈">' + LOGO + '<b>통계학과</b><span>한국외국어대학교</span></a>' +
        '<nav class="nav" aria-label="주 메뉴">' + links + '</nav>' +
        '<a class="pill e" href="council.html#contact">문의하기</a>' +
        '<button class="burger" type="button" aria-label="메뉴 열기" aria-expanded="false"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111827" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '</div>' +
      '<nav class="mnav" aria-label="모바일 메뉴">' + links + '<a href="council.html#contact">문의하기</a></nav>';
    document.body.insertBefore(el, document.body.firstChild);
    var b = $('.burger', el);
    b.addEventListener('click', function () {
      var open = el.classList.toggle('open');
      b.setAttribute('aria-expanded', String(open));
      b.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    $$('.mnav a', el).forEach(function (a) { a.addEventListener('click', function () { el.classList.remove('open'); }); });
  }

  function footer(S) {
    var el = document.createElement('footer');
    el.className = 'ft';
    var line1 = [S['학과 사무실'], S['학과 전화번호']].filter(Boolean).map(esc).join(' · ');
    var line2 = [S['학생회 이메일'], S['인스타그램']].filter(Boolean).map(esc).join(' · ');
    el.innerHTML =
      '<div class="wrap ft-in">' +
        '<div class="ft-top">' +
          '<div><b>한국외국어대학교 통계학과</b><p>' + line1 + (line1 && line2 ? '<br>' : '') + line2 + '</p></div>' +
          '<nav aria-label="하단 메뉴"><div><a href="council.html">학생회</a><a href="history.html">역대 학생회</a><a href="clubs.html">학회</a></div>' +
          '<div><a href="notice.html">공지·게시판</a><a href="gallery.html">갤러리</a><a href="index.html#statup">STAT-UP</a></div></nav>' +
        '</div>' +
        '<p class="word" aria-hidden="true">STATISTICS</p>' +
        '<p class="copy">© ' + new Date().getFullYear() + ' HUFS Department of Statistics</p>' +
      '</div>';
    document.body.appendChild(el);
  }

  /* ---------- 스크롤 등장 효과 ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' }) : null;
  function reveal() { $$('.rv:not(.in)').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); }); }

  /* ---------- 오버레이 공통 ---------- */
  var lastFocus = null;
  function openOv(ov) {
    lastFocus = document.activeElement;
    ov.classList.add('show'); document.body.style.overflow = 'hidden';
    var f = $('.x, .cl', ov); if (f) f.focus();
  }
  function closeOv(ov) {
    ov.classList.remove('show'); document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  /* ---------- 공지 행 ---------- */
  function catClass(c) { return c === '공지' ? 'c notice' : c === '학과소식' ? 'c news' : 'c'; }

  /* ===================== 홈 ===================== */
  function home() {
    loadAll(['설정', '공지', '일정', '행사목록', 'STAT-UP', '학회']).then(function (d) {
      var S = settingsMap(d[0]), notices = d[1], sched = d[2], events = d[3], talks = d[4], clubs = d[5];
      $('#home-clubs').innerHTML = clubs.map(function (c, i) {
        var lg = img(c['로고 링크']);
        return '<a class="club lift" href="clubs.html#club-' + (i + 1) + '"><div class="club-top">' +
          (lg ? '<span class="cl-logo"><img src="' + esc(lg) + '" alt=""></span>' : '<span class="cl-logo">' + initials(c['이름']) + '</span>') +
          badge(c['모집 상태']) + '</div><div><small>' + esc(c['분야']) + '</small><h3>' + esc(c['이름']) + '</h3><p>' + esc(c['한 줄 소개']) + '</p></div>' +
          '<span class="go">자세히 보기 <span class="ar">→</span></span></a>';
      }).join('');
      if (!clubs.length) $('#clubs-sec').style.display = 'none';
      footer(S);

      // 다가오는 행사
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var next = sched.map(function (r) { return { r: r, d: parseDate(r['날짜']) }; })
        .filter(function (x) { return x.d && x.d >= today; })
        .sort(function (a, b) { return a.d - b.d; })[0];
      $('#next-name').textContent = next ? next.r['행사 이름'] : '예정된 일정이 없어요';
      var nd = $('#next-date');
      if (next) nd.textContent = (next.d.getMonth() + 1) + '.' + next.d.getDate(); else nd.style.display = 'none';

      // 행사 띠
      var names = events.map(function (e) { return e['행사']; }).filter(Boolean);
      if (names.length) {
        var one = names.map(function (n) { return '<span>' + esc(n) + '</span><span class="s" aria-hidden="true">✦</span>'; }).join('');
        $('#marquee').innerHTML = one + '<span aria-hidden="true" style="display:contents">' + one + '</span>';
      } else $('#marquee-box').style.display = 'none';

      // 공지 3개
      $('#home-notice').innerHTML = notices.slice(0, 3).map(function (n, i) {
        return '<a class="row" href="notice.html?id=' + i + '"><span class="' + catClass(n['분류']) + '">' + esc(n['분류']) + '</span><span class="t">' + esc(n['제목']) + '</span><span class="m">' + esc(fmtDate(n['날짜'])) + '</span></a>';
      }).join('') || '<p class="empty">등록된 공지가 없어요.</p>';


      // 행사 아카이브
      $('#bento').innerHTML = events.slice(0, 5).map(function (e) {
        return '<a class="zm" href="gallery.html?event=' + encodeURIComponent(e['행사']) + '"><div class="ph"' + bg(e['대표 사진 링크']) + '></div>' +
          '<div class="cap">' + (e['시기'] ? '<small>' + esc(e['시기']) + '</small>' : '') + '<p>' + esc(e['행사']) + '</p></div></a>';
      }).join('');

      // STAT-UP
      if (S['STAT-UP 소개']) $('#statup-intro').textContent = S['STAT-UP 소개'];
      var sv = safeUrl(S['STAT-UP 설문 링크']);
      if (sv) $('#statup-survey').href = sv; else $('#statup-survey').style.display = 'none';
      $('#talks').innerHTML = talks.map(function (t, i) {
        var u = safeUrl(t['링크']);
        var inner = '<b>' + String(i + 1).padStart(2, '0') + '</b><div><p>' + esc(t['제목']) + '</p><small>' + esc(t['날짜']) + '</small></div>';
        return u ? '<a class="ltalk lift" href="' + esc(u) + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="ltalk lift">' + inner + '</div>';
      }).join('');

      // Q&A
      [['#qna-1', '재학생 Q&A 링크'], ['#qna-2', '졸업생 Q&A 링크']].forEach(function (q) {
        var el = $(q[0]), u = safeUrl(S[q[1]]);
        if (u) { el.href = u; el.target = '_blank'; el.rel = 'noopener'; }
        else { el.classList.add('disabled'); $('.go', el).textContent = '링크 준비 중'; el.removeAttribute('href'); }
      });
      reveal();
    });
  }

  /* ===================== 학생회 ===================== */
  function council() {
    var state = { y: 0, m: 0, sel: null, sched: [] };
    loadAll(['설정', '학생회', '공약', '일정', '공지', '역대학생회']).then(function (d) {
      var S = settingsMap(d[0]), people = d[1], pledges = d[2], notices = d[4], hist = d[5];
      state.sched = d[3];
      footer(S);
      document.title = (S['학생회 기수'] || '') + ' 학생회 | 한국외국어대학교 통계학과';

      $('#c-gen').textContent = (S['학생회 기수'] || '') + ' 통계학과 학생회';
      $('#c-name').textContent = S['학생회 이름'] || '';
      $('#c-slogan').textContent = S['슬로건'] || '';
      var facts = [['임기', S['임기']], ['학생회실', S['학생회실']], ['인스타그램', S['인스타그램']]].filter(function (f) { return f[1]; });
      $('#c-facts').innerHTML = facts.map(function (f) {
        var v = esc(f[1]);
        if (f[0] === '인스타그램' && safeUrl(S['인스타그램 링크'])) v = '<a href="' + esc(safeUrl(S['인스타그램 링크'])) + '" target="_blank" rel="noopener">' + v + '</a>';
        return '<div><small>' + f[0] + '</small><b>' + v + '</b></div>';
      }).join('');
      var lg = img(S['학생회 로고 링크']), ph = img(S['학생회 단체 사진 링크']), box = $('#c-logo');
      if (lg) box.innerHTML = '<img src="' + esc(lg) + '" alt="' + esc((S['학생회 이름'] || '') + ' 로고') + '">';
      else if (ph) { box.classList.add('photo'); box.style.backgroundImage = "url('" + ph.replace(/'/g, '%27') + "')"; box.innerHTML = ''; }
      else box.innerHTML = '<b class="big-init">' + esc(S['학생회 이름'] || S['학생회 기수'] || '') + '</b>';
      if (lg && ph) { $('#c-group').style.backgroundImage = "url('" + ph.replace(/'/g, '%27') + "')"; $('#c-group').style.display = 'block'; }

      $('#pledges').innerHTML = pledges.map(function (p, i) {
        return '<div class="pledge lift"><b>' + String(i + 1).padStart(2, '0') + '</b><div><h3>' + esc(p['제목']) + '</h3><p>' + esc(p['설명']) + '</p></div></div>';
      }).join('') || '<p class="empty">공약이 아직 등록되지 않았어요.</p>';

      $('#execs').innerHTML = people.filter(function (p) { return p['구분'] === '임원'; }).map(function (p) {
        return '<div class="exec lift"><div class="av"' + bg(p['사진 링크']) + '></div><div><small>' + esc(p['직책·부서']) + '</small><b>' + esc(p['이름']) + '</b><p>' + esc(p['소개']) + '</p></div></div>';
      }).join('');
      $('#depts').innerHTML = people.filter(function (p) { return p['구분'] !== '임원'; }).map(function (p) {
        return '<div class="dept lift"><h3>' + esc(p['직책·부서']) + '</h3><div><p>' + esc(p['이름']) + '</p><p>' + esc(p['소개']) + '</p></div></div>';
      }).join('');

      $('#minutes').innerHTML = notices.map(function (n, i) { return { n: n, i: i }; })
        .filter(function (x) { return x.n['분류'] === '회의록'; }).slice(0, 3).map(function (x) {
          return '<a class="row" href="notice.html?id=' + x.i + '"><span class="t">' + esc(x.n['제목']) + '</span><span class="m">' + esc(fmtDate(x.n['날짜'])) + '</span></a>';
        }).join('') || '<p class="empty">등록된 회의록이 없어요.</p>';

      $('#hist').innerHTML =
        '<div class="now"><small>현재</small><b>' + esc((S['학생회 기수'] || '') + ' ' + (S['학생회 이름'] || '')) + '</b><p>' + esc(S['임기'] || '') + '</p></div>' +
        hist.slice(0, 2).map(function (h, i) {
          return '<a class="lift" href="history.html#gen-' + (i + 1) + '"><small>' + esc(h['기수']) + '</small><b>' + esc(h['이름']) + '</b><p>' + esc(h['임기']) + '</p></a>';
        }).join('');

      var contacts = [S['학생회 이메일'], S['인스타그램']].filter(Boolean).map(esc).join(' · ');
      $('#contact-line').innerHTML = contacts;
      var sug = safeUrl(S['건의 링크']) || safeUrl(S['카카오톡 채널 링크']);
      if (sug) $('#suggest').href = sug; else $('#suggest').style.display = 'none';

      // 달력: 다가오는 첫 일정이 있는 달, 없으면 이번 달
      var t = new Date(); t.setHours(0, 0, 0, 0);
      state.y = t.getFullYear(); state.m = t.getMonth(); state.sel = t;
      drawCal();
      reveal();
    });

    function eventsOn(day) {
      return state.sched.filter(function (r) { var d = parseDate(r['날짜']); return d && sameDay(d, day); });
    }
    function drawCal() {
      var y = state.y, m = state.m, first = new Date(y, m, 1).getDay(), len = new Date(y, m + 1, 0).getDate();
      var today = new Date(); today.setHours(0, 0, 0, 0);
      $('#cal-title').textContent = y + '년 ' + (m + 1) + '월';
      var html = '';
      for (var i = 0; i < first; i++) html += '<span></span>';
      for (var dd = 1; dd <= len; dd++) {
        var day = new Date(y, m, dd), has = eventsOn(day).length > 0, on = state.sel && sameDay(day, state.sel);
        html += '<button type="button" data-d="' + dd + '" class="' + (has ? 'has ' : '') + (sameDay(day, today) ? 'today' : '') + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + (m + 1) + '월 ' + dd + '일' + (has ? ', 일정 있음' : '') + '">' + dd + '<i></i></button>';
      }
      $('#days').innerHTML = html;
      drawSel();
    }
    function drawSel() {
      var s = state.sel;
      $('#sel-label').textContent = (s.getMonth() + 1) + '월 ' + s.getDate() + '일';
      var evs = eventsOn(s);
      $('#sel-body').innerHTML = evs.length ? evs.map(function (e) {
        return '<div class="ev"><b>' + esc(e['행사 이름']) + '</b><span>' + esc([e['시간'], e['장소']].filter(Boolean).join(' · ')) + '</span></div>';
      }).join('') : '<p class="none">예정된 일정이 없어요</p>';
    }
    $('#days').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      state.sel = new Date(state.y, state.m, +b.getAttribute('data-d'));
      $$('#days button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      drawSel();
    });
    function go(k) { var d = new Date(state.y, state.m + k, 1); state.y = d.getFullYear(); state.m = d.getMonth(); state.sel = d; drawCal(); }
    $('#prev-m').addEventListener('click', function () { go(-1); });
    $('#next-m').addEventListener('click', function () { go(1); });

    // 목차 현재 위치 표시
    var secs = $$('main section[id]');
    if (io) {
      var sio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) $$('.subnav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
      secs.forEach(function (s) { sio.observe(s); });
    }
  }

  /* ===================== 공지·게시판 ===================== */
  function notice() {
    var PER = 10;
    var st = { tab: param('cat') || '전체', q: '', page: 1, rows: [] };
    var ov = $('#drawer');
    loadAll(['설정', '공지']).then(function (d) {
      footer(settingsMap(d[0]));
      st.rows = d[1].map(function (r, i) { r._i = i; return r; });
      var cats = ['전체', '공지', '회의록', '학과소식', '자유'];
      d[1].forEach(function (r) { if (r['분류'] && cats.indexOf(r['분류']) < 0) cats.push(r['분류']); });
      if (cats.indexOf(st.tab) < 0) st.tab = '전체';
      $('#tabs').innerHTML = cats.map(function (c) { return '<button type="button" role="tab" data-c="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
      draw();
      var id = param('id');
      if (id !== '' && st.rows[+id]) openPost(st.rows[+id]);
    });
    function filtered() {
      var q = st.q.toLowerCase();
      return st.rows.filter(function (r) {
        return (st.tab === '전체' || r['분류'] === st.tab) &&
          (!q || (r['제목'] + ' ' + r['본문']).toLowerCase().indexOf(q) >= 0);
      });
    }
    function draw() {
      $$('#tabs button').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-c') === st.tab)); });
      var list = filtered(), pages = Math.max(1, Math.ceil(list.length / PER));
      if (st.page > pages) st.page = pages;
      $('#board').innerHTML = list.slice((st.page - 1) * PER, st.page * PER).map(function (r) {
        return '<button type="button" class="row" data-i="' + r._i + '"><span class="' + catClass(r['분류']) + '">' + esc(r['분류']) + '</span><span class="t">' + esc(r['제목']) + '</span><span class="m" style="width:72px">' + esc(r['작성']) + '</span><span class="m" style="width:96px">' + esc(fmtDate(r['날짜'])) + '</span><span class="go" aria-hidden="true">→</span></button>';
      }).join('') || '<p class="empty">' + (st.q ? '검색 결과가 없어요.' : '등록된 글이 없어요.') + '</p>';
      var p = '';
      if (pages > 1) for (var i = 1; i <= pages; i++) p += '<button type="button" data-p="' + i + '"' + (i === st.page ? ' aria-current="page"' : '') + '>' + i + '</button>';
      $('#pager').innerHTML = p;
    }
    function openPost(r) {
      $('#d-cat').className = catClass(r['분류']); $('#d-cat').textContent = r['분류'];
      $('#d-title').textContent = r['제목'];
      $('#d-meta').textContent = [r['작성'], fmtDate(r['날짜'])].filter(Boolean).join(' · ');
      $('#d-body').innerHTML = linkify(r['본문'] || '');
      openOv(ov);
    }
    $('#tabs').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.tab = b.getAttribute('data-c'); st.page = 1; draw();
    });
    $('#q').addEventListener('input', function (e) { st.q = e.target.value.trim(); st.page = 1; draw(); });
    $('#board').addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (b) openPost(st.rows[+b.getAttribute('data-i')]);
    });
    $('#pager').addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]'); if (!b) return;
      st.page = +b.getAttribute('data-p'); draw(); window.scrollTo({ top: $('#board').offsetTop - 200, behavior: 'smooth' });
    });
    $$('[data-close]', ov).forEach(function (b) { b.addEventListener('click', function () { closeOv(ov); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('show')) closeOv(ov); });
  }

  /* ===================== 갤러리 ===================== */
  function gallery() {
    var st = { ev: param('event') || '전체', photos: [], view: [], open: -1 };
    var ov = $('#lightbox');
    loadAll(['설정', '행사목록', '갤러리']).then(function (d) {
      footer(settingsMap(d[0]));
      var evs = d[1].map(function (e) { return e['행사']; }).filter(Boolean);
      st.photos = d[2].map(function (p) { return { ev: p['행사'], src: img(p['사진 링크']), desc: p['설명'] }; });
      st.photos.forEach(function (p) { if (p.ev && evs.indexOf(p.ev) < 0) evs.push(p.ev); });
      var all = ['전체'].concat(evs);
      if (all.indexOf(st.ev) < 0) st.ev = '전체';
      $('#chips').innerHTML = all.map(function (c) { return '<button type="button" role="tab" data-e="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
      draw();
    });
    function draw() {
      $$('#chips button').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-e') === st.ev)); });
      // 시트 연결 전에는 사진 자리를 회색 상자로 보여줌
      st.view = st.photos.filter(function (p) { return (p.src || !SHEET_ID) && (st.ev === '전체' || p.ev === st.ev); });
      var H = [260, 360, 300, 420, 280, 340];
      $('#masonry').innerHTML = st.view.map(function (p, i) {
        var pic = p.src
          ? '<img src="' + esc(p.src) + '" alt="' + esc(p.desc || p.ev) + '" loading="lazy" referrerpolicy="no-referrer">'
          : '<span class="ph" style="display:block;height:' + H[i % H.length] + 'px"></span>';
        return '<button type="button" data-i="' + i + '" aria-label="' + esc(p.ev) + ' 사진 크게 보기">' + pic + '<span class="cap">' + esc(p.ev) + '</span></button>';
      }).join('');
      $('#g-empty').style.display = st.view.length ? 'none' : 'block';
    }
    function show(i) {
      var n = st.view.length; if (!n) return;
      st.open = (i + n) % n;
      var p = st.view[st.open];
      $('#lb-pic').style.backgroundImage = p.src ? "url('" + p.src.replace(/'/g, '%27') + "')" : 'linear-gradient(160deg,#E7EAEE,#D3D8DF)';
      $('#lb-pic').setAttribute('aria-label', p.desc || p.ev);
      $('#lb-ev').textContent = p.ev;
      $('#lb-pos').textContent = (p.desc ? p.desc + ' · ' : '') + (st.open + 1) + ' / ' + n;
    }
    $('#chips').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.ev = b.getAttribute('data-e'); draw();
      history.replaceState(null, '', st.ev === '전체' ? 'gallery.html' : 'gallery.html?event=' + encodeURIComponent(st.ev));
    });
    $('#masonry').addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (!b) return;
      show(+b.getAttribute('data-i')); openOv(ov);
    });
    $('#lb-prev').addEventListener('click', function () { show(st.open - 1); });
    $('#lb-next').addEventListener('click', function () { show(st.open + 1); });
    $$('[data-close]', ov).forEach(function (b) { b.addEventListener('click', function () { closeOv(ov); }); });
    document.addEventListener('keydown', function (e) {
      if (!ov.classList.contains('show')) return;
      if (e.key === 'Escape') closeOv(ov);
      if (e.key === 'ArrowLeft') show(st.open - 1);
      if (e.key === 'ArrowRight') show(st.open + 1);
    });
  }

  /* ===================== 역대 학생회 ===================== */
  function historyPage() {
    var ov = $('#drawer'), list = [];
    loadAll(['설정', '역대학생회']).then(function (d) {
      var S = settingsMap(d[0]);
      footer(S);
      list = [{ now: true, '기수': S['학생회 기수'], '이름': S['학생회 이름'], '임기': S['임기'], '로고 링크': S['학생회 로고 링크'], '슬로건': S['슬로건'] }].concat(d[1]);
      $('#gens').innerHTML = list.map(function (h, i) {
        var lg = img(h['로고 링크']);
        return '<button type="button" class="gen lift rv" id="gen-' + i + '" data-i="' + i + '">' +
          '<span class="gen-logo">' + (lg ? '<img src="' + esc(lg) + '" alt="" loading="lazy">' : '<b>' + esc(h['기수']) + '</b>') + '</span>' +
          '<span class="gen-meta"><small>' + (h.now ? '<em>현재</em> ' : '') + esc(h['기수']) + '</small><strong>' + esc(h['이름']) + '</strong><span>' + esc(h['임기']) + '</span>' +
          (h['슬로건'] ? '<span class="sl">' + esc(h['슬로건']) + '</span>' : '') + '</span></button>';
      }).join('');
      reveal();
      var m = location.hash.match(/^#gen-(\d+)$/);
      if (m && list[+m[1]]) setTimeout(function () { var el = $('#gen-' + m[1]); el.scrollIntoView({ block: 'center' }); el.classList.add('in'); }, 300);
    });
    $('#gens').addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]'); if (!b) return;
      var h = list[+b.getAttribute('data-i')];
      if (h.now) { location.href = 'council.html'; return; }
      var lg = img(h['로고 링크']), u = histLink(h);
      $('#h-logo').innerHTML = lg ? '<img src="' + esc(lg) + '" alt="' + esc(h['이름']) + ' 로고">' : '<b>' + esc(h['기수']) + '</b>';
      $('#h-gen').textContent = h['기수'] || '';
      $('#h-title').textContent = h['이름'] || '';
      $('#h-meta').textContent = [h['임기'], h['슬로건']].filter(Boolean).join(' · ');
      var people = [['학생회장', h['학생회장']], ['부학생회장', h['부학생회장']]].filter(function (p) { return p[1]; });
      var acts = lines(h['주요 활동']);
      $('#h-body').innerHTML =
        (people.length ? '<dl class="kv">' + people.map(function (p) { return '<dt>' + p[0] + '</dt><dd>' + esc(p[1]) + '</dd>'; }).join('') + '</dl>' : '') +
        (acts.length ? '<h3 class="mini">주요 활동</h3><ul class="acts">' + acts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        (u ? '<a class="btn btn-dark e" href="' + esc(u) + '" target="_blank" rel="noopener" style="margin-top:32px">기록 보기 <span class="ar">→</span></a>' : '');
      openOv(ov);
    });
    $$('[data-close]', ov).forEach(function (b) { b.addEventListener('click', function () { closeOv(ov); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('show')) closeOv(ov); });
  }

  /* ===================== 학회 ===================== */
  function clubsPage() {
    loadAll(['설정', '학회']).then(function (d) {
      footer(settingsMap(d[0]));
      var cs = d[1];
      $('#club-cards').innerHTML = cs.map(function (c, i) {
        var lg = img(c['로고 링크']);
        return '<a class="club lift" href="#club-' + (i + 1) + '"><div class="club-top">' +
          (lg ? '<span class="cl-logo"><img src="' + esc(lg) + '" alt=""></span>' : '<span class="cl-logo">' + initials(c['이름']) + '</span>') +
          badge(c['모집 상태']) + '</div><div><small>' + esc(c['분야']) + '</small><h3>' + esc(c['이름']) + '</h3><p>' + esc(c['한 줄 소개']) + '</p></div>' +
          '<span class="go">자세히 보기 <span class="ar">↓</span></span></a>';
      }).join('') || '<p class="empty">등록된 학회가 없어요.</p>';
      $('#club-details').innerHTML = cs.map(function (c, i) {
        var ph = img(c['대표 사진 링크']), ap = safeUrl(c['지원 링크']), ig = safeUrl(c['인스타그램 링크']);
        var acts = lines(c['주요 활동']);
        var info = [['모집 시기', c['모집 시기']], ['모집 대상', c['모집 대상']]].filter(function (x) { return x[1]; });
        return '<section class="club-d rv" id="club-' + (i + 1) + '" aria-labelledby="club-h-' + i + '">' +
          (ph ? '<div class="club-ph ph"' + bg(c['대표 사진 링크']) + '></div>' : '') +
          '<div class="split"><div>' +
            '<p class="eyebrow">' + String(i + 1).padStart(2, '0') + ' · ' + esc(c['분야']) + '</p>' +
            '<h2 class="h2" id="club-h-' + i + '">' + esc(c['이름']) + '</h2>' +
            '<p class="lead" style="margin:16px 0 0">' + esc(c['한 줄 소개']) + '</p>' +
            '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:28px;align-items:center">' + badge(c['모집 상태']) +
              (ap ? '<a class="btn btn-dark e" href="' + esc(ap) + '" target="_blank" rel="noopener">지원하기 <span class="ar">→</span></a>' : '') +
              (ig ? '<a class="btn btn-soft e" href="' + esc(ig) + '" target="_blank" rel="noopener">인스타그램</a>' : '') +
            '</div></div>' +
          '<div><p class="body-txt">' + linkify(c['소개']) + '</p>' +
            (acts.length ? '<h3 class="mini">주요 활동</h3><ol class="steps">' + acts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '') +
            (info.length ? '<dl class="kv">' + info.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl>' : '') +
          '</div></div></section>';
      }).join('');
      reveal();
      if (location.hash) { var t = $(location.hash.replace(/[^#\w-]/g, '')); if (t) setTimeout(function () { t.scrollIntoView(); }, 200); }
    });
  }

  /* ---------- 시작 ---------- */
  header();
  // 시트 '문구' 탭의 문구로 제목·설명·버튼 글자 바꾸기 (빈 칸이면 원래 글자 유지)
  loadAll(['설정', '문구']).then(function (d) {
    var S = settingsMap(d[0]), T = {};
    d[1].forEach(function (r) { if (r['키']) T[r['키'].trim()] = r['문구']; });
    $$('[data-t]').forEach(function (el) {
      var v = T[el.getAttribute('data-t')];
      if (v == null || !String(v).trim()) return;
      v = String(v).replace(/\{기수\}/g, S['학생회 기수'] || '').trim();
      el.innerHTML = esc(v).replace(/\n/g, '<br>');
    });
  });
  ({ home: home, council: council, notice: notice, gallery: gallery, history: historyPage, clubs: clubsPage }[PAGE] || function () {})();
  reveal();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
