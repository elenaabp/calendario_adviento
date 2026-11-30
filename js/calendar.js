(function () {
  "use strict";
  var data = window.ADV_DATA,
    store = window.ADVStore,
    esc = window.ADVG.esc;
  var preview = new URLSearchParams(location.search).get("preview") === "1";
  function spainDate() {
    var fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: data.settings.timezone || "Europe/Madrid",
        day: "numeric",
        month: "numeric",
        year: "numeric",
      }),
      parts = fmt.formatToParts(new Date()),
      result = {};
    parts.forEach(function (p) {
      if (["year", "month", "day"].includes(p.type))
        result[p.type] = Number(p.value);
    });
    return result;
  }
  function available(day) {
    //FUNCION APERTURA CAJITAS
    if (preview) return true;
    var t = spainDate(),
      year = Number(data.settings.year);
    return t.year > year || (t.year === year && t.month === 12 && t.day >= day);
  }
  function daysToStart() {
    var t = spainDate();
    return Math.ceil(
      (Date.UTC(data.settings.year, 11, 1) -
        Date.UTC(t.year, t.month - 1, t.day)) /
        86400000,
    );
  }
  function access() {
    return { preview: preview, available: available, spainDate: spainDate };
  }
  function statusText() {
    var left = daysToStart();
    if (preview) return "Modo prueba: puedes explorar los 24 días. 🔎";
    if (left > 1)
      return "Faltan " + left + " días para que empiece la aventura. ♡";
    if (left === 1) return "¡Mañana empieza nuestra aventura!";
    var t = spainDate();
    if (t.year === data.settings.year && t.month === 12 && t.day <= 24)
      return "¡Ya puedes abrir el día " + t.day + "!";
    return "Los 24 regalitos están esperándote. ♡";
  }
  function render() {
    var seen = store.read("openedDays", []);
    var grid = document.getElementById("calendarGrid");
    if (!grid) return;
    grid.innerHTML = data.days
      .map(function (day) {
        var open = seen.includes(day.day),
          can = available(day.day);
        var state = open ? "is-open" : can ? "is-available" : "is-locked";
        var status = open ? "Descubierta" : can ? "Disponible" : "Bloqueada";
        var icon = can ? day.icon : "🔒";
        return (
          '<button type="button" class="day-card ' +
          state +
          '" data-day="' +
          day.day +
          '" aria-label="Día ' +
          day.day +
          ": " +
          esc(day.label) +
          ". " +
          status +
          '"><span class="day-state" aria-hidden="true">' +
          (open ? "✓" : can ? "♡" : "·") +
          '</span><span class="day-ornament" aria-hidden="true">✳</span><span class="day-number">' +
          day.day +
          '</span><span class="day-icon" aria-hidden="true">' +
          icon +
          '</span><span class="day-label">' +
          (can ? esc(day.label) : "Una sorpresa") +
          "</span></button>"
        );
      })
      .join("");
    grid.querySelectorAll("[data-day]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.ADVApp.showDay(Number(btn.dataset.day));
      });
    });
    document.getElementById("progressCount").textContent =
      seen.length + " de 24";
    document.getElementById("progressFill").style.width =
      (100 * seen.length) / 24 + "%";
    document
      .getElementById("progressTrack")
      .setAttribute("aria-valuenow", seen.length);
    document.getElementById("progressNote").textContent =
      seen.length === 24
        ? "¡Has descubierto los 24! ♡"
        : seen.length > 15
          ? "Ya queda poquito para el final..."
          : "Cada casita guarda un pedacito de cariño.";
    var secret = document.getElementById("secretUnlock");
    if (secret) {
      var secretVisible = store.read("final24SequenceFinished", false);
      var secretAvailable = available(25);
      secret.hidden = !secretVisible;
      if (secretVisible) {
        var secretButton = document.getElementById("secretGiftButton");
        var secretCaption = secret.querySelector("p");
        if (secretButton) {
          secretButton.disabled = !secretAvailable;
          secretButton.textContent = secretAvailable
            ? "¡Abrir regalito del 25! ♡"
            : "🔒 Se abre el 25 de diciembre";
          secretButton.setAttribute(
            "aria-label",
            secretAvailable
              ? "Abrir el regalo secreto del 25 de diciembre"
              : "Regalo secreto bloqueado hasta el 25 de diciembre",
          );
        }
        if (secretCaption)
          secretCaption.textContent = secretAvailable
            ? "¡Ha llegado el 25! Tu último regalito ya te está esperando."
            : "¡Hay una sorpresa más! Pero no se abre hasta el 25 de diciembre.";
      }
    }
    document.getElementById("calendarMessage").textContent = statusText();
  }
  window.ADVCalendar = {
    render: render,
    access: access,
    daysToStart: daysToStart,
    statusText: statusText,
  };
})();
