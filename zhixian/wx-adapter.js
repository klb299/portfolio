/**
 * 浏览器本地预览用微信小游戏 API 适配层 (仅用于 preview/ 调试，打包微信时自动忽略)
 * 完整模拟 wx.getWindowInfo / wx.getMenuButtonBoundingClientRect / wx.createCanvas /
 * wx.onTouch* / wx.createWebAudioContext / wx.vibrateShort / wx.getStorageSync / wx.shareAppMessage
 */
(function () {
  const VIEW_W = 390;
  const VIEW_H = 844;
  const DPR = Math.min(window.devicePixelRatio || 2, 2.5);

  let mainCanvas = null;
  const touchListeners = { start: [], move: [], end: [], cancel: [] };
  let isMouseDown = false;

  function toViewportPos(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      clientX: ((clientX - rect.left) / rect.width) * VIEW_W,
      clientY: ((clientY - rect.top) / rect.height) * VIEW_H,
    };
  }

  function emitTouch(type, id, x, y) {
    const t = { identifier: id, clientX: x, clientY: y, pageX: x, pageY: y };
    const evt = { touches: type === 'end' ? [] : [t], changedTouches: [t] };
    touchListeners[type].forEach((fn) => fn(evt));
  }

  function bindCanvasInput(canvas) {
    canvas.addEventListener('mousedown', (e) => {
      isMouseDown = true;
      const p = toViewportPos(canvas, e.clientX, e.clientY);
      emitTouch('start', 0, p.clientX, p.clientY);
    });
    window.addEventListener('mousemove', (e) => {
      if (!isMouseDown) return;
      const p = toViewportPos(canvas, e.clientX, e.clientY);
      emitTouch('move', 0, p.clientX, p.clientY);
    });
    window.addEventListener('mouseup', (e) => {
      if (!isMouseDown) return;
      isMouseDown = false;
      const p = toViewportPos(canvas, e.clientX, e.clientY);
      emitTouch('end', 0, p.clientX, p.clientY);
    });

    canvas.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        const t = e.changedTouches[0];
        const p = toViewportPos(canvas, t.clientX, t.clientY);
        emitTouch('start', t.identifier, p.clientX, p.clientY);
      },
      { passive: false }
    );
    canvas.addEventListener(
      'touchmove',
      (e) => {
        e.preventDefault();
        const t = e.changedTouches[0];
        const p = toViewportPos(canvas, t.clientX, t.clientY);
        emitTouch('move', t.identifier, p.clientX, p.clientY);
      },
      { passive: false }
    );
    canvas.addEventListener(
      'touchend',
      (e) => {
        e.preventDefault();
        const t = e.changedTouches[0];
        const p = toViewportPos(canvas, t.clientX, t.clientY);
        emitTouch('end', t.identifier, p.clientX, p.clientY);
      },
      { passive: false }
    );
  }

  function showToast(msg) {
    const el = document.getElementById('wx-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  window.wx = {
    getWindowInfo() {
      return {
        windowWidth: VIEW_W,
        windowHeight: VIEW_H,
        screenWidth: VIEW_W,
        screenHeight: VIEW_H,
        pixelRatio: DPR,
        statusBarHeight: 44,
        safeArea: { top: 44, bottom: VIEW_H - 22, left: 0, right: VIEW_W, width: VIEW_W, height: VIEW_H - 66 },
      };
    },
    getSystemInfoSync() {
      return this.getWindowInfo();
    },
    getMenuButtonBoundingClientRect() {
      return {
        top: 48,
        bottom: 80,
        left: VIEW_W - 97,
        right: VIEW_W - 10,
        width: 87,
        height: 32,
      };
    },
    createCanvas() {
      if (!mainCanvas) {
        mainCanvas = document.getElementById('game-canvas');
        bindCanvasInput(mainCanvas);
        return mainCanvas;
      }
      return document.createElement('canvas');
    },
    createImage() {
      return new Image();
    },
    createWebAudioContext() {
      const AC = window.AudioContext || window.webkitAudioContext;
      return AC ? new AC() : null;
    },
    onTouchStart(fn) {
      touchListeners.start.push(fn);
    },
    onTouchMove(fn) {
      touchListeners.move.push(fn);
    },
    onTouchEnd(fn) {
      touchListeners.end.push(fn);
    },
    onTouchCancel(fn) {
      touchListeners.cancel.push(fn);
    },
    vibrateShort() {
      if (navigator.vibrate) navigator.vibrate(14);
    },
    getStorageSync(key) {
      try {
        const raw = localStorage.getItem('wx_' + key);
        return raw ? JSON.parse(raw) : '';
      } catch (e) {
        return '';
      }
    },
    setStorageSync(key, val) {
      try {
        localStorage.setItem('wx_' + key, JSON.stringify(val));
      } catch (e) {
        // ignore
      }
    },
    showShareMenu() {},
    onShareAppMessage() {},
    shareAppMessage(opts) {
      showToast('微信分享预览：' + (opts && opts.title ? opts.title : '已唤起转发'));
    },
  };
})();
