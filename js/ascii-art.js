/* Arte ASCII a color: se dibuja un ramo original y SOLO se muestra mediante caracteres.
   No utiliza librerias externas ni imagenes pregrabadas. */
(function () {
  "use strict";
  const store = window.ADVStore;
  const ART_W = 792,
    ART_H = 660;
  const FONT = 6.7,
    STEP_X = 3.75,
    STEP_Y = 5.5;
  const FLOWERS = {
    rose: { name: "Rosa", palette: ["#f75477", "#b91e51", "#ff8eb1"] },
    tulip: { name: "Tulipán", palette: ["#f48ab7", "#c84486", "#ffd4e0"] },
    daisy: { name: "Margarita", palette: ["#fff5d5", "#d0bfed", "#ffffff"] },
    lily: { name: "Lirio", palette: ["#f4bf94", "#d986a0", "#fff1c6"] },
    sunflower: { name: "Girasol", palette: ["#ffb42c", "#ec6d23", "#fff2a0"] },
    violet: { name: "Violeta", palette: ["#bd80ef", "#7335a5", "#e6caff"] },
  };
  const DEFAULT = [
    "lily",
    "rose",
    "sunflower",
    "violet",
    "daisy",
    "rose",
    "lily",
    "tulip",
    "sunflower",
    "violet",
  ];
  const LAYOUT = [
    [274, 172, 1.06, -0.12],
    [423, 151, 1.09, 0.08],
    [560, 174, 1.03, -0.08],
    [213, 306, 0.86, 0.11],
    [350, 300, 1.03, 0.08],
    [494, 308, 1.06, -0.17],
    [630, 307, 0.76, 0.1],
    [283, 430, 1.08, -0.11],
    [420, 422, 1.08, 0.17],
    [559, 437, 0.95, -0.11],
  ];
  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function rgba(hex, alpha) {
    const v = parseInt(hex.replace("#", ""), 16);
    return (
      "rgba(" +
      ((v >> 16) & 255) +
      "," +
      ((v >> 8) & 255) +
      "," +
      (v & 255) +
      "," +
      alpha +
      ")"
    );
  }
  function leaf(ctx, x, y, rot, len, w, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    let grad = ctx.createLinearGradient(-w, 0, w, 0);
    grad.addColorStop(0, "#123927");
    grad.addColorStop(0.38, color);
    grad.addColorStop(0.68, "#5fd98a");
    grad.addColorStop(1, "#173727");
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-w, -len * 0.3, -w * 0.7, -len * 0.83, 0, -len);
    ctx.bezierCurveTo(w * 0.9, -len * 0.87, w * 0.95, -len * 0.3, 0, 0);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-w * 0.12, -len * 0.5, 0, -len * 0.96);
    ctx.strokeStyle = "rgba(206,255,189,.40)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }
  function petal(ctx, ang, len, width, colors, shape) {
    ctx.save();
    ctx.rotate(ang);
    const grd = ctx.createRadialGradient(
      2,
      -len * 0.73,
      1,
      0,
      -len * 0.49,
      len * 0.93,
    );
    grd.addColorStop(0, colors[2]);
    grd.addColorStop(0.36, colors[0]);
    grd.addColorStop(0.76, colors[1]);
    grd.addColorStop(1, colors[1]);
    ctx.beginPath();
    ctx.moveTo(0, 7);
    ctx.bezierCurveTo(
      -width * 0.42,
      -len * 0.12,
      -width * 1.15,
      -len * 0.67,
      -width * 0.48,
      -len * 0.96,
    );
    if (shape === "pointed")
      ctx.quadraticCurveTo(0, -len * 1.35, width * 0.43, -len * 0.99);
    else
      ctx.bezierCurveTo(
        -width * 0.12,
        -len * 1.13,
        width * 0.34,
        -len * 1.12,
        width * 0.65,
        -len * 0.91,
      );
    ctx.bezierCurveTo(width * 1.18, -len * 0.68, width * 0.4, -len * 0.1, 0, 7);
    ctx.closePath();
    ctx.fillStyle = grd;
    ctx.fill();
    ctx.strokeStyle = "rgba(12,11,20,.68)";
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.strokeStyle = rgba(colors[2], 0.65);
    ctx.lineWidth = 1.05;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(width * 0.14, -len * 0.55, width * 0.06, -len * 0.9);
    ctx.strokeStyle = rgba(colors[1], 0.35);
    ctx.lineWidth = 1.55;
    ctx.stroke();
    ctx.restore();
  }
  function central(ctx, r, colA, colB, seed) {
    const g = ctx.createRadialGradient(-r * 0.2, -r * 0.25, 1, 0, 0, r);
    g.addColorStop(0, colA);
    g.addColorStop(0.65, colB);
    g.addColorStop(1, "#522a29");
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    const random = rng(seed);
    for (let i = 0; i < 45; i++) {
      let a = random() * Math.PI * 2,
        d = Math.sqrt(random()) * r * 0.93;
      ctx.fillStyle =
        random() > 0.5 ? "rgba(255,243,141,.95)" : "rgba(67,21,45,.7)";
      ctx.fillRect(Math.cos(a) * d, Math.sin(a) * d, 1.8, 1.8);
    }
  }
  function bloom(ctx, kind, x, y, size, tilt, index) {
    const data = FLOWERS[kind] || FLOWERS.rose;
    const colors = data.palette;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt || 0);
    ctx.scale(size, size);
    ctx.shadowColor = rgba(colors[0], 0.45);
    ctx.shadowBlur = 16;
    let count =
      kind === "sunflower"
        ? 20
        : kind === "daisy"
          ? 16
          : kind === "lily"
            ? 6
            : kind === "violet"
              ? 5
              : kind === "tulip"
                ? 5
                : 8;
    const isPointed = kind === "lily" || kind === "tulip";
    if (kind === "rose") {
      for (let ring = 0; ring < 3; ring++) {
        const n = [8, 6, 5][ring];
        const radius = [40, 29, 16][ring];
        for (let j = 0; j < n; j++) {
          ctx.save();
          let ang = (j / n) * Math.PI * 2 + ring * 0.33;
          ctx.rotate(ang);
          ctx.translate(0, -(ring === 0 ? 8 : ring === 1 ? 4 : 1));
          petal(
            ctx,
            0,
            radius + 11,
            ring === 0 ? 31 : ring === 1 ? 26 : 19,
            colors,
            "round",
          );
          ctx.restore();
        }
      }
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(0, 0, 11, 0, 7);
      ctx.fillStyle = colors[1];
      ctx.fill();
      ctx.strokeStyle = colors[2];
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 9, -0.3, Math.PI * 1.4);
      ctx.arc(-1, 1, 4, 1, 4.6);
      ctx.stroke();
    } else {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (index % 4) * 0.12;
        const len =
          kind === "sunflower"
            ? 56
            : kind === "daisy"
              ? 51
              : kind === "lily"
                ? 71
                : kind === "tulip"
                  ? 59
                  : 56;
        const wid =
          kind === "sunflower"
            ? 14
            : kind === "daisy"
              ? 19
              : kind === "lily"
                ? 35
                : kind === "tulip"
                  ? 36
                  : 27;
        petal(ctx, ang, len, wid, colors, isPointed ? "pointed" : "round");
      }
      ctx.shadowBlur = 0;
      if (kind === "tulip") central(ctx, 9, "#fff6ae", "#6e3644", index + 64);
      else if (kind === "lily") {
        central(ctx, 7, "#ffe4a8", "#6c592d", index + 48);
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          ctx.strokeStyle = "#eec4a8";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * 23, Math.sin(a) * 23);
          ctx.stroke();
          ctx.fillStyle = "#b46054";
          ctx.beginPath();
          ctx.ellipse(Math.cos(a) * 24, Math.sin(a) * 24, 5, 3, a, 0, 7);
          ctx.fill();
        }
      } else
        central(
          ctx,
          kind === "sunflower" ? 23 : kind === "daisy" ? 16 : 10,
          "#e8af4b",
          kind === "sunflower" ? "#4a2e24" : "#aa5c33",
          index + 27,
        );
    }
    ctx.restore();
  }
  function backgroundStars(ctx, seed, starry) {
    const random = rng(seed);
    for (let i = 0; i < (starry ? 170 : 60); i++) {
      const x = random() * ART_W,
        y = random() * (starry ? ART_H * 0.77 : ART_H * 0.93),
        r = random();
      ctx.fillStyle =
        r > 0.72
          ? "rgba(245,216,147,.77)"
          : r > 0.42
            ? "rgba(165,208,243,.58)"
            : "rgba(237,189,218,.43)";
      ctx.fillRect(x, y, r > 0.88 ? 2.5 : 1.3, r > 0.88 ? 2.5 : 1.3);
      if (r > 0.972) {
        ctx.strokeStyle = "rgba(255,245,205,.52)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - 6, y);
        ctx.lineTo(x + 6, y);
        ctx.moveTo(x, y - 6);
        ctx.lineTo(x, y + 6);
        ctx.stroke();
      }
    }
  }
  function buildSource(kinds, opts) {
    opts = opts || {};
    const canvas = document.createElement("canvas");
    canvas.width = ART_W;
    canvas.height = ART_H;
    const ctx = canvas.getContext("2d");
    const starry = !!opts.starry;
    const list = (kinds && kinds.length ? kinds : DEFAULT)
      .map(function (f) {
        return FLOWERS[f] ? f : "rose";
      })
      .slice(0, 10);
    backgroundStars(ctx, 2543, starry);
    if (starry) {
      // Media luna entre las estrellas, tambien convertida en ASCII.
      ctx.beginPath();
      ctx.arc(618, 105, 54, -0.65, Math.PI * 1.6);
      ctx.arc(635, 91, 49, Math.PI * 1.68, -0.64, true);
      ctx.closePath();
      let moon = ctx.createLinearGradient(590, 50, 660, 155);
      moon.addColorStop(0, "#fff3bd");
      moon.addColorStop(1, "#c9baed");
      ctx.fillStyle = moon;
      ctx.fill();
    }
    const n = list.length;
    const placement =
      n === 1
        ? [[390, 286, 1.45, 0]]
        : n === 2
          ? [
              [313, 230, 1.24, -0.13],
              [477, 236, 1.24, 0.1],
            ]
          : n === 3
            ? [
                [291, 222, 1.18, -0.1],
                [484, 216, 1.2, 0.1],
                [386, 371, 1.12, 0],
              ]
            : n === 4
              ? [
                  [275, 218, 1.12, -0.1],
                  [500, 225, 1.12, 0.1],
                  [298, 377, 1.1, -0.1],
                  [500, 385, 1.12, 0.08],
                ]
              : n === 5
                ? [
                    [272, 177, 1.02, -0.13],
                    [484, 184, 1.1, 0.1],
                    [216, 340, 0.92, -0.12],
                    [391, 327, 1.1, 0],
                    [570, 349, 0.96, 0.17],
                  ]
                : n === 6
                  ? [
                      [245, 198, 1.02, -0.13],
                      [396, 175, 1.11, 0.1],
                      [548, 198, 1.02, -0.12],
                      [247, 373, 1.01, 0],
                      [398, 363, 1.05, 0.18],
                      [549, 374, 1.05, 0],
                    ]
                  : n === 7
                    ? [
                        [235, 167, 0.99, -0.1],
                        [390, 156, 1.08, 0],
                        [541, 167, 0.99, 0.1],
                        [191, 353, 0.91, 0],
                        [327, 354, 1.02, 0.12],
                        [472, 351, 1.04, -0.1],
                        [608, 352, 0.84, 0],
                      ]
                    : LAYOUT;
    // Tallos y hojas, antes que flores, para que los petalos esten por delante.
    list.forEach(function (kind, i) {
      let a = placement[i],
        x = a[0],
        y = a[1];
      const endX = 388 + (i - n / 2) * 1.8,
        endY = 589;
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#123d2d";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(
        x + 22,
        y + 115,
        endX + (x - endX) * 0.25,
        endY - 100,
        endX,
        endY,
      );
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#47ae62";
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 6);
      ctx.bezierCurveTo(
        x + 18,
        y + 115,
        endX + (x - endX) * 0.24,
        endY - 100,
        endX + 1,
        endY,
      );
      ctx.stroke();
      if (i % 2 === 0)
        leaf(
          ctx,
          x + (endX - x) * 0.23,
          y + 120,
          -0.7 + i * 0.02,
          65,
          24,
          "#329e64",
        );
      if (i % 3 !== 0)
        leaf(
          ctx,
          x + (endX - x) * 0.45,
          y + 160,
          0.62 + i * 0.01,
          66,
          27,
          "#3eaf6e",
        );
    });
    // Flores del fondo primero, las de delante al final.
    list.forEach(function (kind, i) {
      let a = placement[i];
      bloom(ctx, kind, a[0], a[1], a[2], a[3], i);
    });
    if (!starry) {
      // Cinta de regalo que recoge el bouquet.
      ctx.save();
      ctx.translate(387, 570);
      ctx.rotate(-0.03);
      let ribbon = ctx.createLinearGradient(-25, 0, 25, 0);
      ribbon.addColorStop(0, "#82394e");
      ribbon.addColorStop(0.45, "#ffb0c0");
      ribbon.addColorStop(1, "#9b3e64");
      ctx.fillStyle = ribbon;
      ctx.fillRect(-28, -9, 56, 22);
      ctx.beginPath();
      ctx.moveTo(-15, 0);
      ctx.bezierCurveTo(-55, -50, -65, -20, -26, 3);
      ctx.bezierCurveTo(-65, 36, -59, 51, -5, 14);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(15, 0);
      ctx.bezierCurveTo(55, -50, 65, -20, 26, 3);
      ctx.bezierCurveTo(65, 36, 59, 51, 5, 14);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, 2, 19, 15, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#f9a1b3";
      ctx.fill();
      ctx.restore();
    } else {
      const g = ctx.createLinearGradient(0, 593, 0, 660);
      g.addColorStop(0, "rgba(76,167,111,.85)");
      g.addColorStop(1, "rgba(6,32,29,.98)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 628);
      for (let x = 0; x <= 792; x += 10)
        ctx.lineTo(x, 625 + Math.sin(x * 0.033) * 7);
      ctx.lineTo(792, 660);
      ctx.lineTo(0, 660);
      ctx.fill();
    }
    return canvas;
  }
  function mountArt(holder, kinds, opts) {
    opts = opts || {};
    // Se dibuja en un lienzo temporal invisible, pero la salida SOLO contiene caracteres.
    const source = buildSource(kinds, opts);
    const sourceCtx = source.getContext("2d");
    const px = sourceCtx.getImageData(0, 0, ART_W, ART_H).data;
    const canvas = document.createElement("canvas");
    canvas.width = ART_W;
    canvas.height = ART_H;
    canvas.className = "adv-ascii-canvas";
    canvas.setAttribute("role", "img");
    canvas.setAttribute(
      "aria-label",
      opts.starry
        ? "Jardín nocturno dibujado con miles de caracteres de colores"
        : "Ramo de flores dibujado con miles de caracteres de colores",
    );
    holder.replaceChildren(canvas);
    const ctx = canvas.getContext("2d");
    let stopped = false,
      start = performance.now();
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced || opts.duration === 0 ? 0 : opts.duration || 3150;
    const cols = Math.floor(ART_W / STEP_X),
      rows = Math.floor(ART_H / STEP_Y);
    // Pre-render del mosaico de caracteres a color: la animacion solo revela filas, y va fluida en movil.
    const ink = document.createElement("canvas");
    ink.width = ART_W;
    ink.height = ART_H;
    const ic = ink.getContext("2d");
    ic.font =
      "bold " +
      FONT +
      'px ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace';
    ic.textBaseline = "top";
    const chars = " .,:;i1tfLCG08@";
    for (let iy = 0; iy < rows; iy++) {
      const y = Math.round(iy * STEP_Y + STEP_Y * 0.5);
      for (let ix = 0; ix < cols; ix++) {
        const x = Math.round(ix * STEP_X + STEP_X * 0.5),
          q = (y * ART_W + x) * 4,
          a = px[q + 3];
        if (a < 28) continue;
        const r = px[q],
          g = px[q + 1],
          b = px[q + 2];
        const lum = (0.25 * r + 0.56 * g + 0.19 * b) / 255;
        const strength = lum * 0.66 + (a / 255) * 0.34;
        const idx = Math.max(
          1,
          Math.min(chars.length - 1, Math.floor(strength * (chars.length - 1))),
        );
        ic.fillStyle =
          "rgba(" +
          r +
          "," +
          g +
          "," +
          b +
          "," +
          Math.min(1, (a / 255) * 0.95 + 0.12) +
          ")";
        ic.fillText(chars[idx], ix * STEP_X, iy * STEP_Y);
      }
    }
    function frame(t) {
      if (!canvas.isConnected || stopped) return;
      const p = duration === 0 ? 1 : Math.min(1, (t - start) / duration);
      const visible = Math.min(
        ART_H,
        Math.floor(ART_H * (1 - Math.pow(1 - p, 1.2))),
      );
      ctx.fillStyle = "#0b111a";
      ctx.fillRect(0, 0, ART_W, ART_H);
      let bg = ctx.createRadialGradient(
        ART_W * 0.49,
        ART_H * 0.45,
        45,
        ART_W * 0.5,
        ART_H * 0.46,
        550,
      );
      bg.addColorStop(
        0,
        opts.starry ? "rgba(27,35,56,.70)" : "rgba(28,30,41,.67)",
      );
      bg.addColorStop(1, "rgba(7,12,21,1)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, ART_W, ART_H);
      if (visible > 0)
        ctx.drawImage(ink, 0, 0, ART_W, visible, 0, 0, ART_W, visible);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return {
      canvas: canvas,
      stop: function () {
        stopped = true;
      },
    };
  }
  function download(canvas, name) {
    if (!canvas) return;
    try {
      let a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = name;
      a.click();
    } catch (_) {
      window.ADVApp && window.ADVApp.toast("No se pudo guardar la imagen.");
    }
  }
  function makeButtons(html) {
    const d = document.createElement("div");
    d.innerHTML = html;
    return d;
  }
  function mountScene(root, day, done) {
    const doneKey = "asciiScene_" + day.day;
    const types = (day.flowers || DEFAULT).filter((f) => FLOWERS[f]);
    let already = !!store.read(doneKey, false);
    let drawing = null;
    function paint() {
      root.innerHTML =
        '<div class="adv-ascii-title">✧ Un ramo hecho de miles de letras ✧</div><div class="adv-ascii-host"></div><div class="adv-ascii-actions"><button type="button" class="content-button alt" data-replay>Volver a dibujarlo ↻</button><button type="button" class="content-button" data-save>Guardar mi ramo ↓</button></div>' +
        (day.note
          ? '<p class="adv-ascii-note">' + window.ADVG.esc(day.note) + "</p>"
          : "");
      drawing = mountArt(root.querySelector(".adv-ascii-host"), types, {
        duration: 3100,
      });
      root.querySelector("[data-replay]").addEventListener("click", paint);
      root.querySelector("[data-save]").addEventListener("click", function () {
        download(
          drawing && drawing.canvas,
          "ramito-ascii-dia-" + day.day + ".png",
        );
      });
      if (!already) {
        already = true;
        store.write(doneKey, true);
        done();
      }
    }
    root.innerHTML =
      '<div class="adv-ascii-intro">✿<p>Estas flores no son una foto. Se van a dibujar con miles de caracteres, uno a uno, como en los vídeos.</p><button type="button" class="content-button" id="startAsciiArt">Ver mi ramito ✦</button></div>';
    root.querySelector("#startAsciiArt").addEventListener("click", paint);
  }
  function mountBouquet(root, done, note) {
    let chosen = store.read("bouquet", []).filter((f) => FLOWERS[f]);
    let drawing;
    const doneBefore = store.read("bouquetFinished", false);
    function paint() {
      root.innerHTML =
        '<div class="adv-ascii-title">✿ Diseña tu ramo de flores ✿</div><div class="adv-ascii-host"></div><p class="mini-label">ELIGE LAS FLORES · ' +
        chosen.length +
        ' / 10</p><div class="adv-ascii-choices">' +
        Object.keys(FLOWERS)
          .map(
            (id) =>
              '<button type="button" class="adv-ascii-choice" data-kind="' +
              id +
              '">' +
              FLOWERS[id].name +
              "</button>",
          )
          .join("") +
        '</div><div class="adv-ascii-actions"><button type="button" class="content-button alt" data-reset>Empezar de nuevo ↻</button><button type="button" class="content-button" data-finish ' +
        (chosen.length < 4 ? "disabled" : "") +
        ">" +
        (doneBefore ? "Actualizar ramito" : "Guardar mi ramo ♡") +
        '</button></div><p class="action-hint">' +
        (chosen.length < 4
          ? "Añade cuatro flores como mínimo."
          : "Puedes seguir añadiendo flores hasta un total de diez.") +
        "</p>";
      drawing = mountArt(
        root.querySelector(".adv-ascii-host"),
        chosen.length ? chosen : ["rose"],
        { duration: chosen.length ? 850 : 200 },
      );
      root.querySelectorAll("[data-kind]").forEach((b) =>
        b.addEventListener("click", function () {
          if (chosen.length >= 10) return;
          chosen.push(b.dataset.kind);
          store.write("bouquet", chosen);
          paint();
        }),
      );
      root.querySelector("[data-reset]").addEventListener("click", function () {
        chosen = [];
        store.write("bouquet", []);
        store.write("bouquetFinished", false);
        paint();
      });
      root
        .querySelector("[data-finish]")
        .addEventListener("click", function () {
          store.write("bouquetFinished", true);
          if (!doneBefore) done();
          root.innerHTML =
            '<div class="adv-ascii-title">✿ Este es tu ramo ✿</div><div class="adv-ascii-host"></div><p class="adv-ascii-note">' +
            window.ADVG.esc(note || "") +
            '</p><div class="adv-ascii-actions"><button class="content-button alt" data-edit>Editar el ramo</button><button class="content-button" data-download>Guardar como imagen ↓</button></div>';
          drawing = mountArt(root.querySelector(".adv-ascii-host"), chosen, {
            duration: 3400,
          });
          root.querySelector("[data-edit]").addEventListener("click", paint);
          root
            .querySelector("[data-download]")
            .addEventListener("click", () =>
              download(drawing.canvas, "mi-ramito-ascii.png"),
            );
        });
    }
    paint();
  }
  function mountGarden(root, note) {
    const fromGrow = DEFAULT.slice(
      0,
      Math.min(7, Number(store.read("growCount", 0))),
    );
    const bouquet = store.read("bouquet", []).filter((f) => FLOWERS[f]);
    const flowers = fromGrow.concat(bouquet).slice(0, 10);
    let drawing;
    function paint() {
      root.innerHTML =
        '<div class="adv-ascii-title">✦ Nuestro jardín bajo las estrellas ✦</div><div class="adv-ascii-host"></div><p class="adv-ascii-note">' +
        window.ADVG.esc(note || "") +
        '</p><div class="adv-ascii-actions"><button class="content-button alt" data-replay>Volver a dibujar ↻</button><button class="content-button" data-save>Guardar esta noche ↓</button></div>';
      drawing = mountArt(
        root.querySelector(".adv-ascii-host"),
        flowers.length ? flowers : DEFAULT,
        { starry: true, duration: 3800 },
      );
      root.querySelector("[data-replay]").addEventListener("click", paint);
      root
        .querySelector("[data-save]")
        .addEventListener("click", () =>
          download(drawing.canvas, "jardin-estrellado-ascii.png"),
        );
    }
    paint();
  }
  window.ADVAscii = { mountScene, mountBouquet, mountGarden };
})();
