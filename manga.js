'use strict';

/* ==========================================================================
   白宇航作品集 · 波普朋克漫画版交互引擎
   复用共享数据 projects.js + gongque.js，与掌机原版实时同步
   ========================================================================== */

(() => {
  const byId = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = (sec) => pad(Math.floor(sec / 60)) + ':' + pad(sec % 60);
  const videoType = (p) => (p.shortFilm ? '短片' : p.film ? '混剪' : '演示');
  const icon = (name) => `<svg aria-hidden="true"><use href="#m-${name}"/></svg>`;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // Classify each project into 3 crisp Manga filter buckets
  function getBucket(p) {
    if (p.film || p.shortFilm) return 'film';
    if (p.icon === 'game') return 'game';
    return 'interactive';
  }

  function getSfxWord(p) {
    if (p.url) return 'PLAY!!';
    if (p.award) return 'AWARD!!';
    if (p.film || p.shortFilm) return 'CUT!!';
    return '3D!!';
  }

  // ==================== Optional Retro-Manga Synth SFX ====================
  let audioCtx = null;
  let sfxEnabled = false;
  const sfxBtn = byId('sfx-toggle');

  function playSnap(freqA = 520, freqB = 840) {
    if (!sfxEnabled) return;
    try {
      audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freqA, t);
      osc.frequency.exponentialRampToValueAtTime(freqB, t + 0.055);
      gain.gain.setValueAtTime(0.035, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.1);
    } catch {
      // ignore unsupported audio
    }
  }

  sfxBtn.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    sfxBtn.setAttribute('aria-pressed', String(sfxEnabled));
    sfxBtn.title = sfxEnabled ? '关闭漫画按键音效' : '开启漫画按键音效';
    if (sfxEnabled) playSnap(440, 880);
  });

  // Brief Manga Radial Speedline Flash
  const impactEl = byId('impact-flash');
  function triggerSpeedlineBang() {
    if (reduceMotion.matches) return;
    impactEl.classList.remove('bang');
    void impactEl.offsetWidth;
    impactEl.classList.add('bang');
  }

  // ==================== Populate Profile & Counters ====================
  byId('hero-intro').textContent = profile.intro;
  byId('about-name').textContent = profile.name;
  byId('about-school').textContent = profile.school;
  byId('about-bio').textContent = profile.intro;
  byId('contact-email').textContent = profile.email;
  byId('contact-email').href = 'mailto:' + profile.email;
  byId('contact-mailto').href = 'mailto:' + profile.email;

  const counts = { all: projects.length, game: 0, interactive: 0, film: 0 };
  let awardCount = 0;
  let playableCount = 0;
  projects.forEach((p) => {
    counts[getBucket(p)] += 1;
    if (p.award) awardCount += 1;
    if (p.url) playableCount += 1;
  });

  byId('nav-count').textContent = pad(counts.all);
  byId('stat-total').textContent = pad(counts.all);
  byId('stat-awards').textContent = pad(awardCount);
  byId('stat-playable').textContent = pad(playableCount);
  byId('cnt-all').textContent = counts.all;
  byId('cnt-game').textContent = counts.game;
  byId('cnt-interactive').textContent = counts.interactive;
  byId('cnt-film').textContent = counts.film;

  // Populate Awards list in Dossier
  const awardsList = byId('awards-list');
  projects.forEach((p, idx) => {
    if (!p.award) return;
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = `<div><strong>${p.name}</strong><span>${p.award}</span></div>${icon('open')}`;
    btn.addEventListener('click', () => {
      playSnap(580, 920);
      openDetails(idx);
    });
    li.append(btn);
    awardsList.append(li);
  });

  // ==================== Spotlight Hero Comic Feature ====================
  // Default spotlight to playable original game "织弦·青冥", or hash target
  let spotIdx = Math.max(0, projects.findIndex((p) => p.id === 'zhixian'));

  function syncClassicSwitchHref(projectId = '') {
    const hash = projectId ? '#' + projectId : '';
    byId('to-classic').href = 'classic.html' + hash;
    byId('footer-to-classic').href = 'classic.html' + hash;
  }

  function renderSpotlight(idx) {
    spotIdx = (idx + projects.length) % projects.length;
    const p = projects[spotIdx];
    byId('spot-ep').textContent = 'CH.' + pad(spotIdx + 1);
    byId('spot-badge').textContent = p.url ? '★ 可在线试玩' : p.award ? '★ 获奖代表作' : 'PICK UP!!';
    const img = byId('spot-img');
    img.src = 'assets/' + p.id + '.webp';
    img.alt = p.name;
    img.style.objectPosition = p.focus + '% center';
    byId('spot-sfx').textContent = getSfxWord(p);
    byId('spot-meta').textContent = `${p.category} // ${p.platform}`;
    byId('spot-title').textContent = p.name;
    byId('spot-summary').textContent = p.summary;
    byId('spot-tools').innerHTML = p.tools.map((t) => `<span class="chip">${t}</span>`).join('');

    const tryLink = byId('spot-try');
    const playBtn = byId('spot-play');
    tryLink.hidden = !p.url;
    if (p.url) tryLink.href = p.url;
    playBtn.hidden = !p.duration;
    if (p.duration) playBtn.querySelector('span').textContent = '播放' + videoType(p);

    syncClassicSwitchHref(p.id);
  }

  byId('spot-prev').addEventListener('click', () => { playSnap(420, 320); renderSpotlight(spotIdx - 1); });
  byId('spot-next').addEventListener('click', () => { playSnap(420, 620); renderSpotlight(spotIdx + 1); });
  byId('spot-detail').addEventListener('click', () => { playSnap(520, 860); openDetails(spotIdx); });
  byId('spot-media-btn').addEventListener('click', () => { playSnap(520, 860); openDetails(spotIdx); });
  byId('spot-play').addEventListener('click', () => { playSnap(620, 980); openCinema(spotIdx, 0, false); });

  byId('hero-random').addEventListener('click', () => {
    playSnap(320, 1020);
    triggerSpeedlineBang();
    const pick = Math.floor(Math.random() * projects.length);
    renderSpotlight(pick);
    openDetails(pick);
  });

  // ==================== Asymmetric Manga Storyboard Wall ====================
  let currentFilter = 'all';
  let currentTech = null;
  const gridEl = byId('manga-grid');
  const techBanner = byId('tech-banner');
  const techBannerName = byId('tech-banner-name');

  // Compute balanced asymmetric Shonen manga spans so NO awkward orphan row gaps appear!
  function getComicSpan(idx, total) {
    if (total === 1) return { span: 12, ratio: '21 / 9' };
    if (total === 2) return { span: 6, ratio: '16 / 10' };
    if (total === 3) return { span: 4, ratio: '4 / 3' };
    if (total === 4) {
      const pattern = [7, 5, 5, 7];
      return { span: pattern[idx], ratio: pattern[idx] === 7 ? '16 / 9' : '4 / 3' };
    }
    // Full 10-project manga editorial cadence:
    // Row1: 7+5, Row2: 5+7, Row3: 4+4+4, Row4: 6+6, Row5: 12 (cinematic finale!)
    const fullPattern = [
      { span: 7, ratio: '16 / 9' },
      { span: 5, ratio: '4 / 3' },
      { span: 5, ratio: '4 / 3' },
      { span: 7, ratio: '16 / 9' },
      { span: 4, ratio: '4 / 3' },
      { span: 4, ratio: '4 / 3' },
      { span: 4, ratio: '4 / 3' },
      { span: 6, ratio: '16 / 10' },
      { span: 6, ratio: '16 / 10' },
      { span: 12, ratio: '21 / 8' },
    ];
    if (idx < fullPattern.length) return fullPattern[idx];
    return { span: 6, ratio: '16 / 10' };
  }

  function renderGrid() {
    const filtered = projects
      .map((p, origIdx) => ({ p, origIdx }))
      .filter(({ p }) => {
        if (currentFilter !== 'all' && getBucket(p) !== currentFilter) return false;
        if (currentTech && !p.tools.includes(currentTech)) return false;
        return true;
      });

    techBanner.hidden = !currentTech;
    if (currentTech) techBannerName.textContent = currentTech;

    gridEl.replaceChildren();
    if (filtered.length === 0) {
      gridEl.innerHTML = `<div style="grid-column:span 12;padding:32px;border:3px solid #0D0D10;text-align:center;font-weight:900;">该筛选条件下暂无收录作品，请切换标签查看。</div>`;
      return;
    }

    filtered.forEach(({ p, origIdx }, viewIdx) => {
      const layout = getComicSpan(viewIdx, filtered.length);
      const card = document.createElement('article');
      card.className = 'comic-card';
      card.style.setProperty('--span', String(layout.span));
      card.style.setProperty('--ratio', layout.ratio);

      const flagHtml = p.url
        ? `<span class="card-flag flag-play">★ 可在线试玩</span>`
        : p.award
        ? `<span class="card-flag flag-award">🏆 获奖</span>`
        : p.duration
        ? `<span class="card-flag flag-time">▶ ${p.duration}</span>`
        : '';

      card.innerHTML = `
        <div class="card-media" data-open="${origIdx}" role="button" tabindex="0" aria-label="查看 ${p.name} 详情">
          <span class="ep-num">CH.${pad(origIdx + 1)}</span>
          ${flagHtml}
          <img src="assets/${p.id}.webp" alt="${p.name}" loading="lazy" style="object-position:${p.focus}% center">
          <span class="card-sfx" aria-hidden="true">${getSfxWord(p)}</span>
        </div>
        <div class="card-body">
          <div class="card-cat">${p.category} // ${p.platform}</div>
          <h3 class="card-title">${p.name}</h3>
          ${p.credit ? `<span class="card-credit">${p.credit}</span>` : ''}
          <p class="card-summary">${p.summary}</p>
          <div class="card-tools">${p.tools.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
          <div class="card-actions">
            ${p.url ? `<a class="comic-btn btn-red sm" href="${p.url}" target="_blank" rel="noopener">${icon('game')}<span>在线试玩</span></a>` : ''}
            ${p.duration ? `<button class="comic-btn btn-yellow sm" type="button" data-play="${origIdx}">${icon('play')}<span>播${videoType(p)}</span></button>` : ''}
            <button class="comic-btn btn-white sm" type="button" data-detail="${origIdx}"><span>看详情</span>${icon('open')}</button>
          </div>
        </div>
      `;

      const media = card.querySelector('[data-open]');
      media.addEventListener('click', () => { playSnap(520, 860); renderSpotlight(origIdx); openDetails(origIdx); });
      media.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          renderSpotlight(origIdx);
          openDetails(origIdx);
        }
      });

      const detailBtn = card.querySelector('[data-detail]');
      detailBtn.addEventListener('click', () => { playSnap(520, 860); renderSpotlight(origIdx); openDetails(origIdx); });

      const playBtn = card.querySelector('[data-play]');
      if (playBtn) {
        playBtn.addEventListener('click', () => { playSnap(640, 980); renderSpotlight(origIdx); openCinema(origIdx, 0, false); });
      }

      gridEl.append(card);
    });
  }

  // Category Filter Tabs
  byId('filter-bar').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    playSnap(480, 720);
    currentFilter = btn.dataset.filter;
    byId('filter-bar').querySelectorAll('.filter-btn').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    renderGrid();
  });

  // Interactive Tech Stack Filter Pills in Dossier
  const techCounts = new Map();
  projects.forEach((p) => p.tools.forEach((t) => techCounts.set(t, (techCounts.get(t) || 0) + 1)));
  const techCloud = byId('tech-cloud');
  Array.from(techCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .forEach(([tech, n]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tech-pill';
      btn.dataset.tech = tech;
      btn.textContent = `${tech} (${n})`;
      btn.addEventListener('click', () => {
        playSnap(520, 760);
        currentTech = currentTech === tech ? null : tech;
        currentFilter = 'all';
        byId('filter-bar').querySelectorAll('.filter-btn').forEach((b) => {
          const isAll = b.dataset.filter === 'all';
          b.classList.toggle('active', isAll);
          b.setAttribute('aria-selected', String(isAll));
        });
        syncTechPills();
        renderGrid();
        byId('works').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      });
      techCloud.append(btn);
    });

  function syncTechPills() {
    techCloud.querySelectorAll('.tech-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.tech === currentTech);
    });
  }

  byId('tech-clear').addEventListener('click', () => {
    playSnap(420, 300);
    currentTech = null;
    syncTechPills();
    renderGrid();
  });

  // ==================== Copy Email Action ====================
  byId('contact-copy').addEventListener('click', async () => {
    playSnap(580, 960);
    const btn = byId('contact-copy');
    const span = btn.querySelector('span');
    try {
      await navigator.clipboard.writeText(profile.email);
      span.textContent = '已复制邮箱!! ✓';
      btn.classList.remove('btn-white');
      btn.classList.add('btn-yellow');
      setTimeout(() => {
        span.textContent = '复制邮箱';
        btn.classList.remove('btn-yellow');
        btn.classList.add('btn-white');
      }, 2200);
    } catch {
      window.location.href = 'mailto:' + profile.email;
    }
  });

  // ==================== Native Modal Dialog (Details & Cinema) ====================
  const modal = byId('manga-modal');
  const modalBody = byId('modal-body');
  const closeBtn = byId('modal-close');

  // Modern Web Guidance fallback for browsers without native closedby="any" (e.g., Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = modal.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    modal.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e); });
    modal.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e)) modal.close(); });
  }

  function stopVideo() {
    const v = modal.querySelector('video');
    if (!v) return;
    v.onerror = null;
    v.pause();
    v.removeAttribute('src');
    v.load();
  }

  closeBtn.addEventListener('click', () => {
    playSnap(440, 280);
    modal.close();
  });

  modal.addEventListener('close', () => {
    stopVideo();
    modalBody.replaceChildren();
    modal.returnValue = '';
  });

  function showModalMarkup(isCinema, html) {
    stopVideo();
    modal.classList.toggle('cinema', isCinema);
    modalBody.innerHTML = html;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    closeBtn.focus({ preventScroll: true });
  }

  function openDetails(idx) {
    const p = projects[idx];
    if (!p) return;
    syncClassicSwitchHref(p.id);
    try { history.replaceState(null, '', '#' + p.id); } catch { /* ignore */ }

    const chaptersHtml = (p.chapters || [])
      .map(
        ([sec, name], i) => `
        <button class="chap-card" type="button" data-start="${sec}">
          <span class="chap-still">
            <img src="assets/${p.id}-${i}.webp" alt="" loading="lazy">
            <span>▶ ${stamp(sec)}</span>
          </span>
          <span class="chap-name">${name}</span>
        </button>`
      )
      .join('');

    const extraMediaHtml = p.url
      ? p.screens
        ? `<div class="screens-row">${p.screens.map((alt, i) => `<img src="assets/${p.id}-${i}.png" alt="${alt}" loading="lazy">`).join('')}</div>`
        : `<img class="single-preview" src="assets/${p.id}-preview.webp" alt="${p.name}界面预览" loading="lazy">`
      : '';

    const footNote = p.url
      ? p.playHint || '无需登录，进度保存在当前浏览器'
      : p.shortFilm
      ? '封面取自原始渲染帧'
      : p.id === 'otter'
      ? '封面取自游戏开场插画'
      : p.film
      ? '封面截自混剪作品'
      : p.concept
      ? '项目封面为 AI 生成的概念图'
      : '项目封面截自演示视频';

    showModalMarkup(
      false,
      `
      <div class="detail-banner">
        <div class="detail-cover">
          <img src="assets/${p.id}.webp" alt="${p.name}" style="object-position:${p.focus}% center">
        </div>
        <div class="detail-head">
          <div class="card-cat">CH.${pad(idx + 1)} // ${p.category} · ${p.platform}</div>
          <h1 id="modal-title">${p.name}</h1>
          <p class="detail-sub">${p.subtitle}</p>
          ${p.credit ? `<div class="detail-credit">${p.credit}</div>` : ''}
          <div class="modal-tools">${p.tools.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
        </div>
      </div>

      ${p.role ? `<section class="detail-sec"><h2>我的工作 <span>// ${p.role}</span></h2><p>${p.work}</p>${p.implementation ? `<p>${p.implementation}</p>` : ''}</section>` : ''}
      <section class="detail-sec">
        <h2>${p.film ? '画面来源' : '项目介绍'}</h2>
        <p>${p.detail}${p.role ? '' : p.work}</p>
      </section>

      ${p.award ? `<div class="detail-award">${icon('cup')}<span>${p.award}</span></div>` : ''}
      ${chaptersHtml ? `<section class="detail-sec"><h2>${videoType(p)}精彩节点 <span>// CLICK TO JUMP</span></h2><div class="chapters-grid">${chaptersHtml}</div></section>` : ''}
      ${extraMediaHtml}

      <div class="detail-foot">
        ${p.url ? `<a class="comic-btn btn-red" href="${p.url}" target="_blank" rel="noopener">${icon('game')}<span>在线试玩!!</span></a>` : ''}
        ${p.duration ? `<button class="comic-btn btn-yellow" type="button" id="modal-play-full">${icon('play')}<span>播放完整${videoType(p)} (${p.duration})</span></button>` : ''}
        <small>${footNote}</small>
      </div>
    `
    );

    modalBody.querySelectorAll('.chap-card').forEach((b) => {
      b.addEventListener('click', () => {
        playSnap(600, 960);
        openCinema(idx, Number(b.dataset.start), true);
      });
    });

    const fullBtn = byId('modal-play-full');
    if (fullBtn) {
      fullBtn.addEventListener('click', () => {
        playSnap(620, 980);
        openCinema(idx, 0, true);
      });
    }
  }

  function openCinema(idx, startSec = 0, fromDetails = false) {
    const p = projects[idx];
    if (!p || !p.duration) return;
    const src = 'media/' + p.id + '.mp4';

    showModalMarkup(
      true,
      `
      <div class="cinema-head">
        <h1 id="modal-title">${p.name}</h1>
        <span>${p.shortFilm ? '有声短片 · 720p' : p.film ? '剪映独立剪辑' : '实录演示'}</span>
      </div>
      <div class="cinema-layout ${p.portrait ? 'portrait' : ''}">
        <div>
          <video id="manga-video" aria-label="${p.name}${videoType(p)}" poster="assets/${p.id}.webp" playsinline controls preload="metadata"></video>
          <p class="cinema-error" id="cinema-err" role="status" hidden>视频暂时无法播放，可<a href="${src}" target="_blank" rel="noopener">单独打开原文件</a>。</p>
        </div>
        <div class="cinema-jumps">
          ${(p.chapters || []).map(([sec, name]) => `<button class="jump-btn" type="button" data-start="${sec}"><span>${stamp(sec)}</span>${name}</button>`).join('')}
          <button class="comic-btn btn-yellow sm" type="button" id="cinema-back">${fromDetails ? '返回详情' : '查看项目详情'} ${icon('open')}</button>
        </div>
      </div>
    `
    );

    const video = byId('manga-video');
    video.onerror = () => { byId('cinema-err').hidden = false; };
    video.src = src;

    const jumpBtns = Array.from(modalBody.querySelectorAll('.jump-btn'));
    const seekTo = (sec) => {
      video.currentTime = sec;
      video.play().catch((err) => {
        if (video.isConnected && err.name === 'NotSupportedError') byId('cinema-err').hidden = false;
      });
    };

    jumpBtns.forEach((b) => b.addEventListener('click', () => {
      playSnap(520, 780);
      seekTo(Number(b.dataset.start));
    }));

    video.addEventListener('timeupdate', () => {
      jumpBtns.forEach((b, i) => {
        const cur = Number(b.dataset.start);
        const next = jumpBtns[i + 1] ? Number(jumpBtns[i + 1].dataset.start) : Infinity;
        b.classList.toggle('watching', video.currentTime >= cur && video.currentTime < next);
      });
    });

    byId('cinema-back').addEventListener('click', () => {
      playSnap(480, 720);
      openDetails(idx);
    });

    seekTo(startSec);
  }

  // ==================== Initialize & Hash Support ====================
  renderGrid();
  const initialHash = location.hash.slice(1);
  const hashIdx = projects.findIndex((p) => p.id === initialHash);
  if (hashIdx >= 0) {
    renderSpotlight(hashIdx);
  } else {
    renderSpotlight(spotIdx);
  }
})();
