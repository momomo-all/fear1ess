// ───────────────── FL-OS 인물 기록 (캐릭터 페이지 공용) ─────────────────
// 캐릭터 페이지에서 이렇게 불러요:
//   <section class="ff-panel" id="ffPanel"></section>   ← 그림 옆 FL-OS 표지 (열람 승인 요청)
//   <script src="sawol-file.js"></script>                ← 인물별 내용 (window.FLFILE)
//   <script src="../../js/fl-file.js"></script>          ← 이 파일
// 승인을 받으면 까만 FL-OS 창이 화면 가득 열려요. 칸은 둘: [서사] 한 장씩 / [인사기록카드]
(() => {
  const D = window.FLFILE;
  const panel = document.getElementById('ffPanel');
  if (!D || !panel) return;
  const P = D.subject, chs = D.chapters || [], pf = D.profile, voice = D.voice || [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
  const pad = (n) => String(n).padStart(2, '0');
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const now = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
  // [[가려진 말]] → 누르면 보이는 줄
  const redact = (t) => t.replace(/\[\[([\s\S]+?)\]\]/g, (_, w) => `<button type="button" class="rd" data-w="${w}" aria-label="가려진 내용 보기"><span>${w}</span></button>`);
  document.documentElement.style.setProperty('--pair', D.pair || '#f2b04c');

  // ───────── 화면 테두리: 맨 위 FL-OS 줄 + 네 귀퉁이 ─────────
  const frame = document.createElement('div');
  frame.className = 'ff-frame';
  frame.setAttribute('aria-hidden', 'true');
  frame.innerHTML = `<header class="ff-bar"><span><b>FL-OS</b> / PERSONNEL / <b>${P.code}</b></span><span><span class="hq">FEARLESS HQ · </span><span data-clock>${now()}</span></span></header><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i><p class="ff-fl">FILE ${D.file || ''} · CLASSIFIED</p>`;
  document.body.append(frame);

  // ───────── 그림 옆 표지 ─────────
  panel.innerHTML = `
    <div class="ff-pin">
      <p class="ff-kick">PERSONNEL RECORD · ${P.code}</p>
      <h1 class="ff-name">${P.name}<small>${P.en || ''}</small></h1>
      <p class="ff-code">${P.code} · ${P.cls} · RANK ${P.rank}</p>
      ${P.line ? `<p class="ff-line">${P.line}</p>` : ''}
      ${P.theme ? `<p class="ff-theme">${P.theme}</p>` : ''}
      <p class="ff-meta"><span>FILE ${D.file || '—'}</span><span class="red">CLASSIFIED</span></p>
      <div class="ff-gate" id="ffGate">
        <button type="button" class="ff-ask" id="ffAsk">▶ 열람 승인 요청 <small>/ 기록 열기</small></button>
        <div class="ff-acc" aria-live="polite">
          <p class="ln" id="fa1">› REQUEST · <em>${D.file || 'PERSONNEL RECORD'}</em></p>
          <p class="ln" id="fa2">› 열람 권한 확인 중... <em>CLEARANCE CHECK</em></p>
          <p class="ln" id="fa3">› 기밀 해제 승인 대기 · <em>FEARLESS 지부장</em></p>
          <p class="ff-track"><i id="faBar"></i></p>
          <p class="ok" id="faOk"><b>APPROVED</b><span>BY K · 열람을 허가합니다</span></p>
        </div>
      </div>
    </div>
    <a class="ff-back" href="${D.back || 'index.html'}">‹ ${D.backLabel || '돌아가기'}</a>`;

  // ───────── 화면 가득 FL-OS 기록 창 ─────────
  const read = document.createElement('div');
  read.className = 'ff-read';
  read.hidden = true;
  read.setAttribute('role', 'dialog');
  read.setAttribute('aria-modal', 'true');
  read.setAttribute('aria-label', `${P.name} 인물 기록`);
  const tocStory = chs.map((c, i) => `<li><button type="button" data-ch="${i}"><span>${pad(i + 1)}</span>${c.title}</button></li>`).join('');
  const tocPf = pf ? pf.sections.map((s, i) => `<li><button type="button" data-pfs="${i}"><span>${pad(i + 1)}</span>${s.title}</button></li>`).join('') : '';
  const profile = pf ? `
    <section class="ff-pf">
      <p class="ff-stamp"><b>PERSONNEL FILE</b> · ${P.name}<span>${pf.doc || ''}</span></p>
      <h3>인사기록카드</h3>
      <dl class="ff-facts">${pf.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${pf.sections.map((s, i) => `
        <div class="ff-pfs" data-pfsec="${i}">
          <p class="ff-pfh"><span>${pad(i + 1)}</span>${s.title}</p>
          ${s.quote ? `<p class="ff-q">${s.quote}</p>` : ''}
          ${s.dl ? `<dl class="ff-dl">${s.dl.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
          ${s.list ? `<ol class="ff-ol">${s.list.map((x) => `<li>${x}</li>`).join('')}</ol>` : ''}
        </div>`).join('')}
      ${pf.say ? `<p class="ff-say"><span>본인 진술</span>${pf.say}</p>` : ''}
      ${pf.sign ? `<p class="ff-sign">${pf.sign}<b>APPROVED</b></p>` : ''}
    </section>` : '';
  const nextLink = D.next ? `<a href="${D.next.href}"><small>${D.next.small}</small><b>${D.next.name}</b><span>${D.next.code} →</span></a>` : '';
  read.innerHTML = `
    <section class="ff-os">
      <header class="ff-top">
        <p><b>FL-OS</b><span>/</span>PERSONNEL<span>/</span><b>${P.code}</b></p>
        <nav class="ff-tabs" role="tablist" aria-label="기록 칸">
          <button type="button" role="tab" data-tab="story"><small>RECORD</small>${P.name} 서사</button>
          ${pf ? '<button type="button" role="tab" data-tab="pf"><small>FILE</small>인사기록카드</button>' : ''}
        </nav>
        <span class="ff-clock" data-clock>${now()}</span>
        <button type="button" class="ff-x" id="ffX" aria-label="기록 닫기">✕</button>
      </header>
      <div class="ff-body" id="ffBody">
        <div class="ff-file">
          <aside class="ff-rail">
            <dl class="ff-rmeta">
              <dt>FILE</dt><dd>${D.file || '—'}</dd>
              <dt>SUBJECT</dt><dd>${P.name}<small>${P.code} · ${P.cls} ${P.rank}</small></dd>
              <dt>STATUS</dt><dd class="r">DECLASSIFIED · BY K</dd>
            </dl>
            <ol class="ff-toc" data-for="story">${tocStory}</ol>
            <ol class="ff-toc" data-for="pf" hidden>${tocPf}</ol>
            <select class="ff-sel" id="ffSel" data-for="story" aria-label="장 고르기">${chs.map((c, i) => `<option value="${i}">${pad(i + 1)} · ${c.title}</option>`).join('')}</select>
            <p class="ff-prog" data-for="story"><span class="n"><b id="ffNow">01</b> / ${pad(chs.length)}</span><i><b id="ffBar"></b></i></p>
          </aside>
          <article class="ff-doc">
            <div class="ff-pane" data-pane="story">
              <p class="ff-kick">PERSONNEL RECORD · ${D.title}</p>
              ${chs.map((c, i) => `
                <section class="ff-ch" data-sec="${i}" hidden>
                  <p class="ff-stamp"><b>RECORD ${pad(i + 1)}</b> / ${pad(chs.length)}<span>${ROMAN[i] || i + 1}</span></p>
                  <h3>${c.title}</h3>
                  ${c.body.map((p) => (typeof p === 'string' ? `<p>${redact(p)}</p>` : `<p class="beat">${redact(p.b)}</p>`)).join('')}
                  ${i === chs.length - 1 && D.coda ? `<p class="ff-coda">${redact(D.coda)}</p><p class="ff-end">— END OF RECORD —</p>` : ''}
                </section>`).join('')}
              <nav class="ff-pager">
                <button type="button" id="ffPrev"><small>‹ PREV</small><span id="ffPrevT"></span></button>
                <button type="button" id="ffNext"><small>NEXT ›</small><span id="ffNextT"></span></button>
              </nav>
            </div>
            <div class="ff-pane" data-pane="pf" hidden>
              ${profile}
              <nav class="ff-next">${nextLink}</nav>
            </div>
          </article>
        </div>
      </div>
      <footer class="ff-foot"><span>FEARLESS HQ · ENCRYPTED CHANNEL</span><span id="ffFootR">RECORD OPEN</span></footer>
      ${voice.length ? `
      <aside class="ff-vr" id="ffVr" aria-label="녹음 기록">
        <button type="button" class="vr-mini" id="vrMini" aria-label="녹음 기록 펼치기"><i></i>VOICE REC<b>${pad(voice.length)}</b></button>
        <div class="vr-box">
          <p class="vr-h"><span><i></i>VOICE REC <b id="vrNo">01</b> / ${pad(voice.length)}</span>
            <span class="vr-nav"><button type="button" id="vrPrev" aria-label="이전 녹음">‹</button><button type="button" id="vrNext" aria-label="다음 녹음">›</button><button type="button" id="vrFold" aria-label="녹음 기록 접기">—</button></span></p>
          <p class="vr-t" id="vrT"></p>
          <div class="vr-ctl">
            <button type="button" class="vr-play" id="vrPlay" aria-label="재생">▶</button>
            <span class="vr-wave" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<i style="--h:${(.25 + Math.abs(Math.sin(i * 1.7) * .75)).toFixed(2)};--d:${(i % 7) * 90}ms"></i>`).join('')}</span>
            <span class="vr-time" id="vrTime">00:00</span>
          </div>
          <div class="vr-log" id="vrLog" aria-live="polite"></div>
        </div>
      </aside>` : ''}
    </section>`;
  document.body.append(read);

  const $ = (id) => document.getElementById(id);
  setInterval(() => document.querySelectorAll('[data-clock]').forEach((c) => { c.textContent = now(); }), 1000);

  // 가려진 말: 누르면 같은 말이 전부 함께 드러나요
  read.querySelectorAll('.rd').forEach((b) => b.addEventListener('click', () => {
    read.querySelectorAll('.rd').forEach((x) => { if (x.dataset.w === b.dataset.w) { x.classList.add('open'); x.removeAttribute('aria-label'); x.disabled = true; } });
  }));

  const body = $('ffBody');
  let tab = 'story', cur = 0;
  // 칸 바꾸기
  function setTab(t) {
    tab = t;
    read.querySelectorAll('[data-tab]').forEach((b) => { const on = b.dataset.tab === t; b.classList.toggle('cur', on); b.setAttribute('aria-selected', String(on)); });
    read.querySelectorAll('[data-pane]').forEach((p) => { p.hidden = p.dataset.pane !== t; });
    read.querySelectorAll('.ff-rail [data-for]').forEach((x) => { x.hidden = x.dataset.for !== t; });
    $('ffFootR').textContent = t === 'pf' ? 'PERSONNEL FILE' : `RECORD ${pad(cur + 1)} / ${pad(chs.length)}`;
    body.scrollTop = 0;
  }
  // 서사: 한 장씩
  function showCh(i) {
    cur = Math.max(0, Math.min(chs.length - 1, i));
    read.querySelectorAll('.ff-ch').forEach((s, k) => {
      s.hidden = k !== cur;
      if (k === cur) { s.classList.remove('in'); void s.offsetWidth; s.classList.add('in'); }
    });
    read.querySelectorAll('[data-ch]').forEach((b, k) => b.classList.toggle('cur', k === cur));
    $('ffNow').textContent = pad(cur + 1);
    $('ffSel').value = String(cur);
    $('ffBar').style.width = `${(cur + 1) / chs.length * 100}%`;
    $('ffPrev').hidden = cur === 0;
    $('ffNext').hidden = cur === chs.length - 1;
    if (cur > 0) $('ffPrevT').textContent = chs[cur - 1].title;
    if (cur < chs.length - 1) $('ffNextT').textContent = chs[cur + 1].title;
    $('ffFootR').textContent = `RECORD ${pad(cur + 1)} / ${pad(chs.length)}`;
    body.scrollTop = 0;
  }
  read.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));
  read.querySelectorAll('[data-ch]').forEach((b) => b.addEventListener('click', () => showCh(+b.dataset.ch)));
  $('ffSel').addEventListener('change', (e) => showCh(+e.target.value));
  $('ffPrev').addEventListener('click', () => showCh(cur - 1));
  $('ffNext').addEventListener('click', () => showCh(cur + 1));
  // 인사기록카드: 목차를 누르면 그 항목으로
  read.querySelectorAll('[data-pfs]').forEach((b) => b.addEventListener('click', () => {
    const s = read.querySelector(`[data-pfsec="${b.dataset.pfs}"]`);
    body.scrollTo({ top: s.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 28, behavior: reduce ? 'auto' : 'smooth' });
  }));

  // ───────── 녹음 기록: ▶ 누르면 파형이 움직이고 말이 한 줄씩 받아 적혀요 ─────────
  let vi = 0, vrun = 0, vsec = 0, vclock = null;
  const vr = $('ffVr');
  const mmss = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  function vrStop() {
    vrun++; clearInterval(vclock);
    if (vr) { vr.classList.remove('play'); $('vrPlay').textContent = '▶'; $('vrPlay').setAttribute('aria-label', '재생'); }
  }
  function vrLoad(i) {
    if (!vr) return;
    vrStop();
    vi = (i + voice.length) % voice.length;
    const v = voice[vi];
    $('vrNo').textContent = pad(vi + 1);
    $('vrT').innerHTML = `${v.title}${v.when ? `<small>${v.when}</small>` : ''}`;
    $('vrLog').innerHTML = '<p class="vr-hint">▶ 재생하면 녹취록이 풀려요</p>';
    vsec = 0; $('vrTime').textContent = '00:00';
  }
  async function vrPlay() {
    if (vr.classList.contains('play')) { vrStop(); return; }
    const id = ++vrun, v = voice[vi], log = $('vrLog');
    vr.classList.add('play'); $('vrPlay').textContent = '❚❚'; $('vrPlay').setAttribute('aria-label', '멈춤');
    log.innerHTML = ''; vsec = 0; $('vrTime').textContent = '00:00';
    clearInterval(vclock); vclock = setInterval(() => { $('vrTime').textContent = mmss(++vsec); }, 1000);
    for (const [who, text] of v.lines) {
      await wait(500); if (id !== vrun) return;
      const p = document.createElement('p');
      p.innerHTML = `<b>${who}</b><span></span>`;
      log.append(p);
      const sp = p.querySelector('span');
      for (const ch of text) { sp.textContent += ch; log.scrollTop = log.scrollHeight; await wait(38); if (id !== vrun) return; }
      await wait(380); if (id !== vrun) return;
    }
    await wait(500); if (id !== vrun) return;
    const end = document.createElement('p'); end.className = 'vr-end'; end.textContent = '— END OF TAPE —'; log.append(end); log.scrollTop = log.scrollHeight;
    vrStop();
  }
  if (vr) {
    $('vrPlay').addEventListener('click', vrPlay);
    $('vrPrev').addEventListener('click', () => vrLoad(vi - 1));
    $('vrNext').addEventListener('click', () => vrLoad(vi + 1));
    $('vrFold').addEventListener('click', () => { vrStop(); vr.classList.add('fold'); });
    $('vrMini').addEventListener('click', () => vr.classList.remove('fold'));
    if (innerWidth < 1200) vr.classList.add('fold'); // 좁은 화면에선 접어 둔 채로 시작
    vrLoad(0);
  }

  // ───────── 열고 닫기 ─────────
  let last = null, busy = false, approved = false;
  function openRead() {
    last = document.activeElement;
    read.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => read.classList.add('on')));
    setTab('story'); showCh(cur);
    $('ffX').focus({ preventScroll: true });
  }
  function closeRead() {
    vrStop();
    read.classList.remove('on');
    document.documentElement.style.overflow = '';
    setTimeout(() => { read.hidden = true; (last && last.focus ? last : $('ffAsk')).focus({ preventScroll: true }); }, reduce ? 0 : 450);
  }
  // 열람 승인: 한 번 받으면 다음부턴 바로 열려요
  async function ask() {
    if (busy) return;
    if (approved) { openRead(); return; }
    busy = true;
    const gate = $('ffGate');
    gate.classList.add('run');
    for (let i = 1; i <= 3; i++) {
      await wait(i === 1 ? 200 : 420);
      $(`fa${i}`).classList.add('v');
      $('faBar').style.width = `${i * 30}%`;
    }
    await wait(450);
    $('faBar').style.width = '100%';
    $('faOk').classList.add('v');
    await wait(900);
    approved = true; busy = false;
    gate.classList.add('done');
    $('ffAsk').innerHTML = '▶ 기록 열기 <small>/ 열람 승인됨</small>';
    openRead();
  }
  $('ffAsk').addEventListener('click', ask);
  $('ffX').addEventListener('click', closeRead);
  document.addEventListener('keydown', (e) => {
    if (read.hidden) return;
    if (e.key === 'Escape') closeRead();
    // 서사 칸에서는 ← → 로도 넘겨요
    else if (tab === 'story' && e.key === 'ArrowRight') showCh(cur + 1);
    else if (tab === 'story' && e.key === 'ArrowLeft') showCh(cur - 1);
  });
  // 주소 끝이 #record 면 바로 승인 연출부터
  if (location.hash === '#record') setTimeout(ask, reduce ? 0 : 600);
})();
