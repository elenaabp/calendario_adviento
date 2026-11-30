(function () {
  "use strict";
  var store = window.ADVStore;
  var esc = function (v) {
    return String(v ?? "").replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  };
  function el(root, selector) {
    return root.querySelector(selector);
  }
  function reward(text) {
    return (
      '<div class="reward" role="status"><strong>✦ ¡Sorpresa desbloqueada! ✦</strong>' +
      esc(text) +
      "</div>"
    );
  }

  function mountTrivia(root, questions, done, finalText) {
    if (!Array.isArray(questions) || questions.length === 0) {
      root.innerHTML = "<p>Faltan las preguntas en js/data.js.</p>";
      return;
    }
    var index = 0,
      score = 0;
    function render() {
      if (index === questions.length) {
        done();
        root.innerHTML =
          '<span style="font-size:52px">🏆</span><h3 class="surprise-title">¡Juego completado!</h3><p class="surprise-intro">Has acertado ' +
          score +
          " de " +
          questions.length +
          ". La diversión cuenta el doble. ♡</p>" +
          reward(
            finalText || "¡Tu premio es una sonrisa de nuestro dinosaurio!",
          ) +
          '<button class="content-button alt" id="triviaAgain">Volver a jugar ↻</button>';
        el(root, "#triviaAgain").addEventListener("click", function () {
          index = 0;
          score = 0;
          render();
        });
        return;
      }
      var q = questions[index];
      var buttons = (q.options || [])
        .map(function (v, i) {
          return (
            '<button type="button" class="answer-btn" data-answer="' +
            i +
            '">' +
            esc(v) +
            "</button>"
          );
        })
        .join("");
      root.innerHTML =
        '<div class="question-count"><span>PREGUNTA ' +
        (index + 1) +
        " / " +
        questions.length +
        "</span><span>ACIERTOS: " +
        score +
        '</span></div><div class="question-progress"><div style="width:' +
        Math.round((index / questions.length) * 100) +
        '%"></div></div><p class="question-text">' +
        esc(q.line) +
        '</p><div class="answer-grid">' +
        buttons +
        '</div><p class="feedback" id="quizFeedback" role="status"></p><button type="button" id="quizNext" class="content-button" hidden>' +
        (index === questions.length - 1
          ? "Ver resultado"
          : "Siguiente pregunta") +
        " →</button>";
      root.querySelectorAll("[data-answer]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var chosen = Number(btn.dataset.answer),
            correct = Number(q.answer);
          var right = chosen === correct;
          if (right) score++;
          root.querySelectorAll("[data-answer]").forEach(function (b) {
            b.disabled = true;
            if (Number(b.dataset.answer) === correct)
              b.classList.add("correct");
            else if (b === btn) b.classList.add("wrong");
          });
          el(root, "#quizFeedback").textContent = right
            ? q.feedback || "¡Bien hecho! ♡"
            : "Casi... ¡La próxima seguro que sí!";
          el(root, "#quizNext").hidden = false;
        });
      });
      el(root, "#quizNext").addEventListener("click", function () {
        index++;
        render();
      });
    }
    render();
  }
  function mountPuzzle(root, done, winText) {
    var board = [];
    var moves = 0;
    var finished = false;
    function shuffle() {
      board = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      var previous = -1;
      for (var step = 0; step < 125; step++) {
        var blank = board.indexOf(8);
        var options = [
          blank - 3,
          blank + 3,
          blank % 3 ? blank - 1 : -1,
          blank % 3 < 2 ? blank + 1 : -1,
        ].filter(function (x) {
          return x >= 0 && x < 9 && x !== previous;
        });
        var target = options[Math.floor(Math.random() * options.length)];
        previous = blank;
        board[blank] = board[target];
        board[target] = 8;
      }
      if (
        board.every(function (v, i) {
          return v === i;
        })
      )
        shuffle();
      moves = 0;
      finished = false;
    }
    function render() {
      var pieces = board
        .map(function (value, i) {
          if (value === 8)
            return '<span class="puzzle-empty" aria-label="Hueco vacío"></span>';
          var x = (value % 3) * 50,
            y = Math.floor(value / 3) * 50;
          return (
            '<button type="button" class="puzzle-tile" data-pos="' +
            i +
            '" aria-label="Mover pieza ' +
            (value + 1) +
            '" style="background-position:' +
            x +
            "% " +
            y +
            '%">Pieza ' +
            (value + 1) +
            "</button>"
          );
        })
        .join("");
      root.innerHTML =
        '<p class="mini-label">MOVIMIENTOS: ' +
        moves +
        '</p><div class="puzzle-board" role="group" aria-label="Puzle deslizante 3 por 3">' +
        pieces +
        '</div><p class="action-hint">Toca una pieza pegada al hueco para moverla.</p><button type="button" class="content-button alt" id="puzzleReset">Mezclar otra vez ↻</button><details style="margin-top:13px"><summary style="font-size:12px;color:#729084;cursor:pointer">Ver imagen de ayuda</summary><img class="puzzle-help" src="assets/puzzle-sorpresa.svg" alt="Ilustración final del puzle: un dinosaurio sonriente"></details>' +
        (finished ? reward(winText || "¡Puzle resuelto!") : "");
      root.querySelectorAll("[data-pos]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (finished) return;
          var pos = Number(btn.dataset.pos),
            blank = board.indexOf(8);
          if (
            Math.abs(Math.floor(pos / 3) - Math.floor(blank / 3)) +
              Math.abs((pos % 3) - (blank % 3)) !==
            1
          )
            return;
          board[blank] = board[pos];
          board[pos] = 8;
          moves++;
          if (
            board.every(function (v, i) {
              return i === v;
            })
          ) {
            finished = true;
            done();
          }
          render();
        });
      });
      el(root, "#puzzleReset").addEventListener("click", function () {
        shuffle();
        render();
      });
    }
    shuffle();
    render();
  }

  function mountAdopt(root, done) {
    var types = [
      [
        "assets/triceratops.jpg",
        "Triceratops",
        "Tres cuernitos y mucho cariño",
      ],
      [
        "assets/anquilosaurio.jpg",
        "Anquilosaurio",
        "Pequeñito, fuerte y adorable",
      ],
      ["assets/bronto.jpg", "Brontosaurio", "Un gigante lleno de ternura"],
    ];

    var selected = 0;
    var adopted = store.read("adoptedDino", null);

    function render() {
      root.innerHTML =
        '<div class="dino-options">' +
        types
          .map(function (t, i) {
            return (
              '<button type="button" class="dino-option ' +
              (selected === i ? "active" : "") +
              '" data-dino="' +
              i +
              '" aria-pressed="' +
              (selected === i ? "true" : "false") +
              '">' +
              '<img class="dino-image" src="' +
              esc(t[0]) +
              '" alt="Dibujo de ' +
              esc(t[1]) +
              '" loading="lazy">' +
              "<strong>" +
              esc(t[1]) +
              "</strong>" +
              "<small>" +
              esc(t[2]) +
              "</small>" +
              "</button>"
            );
          })
          .join("") +
        "</div>" +
        '<div style="margin-top:23px">' +
        '<label class="mini-label" for="adoptName">' +
        "¿CÓMO LO LLAMAMOS?" +
        "</label><br>" +
        '<input id="adoptName" class="simple-input" ' +
        'maxlength="22" placeholder="Ej. Croquetita" value="' +
        esc(adopted ? adopted.name : "") +
        '">' +
        "<br>" +
        '<button type="button" id="doAdopt" class="content-button">' +
        "Adoptar dinosaurio ♡" +
        "</button>" +
        "</div>" +
        (adopted
          ? reward("¡" + adopted.name + " ya es oficialmente de la familia!")
          : "");

      // Seleccionar un dinosaurio
      root.querySelectorAll("[data-dino]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          selected = Number(btn.dataset.dino);

          root.querySelectorAll("[data-dino]").forEach(function (b) {
            var active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-pressed", String(active));
          });
        });
      });

      // Guardar la adopción
      el(root, "#doAdopt").addEventListener("click", function () {
        var name = el(root, "#adoptName").value.trim().slice(0, 22);

        if (!name) {
          el(root, "#adoptName").focus();
          return;
        }

        adopted = {
          name: name,
          type: types[selected][1],
          image: types[selected][0],
          emoji: "🦕",
        };

        store.write("adoptedDino", adopted);

        done();
        render();
      });
    }

    // Recuperar la elección guardada
    if (adopted) {
      selected = Math.max(
        0,
        types.findIndex(function (t) {
          return t[1] === adopted.type;
        }),
      );
    }

    render();
  }

  window.ADVG = {
    esc: esc,
    reward: reward,
    mountTrivia: mountTrivia,
    mountPuzzle: mountPuzzle,
    mountAdopt: mountAdopt,
  };
})();
