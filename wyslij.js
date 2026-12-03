/* Okienko wysyłki wiadomości: Gmail / program pocztowy / SMS / kopiuj.
   Działa także na komputerach bez skonfigurowanej poczty. */
(function () {
  var ADRES = ['komanieckialek', 'gmail.com'].join('@');
  var TEL = '+48791322978';
  var css = '' +
    '.wy{position:fixed;inset:0;z-index:9998;background:rgba(15,15,22,.7);display:none;align-items:center;justify-content:center;padding:16px}' +
    '.wy.open{display:flex}' +
    '.wy-box{background:#fff;color:#3a3226;border-radius:12px;max-width:520px;width:100%;padding:24px;box-shadow:0 20px 60px rgba(0,0,0,.35);font:15px/1.5 Inter,system-ui,sans-serif;max-height:92vh;overflow:auto}' +
    '.wy-box h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:26px;color:#2b2d42;margin:0 0 4px}' +
    '.wy-box p{margin:0 0 14px;color:#7a6f64}' +
    '.wy-btns{display:grid;gap:10px;grid-template-columns:1fr 1fr}' +
    '.wy-btns a,.wy-btns button{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:6px;border:1px solid #d9d2c5;background:#f5f0e8;color:#2b2d42;font:600 14px Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer}' +
    '.wy-btns .main{background:#a08c6a;border-color:#a08c6a;color:#fff;grid-column:1/-1}' +
    '.wy-txt{width:100%;min-height:110px;margin-top:14px;border:1px solid #d9d2c5;border-radius:6px;padding:10px;font:13px/1.5 Inter,system-ui,sans-serif;color:#3a3226;background:#faf8f4;box-sizing:border-box}' +
    '.wy-info{font-size:13px;margin-top:10px;color:#7a6f64}' +
    '.wy-x{float:right;background:none;border:0;font-size:22px;cursor:pointer;color:#7a6f64;line-height:1}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var w = document.createElement('div'); w.className = 'wy';
  w.innerHTML = '<div class="wy-box" role="dialog" aria-modal="true" aria-labelledby="wy-h">' +
    '<button class="wy-x" aria-label="Zamknij">✕</button><h3 id="wy-h">Wyślij wiadomość</h3>' +
    '<p>Wiadomość jest gotowa. Wybierz, jak chcesz ją wysłać:</p>' +
    '<div class="wy-btns">' +
    '<a class="main" id="wy-gmail" target="_blank" rel="noopener">✉️ Otwórz w Gmailu</a>' +
    '<a id="wy-mail">📧 Program pocztowy</a>' +
    '<a id="wy-sms">💬 SMS</a>' +
    '<button type="button" id="wy-kopiuj" style="grid-column:1/-1">📋 Skopiuj treść (wkleisz w Messengerze lub e-mailu)</button>' +
    '</div>' +
    '<textarea class="wy-txt" id="wy-txt" readonly></textarea>' +
    '<div class="wy-info">Adres: <b id="wy-adr"></b> · tel. 791 322 978</div></div>';
  document.body.appendChild(w);
  w.querySelector('#wy-adr').textContent = ADRES;
  function zamknij() { w.classList.remove('open'); }
  w.querySelector('.wy-x').onclick = zamknij;
  w.addEventListener('click', function (e) { if (e.target === w) zamknij(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zamknij(); });
  w.querySelector('#wy-kopiuj').onclick = function () {
    var t = w.querySelector('#wy-txt'), b = this;
    var ok = function () { b.textContent = '✅ Skopiowane — wklej w Messengerze, SMS lub e-mailu'; };
    if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(ok, function () { t.select(); document.execCommand('copy'); ok(); });
    else { t.select(); document.execCommand('copy'); ok(); }
  };
  window.pokazWysylke = function (temat, tresc, tytul) {
    var e = encodeURIComponent;
    w.querySelector('#wy-h').textContent = tytul || 'Wyślij wiadomość';
    w.querySelector('#wy-gmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + e(ADRES) + '&su=' + e(temat) + '&body=' + e(tresc);
    w.querySelector('#wy-mail').href = 'mailto:' + ADRES + '?subject=' + e(temat) + '&body=' + e(tresc);
    w.querySelector('#wy-sms').href = 'sms:' + TEL + '?body=' + e(tresc);
    w.querySelector('#wy-txt').value = tresc;
    w.querySelector('#wy-kopiuj').textContent = '📋 Skopiuj treść (wkleisz w Messengerze lub e-mailu)';
    w.classList.add('open');
  };
})();
