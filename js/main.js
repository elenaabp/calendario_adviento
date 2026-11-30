(function () {
  "use strict";
  var data = window.ADV_DATA,
    calendar = window.ADVCalendar,
    storage = window.ADVStore,
    experience = window.ADVExperience;
  var modal = document.getElementById("surpriseDialog"),
    content = document.getElementById("dialogContent");
  var toastTimer = null,
    audioContext = null,
    soundOn = false;
  function toast(message) {
    var node = document.getElementById("toast");
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      node.classList.remove("show");
    }, 3000);
  }
  function sound() {
    if (!soundOn) return;
    try {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      audioContext = audioContext || new C();
      if (audioContext.state === "suspended") audioContext.resume();
      [0, 0.12].forEach(function (t, i) {
        var o = audioContext.createOscillator(),
          g = audioContext.createGain(),
          start = audioContext.currentTime + t;
        o.type = "sine";
        o.frequency.setValueAtTime(i === 0 ? 587 : 784, start);
        g.gain.setValueAtTime(0.00001, start);
        g.gain.exponentialRampToValueAtTime(0.055, start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.00001, start + 0.13);
        o.connect(g);
        g.connect(audioContext.destination);
        o.start(start);
        o.stop(start + 0.14);
      });
    } catch (_) {
      /* sin soporte de audio */
    }
  }
  function celebrate() {
    sound();
    var parent = document.getElementById("confetti");
    parent.replaceChildren();
    var symbols = ["♥", "✳", "✦", "🌸", "✧"];
    for (var i = 0; i < 24; i++) {
      var e = document.createElement("span");
      e.className = "confetti";
      e.textContent = symbols[i % symbols.length];
      e.style.left = 4 + Math.random() * 92 + "%";
      e.style.animationDelay = Math.random() * 0.7 + "s";
      e.style.animationDuration = 2 + Math.random() * 1.1 + "s";
      e.style.color =
        i % 3 === 0 ? "#f1b5c1" : i % 3 === 1 ? "#c8dfba" : "#e8c482";
      parent.appendChild(e);
    }
    setTimeout(function () {
      parent.replaceChildren();
    }, 3700);
    calendar.render();
  }
  function openModal() {
    if (!modal.open) modal.showModal();
    document.body.classList.add("modal-open");
    modal.scrollTop = 0;
  }
  function showDay(num) {
    var isSecret = num === 25;
    var day = isSecret
      ? data.secretDay
      : data.days.find(function (d) {
          return d.day === num;
        });
    if (!day) return;
    if (isSecret && !storage.read("final24SequenceFinished", false)) {
      toast("Esa casita está escondida… ¡todavía queda algo por descubrir! 🦕");
      return;
    }
    if (isSecret && !calendar.access().available(25)) {
      toast(
        "¡La casita ya está descubierta, pero se abre el 25 de diciembre! 🦕",
      );
      return;
    }
    if (!isSecret && !calendar.access().available(num)) {
      var left = calendar.daysToStart();
      if (left > 0)
        toast(
          "Este regalo se despierta el " +
            num +
            " de diciembre. Quedan " +
            (left + num - 1) +
            " días. 🦕",
        );
      else
        toast(
          "¡Eh, tramposilla! Este regalo se abre el " +
            num +
            " de diciembre. ♡",
        );
      sound();
      return;
    }
    storage.addUnique(isSecret ? "secretOpened" : "openedDays", num);
    calendar.render();
    document.getElementById("dialogEyebrow").textContent =
      "DÍA " + String(num).padStart(2, "0") + " · UNA SORPRESA PARA TI";
    experience.render(day, content);
    openModal();
    sound();
  }
  function vouchers() {
    document.getElementById("dialogEyebrow").textContent =
      "PLANES PARA HACER JUNTOS";
    experience.renderVouchers(content);
    openModal();
    sound();
  }
  function closeModal() {
    if (modal.open) modal.close();
    document.body.classList.remove("modal-open");
  }
  function openNext() {
    var seen = storage.read("openedDays", []);
    var candidates = data.days.filter(function (d) {
      return calendar.access().available(d.day) && !seen.includes(d.day);
    });
    if (candidates.length) {
      showDay(candidates[0].day);
      return;
    }
    var available = data.days.filter(function (d) {
      return calendar.access().available(d.day);
    });
    if (available.length) {
      showDay(available[available.length - 1].day);
      return;
    }
    document
      .getElementById("calendario")
      .scrollIntoView({ behavior: "smooth" });
    toast("El primer regalo se abre el 1 de diciembre. ¡Ya queda poquito! 🦕");
  }
  function snowflakes() {
    var parent = document.getElementById("snow");
    for (var i = 0; i < 17; i++) {
      var f = document.createElement("span");
      f.className = "snowflake";
      f.textContent = i % 3 === 0 ? "✻" : "•";
      f.style.left = Math.random() * 98 + "%";
      f.style.setProperty("--duration", 15 + Math.random() * 20 + "s");
      f.style.setProperty("--delay", -Math.random() * 30 + "s");
      f.style.setProperty("--drift", -30 + Math.random() * 80 + "px");
      f.style.fontSize = 8 + Math.random() * 12 + "px";
      parent.appendChild(f);
    }
  }
  function init() {
    document.getElementById("topYear").textContent =
      "Diciembre · " + data.settings.year;
    document.getElementById("footerYear").textContent = data.settings.year;
    const recipientElement = document.getElementById("recipientName");

    if (recipientElement) {
      recipientElement.textContent = data.settings.recipient;
    }
    document.getElementById("previewBanner").hidden =
      !calendar.access().preview;
    document
      .getElementById("nextGiftButton")
      .addEventListener("click", openNext);
    document
      .getElementById("secretGiftButton")
      .addEventListener("click", function () {
        showDay(25);
      });
    document
      .getElementById("vouchersButton")
      .addEventListener("click", vouchers);
    document
      .getElementById("closeDialog")
      .addEventListener("click", closeModal);
    modal.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
    });
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });
    var soundToggle = document.getElementById("soundToggle");
    soundToggle.addEventListener("click", function () {
      soundOn = !soundOn;
      soundToggle.classList.toggle("sound-on", soundOn);
      soundToggle.setAttribute(
        "aria-label",
        soundOn ? "Desactivar sonidos" : "Activar sonidos",
      );
      soundToggle.setAttribute("aria-pressed", soundOn ? "true" : "false");
      if (soundOn) sound();
      toast(soundOn ? "Soniditos activados ♫" : "Soniditos desactivados");
    });
    soundToggle.setAttribute("aria-pressed", "false");
    snowflakes();
    calendar.render();
  }
  window.ADVApp = {
    showDay: showDay,
    closeDialog: closeModal,
    showVouchers: vouchers,
    toast: toast,
    celebrate: celebrate,
    getAccess: calendar.access,
  };
  init();
})();
