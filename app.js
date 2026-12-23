'use strict';

const byId = (id) => document.getElementById(id);
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const pad = (value) => String(value).padStart(2, '0');
const stamp = (seconds) => pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const panel = byId('panel');
const art = byId('art');
const rail = byId('rail');
const content = byId('content');
let selected = -1;
byId('count').textContent = pad(projects.length);
rail.style.setProperty('--columns', projects.length);

projects.forEach((p, i) => {
  const cover = new Image();
  cover.src = 'assets/' + p.id + '.webp';
  cover.alt = '';
  cover.style.setProperty('--focus', p.focus + '%');
  cover.style.setProperty('--mobile', p.mobile + '%');
  art.append(cover);

  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.setAttribute('aria-label', p.name + (p.url ? '，在线试玩' : p.duration ? '，时长 ' + p.duration : '，演示视频待补充'));
  tile.setAttribute('aria-controls', 'feature');
  tile.append(cover.cloneNode());
  if (p.film) tile.classList.add('film');
  tile.insertAdjacentHTML('beforeend', `<strong>${p.name}</strong><span class="time">${p.url ? icon("game") + "试玩" : p.duration
    ? icon('play') + p.duration
    : icon('clock') + '待补充'}</span>`);
  tile.addEventListener('click', () => {
    if (i === selected) {
      if (p.url) byId('try-game').click();
      else if (p.duration) playDemo();
      else showDetails();
      return;
    }
    choose(i);
    if (document.querySelector('.hero').getBoundingClientRect().top < -40) {
      window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
  });
  rail.append(tile);
});
byId('count').textContent = pad(projects.length);

function choose(index, initial = false) {
  const len = projects.length;
  selected = (index + len) % len;
  const p = projects[selected];
  projects.forEach((_, i) => {
    art.children[i].classList.toggle('current', i === selected);
    rail.children[i].setAttribute('aria-pressed', String(i === selected));
  });
  art.style.setProperty('--shade', p.light ? '.88' : '.5');
  art.style.setProperty('--middle', p.light ? '.7' : '.25');
  byId('genre').innerHTML = icon(p.icon) + p.category + '<span class="sep"></span>' + p.platform;
  byId('title').textContent = p.name;
  byId('title').classList.toggle('long-title', p.name.length > 5);
  byId('play').lastChild.textContent = p.film ? '播放混剪' : '播放演示';
  byId('more').firstChild.textContent = p.film ? '剪辑详情' : '项目详情';
  const split = p.summary.indexOf('。') + 1;
  byId('summary').replaceChildren(p.summary.slice(0, split), document.createElement('br'), p.summary.slice(split));
  byId('play').hidden = !p.duration;
  const trial = byId('try-game');
  trial.hidden = !p.url;
  if (p.url) trial.href = p.url;
  else trial.removeAttribute('href');
  const available = Boolean(p.url || p.duration);
  byId('pending').hidden = available;
  byId('more').className = 'btn ' + (available ? 'secondary' : 'primary');
  byId('index').textContent = pad(selected + 1);
  byId('showcase').style.setProperty('--progress', (selected + 1) * 100 / len + '%');
  document.title = p.name + ' · ' + profile.name + '的作品集';

  if (!initial) {
    if (!reduce.matches) byId('feature').animate([{opacity:.3, transform:'translateY(6px)'}, {opacity:1, transform:'none'}], {duration:280});
    // Keep the selection visible, without changing vertical scroll on small screens.
    const tile = rail.children[selected];
    if (rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: tile.offsetLeft - rail.children[0].offsetLeft, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    try { history.replaceState(null, '', '#' + p.id); } catch { /* Local file navigation can be restricted. */ }
  }
}

function readLocation() {
  const match = projects.findIndex(p => p.id === location.hash.slice(1));
  choose(Math.max(0, match), true);
  alignRail();
}
function alignRail() {
  if (rail.scrollWidth <= rail.clientWidth) return;
  rail.scrollLeft = rail.children[selected].offsetLeft - rail.children[0].offsetLeft;
}
readLocation();
window.addEventListener('load', () => requestAnimationFrame(alignRail), {once:true});
window.addEventListener('hashchange', readLocation);
byId('works').onclick = showIndex;
byId('prev').onclick = () => choose(selected - 1);
byId('next').onclick = () => choose(selected + 1);
byId('play').onclick = () => playDemo();
byId('more').onclick = showDetails;
byId('about').onclick = showAbout;
byId('contact').onclick = showContact;
window.addEventListener('keydown', e => {
  if (panel.open || e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  choose(selected + (e.key === 'ArrowLeft' ? -1 : 1));
  if (rail.contains(document.activeElement)) rail.children[selected].focus({preventScroll:true});
});

const hero = document.querySelector('.hero');
let touch = null;
hero.addEventListener('touchstart', e => {
  touch = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
hero.addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.7)) choose(selected + (dx < 0 ? 1 : -1));
  touch = null;
}, {passive:true});

function stopPlayer() {
  const video = panel.querySelector('video');
  if (!video) return;
  video.onerror = null;
  video.pause();
  video.removeAttribute('src');
  video.load();
}
function openPanel(type, markup) {
  stopPlayer();
  panel.className = type;
  content.innerHTML = markup;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  byId('close').focus({preventScroll:true});
}
byId('close').onclick = () => panel.close();
panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });
panel.addEventListener('close', () => {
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
    <h2 id="panel-title">${p.name}</h2>
    <p class="subtitle">${p.subtitle}</p>
    ${tags(p.tools)}
    ${p.role ? `<h3>我的工作<span>${p.role}</span></h3><p>${p.work}</p>` : ''}
    <h3>${p.film ? '画面来源' : p.id === 'gongque' ? '模型优化' : '项目介绍'}</h3>
    <p>${p.detail}${p.role ? '' : p.work}</p>
    ${p.award ? `<p class="achievement">${icon('cup')}${p.award}</p>` : ''}
    ${chapters ? `<h3>${p.film ? '混剪片段' : '演示片段'}</h3><div class="chapters">${chapters}</div>` : ''}
    ${p.url ? `<div class="panel-foot">
      <a class="btn primary" href="${p.url}" target="_blank" rel="noopener">${icon('game')}在线试玩</a>
      <small>无需登录，使用演示数据，进度保存在当前浏览器</small>
    </div>
    <img class="game-preview" src="assets/${p.id}-preview.webp" alt="${p.name}首页，展示任务、签到和徽章">` : `
    <div class="panel-foot">
      ${p.duration ? `<button class="btn primary" id="full">${icon('play')}${p.film ? '播放完整混剪' : '播放完整演示'}</button>` : '<p>演示视频待补充</p>'}
      <small>${p.id === 'otter' ? '封面取自游戏开场插画' : p.film ? '封面截自混剪作品' : p.concept ? '项目封面为 AI 生成的概念图' : '项目封面截自演示视频'}</small>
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
    <h2 id="panel-title">${p.name}<span>${p.film ? '剪映独立剪辑' : '演示视频'}</span></h2>
    <video id="movie" aria-label="${p.name}${p.film ? '混剪' : '项目演示'}" playsinline controls preload="metadata"></video>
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
  let activeChapter = -1;
  movie.addEventListener('timeupdate', () => {
    buttons.forEach((b,i) => b.classList.toggle('watching',
      movie.currentTime >= +b.dataset.start &&
      (!buttons[i+1] || movie.currentTime < +buttons[i+1].dataset.start)));
    if (p.portrait) {
      const current = Array.from(buttons).findIndex(button => button.classList.contains('watching'));
      if (current >= 0 && current !== activeChapter) {
        buttons[current].scrollIntoView({block:'nearest', inline:'nearest'});
        activeChapter = current;
      }
    }
  });
  byId('see-details').onclick = showDetails;
  seek(start);
}

function showIndex() {
  openPanel('directory', `
    <h2 id="panel-title">全部项目</h2>
    <div class="directory-list">${projects.map((p,i) => `
      <button data-project="${i}">
        <img src="assets/${p.id}.webp" alt="" style="object-position:${p.focus}% center">
        <span><strong>${p.name}</strong><span>${p.subtitle}</span></span>
        <small>${p.role || p.platform}</small>${icon('open')}
      </button>`).join('')}</div>`);
  connectProjectLinks();
}

function connectProjectLinks() {
  panel.querySelectorAll('[data-project]').forEach(b => b.onclick = () => {
    choose(+b.dataset.project);
    showDetails();
  });
}

function showAbout() {
  openPanel('bio', `
    <h2 id="panel-title">${profile.name}</h2>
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
