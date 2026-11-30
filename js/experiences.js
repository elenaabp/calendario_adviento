(function () {
  "use strict";
  var E = window.ADVG.esc,
    G = window.ADVG,
    S = window.ADVStore,
    data = window.ADV_DATA;
  function query(root, sel) {
    return root.querySelector(sel);
  }
  function validUrl(url) {
    return /^https?:\/\//i.test(String(url || "").trim())
      ? String(url).trim()
      : "";
  }
  function validImage(url) {
    return /^(?:https:\/\/|assets\/|\.\/assets\/)/i.test(
      String(url || "").trim(),
    )
      ? String(url).trim()
      : "";
  }
  function note(p) {
    return '<div class="note-card"><p>' + E(p) + "</p></div>";
  }
  function sign() {
    return (
      '<span class="note-signature">Con cariño, ' +
      E(data.settings.from) +
      " ♡</span>"
    );
  }
  function intro(day) {
    return (
      '<div class="surprise-type-icon" aria-hidden="true">' +
      E(day.icon) +
      '</div><h2 class="surprise-title" id="dialogTitle">' +
      E(day.title) +
      '</h2><p class="surprise-intro">' +
      E(day.intro || "") +
      "</p>"
    );
  }
  function done(day) {
    S.addUnique("completedGames", day.day);
    window.ADVApp && window.ADVApp.celebrate();
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard
        .writeText(text)
        .then(function () {
          window.ADVApp.toast("Mensaje copiado. ¡Ahora puedes enviarlo! ♡");
        })
        .catch(function () {
          legacyCopy(text);
        });
    }
    legacyCopy(text);
    return Promise.resolve();
  }
  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.left = "-1000px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      window.ADVApp.toast("Mensaje copiado. ♡");
    } catch (_) {
      window.ADVApp.toast("Selecciona el texto y cópialo para enviarlo.");
    }
    area.remove();
  }
  function voucherMarkup(day, claim) {
    return (
      '<div class="ticket"><span class="ticket-eyebrow">✦ VALE POR UNA CITA ✦</span><h3>' +
      E(day.voucherIcon) +
      " " +
      E(day.voucherTitle) +
      "</h3><p>" +
      E(day.voucherDetails) +
      '</p><span class="ticket-code">' +
      E(day.voucherFooter) +
      "</span></div>" +
      (claim
        ? G.reward(
            "¡Vale reclamado! Guarda este ticket. La fecha la elegimos juntos.",
          )
        : '<p class="action-hint">Se guardará en «Mis vales» cuando lo reclames.</p><button type="button" class="content-button" id="claimVoucher">Quiero este plan ♡</button>')
    );
  }
  function mountVoucher(slot, day) {
    var claimed = S.read("claimedVouchers", []).includes(day.voucherId);
    function render() {
      slot.innerHTML =
        voucherMarkup(day, claimed) +
        (claimed
          ? '<div id="afterClaim"><button type="button" class="content-button alt" id="sendVoucher">' +
            (data.settings.whatsappNumber
              ? "Avisar por WhatsApp ↗"
              : "Copiar mensaje para enviarlo") +
            "</button></div>"
          : "");
      var claim = query(slot, "#claimVoucher");
      if (claim)
        claim.addEventListener("click", function () {
          claimed = true;
          S.addUnique("claimedVouchers", day.voucherId);
          done(day);
          render();
        });
      var send = query(slot, "#sendVoucher");
      if (send)
        send.addEventListener("click", function () {
          var message =
            "¡Quiero canjear mi vale por " + day.voucherTitle + "! ♡";
          var digits = String(data.settings.whatsappNumber || "").replace(
            /\D/g,
            "",
          );
          if (digits) {
            window.open(
              "https://wa.me/" +
                digits +
                "?text=" +
                encodeURIComponent(message),
              "_blank",
              "noopener,noreferrer",
            );
          } else copy(message);
        });
    }
    render();
  }
  function mountLetter(slot, day) {
    function showLetter() {
      slot.innerHTML =
        '<div class="letter-paper">' +
        day.paragraphs
          .map(function (p) {
            return "<p>" + E(p) + "</p>";
          })
          .join("<br>") +
        sign() +
        '</div><span class="action-hint">Un pedacito de mí, para ti.</span>';
      done(day);
    }
    slot.innerHTML =
      '<button type="button" class="envelope" id="openEnvelope" aria-label="Abrir sobre rosa"><span class="envelope-seal">♡</span></button><span class="envelope-label">Toca el sobre para leer tu carta</span>';
    query(slot, "#openEnvelope").addEventListener("click", showLetter);
  }
  function mountMusic(slot, day) {
    var url = validUrl(day.spotifyUrl);
    slot.innerHTML =
      '<div class="record" aria-hidden="true"></div><span class="mini-label">ESTA SUENA A NOSOTROS</span><h3 class="song-title">' +
      E(day.song) +
      '</h3><p class="song-artist">' +
      E(day.artist) +
      "</p>" +
      note(day.note) +
      (url
        ? '<a class="content-button" href="' +
          E(url) +
          '" target="_blank" rel="noopener noreferrer">Abrir en Spotify ↗</a>'
        : '<div class="info-panel">🎵 El enlace de Spotify todavía no está configurado. Se añade en <strong>js/data.js</strong> antes de compartir el regalo.</div>');
  }
  function mountReveal(slot, day) {
    var seen = S.read("seenNotes" + day.day, []);
    function render() {
      slot.innerHTML =
        '<div class="reveal-cards">' +
        day.notes
          .map(function (txt, i) {
            var v = seen.includes(i);
            return (
              '<button type="button" class="reveal-card ' +
              (v ? "is-revealed" : "") +
              '" data-note="' +
              i +
              '"><span>' +
              (v ? E(txt) : "♡") +
              "</span>" +
              (v ? "" : "<strong>Tócame</strong>") +
              "</button>"
            );
          })
          .join("") +
        "</div>" +
        (seen.length === day.notes.length
          ? '<p class="action-hint">Y esas son solo tres de muchas. ♡</p>'
          : "");
      slot.querySelectorAll("[data-note]").forEach(function (b) {
        b.addEventListener("click", function () {
          var index = Number(b.dataset.note);
          if (!seen.includes(index)) {
            seen.push(index);
            S.write("seenNotes" + day.day, seen);
            if (seen.length === day.notes.length) done(day);
            render();
          }
        });
      });
    }
    render();
  }
  function mountTV(slot, day) {
    var url = validUrl(day.watchUrl);
    slot.innerHTML =
      '<div class="tv"><div class="tv-screen" aria-label="Televisor retro con Shin-chan">📺<span style="font-size:38px">🍪</span></div></div><div class="tv-stand"></div><h3 class="song-title">' +
      E(day.episode) +
      "</h3>" +
      note(day.note) +
      (url
        ? '<a class="content-button" href="' +
          E(url) +
          '" target="_blank" rel="noopener noreferrer">Ver capítulo ↗</a>'
        : '<div class="info-panel">📺 Falta elegir el capítulo y poner un enlace a una plataforma legal en <strong>js/data.js</strong>. No alojamos vídeos de terceros.</div>');
  }
  function mountMemories(slot, day) {
    slot.innerHTML =
      '<div class="memory-grid">' +
      day.memories
        .map(function (m, i) {
          var img = validImage(m.photo);
          return (
            '<div class="photo-card" style="--rot:' +
            (i % 2 ? 2 : -2) +
            'deg">' +
            (img
              ? '<img src="' +
                E(img) +
                '" alt="' +
                E(m.caption) +
                '" loading="lazy">'
              : '<div class="photo-placeholder" aria-label="Foto pendiente">' +
                E(m.emoji) +
                "</div>") +
            "<p>" +
            E(m.caption) +
            "</p><small>" +
            E(m.note) +
            "</small></div>"
          );
        })
        .join("") +
      '</div><p class="action-hint">Cada momento tiene su sitio. Incluso los que no salen en las fotos. ♡</p>';
  }
  function mountGarden(slot, day) {
    window.ADVAscii.mountGarden(slot, day.note);
  }
  function render(day, root) {
    var rootHtml = intro(day) + '<div id="experienceSlot"></div>';
    root.innerHTML = rootHtml;
    var slot = query(root, "#experienceSlot");
    var complete = function () {
      done(day);
    };
    switch (day.type) {
      case "letter":
        mountLetter(slot, day);
        break;
      case "music":
        mountMusic(slot, day);
        break;
      case "lyrics":
        G.mountTrivia(
          slot,
          day.questions,
          complete,
          "¡Prueba superada! Puedes exigir un concierto privado (sin garantías sobre la afinación).",
        );
        break;
      case "reveal":
        mountReveal(slot, day);
        break;
      case "tv":
        mountTV(slot, day);
        break;
      case "puzzle":
        G.mountPuzzle(slot, complete, day.reward);
        break;
      case "voucher":
        mountVoucher(slot, day);
        break;
      case "adopt":
        G.mountAdopt(slot, complete);
        break;
      case "bouquet":
        window.ADVAscii.mountBouquet(slot, complete, day.note);
        break;
      case "memories":
        mountMemories(slot, day);
        break;
      case "garden":
        mountGarden(slot, day);
        break;
      case "ascii":
        window.ADVAscii.mountScene(slot, day, complete);
        break;
      case "photo":
        window.ADVSpecial.photo(slot, day);
        break;
      case "dinoFact":
        window.ADVSpecial.dinoFact(slot, day, complete);
        break;
      case "musicFact":
        window.ADVSpecial.musicFact(slot, day, complete);
        break;
      case "starry":
        window.ADVStarry.mount(slot, day, complete);
        break;
      case "wishVoucher":
        window.ADVSpecial.wishVoucher(slot, day, complete);
        break;
      case "finaleSecret":
        window.ADVSpecial.finale(slot, day, complete);
        break;
      case "secretGift":
        window.ADVSpecial.secretGift(slot, day, complete);
        break;
      default:
        slot.innerHTML = "<p>Esta sorpresa todavía no está preparada.</p>";
    }
  }
  function renderVouchers(root) {
    var vouchers = data.days.filter(function (d) {
      return d.type === "voucher";
    });
    var todayData = window.ADVApp.getAccess();
    var ids = S.read("claimedVouchers", []);

    root.innerHTML =
      '<div class="surprise-type-icon">🎟️</div>' +
      '<h2 class="surprise-title" id="dialogTitle">Tus pequeños vales</h2>' +
      '<p class="surprise-intro">Aquí guardamos nuestros planes secretos. Los detalles solo se descubren al abrir cada vale.</p>' +
      '<div class="voucher-list">' +
      vouchers
        .map(function (d, i) {
          var access = todayData.available(d.day);
          var claimed = ids.includes(d.voucherId);

          return (
            '<div class="voucher-row ' +
            (!access ? "is-unavailable" : "") +
            '">' +
            "<span>" +
            E(d.voucherIcon) +
            "</span>" +
            "<div>" +
            "<strong>Vale sorpresa " +
            (i + 1) +
            "</strong>" +
            "<small>" +
            (claimed
              ? "Reclamado ♡"
              : access
                ? "Pendiente de reclamar"
                : "Disponible desde el " + d.day + " de diciembre") +
            "</small>" +
            "</div>" +
            '<button type="button" data-voucher-day="' +
            d.day +
            '" ' +
            (!access ? "disabled" : "") +
            ">" +
            (claimed ? "Ver vale" : "Abrir") +
            "</button>" +
            "</div>"
          );
        })
        .join("") +
      "</div>";

    root.querySelectorAll("[data-voucher-day]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.ADVApp.showDay(Number(btn.dataset.voucherDay));
      });
    });
  }
  window.ADVExperience = { render: render, renderVouchers: renderVouchers };
})();
