/* Carval WeChat contact widget
 * - Adds a WeChat icon to the floating social bar (and a QR modal on click)
 * - Adds a WeChat entry to contact blocks on product / homepage / RU pages
 * QR image: /images/wechat-qr.png
 */
(function () {
  if (window.__carvalWechatInit) return;
  window.__carvalWechatInit = true;

  var QR = '/images/wechat-qr.png';
  var ICON = '<i class="fab fa-weixin" aria-hidden="true"></i>';

  function injectCss() {
    if (document.getElementById('carval-wechat-css')) return;
    var css = ''
      + '.social-btn.wc{background:#07c160 !important;color:#fff !important;}'
      + '.social-btn.wc:hover{background:#06ad56 !important;}'
      + '.wechat-open{cursor:pointer;}'
      + '.contact .contact-item a.wechat-open,.contact-items .wechat-open,.ru-contact .wechat-open{color:inherit;text-decoration:underline;}'
      + '.contact .contact-item a.wechat-open{color:#5dade2;}'
      + '.contact-items .wechat-open{color:var(--red,#d62b2b);}'
      + '#carvalWechatOverlay{position:fixed;inset:0;background:rgba(0,0,0,.62);z-index:99999;display:none;align-items:center;justify-content:center;padding:20px;}'
      + '#carvalWechatOverlay.open{display:flex;}'
      + '#carvalWechatModal{background:#fff;border-radius:16px;max-width:360px;width:100%;padding:26px 24px 22px;text-align:center;box-shadow:0 18px 60px rgba(0,0,0,.35);position:relative;font-family:Arial,Helvetica,sans-serif;color:#222;}'
      + '#carvalWechatModal .wc-close{position:absolute;top:10px;right:12px;width:34px;height:34px;border:0;border-radius:50%;background:#f1f1f1;color:#555;font-size:20px;line-height:34px;cursor:pointer;}'
      + '#carvalWechatModal .wc-close:hover{background:#e2e2e2;}'
      + '#carvalWechatModal h3{margin:0 0 4px;font-size:20px;color:#111;}'
      + '#carvalWechatModal p.sub{margin:0 0 16px;font-size:13px;color:#666;}'
      + '#carvalWechatModal img.qr{width:100%;max-width:260px;height:auto;display:block;margin:0 auto 14px;border:1px solid #eee;border-radius:10px;}'
      + '#carvalWechatModal p.tip{margin:0;font-size:13px;line-height:1.5;color:#444;}'
      + '@media(max-width:480px){#carvalWechatModal{padding:22px 16px 18px;}}';
    var st = document.createElement('style');
    st.id = 'carval-wechat-css';
    st.appendChild(document.createTextNode(css));
    document.head.appendChild(st);
  }

  function ensureModal() {
    if (document.getElementById('carvalWechatOverlay')) return;
    var ov = document.createElement('div');
    ov.id = 'carvalWechatOverlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'WeChat QR code');
    ov.innerHTML = ''
      + '<div id="carvalWechatModal">'
      + '<button type="button" class="wc-close" aria-label="Close">&times;</button>'
      + '<h3>WeChat / 微信</h3>'
      + '<p class="sub">Scan the QR code to add us on WeChat</p>'
      + '<img class="qr" src="' + QR + '" alt="Carval WeChat QR code" loading="lazy">'
      + '<p class="tip">Open WeChat &rarr; Discover &rarr; Scan QR Code<br>Or long-press / save the image and scan in WeChat.</p>'
      + '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) closeModal();
    });
    var btn = ov.querySelector('.wc-close');
    if (btn) btn.addEventListener('click', closeModal);
  }

  function openModal(e) {
    if (e && e.preventDefault) e.preventDefault();
    ensureModal();
    var ov = document.getElementById('carvalWechatOverlay');
    if (ov) ov.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
  }

  function closeModal() {
    var ov = document.getElementById('carvalWechatOverlay');
    if (ov) ov.classList.remove('open');
    document.documentElement.style.overflow = '';
  }

  function init() {
    injectCss();

    // 1) Floating social bar: add WeChat button
    var floatBox = document.querySelector('.social-float');
    if (!floatBox) {
      floatBox = document.createElement('div');
      floatBox.className = 'social-float';
      document.body.appendChild(floatBox);
    }
    if (!floatBox.querySelector('.social-btn.wc')) {
      var a = document.createElement('a');
      a.href = '#';
      a.className = 'social-btn wc wechat-open';
      a.setAttribute('aria-label', 'WeChat');
      a.setAttribute('title', 'WeChat');
      a.innerHTML = ICON;
      floatBox.insertBefore(a, floatBox.firstChild);
    }

    // 2) Product page dark contact block
    var grids = document.querySelectorAll('.contact .contact-grid');
    for (var i = 0; i < grids.length; i++) {
      if (grids[i].querySelector('.wechat-open')) continue;
      var d = document.createElement('div');
      d.className = 'contact-item';
      d.innerHTML = '💬 WeChat: <a href="#" class="wechat-open">Scan QR code to add us on WeChat</a>';
      grids[i].appendChild(d);
    }

    // 3) Homepage contact list
    var boxes = document.querySelectorAll('.contact-items');
    for (var j = 0; j < boxes.length; j++) {
      if (boxes[j].querySelector('.wechat-open')) continue;
      var item = document.createElement('div');
      item.className = 'contact-item';
      item.innerHTML = ''
        + '<div class="contact-item-icon">' + ICON + '</div>'
        + '<div class="contact-item-body">'
        + '<div class="contact-item-label">WeChat</div>'
        + '<div class="contact-item-val"><a href="#" class="wechat-open">Scan QR code to add us on WeChat</a></div>'
        + '</div>';
      var anchor = null;
      var its = boxes[j].querySelectorAll('.contact-item');
      for (var k = 0; k < its.length; k++) {
        if (/whatsapp/i.test(its[k].textContent || '')) anchor = its[k];
      }
      if (anchor && anchor.nextSibling) boxes[j].insertBefore(item, anchor.nextSibling);
      else boxes[j].appendChild(item);
    }

    // 4) Russian pages contact block
    var rus = document.querySelectorAll('.ru-contact');
    for (var r = 0; r < rus.length; r++) {
      if (rus[r].querySelector('.wechat-open')) continue;
      var rd = document.createElement('div');
      rd.innerHTML = '💬 WeChat: <a href="#" class="wechat-open">Scan QR code to add us on WeChat</a>';
      rus[r].appendChild(rd);
    }

    // 5) Any other contact-grid outside .contact (in case of alternate templates)
    var allGrids = document.querySelectorAll('.contact-grid');
    for (var g = 0; g < allGrids.length; g++) {
      if (allGrids[g].querySelector('.wechat-open')) continue;
      // skip grids that are forms, only add to likely info grids
      if (allGrids[g].querySelector('input,textarea,form')) continue;
      var gd = document.createElement('div');
      gd.className = 'contact-item';
      gd.innerHTML = '💬 WeChat: <a href="#" class="wechat-open">Scan QR code to add us on WeChat</a>';
      allGrids[g].appendChild(gd);
    }

    // Delegated click for all .wechat-open elements
    document.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== document) {
        if (t.classList && t.classList.contains('wechat-open')) {
          openModal(e);
          return;
        }
        t = t.parentNode;
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.keyCode === 27) closeModal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
