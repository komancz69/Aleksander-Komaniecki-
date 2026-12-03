/* Podgląd zdjęć w okienku: strzałki, klawiatura, przesuwanie palcem.
   Grupa = element z atrybutem data-lb. Elementy: <a href="duże.jpg"><img></a> albo samo <img>. */
(function () {
  var css = '' +
    '.lb{position:fixed;inset:0;z-index:9999;background:rgba(15,15,22,.94);display:none;align-items:center;justify-content:center;flex-direction:column;touch-action:pan-y}' +
    '.lb.open{display:flex}' +
    '.lb img{max-width:92vw;max-height:80vh;object-fit:contain;border-radius:4px;box-shadow:0 10px 40px rgba(0,0,0,.5);user-select:none;-webkit-user-drag:none}' +
    '.lb-cap{color:#f5f0e8;font:14px/1.5 Inter,system-ui,sans-serif;margin-top:14px;max-width:90vw;text-align:center;opacity:.9}' +
    '.lb-cnt{color:#c4aa85;font:600 12px Inter,system-ui,sans-serif;letter-spacing:1.5px;margin-top:6px}' +
    '.lb button{position:absolute;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;cursor:pointer;border-radius:50%;width:52px;height:52px;font-size:26px;line-height:1;display:flex;align-items:center;justify-content:center;transition:background .2s}' +
    '.lb button:hover{background:rgba(255,255,255,.2)}' +
    '.lb-prev{left:18px;top:50%;transform:translateY(-50%)}' +
    '.lb-next{right:18px;top:50%;transform:translateY(-50%)}' +
    '.lb-close{top:16px;right:16px;width:44px!important;height:44px!important;font-size:22px!important}' +
    '@media (max-width:640px){.lb-prev,.lb-next{top:auto;bottom:18px;transform:none}.lb img{max-height:70vh}}' +
    '[data-lb] img{cursor:zoom-in}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'lb';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button class="lb-close" aria-label="Zamknij">✕</button>' +
    '<button class="lb-prev" aria-label="Poprzednie zdjęcie">‹</button>' +
    '<img alt=""><div class="lb-cap"></div><div class="lb-cnt"></div>' +
    '<button class="lb-next" aria-label="Następne zdjęcie">›</button>';
  document.body.appendChild(box);
  var bigImg = box.querySelector('img'), cap = box.querySelector('.lb-cap'), cnt = box.querySelector('.lb-cnt');
  var list = [], idx = 0;

  function caption(img) {
    var d = img.closest('.dyp-item');
    if (d && d.querySelector('.dyp-cap')) return d.querySelector('.dyp-cap').innerText.replace(/\n/g, ' · ');
    var e = img.closest('.etap');
    if (e && e.querySelector('h3')) return e.querySelector('h3').textContent;
    return img.alt || '';
  }
  function items(group) {
    return Array.prototype.map.call(group.querySelectorAll('img'), function (img) {
      var a = img.closest('a');
      return { src: a && a.getAttribute('href') && /\.(jpe?g|png|webp)$/i.test(a.getAttribute('href')) ? a.getAttribute('href') : img.getAttribute('src'), cap: caption(img), el: img };
    });
  }
  function show(i) {
    idx = (i + list.length) % list.length;
    bigImg.src = list[idx].src;
    bigImg.alt = list[idx].cap;
    cap.textContent = list[idx].cap;
    cnt.textContent = (idx + 1) + ' / ' + list.length;
    var multi = list.length > 1;
    box.querySelector('.lb-prev').style.display = multi ? '' : 'none';
    box.querySelector('.lb-next').style.display = multi ? '' : 'none';
    var n = new Image(); n.src = list[(idx + 1) % list.length].src;
  }
  function open(group, img) {
    list = items(group);
    var i = list.findIndex(function (x) { return x.el === img; });
    show(i < 0 ? 0 : i);
    box.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
  }
  function close() {
    box.classList.remove('open');
    document.documentElement.style.overflow = '';
    bigImg.removeAttribute('src');
  }

  document.addEventListener('click', function (ev) {
    var img = ev.target.closest && ev.target.closest('img');
    if (!img || box.contains(img)) return;
    var group = img.closest('[data-lb]');
    if (!group) return;
    ev.preventDefault();
    open(group, img);
  });
  box.querySelector('.lb-prev').onclick = function (e) { e.stopPropagation(); show(idx - 1); };
  box.querySelector('.lb-next').onclick = function (e) { e.stopPropagation(); show(idx + 1); };
  box.querySelector('.lb-close').onclick = close;
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
  });
})();
