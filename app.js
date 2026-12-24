'use strict';

const byId = (id) => document.getElementById(id);
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const pad = (value) => String(value).padStart(2, '0');
const videoType = p => p.shortFilm ? '短片' : p.film ? '混剪' : '演示';
const stamp = (seconds) => pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const panel = byId('panel');
const art = byId('art');
const rail = byId('rail');
const content = byId('content');
const device = document.querySelector('.console');
const screenButton = byId('screen');
const soundButton = byId('sound');
const key = name => device.querySelector('.key.' + name);
const fine = matchMedia('(hover: hover) and (pointer: fine)');
let selected = -1;
let carried = null;
let audio;

const tip = document.createElement('aside');
tip.className = 'stack-tip';
tip.id = 'stack-tip';
tip.setAttribute('role', 'tooltip');
let tipTarget;

function hideStack() {
  tipTarget?.removeAttribute('aria-describedby');
  tipTarget = null;
  tip.remove();
}

function positionStack() {
  if (!tipTarget) return;
  const box = tipTarget.getBoundingClientRect();
  const center = box.left + box.width / 2;
  const left = Math.max(10, Math.min(center - tip.offsetWidth / 2, document.documentElement.clientWidth - tip.offsetWidth - 10));
  const above = box.top - tip.offsetHeight - 17;
  const below = box.bottom + 14;
  const flip = above < 8 && below + tip.offsetHeight <= innerHeight;
  tip.classList.toggle('below', flip);
  tip.style.left = left + 'px';
  tip.style.top = Math.max(8, flip ? below : above) + 'px';
  tip.style.setProperty('--arrow', (center - left) + 'px');
}

function bindStack(button, project) {
  function showStack() {
    if (carried !== null || tipTarget === button) return;
    hideStack();
    tipTarget = button;
    const label = project.film || project.shortFilm ? '制作工具与技法' : '技术栈';
    tip.innerHTML = `<header><strong>${project.name}</strong><span>${label}</span></header>
      ${tags(project.tools)}<p>${project.usage}</p>`;
    (button.closest('dialog') || document.body).append(tip);
    button.setAttribute('aria-describedby', tip.id);
    positionStack();
  }
  const dismiss = () => { if (tipTarget === button) hideStack(); };
  button.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showStack(); });
  button.addEventListener('pointerleave', dismiss);
  button.addEventListener('focus', () => { if (button.matches(':focus-visible')) showStack(); });
  button.addEventListener('blur', dismiss);
  button.addEventListener('click', dismiss);
}
window.addEventListener('resize', positionStack);
window.addEventListener('scroll', () => {
  if (tipTarget?.matches(':hover, :focus-visible')) positionStack();
  else if (tipTarget) hideStack();
}, true);

byId('count').textContent = pad(projects.length);
rail.style.setProperty('--columns', projects.length);
projects.forEach((p, i) => {
  const cover = new Image();
  cover.src = 'assets/' + p.id + '.webp';
  cover.alt = '';
  cover.draggable = false;
  cover.style.objectPosition = p.focus + '% center';
  art.append(cover);

  const tile = document.createElement('button');
  tile.className = 'tile' + (p.film || p.shortFilm ? ' film' : '');
  tile.draggable = fine.matches;
  bindStack(tile, p);
  tile.setAttribute('aria-label', p.name + '，' + (p.url ? '在线试玩' : p.duration || '项目详情'));
  tile.setAttribute('aria-controls', 'feature screen');
  tile.innerHTML = `<span class="grip" aria-hidden="true"><b>${pad(i + 1)}</b></span>
    <span class="sticker"><strong>${p.name}</strong></span>`;
  tile.querySelector('.sticker').prepend(cover.cloneNode());
  tile.onclick = () => {
    if (selected === i) return activate();
    choose(i);
    if (document.querySelector('.hero').getBoundingClientRect().top < -40) {
      window.scrollTo({top: 0, behavior: reduce.matches ? 'auto' : 'smooth'});
    }
  };
  rail.append(tile);
});

// Dragging a cartridge is optional. Click, touch and keyboard all use the same selection.
rail.addEventListener('dragstart', event => {
  const tile = event.target.closest('.tile');
  if (!tile || !fine.matches) return;
  hideStack();
  carried = Array.from(rail.children).indexOf(tile);
  event.dataTransfer.effectAllowed = 'copy';
  event.dataTransfer.setData('text/plain', projects[carried].name);
  device.classList.add('accepting');
});
device.addEventListener('dragover', event => {
  if (carried === null) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'copy';
});
device.addEventListener('drop', event => {
  if (carried === null) return;
  event.preventDefault();
  choose(carried);
});
rail.addEventListener('dragend', () => {
  carried = null;
  device.classList.remove('accepting');
});

function loadCartridge() {
  device.querySelector('.insert')?.remove();
  if (selected < 0 || panel.open) return;
  const insert = document.createElement('div');
  insert.className = 'tile insert';
  insert.ariaHidden = 'true';
  insert.innerHTML = rail.children[selected].innerHTML;
  device.prepend(insert);
  const motion = insert.animate([
    {transform:'translateY(-46%)', opacity:0},
    {transform:'translateY(-53%)', opacity:1, offset:.28},
    {transform:'translateY(12%)', opacity:1}
  ], {duration:340, easing:'cubic-bezier(.3,.05,.25,1)'});
  motion.onfinish = () => insert.remove();
}

// The intro has its own screen, before the first cartridge.
function choose(index, initial = false) {
  const wasHome = selected === -1;
  selected = index;
  const p = projects[selected];
  const home = !p;
  byId('welcome').hidden = !home;
  byId('feature').hidden = home;
  byId('home').hidden = home;
  byId('prompt').hidden = !home;
  byId('screen-action').hidden = home;
  byId('showcase').classList.toggle('playing', !home);
  Array.from(art.children).forEach((cover, i) => cover.classList.toggle('current', i === selected + 1));
  Array.from(rail.children).forEach((tile, i) => tile.setAttribute('aria-pressed', String(i === selected)));

  let action = '开始探索';
  if (p) {
    byId('index').textContent = pad(selected + 1);
    byId('genre').textContent = p.category + ' / ' + p.platform;
    byId('title').textContent = p.name;
    byId('title').classList.toggle('long-title', p.name.length > 5);
    byId('credit').hidden = !p.credit;
    byId('credit').textContent = p.credit || '';
    byId('summary').textContent = p.summary;
    byId('play').lastChild.textContent = '播放' + videoType(p);
    byId('more').firstChild.textContent = p.film ? '剪辑详情' : '项目详情';
    byId('play').hidden = !p.duration;
    byId('try-game').hidden = !p.url;
    if (p.url) byId('try-game').href = p.url;
    else byId('try-game').removeAttribute('href');
    byId('pending').hidden = !!(p.url || p.duration);
    action = p.url ? '在线试玩' : p.duration ? byId('play').textContent : '项目详情';
    byId('screen-action').innerHTML = p.url ? icon('game') + action : p.duration
      ? icon('play') + p.duration : icon('open') + action;
  }
  for (const button of [screenButton, key('a'), key('start'), key('b')]) {
    const label = button === key('b') ? (home ? '关于我' : '返回首页') : action;
    const shortcut = button === screenButton ? '' : button.classList[1].toUpperCase();
    button.title = shortcut ? `${label} (${shortcut})` : label;
    button.setAttribute('aria-label', button.title);
  }
  document.title = p ? `${p.name} · ${profile.name}的作品集` : `${profile.name} · 个人作品集`;
  const mangaLink = byId('to-manga');
  if (mangaLink) mangaLink.href = p ? 'index.html#' + p.id : 'index.html';
  alignRail(initial);
  if (initial) return;
  try { history.replaceState(null, '', p ? '#' + p.id : location.href.split('#')[0]); }
  catch { /* Some file viewers disable history updates. */ }
  beep(wasHome ? [392, 523, 784] : home ? [523, 392] : [440, 659]);
  if (!reduce.matches) {
    loadCartridge();
    const copy = document.querySelector('.copy');
    copy.getAnimations().forEach(a => a.cancel());
    copy.animate([{opacity:0, transform:'translateY(10px)'}, {opacity:1, transform:'none'}],
      {duration:340, easing:'cubic-bezier(.2,.6,.2,1)'});
    art.getAnimations().forEach(a => a.cancel());
    art.animate([{clipPath:'inset(49% 0)', filter:'brightness(2.5)'}, {clipPath:'inset(0)', filter:'none'}],
      {duration:280, delay:home ? 0 : 115, fill:'backwards', easing:'cubic-bezier(.22,.72,.25,1)'});
  }
}

function alignRail(initial) {
  if (rail.scrollWidth <= rail.clientWidth) return;
  const tile = rail.children[selected];
  const left = tile ? tile.offsetLeft + tile.offsetWidth / 2 - rail.clientWidth / 2 : 0;
  rail.scrollTo({left, behavior: initial || reduce.matches ? 'auto' : 'smooth'});
}
function step(direction) {
  const base = selected < 0 && direction < 0 ? 0 : selected;
  choose((base + direction + projects.length) % projects.length);
  if (rail.contains(document.activeElement)) rail.children[selected].focus({preventScroll:true});
}
function activate() {
  const p = projects[selected];
  if (!p) return step(1);
  if (p.url) byId('try-game').click();
  else if (p.duration) playDemo();
  else showDetails();
}
function back() {
  if (selected < 0) showAbout();
  else choose(-1);
}
function readLocation() {
  if (panel.open) panel.close();
  choose(projects.findIndex(p => p.id === location.hash.slice(1)), true);
}

readLocation();
window.addEventListener('resize', () => alignRail(true));
window.addEventListener('hashchange', readLocation);
document.querySelector('.brand').onclick = e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  choose(-1);
};
byId('home').onclick = back;
byId('works').onclick = key('select').onclick = showIndex;
byId('prev').onclick = key('left').onclick = key('up').onclick = () => step(-1);
byId('next').onclick = key('right').onclick = key('down').onclick = () => step(1);
byId('start').onclick = key('a').onclick = key('start').onclick = screenButton.onclick = activate;
key('b').onclick = back;
byId('play').onclick = () => playDemo();
byId('more').onclick = showDetails;
byId('about').onclick = showAbout;
byId('contact').onclick = showContact;

window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && tipTarget) {
    e.preventDefault();
    hideStack();
    return;
  }
  if (panel.open || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
  const shortcuts = {arrowleft:'left', arrowright:'right', a:'a', b:'b'};
  const name = shortcuts[e.key.toLowerCase()];
  if (name) {
    e.preventDefault();
    if (!e.repeat || name === 'left' || name === 'right') key(name).click();
  } else if (e.key === 'Escape' && selected >= 0) back();
  else if (e.key === 'Enter' && e.target === document.body && !e.repeat) activate();
});

const hero = document.querySelector('.hero');
let touch = null;
hero.addEventListener('touchstart', e => {
  touch = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
hero.addEventListener('touchcancel', () => { touch = null; });
hero.addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.7)) step(dx < 0 ? 1 : -1);
  touch = null;
}, {passive:true});

// Small parallax on real pointers only. Keep the button hit areas on the moving shell.
function rest() {
  device.style.removeProperty('--rx');
  device.style.removeProperty('--ry');
}
hero.addEventListener('pointermove', e => {
  if (reduce.matches || !fine.matches || e.pointerType !== 'mouse') return;
  const box = hero.getBoundingClientRect();
  device.style.setProperty('--ry', ((e.clientX - box.left) / box.width - .6) * 6 + 'deg');
  device.style.setProperty('--rx', (.5 - (e.clientY - box.top) / box.height) * 7 + 'deg');
});
hero.addEventListener('pointerleave', rest);
reduce.addEventListener('change', rest);

// The sound switch is opt-in. Use short local chip tones, without a music stream.
function beep(notes) {
  if (!audio || soundButton.getAttribute('aria-pressed') !== 'true') return;
  notes.forEach((note, i) => {
    const t = audio.currentTime + i * .066;
    const wave = audio.createOscillator();
    const level = audio.createGain();
    wave.type = 'square';
    wave.frequency.value = note;
    level.gain.setValueAtTime(.0001, t);
    level.gain.exponentialRampToValueAtTime(.032, t + .008);
    level.gain.exponentialRampToValueAtTime(.0001, t + .108);
    wave.connect(level).connect(audio.destination);
    wave.start(t);
    wave.stop(t + .12);
  });
}
soundButton.onclick = () => {
  const enabled = soundButton.getAttribute('aria-pressed') !== 'true';
  if (enabled) {
    audio ??= new AudioContext();
    audio.resume();
  }
  soundButton.setAttribute('aria-pressed', String(enabled));
  soundButton.title = enabled ? '关闭按键音效' : '开启按键音效';
  beep([523, 659, 784, 1046]);
};
if (!window.AudioContext) soundButton.hidden = true;
document.addEventListener('click', e => {
  if (e.target.closest('.nav-link, .close, #more, .chapter, #copy, .key.select')) beep([660]);
  const pressed = e.target.closest('.key');
  if (pressed && !reduce.matches) {
    pressed.animate([{backgroundColor:'#07082070'}, {backgroundColor:'transparent'}], {duration:200});
  }
});

function stopPlayer() {
  const video = panel.querySelector('video');
  if (!video) return;
  video.onerror = null;
  video.pause();
  video.removeAttribute('src');
  video.load();
}
function openPanel(type, markup) {
  hideStack();
  const opening = !panel.open;
  stopPlayer();
  panel.className = type;
  content.innerHTML = markup;
  if (opening) panel.showModal();
  panel.scrollTop = 0;
  byId('close').focus({preventScroll:true});
  if (reduce.matches) return;
  if (opening && (type.startsWith('cinema') || type === 'details')) {
    const start = screenButton.getBoundingClientRect();
    const end = panel.getBoundingClientRect();
    const x = start.left + start.width / 2 - end.left - end.width / 2;
    const y = start.top + start.height / 2 - end.top - end.height / 2;
    const scale = Math.min(start.width / end.width, start.height / end.height);
    panel.animate([
      {transform:`translate(${x}px,${y}px) rotate(-7deg) scale(${scale})`, opacity:.12},
      {transform:'none', opacity:1}
    ], {duration:380, easing:'cubic-bezier(.18,.76,.2,1)'});
  } else {
    content.animate([{opacity:.2, transform:'translateY(6px)'}, {opacity:1, transform:'none'}], {duration:210});
  }
}
byId('close').onclick = () => panel.close();
panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });
panel.addEventListener('close', () => {
  if (panel.open) return;
  if (panel.contains(tipTarget)) hideStack();
  stopPlayer();
  content.replaceChildren();
});
const tags = tools => '<div class="tag-row">' + tools.map(t => `<span>${t}</span>`).join('') + '</div>';

function showDetails() {
  const p = projects[selected];
  const chapters = p.chapters.map(([seconds, name], i) => `
    <button class="chapter" data-start="${seconds}">
      <span class="still"><img alt="" src="assets/${p.id}-${i}.webp"><span>${icon('play')}${stamp(seconds)}</span></span>
      ${name}
    </button>`).join('');
  openPanel('details', `
    <header class="project-cover">
      <img src="assets/${p.id}.webp" alt="" style="object-position:${p.focus}% center">
      <h2 id="panel-title">${p.name}</h2>
      <p class="subtitle">${p.subtitle}</p>
      ${tags(p.tools)}
    </header>
    ${p.credit ? `<div class="credit">${p.credit}</div>` : ''}
    ${p.role ? `<h3>我的工作<span>${p.role}</span></h3><p>${p.work}</p>` : ''}
    ${p.implementation ? `<p class="implementation">${p.implementation}</p>` : ''}
    <h3>${p.film ? '画面来源' : '项目介绍'}</h3>
    <p>${p.detail}${p.role ? '' : p.work}</p>
    ${p.award ? `<p class="achievement">${icon('cup')}${p.award}</p>` : ''}
    ${chapters ? `<h3>${videoType(p) + '片段'}</h3><div class="chapters">${chapters}</div>` : ''}
    ${p.url ? `<div class="panel-foot">
      <a class="btn primary" href="${p.url}" target="_blank" rel="noopener">${icon('game')}在线试玩</a>
      <small>${p.playHint || '无需登录，使用演示数据，进度保存在当前浏览器'}</small>
    </div>
${p.screens ? '<div style="display:flex;gap:2%">' + p.screens.map((alt,i) => `<img class="game-preview" style="width:32%" src="assets/${p.id}-${i}.png" alt="${alt}">`).join('') + '</div>' : `<img class="game-preview" src="assets/${p.id}-preview.webp" alt="${p.name}首页，展示任务、签到和徽章">`}` : `
    <div class="panel-foot">
      ${p.duration ? `<button class="btn primary" id="full">${icon('play')}${'播放完整' + videoType(p)}</button>` : '<p>演示视频待补充</p>'}
      <small>${p.shortFilm ? '封面取自原始渲染帧' : p.id === 'otter' ? '封面取自游戏开场插画' : p.film ? '封面截自混剪作品' : p.concept ? '项目封面为 AI 生成的概念图' : '项目封面截自演示视频'}</small>
    </div>`}
  `);
  panel.querySelectorAll('.chapter').forEach(b => b.onclick = () => playDemo(+b.dataset.start, true));
  if (p.duration) byId('full').onclick = () => playDemo(0, true);
}

function playDemo(start = 0, fromDetails = false) {
  const p = projects[selected];
  if (!p.duration) return;
  const src = 'media/' + p.id + '.mp4';
  openPanel(p.portrait ? 'cinema portrait' : 'cinema', `
    <h2 id="panel-title">${p.name}<span>${p.shortFilm ? '有声短片 · 720p' : p.film ? '剪映独立剪辑' : '演示视频'}</span></h2>
    <video id="movie" aria-label="${p.name}${videoType(p)}" poster="assets/${p.id}.webp" playsinline controls preload="metadata"></video>
    <p id="play-error" role="status" hidden>视频暂时无法播放，可以<a href="${src}" target="_blank" rel="noopener">单独打开视频</a>。</p>
    <div class="jumps">
      ${p.chapters.map(([seconds, name]) => `<button class="jump" data-start="${seconds}"><span>${stamp(seconds)}</span>${name}</button>`).join('')}
      <button class="detail-link" id="see-details">${fromDetails ? '返回详情' : p.film ? '剪辑详情' : '项目详情'}${icon('open')}</button>
    </div>`);
  const movie = byId('movie');
  movie.onerror = () => { byId('play-error').hidden = false; };
  movie.src = src;
  const seek = seconds => {
    movie.currentTime = seconds;
    movie.play().catch(error => {
      if (movie.isConnected && error.name === 'NotSupportedError') byId('play-error').hidden = false;
    });
  };
  const buttons = panel.querySelectorAll('.jump');
  buttons.forEach(b => b.onclick = () => seek(+b.dataset.start));
  const jumps = panel.querySelector('.jumps');
  let activeChapter = -1;
  movie.addEventListener('timeupdate', () => {
    buttons.forEach((b,i) => b.classList.toggle('watching',
      movie.currentTime >= +b.dataset.start &&
      (!buttons[i+1] || movie.currentTime < +buttons[i+1].dataset.start)));
    const current = Array.from(buttons).findIndex(button => button.classList.contains('watching'));
    if (current >= 0 && current !== activeChapter) {
      // Keep the playing chapter in view without moving the dialog or the video.
      const row = jumps.getBoundingClientRect();
      const item = buttons[current].getBoundingClientRect();
      if (item.top < row.top) jumps.scrollTop += item.top - row.top;
      else if (item.bottom > row.top + jumps.clientHeight) jumps.scrollTop += item.bottom - row.top - jumps.clientHeight;
      if (item.left < row.left) jumps.scrollLeft += item.left - row.left;
      else if (item.right > row.left + jumps.clientWidth) jumps.scrollLeft += item.right - row.left - jumps.clientWidth;
      activeChapter = current;
    }
  });
  byId('see-details').onclick = showDetails;
  seek(start);
}

function showIndex() {
  openPanel('directory', `
    <h2 id="panel-title">作品目录</h2>
    <div class="directory-list">${projects.map((p,i) => `
      <button data-project="${i}">
        <img src="assets/${p.id}.webp" alt="" style="object-position:${p.focus}% center">
        <span><strong>${p.name}</strong><span>${p.category}</span></span>
        <small>${p.url ? '试玩' : p.duration || p.platform}</small>${icon('open')}
      </button>`).join('')}</div>`);
  connectProjectLinks();
}

function connectProjectLinks() {
  panel.querySelectorAll('[data-project]').forEach(b => {
    const index = +b.dataset.project;
    bindStack(b, projects[index]);
    b.onclick = () => {
      choose(index);
      showDetails();
    };
  });
}

function showAbout() {
  openPanel('bio', `
    <h2 id="panel-title"><img src="assets/mark.svg" alt="">${profile.name}</h2>
    <p class="subtitle">${profile.school}</p>
    <p>${profile.intro}</p>
    <h3>开发与制作</h3>
    ${tags(['Unity','C#','Three.js','JavaScript','Blender','Figma','剪映'])}
    <h3>代表作品</h3>
    <div class="featured-links">${[1,4,0].map(i => `
      <button data-project="${i}"><span>${projects[i].name}</span>${projects[i].role}${icon('open')}</button>`).join('')}</div>
    <button class="btn primary" id="write">${icon('mail')}联系我</button>`);
  byId('write').onclick = showContact;
  connectProjectLinks();
}

function showContact() {
  openPanel('contact', `
    <h2 id="panel-title">联系我</h2>
    <p class="subtitle">${profile.name} · 数字媒体技术</p>
    <a class="address" href="mailto:${profile.email}">${profile.email}</a>
    <div class="contact-actions">
      <a class="btn primary" href="mailto:${profile.email}">${icon('mail')}写邮件</a>
      <button class="btn secondary" id="copy" aria-live="polite">${icon('copy')}复制邮箱</button>
    </div>
    <p id="copy-tip" hidden>请长按或选中上方邮箱地址复制。</p>`);
  byId('copy').onclick = async () => {
    const button = byId('copy');
    try {
      await navigator.clipboard.writeText(profile.email);
      button.textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(panel.querySelector('.address'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (document.execCommand('copy')) button.textContent = '已复制';
      else byId('copy-tip').hidden = false;
    }
  };
}
