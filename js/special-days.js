/* Experiencias adicionales. El resto de los 24 días no se modifica. */
(function () {
  'use strict';
  var S = window.ADVStore, E = window.ADVG.esc;
  function $ (sel, root) { return root.querySelector(sel); }
  function htmlText(s) { return E(s || ''); }
  function goodImage(url) { return /^(?:assets\/|\.\/assets\/|https:\/\/)/i.test(String(url || '').trim()); }
  function mediaBox(root, url, caption, placeholderText, emoji) {
    root.innerHTML = '<div class="adv-special-photo"><div class="adv-special-placeholder" role="img" aria-label="Imagen pendiente"><span>' + (emoji || '📸') + '</span><p>' + E(placeholderText) + '</p></div><p class="adv-special-caption">' + E(caption || '') + '</p></div>';
    if (!goodImage(url)) return;
    var placeholder = $('.adv-special-photo', root).querySelector('.adv-special-placeholder');
    var img = document.createElement('img');
    img.alt = caption || 'Fotografía especial';
    img.loading = 'eager';
    img.addEventListener('load', function () { if (placeholder.isConnected) placeholder.replaceWith(img); });
    img.src = url;
    // Si no está todavía la foto en assets/, no se muestra una imagen equivocada ni el icono de imagen rota.
  }
  function sendOrCopy(root, message) {
    var num = String((window.ADV_DATA.settings.whatsappNumber || '')).replace(/\D/g, '');
    if (num) {
      window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    } else if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(message).then(function () {
        window.ADVApp.toast('Mensaje copiado. ¡Ahora puedes enviarlo! ♡');
      }).catch(function () { fallbackCopy(message); });
    } else { fallbackCopy(message); }
  }
  function fallbackCopy(message) {
    var t = document.createElement('textarea'); t.value = message; t.style.position = 'fixed'; t.style.top = '-3000px';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); window.ADVApp.toast('Mensaje copiado. ♡'); }
    catch (_) { window.ADVApp.toast('No se pudo copiar el mensaje.'); }
    t.remove();
  }
  function photo(root, day) {
    mediaBox(root, day.photo, day.photoCaption, 'Aquí irá tu fotito. Añade el archivo assets/fotito-dia15.jpg para que aparezca.', '💌');
    root.insertAdjacentHTML('beforeend', '<p class="adv-ascii-note">' + htmlText(day.note) + '</p>');
  }
  function factForm(root, day, done, after) {
    var key = 'dinoFact' + day.day;
    var stored = S.read(key, '');
    function result(fact) {
      root.innerHTML = '<div class="adv-special-summary"><strong>🦕 El dato que me has contado:</strong><p>' + E(fact) + '</p></div>' +
        (day.factReward ? window.ADVG.reward(day.factReward) : '<p class="adv-ascii-note">Gracias por enseñarme algo nuevo ♡</p>');
      if (after) after(root);
    }
    if (stored) { result(stored); return; }
    root.innerHTML = '<label class="mini-label" for="newDinoFact">' + E(day.factPrompt || 'Cuéntame un dato curioso sobre dinosaurios') +
      '</label><textarea id="newDinoFact" class="adv-special-field" maxlength="500" placeholder="Sabías que…"></textarea>' +
      '<p class="adv-special-message" id="factHint" role="status">Se guardará aquí para que pueda leerlo y compartirlo conmigo.</p>' +
      '<button type="button" class="content-button" id="saveFact">¡Te cuento este dato! ♡</button>';
    $('#saveFact', root).addEventListener('click', function () {
      var val = $('#newDinoFact', root).value.trim();
      if (val.length < 12) { $('#factHint', root).textContent = 'Cuéntame un poquito más (al menos 12 caracteres).'; return; }
      S.write(key, val); done(); result(val);
    });
  }
  function dinoFact(root, day, done) { factForm(root, day, done, null); }
  function songMarkup(day) {
    var url = String(day.spotifyUrl || '').trim(), link = /^https:\/\/open\.spotify\.com\//.test(url)
      ? '<a class="content-button" href="' + E(url) + '" target="_blank" rel="noopener noreferrer">Escuchar en Spotify ↗</a>'
      : '<p class="adv-special-message">Puedes poner el enlace a Spotify de este día en js/data.js.</p>';
    return '<div class="record" aria-hidden="true"></div><span class="mini-label">UNA CANCIÓN SOLO PARA TI</span><h3 class="song-title">' +
      E(day.song) + '</h3><p class="song-artist">' + E(day.artist) + '</p><div class="note-card"><p>' + E(day.note) + '</p></div>' + link;
  }
  function musicFact(root, day, done) {
    factForm(root, day, done, function (container) {
      container.insertAdjacentHTML('beforeend', '<div class="adv-special-summary" style="text-align:center"><strong>🎵 ¡Y ahora tu canción!</strong></div>' + songMarkup(day));
    });
  }
  function wishVoucher(root, day, done) {
    var saved = S.read('oneTimeWish', null);
    function render() {
      if (saved) {
        root.innerHTML = '<div class="ticket"><span class="ticket-eyebrow">✦ DESEO CANJEADO ✦</span><h3>🎟️ Tu vale especial</h3><p>' + E(saved.message) +
          '</p><span class="ticket-code">YA CANJEADO · NO SE PUEDE MODIFICAR</span></div>' +
          '<p class="adv-special-message">Este vale solo permite un canje en este navegador.</p>' +
          '<button type="button" id="sendWish" class="content-button">Avisarme de tu deseo ♡</button>';
        $('#sendWish', root).addEventListener('click', function () { sendOrCopy(root, 'He canjeado mi vale especial. Mi deseo es: ' + saved.message + ' ♡'); });
        return;
      }
      root.innerHTML = '<div class="ticket"><span class="ticket-eyebrow">✧ UN ÚNICO VALE ✧</span><h3>Lo que tú quieras</h3><p>Piensa bien qué me vas a pedir… ¡solo tienes una oportunidad!</p><span class="ticket-code">UN CANJE POR CALENDARIO</span></div>' +
        '<label class="mini-label" for="wishText">¿QUÉ ME VAS A PEDIR?</label>' +
        '<textarea id="wishText" class="adv-special-field" maxlength="350" placeholder="Quiero pedirte…"></textarea>' +
        '<p class="adv-special-message" id="wishHint" role="status">Primero escribe tu deseo y después confírmalo.</p>' +
        '<button class="content-button" type="button" id="claimWish">Quiero canjear mi único vale ♡</button>';
      $('#claimWish', root).addEventListener('click', function () {
        var value = $('#wishText', root).value.trim();
        if (value.length < 4) { $('#wishHint', root).textContent = 'Escribe primero lo que quieres pedirme.'; return; }
        root.innerHTML = '<div class="ticket"><span class="ticket-eyebrow">ÚLTIMA COMPROBACIÓN</span><h3>¿Lo tienes clarísimo?</h3><p>' + E(value) + '</p><span class="ticket-code">DESPUÉS NO PODRÁS CAMBIARLO</span></div>' +
          '<div class="adv-special-actions"><button type="button" class="content-button alt" id="goBackWish">Pensarlo un poquito más</button><button type="button" class="content-button" id="confirmWish">Sí, este es mi deseo ♡</button></div>';
        $('#goBackWish', root).addEventListener('click', function () { render(); $('#wishText', root).value = value; });
        $('#confirmWish', root).addEventListener('click', function () {
          if (S.read('oneTimeWish', null)) { saved = S.read('oneTimeWish', null); render(); return; }
          saved = { message: value, date: new Date().toISOString() };
          S.write('oneTimeWish', saved); done(); render();
        });
      });
    }
    render();
  }
  function finale(root, day, done) {
    var complete = S.read('completedGames', []).includes(24), stage = complete ? 2 : 0;
    function render() {
      if (stage === 0) {
        root.innerHTML = '<span class="adv-final-petal" aria-hidden="true">🌷</span><p class="adv-ascii-note">Te dejo una florecita para cerrar el calendario…</p>' +
          '<button type="button" class="content-button" id="lastFlower">Recibir mi florecita ♡</button>';
        $('#lastFlower', root).addEventListener('click', function () { stage = 1; render(); });
      } else if (stage === 1) {
        root.innerHTML = '<div id="lastFlowerDrawing"></div><p class="adv-ascii-note">' + E(day.finalLetter) + '</p>' +
          '<button type="button" class="content-button" id="lastQuestion">Y con esto se acaba… ¿o no? 👀</button>';
        window.ADVAscii.mountScene($('#lastFlowerDrawing', root), {day:24, flowers: day.flowers, note:'Una florecita hecha a código ♡'}, function () {});
        $('#lastQuestion', root).addEventListener('click', function () { stage = 2; if (!complete) { complete = true; done(); window.ADVCalendar.render(); } render(); });
      } else {
        root.innerHTML = '<h3 class="surprise-title">¿Te creías que era el último regalito? 👀</h3><div id="thinkingCat"></div>' +
          '<p class="adv-ascii-note">Pues no… ¡el dinosaurio te ha dejado una casita secreta debajo del calendario!</p>' +
          '<button type="button" class="content-button" id="openSecretNow">Descubrir mi casita secreta 🦕</button>';
        mediaBox($('#thinkingCat', root), day.catMemePhoto, day.catMemeCaption,
          'Aquí irá vuestro meme del gatito pensando. Añade assets/gatito-pensando.jpg para mostrar vuestra foto exacta.', '🐱');
        $('#openSecretNow', root).addEventListener('click', function () { window.ADVApp.showDay(25); });
      }
    }
    render();
  }
  function secretGift(root, day, done) {
    var dino = S.read('adoptedDino', null), flowers = S.read('bouquet', []);
    var names = {rose:'rosas',tulip:'tulipanes',daisy:'margaritas',lily:'lirios',sunflower:'girasoles',violet:'violetas'};
    var list = (Array.isArray(flowers) ? flowers : []).map(function (f) { return names[f] || f; });
    var saved = S.read('secretGiftRequest', null);
    var summary = '<div class="adv-special-summary"><strong>🦕 Tu dinosaurio:</strong> ' +
      (dino ? E(dino.type) + ', llamado <strong>' + E(dino.name) + '</strong>' : 'Todavía no has elegido uno en el día 12') +
      '<br><strong>💐 Tu ramito:</strong> ' + (list.length ? E(list.join(', ')) : 'Todavía no has creado el del día 13') + '</div>';
    if (saved) {
      root.innerHTML = '<h3 class="surprise-title">¡Me has pedido tu dibujo! ♡</h3>' + summary +
        '<p class="adv-ascii-note">Ahora me toca prepararlo a mano para ti.</p>' +
        '<button class="content-button" type="button" id="sendSecretAgain">Volver a enviar mi petición ↗</button>';
      $('#sendSecretAgain', root).addEventListener('click', function () { sendOrCopy(root, saved); });
      return;
    }
    root.innerHTML = '<img class="story-art" src="assets/dino.svg" alt="Dinosaurio del calendario con una carta">' + summary +
      '<p class="adv-ascii-note">Quiero dibujarte el dinosaurio que has adoptado, con el nombre que escogiste y las florecitas de tu ramo. Este es tu verdadero último regalito.</p>' +
      '<label class="mini-label" for="secretExtra">¿ALGÚN DETALLE QUE QUIERAS AÑADIR AL DIBUJO? (OPCIONAL)</label>' +
      '<textarea class="adv-special-field" id="secretExtra" maxlength="240" placeholder="Por ejemplo: con un lacito rosa…"></textarea>' +
      '<p class="adv-special-message" id="secretHint" role="status">' +
      ((!dino || !list.length) ? 'Para pedirlo, visita antes los días 12 y 13 y guarda tus elecciones.' : '¡Tu regalo está listo para pedirse!') +
      '</p><button type="button" class="content-button" id="requestSecret" ' + ((!dino || !list.length) ? 'disabled' : '') + '>¡Quiero mi dibujo personalizado! ♡</button>';
    var button = $('#requestSecret', root);
    if (button) button.addEventListener('click', function () {
      if (!dino || !list.length) return;
      var extra = $('#secretExtra', root).value.trim();
      var message = '¡Quiero mi regalito secreto! 🦕 Mi dinosaurio es ' + dino.type + ', se llama ' + dino.name + '. Mi ramo lleva: ' + list.join(', ') + '.' +
        (extra ? ' Y me gustaría añadir: ' + extra : '') + ' ♡';
      S.write('secretGiftRequest', message); done(); sendOrCopy(root, message); secretGift(root, day, done);
    });
  }
  window.ADVSpecial = {photo:photo,dinoFact:dinoFact,musicFact:musicFact,wishVoucher:wishVoucher,finale:finale,secretGift:secretGift};
})();
