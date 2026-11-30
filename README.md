# 🦕 24 días contigo · Calendario de Adviento personalizado

Proyecto completo en **HTML + CSS + JavaScript puro**, sin frameworks, sin dependencias JavaScript y sin servidor obligatorio. Está pensado para regalar por enlace y abrir principalmente desde móvil.

## 1. Cómo abrirlo

1. Descomprime el archivo ZIP.
2. Abre `index.html` en Chrome, Firefox, Edge o Safari.
3. Durante noviembre no se pueden abrir los días aún. **Para probarlos todos**, añade `?preview=1` al final de la dirección:
   - Si lo abres como fichero, quedará algo como: `file:///.../index.html?preview=1`
   - Si lo sirves en local: `http://localhost:5500/?preview=1`
4. Comprueba las 24 sorpresas; para regalarlo, **comparte el enlace sin `?preview=1`**.

> El modo de prueba está pensado para el creador. Al ser una aplicación estática, cualquiera que conozca el código podría desbloquear el contenido. Para ocultar realmente las sorpresas futuras habría que entregarlas desde un servidor con validación de fecha y acceso.

## 2. Personalizar (lo más importante)

Abre **`js/data.js`** en VS Code. Todo el contenido editable está ahí. Busca `PERSONALIZAR`.

En `settings` cambia:

- `recipient`: su nombre/apodo.
- `from`: tu nombre/apodo, para la firma.
- `year`: año del calendario (2026 por defecto).
- `timezone`: `Europe/Madrid` para que las puertas se abran al comenzar cada día en horario peninsular.
- `whatsappNumber`: opcional, para generar un botón que abra WhatsApp con el texto de canje; sin él, el botón copia un mensaje para compartirlo manualmente.

Después, edita el objeto de cada día:

| Día | Personalización principal |
|---|---|
| 1 | Carta de bienvenida (`paragraphs`) |
| 2 | Canción de Spotify y dedicatoria (`song`, `artist`, `note`, `spotifyUrl`) |
| 3 | Ramo ASCII a todo color animado; puedes cambiar sus tipos de flores (`flowers`) y la dedicatoria (`note`) |
| 4 | Vale para una cita de películas navideñas (ya personalizado) |
| 5 | Letras en juego (`questions`); los ejemplos son frases originales, NO letras de canciones reales |
| 6 | Tres cosas bonitas (`notes`) |
| 7 | Capítulo de Shin-chan (`episode`, `watchUrl`): usa un enlace legal |
| 8 | Puzle: modifica `assets/puzzle-sorpresa.svg` por otra imagen SVG, o cambia el CSS en `css/styles.css` si prefieres JPG/PNG |
| 9 | Segunda canción y Spotify |
| 10 | Nuevo ramo de flores ASCII a color (`flowers`, `note`) |
| 11 | Vale por cita de puzles (`voucherTitle`, `voucherDetails`) |
| 12 | Elige entre seis dinosaurios y ponle nombre; tu elección se usa en el regalo secreto |
| 13 | Floristería ASCII con elección de flores, dibujo animado y descarga en PNG |
| 14 | Segunda ronda de lyrics (`questions`) |
| 15 | Fotito (`photo`): añade `assets/fotito-dia15.jpg` |
| 16 | Ella escribe un dato sobre dinosaurios; queda guardado en su navegador |
| 17 | Vale por jueguito griego |
| 18 | La noche estrellada, versión ASCII coloreada generada con JavaScript |
| 19 | Recuerdos (`memories`): añade imágenes en `assets/` y pon sus rutas en `photo` |
| 20 | Canción o playlist de Spotify (`song`, `artist`, `spotifyUrl`) |
| 21 | Otro dato sobre dinosaurios que desbloquea una canción de Spotify |
| 22 | Jardín ASCII nocturno con estrellas, luna y flores de los días 4 y 13 |
| 23 | Vale por cualquier deseo, de un solo uso con confirmación |
| 24 | Florecita ASCII, meme del gato (`catMemePhoto`) y desbloqueo de la casita secreta |
| Secreta | Se ve solamente después de terminar el día 24. Solicita el dibujo del dinosaurio del día 12 con nombre y el ramo del día 13 |

**Canciones**: los enlaces vacíos muestran una indicación para el creador. No hay canciones comerciales incrustadas ni se descargan audios. Las frases de ejemplo de los quizzes son originales y hay que cambiarlas por pistas cortas adecuadas a las canciones que queráis usar.

**Fotografías**: por ejemplo, coloca `assets/nuestra-foto.jpg`, y en el día 19 escribe `photo: 'assets/nuestra-foto.jpg'`.

**Vales**: al pulsar «Quiero este plan» se registra el canje **en ese navegador**. No te llega una notificación automáticamente: el botón posterior abre WhatsApp con mensaje preparado, si introduces tu número, o copia el mensaje para que ella lo envíe. Para avisos automáticos reales necesitaríamos un servicio externo o backend.

## 3. Archivos del proyecto

```
adviento-dinosaurios/
├── index.html              ← página completa
├── css/
│   ├── styles.css          ← paleta, portada, casitas, componentes
│   ├── animations.css      ← efectos y movimiento
│   └── responsive.css      ← adaptación a móviles
├── js/
│   ├── data.js             ← 🔴 textos, canciones, fechas, vales, fotos
│   ├── storage.js          ← progreso local
│   ├── games.js            ← juegos interactivos
│   ├── ascii-art.js        ← flores ASCII a color, efectos y exportación PNG
│   ├── experiences.js      ← renderizado de sorpresas
│   ├── calendar.js         ← casillas, fechas y progreso
│   └── main.js             ← eventos generales, modal, sonido
└── assets/
    ├── favicon.svg
    ├── dino.svg
    ├── pueblo-navideno.svg
    └── puzzle-sorpresa.svg
```

## 4. ¿Cómo funcionan los días bloqueados?

- Del 1 al 24 de diciembre de 2026, cada casilla se desbloquea a medianoche según `Europe/Madrid`.
- Si la fecha ya ha pasado, esa casilla permanece abierta.
- Antes del 1 de diciembre, todas están cerradas (salvo `?preview=1`).
- El progreso, los nombres del dinosaurio, los ramos y los vales quedan en `localStorage` del **mismo navegador y dispositivo**. El modo `?preview=1` usa un espacio de guardado separado: probar los días no marcará como descubiertos los días del calendario real. Si limpia los datos o usa otro móvil, no se sincronizan.
- Este control de fecha es **solo del lado del cliente**: se puede eludir cambiando el reloj, poniendo el parámetro de prueba o leyendo el código fuente. No almacenes información verdaderamente secreta en `data.js` antes de tiempo.

## 5. Publicar gratis

**GitHub Pages**:

1. Crea un repositorio en GitHub, preferiblemente con un nombre neutro.
2. Sube el contenido del directorio (el `index.html` debe estar en la raíz).
3. Ve a **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Selecciona `main` y carpeta `/ (root)` y guarda.
5. Abre la URL de Pages que proporciona GitHub. Comparte la URL **sin `?preview=1`**.

**Netlify Drop**: también puedes subir directamente la carpeta descomprimida en el área de despliegue manual de Netlify.

> Importante sobre privacidad: si el repositorio de GitHub es público, cualquiera puede leer las cartas, los nombres y los datos de configuración en el código. Para contenido privado, usa un método de despliegue con protección de acceso y servidor.

## 6. Detalles de UX/IPO

- Diseño mobile-first a nivel de interacción, responsive en 320 px o más.
- Etiquetas accesibles para botones, estados y cuadros de diálogo, control con teclado.
- Animaciones que respetan `prefers-reduced-motion`.
- Sonidos opcionales generados con Web Audio (desactivados por defecto).
- Mensajes de respuesta tras completar juegos, progreso visible y estados bloqueados.
- Sin descarga de librerías JavaScript ni servicios externos obligatorios; Google Fonts es opcional y existe tipografía alternativa local.

Hecho con cariño y un dinosaurio que no sabe guardar secretos. ♡

## 7. Nueva experiencia de flores (ASCII a color)

Los días **3, 10, 13 y 22** ahora dibujan las flores con miles de caracteres coloreados en un lienzo de HTML (`canvas`), sin librerías, imágenes externas ni vídeos. Para conseguir detalle, el código crea internamente pétalos, hojas, sombras y luces, y los transforma en caracteres de colores. La imagen original no se muestra: el dibujo final está formado por caracteres.

- Día 3: un ramo grande que aparece progresivamente y puede guardarse como PNG.
- Día 10: otro ramo animado y diferente al del día 3.
- Día 13: una floristería para elegir hasta 10 flores, guardar el ramo y descargarlo.
- Día 22: jardín con estrellas y luna, reutilizando las flores elegidas.

El nuevo dibujo está en `js/ascii-art.js` y sus estilos al final de `css/styles.css`. Los cambios que habías hecho en la portada, los textos personales y el resto de sorpresas se han conservado. Esta actualización usa `storageVersion: 3` para que las casillas vuelvan a empezar **sin abrir**. Usa `?preview=1` para ver los 24 días sin modificar el progreso real.


## 8. Últimos cambios — casita secreta

El archivo de origen es el **último ZIP modificado por ti**. La portada y sus textos se han conservado. Se eliminaron funciones JavaScript que ya no utilizaba ningún día. El calendario normal tiene exactamente 24 casitas y la secreta queda fuera de ese contador.

- **Días 10, 12, 15, 16, 18, 20, 21, 23 y 24** actualizados. El día 21 combina **dato de dinosaurios + música**, para mantener ambas ideas. El día 20 es otra canción de Spotify, a personalizar.
- **Día 15:** pon tu foto en `assets/fotito-dia15.jpg` (o cambia `photo` en `js/data.js`).
- **Día 24:** coloca vuestro meme **exacto** en `assets/gatito-pensando.jpg` (o cambia `catMemePhoto`). Si el archivo no existe aparece un aviso decorado en lugar de una imagen equivocada. La florecita usa el motor ASCII existente.
- **Día 18:** `js/starry-night.js` genera, sin foto de referencia, una interpretación original de *La noche estrellada* con formas pintadas por código y miles de caracteres coloreados.
- **Día 23:** la petición se guarda en `oneTimeWish` mediante `localStorage` y no permite modificar el deseo después del canje desde la interfaz. Esto **no es una garantía de canje único entre dispositivos**: en una web estática, alguien podría borrar el almacenamiento de su navegador. Para esa seguridad haría falta un backend.
- **Final secreto:** al finalizar el día 24 aparece un botón nuevo bajo las 24 casitas. La casita permite pedir por mensaje un dibujo hecho a mano del **dinosaurio elegido en el día 12 (con su nombre)** y el **ramito creado en el día 13**. No se envía automáticamente: si rellenas `whatsappNumber` (con prefijo de país) se abrirá WhatsApp con el mensaje preparado; si no, se copia el texto.
- **Pruebas:** abre la página con `?preview=1`; en ese modo el progreso va separado del real. Para probar la casita secreta en modo prueba, visita y termina el día 24, y después completa las experiencias de los días 12 y 13 para generar la petición.

El dibujo físico del último regalo y las fotos personales **no se han inventado ni añadido**, porque debes incorporar tus propias imágenes/ilustración.
