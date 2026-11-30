/* ================================================================
  ARCHIVO DE PERSONALIZACIÓN ♥
  Todo lo que quieras dedicarle se cambia aquí. No necesitas tocar
  el HTML, CSS ni los minijuegos.
  Busca PERSONALIZAR para encontrar datos que debes completar.
  Para probar todo el calendario: abre index.html?preview=1
================================================================ */
window.ADV_DATA = {
  settings: {
    year: 2026,
    timezone: 'Europe/Madrid',
    storageVersion: 3,
    recipient: 'Dino🦕',
    from: 'Fantasmitita👻',
    whatsappNumber: '', // OPCIONAL: número con prefijo para recibir las peticiones por WhatsApp
    finalHint: 'La mejor parte de diciembre todavía está por llegar.'
  },
  days: [
    {
      day: 1, type: 'letter', icon: '💌', label: 'Una bienvenida', title: 'Esto empieza aquí',
      intro: 'Espero que el primer día esté a la altura de lo que te espera. Abre la carta y verás.',
      paragraphs: [
        'En este pequeño proyecto te vas a dar cuenta que se me dan mejor las ideas o los detalles que las palabras. Pero te quiero escribir esta pequeña cartita y compatir lo que hay en mi cabecita.',
        'Desde que empezamos a hablar he ido descubriendo que tenemos muchas cositas en común, cada vez tenía más y más ganas de hablar contigo y ahora tengo más y más ganas de seguir conociéndote. Eres una persona muy especial y por eso he intentado prepararte este calendario para que sea tan especial como tú.',
        'P. D. Hubiera sido más chulo un calendario de adviento de mis galletitas. 💐🦕'
      ]
    },
    {
      day: 2, type: 'music', icon: '🎵', label: 'Una canción', title: 'Dale al play',
      intro: 'Hay canciones que ya nos hemos mandado...',
      song: 'So High School',  // PERSONALIZAR
      artist: 'Taylor Swift',  // PERSONALIZAR
      note: '...por eso aunque me gusten un montón, he buscado cancioncitas nuevas. Ya me dices si te ha gustado.😉', // PERSONALIZAR
      spotifyUrl: 'https://open.spotify.com/intl-es/track/7Mts0OfPorF4iwOomvfqn1?si=8f7c88694e074a9a' 
    },
    {
      day: 3, type: 'ascii', icon: '✿', label: 'Friki flores', title: 'Un ramito de flores...',
      intro: '...un poco difenrente. Esta vez no lo he dibujado yo a mano, sino con un ordendor.',
      scene: 'bouquet',
      flowers: ['lily','rose','sunflower','violet','daisy','rose','lily','tulip','sunflower','violet'],
      note: 'No será un ramo de verdad, pero sí uno dibujado con paciencia, código y mucho cariño.'
    },
    {
      day: 4, type: 'voucher', icon: '🎟️', label: 'Vale por...', title: 'Una cita para ver las pelis de Navidad',
      intro: 'Sip, cita, si aceptas claro. Te propongo una videollamada y vemos la peli a la vez. Palomitas y manta opcionales.',
      voucherId: 'movie-date', voucherTitle: 'Cita por tarde/noche de pelis',
      voucherIcon: '🎬', voucherDetails: 'La primera peli ya la he elegido yo...🤭',
      voucherFooter: 'CANJEABLE CUANDO QUIERAS'
    },
    {
      day: 5, type: 'lyrics', icon: '🎤', label: 'Completa la canción', title: 'Desde que me la mandaste...',
      intro: 'no se me ha ido de la cabeza.',
      questions: [
        {line: 'Hello, hello, hello. Walking through a ___',options: ['meadow','path','yellow'],answer: 0,feedback:'¡Como no podía ser de otra forma!'},
        {line: 'Full of ___, picking off the petals',options: ['lillies','sunflowers','tulips'],answer: 1,feedback:'Esa era la palabra bonita ♡'},
        {line: 'I dont wanna ___ up, without you laying next to me.',options: ['wake','make','shake'],answer: 0,feedback:'Muy bien, cantante oficial del calendario.'}
      ] // PERSONALIZAR con preguntas de vuestras canciones
    },
    {
      day: 6, type: 'reveal', icon: '♡', label: 'Tres cositas', title: 'Tres cosas que me gustan de ti',
      intro: 'Hay muchas más, pero por algo había que empezar. Toca cada corazoncito.',
      notes: [
        'Me gusta mucho cuando me cuentas como te va el día, cuando me cuentas algo sobre dinosaurios o de cualquier otra cosa que te gusta.',
        'Me gusta cuando me mandas audios o fotitos.',
        'Me encantó hablar por teléfono el otro día.'
      ]
    },
    {
      day: 7, type: 'tv', icon: '📺', label: 'Shin-chan', title: 'Un ratito de Shin-chan',
      intro: 'Date un descansito del día con este episodio de Shin-chan, perfecto para la epoca navideña.',
      episode: 'Eh! qué es la fiesta de Navidad de la guardería', // PERSONALIZAR
      note: 'Espero que te guste.',
      watchUrl: 'https://www.youtube.com/watch?v=uVR6fzcbL2A&t=190s' // PERSONALIZAR: enlace legal al capítulo / plataforma
    },
    {
      day: 8, type: 'puzzle', icon: '🧩', label: 'Puzle sorpresa', title: 'Piezas que encajan',
      intro: 'Mueve una pieza que esté junto al hueco hasta ordenar la imagen. Es un puzle deslizante de 3 × 3.',
      reward: 'Vale, claramente hacemos buen equipo. Incluso con las piezas desordenadas. ♡'
    },
    {
      day: 9, type: 'music', icon: '🎶', label: 'Un villancico', title: '¡Qué estamos en Navidad!',
      intro: 'Espero que te guste la canción que consiga su huequito en la playlist. 🎄',
      song: 'two queens in a king sized bed', artist: 'girl in red',
      note: 'Me encantaría pasar las navidades así.', // PERSONALIZAR
      spotifyUrl: 'https://open.spotify.com/intl-es/track/1pUyZuge2qoSG1nzDxftQJ?si=45cd21694cfc4327'
    },
    {
      day: 10, type: 'ascii', icon: '💐', label: 'Un regalo de flores', title: 'Más florecitas para ti',
      intro: 'Hoy te he preparado otro ramito. Se va dibujando carácter a carácter, porque las flores nunca sobran.',
      scene: 'bouquet',
      flowers: ['tulip', 'daisy', 'lily', 'rose', 'violet', 'sunflower', 'rose', 'tulip', 'daisy', 'violet'],
      note: 'No hace falta una ocasión especial para regalarte flores. ♡'
    },
    {
      day: 11, type: 'voucher', icon: '🎟️', label: 'Vale por...', title: 'Una cita de puzles',
      intro: 'Efectivamente, en este calendario te estoy pidiendo otra cita.',
      voucherId: 'puzzle-date', voucherTitle: 'Cita para hacer un puzle',
      voucherIcon: '🧩', voucherDetails: 'Incluye: un puzle online (el que más te guste), una videollamada y muchas ganas de querer hacer puzles.',
      voucherFooter: 'CANJEABLE POR UN DÍA CONTIGO'
    },
    {
      day: 12, type: 'adopt', icon: '🦕', label: 'Elige tu dinosaurio', title: 'Tu mascota jurásica',
      intro: 'Adopta a tu dinosaurio favorito. Ponle un nombre bonito (o uno ridículo, que también vale).',
      reward: '¡Adopción aprobada! Cuídalo bien: quizá vuelva a aparecer.'
    },
    {
      day: 13, type: 'bouquet', icon: '🌷', label: 'Tu floristería', title: 'Diseña tu ramito',
      intro: 'Esta vez tú eliges. Puedes combinar flores hasta que el ramo sea perfecto.',
      note: 'Se supone que las flores duran poco, pero las ganas de verte son bastante persistentes.'
    },
    {
      day: 14, type: 'lyrics', icon: '🎤', label: 'Lyrics nivel 2', title: 'Segunda ronda: ¿te atreves?',
      intro: 'Un poquito más difícil. Es una canción de nuestra playlist.',
      questions: [
        {line:'Todavía tengo algo para darte cada ___',options:['día','vez','mes'],answer:0,feedback:'¡Nivel romántico desbloqueado!'},
        {line:'El abrigo de mi abrazo la canción que ___',options:['te encanta','merecías','canto'],answer:1,feedback:'Se acepta esa respuesta, qué remedio ♡'},
        {line:'Y es que voy dándome cuenta por la noche que algo ___',options:['pita','brilla','llama'],answer:1,feedback:'¡Racha de tres!.'}
      ]
    },
    {
      day: 15, type: 'photo', icon: '📸', label: 'Una fotito', title: 'Una fotito para ti',
      intro: 'Hoy te dejo una imagen que quería compartir contigo. ♡',
      photo: 'assets/flores.jpg', 
      photoCaption: 'Te traigo vergonzosamente unas florecitas. 🌷🌼🌹',
      note: 'Ojalá te saque una sonrisa.'
    },
    {
      day: 16, type: 'dinoFact', icon: '🦖', label: 'Cuéntame un dato', title: 'Hoy me enseñas tú',
      intro: 'Necesito saber cuál es la diferencia entre un Brontosaurio y un Diplodocus. Rawr. 🦕',
      factPrompt: 'Escribe un dato jurásico (¡quiero aprender algo de ti!).',
      factReward: 'Dato recibido. Ahora oficialmente tengo una profesora de dinosaurios favorita. ♡'
    },
    {
      day: 17, type: 'voucher', icon: '🏛️', label: 'Jueguito griego', title: 'Vale por el jueguito griego',
      intro: 'Un pergamino antiguo acaba de llegar. Según las profecías, anuncia un planazo.',
      voucherId:'greek-date',voucherTitle:'Cita para el jueguito griego',
      voucherIcon:'🏛️',voucherDetails:'Incluye: una tarde de jueguito griego en vivo y en directo, visitando todo lo que quieras.',
      voucherFooter:'VALIDADO POR LOS DIOSES DEL OLIMPO'
    },
    {
      day: 18, type: 'starry', icon: '🌌', label: 'La noche estrellada', title: 'Una noche de Van Gogh, en ASCII',
      intro: 'He intentado dibujar La noche estrellada con código.',
      note: 'Una noche llena de estrellas para ti. ✨'
    },
    {
      day: 19, type: 'memories', icon: '📸', label: 'Nuestros futuros momentos', title: '¿Una agenda de planes? 🤔',
      intro:'Tres planes que me encantaría hacer contigo. Y muchos muchos más.',
      memories:[
        {emoji:'🌷',caption:'Ir a un museo',note:'Espero que me expliques todo todo',photo:'assets/museo.jpg'},
        {emoji:'☕',caption:'Una competición al Mario Kart',note:'No me voy a dejar vencer fácilmente.',photo:'assets/nintendo.jpg'},
        {emoji:'✨',caption:'Ir al cine',note:'Esta peli sí que la puedes elegir tu.',photo:'assets/cine.jpg'}
      ] 
    },
    {
      day: 20, type: 'music', icon: '🎧', label: 'Más musiquita', title: '¿Te sabes esta canción?',
      intro: 'Originalmente es una cación de Taylor Swift.',
      song: 'Guilty as Sin?', artist: 'Rachel Bochner',
      note: 'Pero como otras mil que tiene es muy lesbian coded. Pues aquí está esa versión. 😌',
      spotifyUrl: 'https://open.spotify.com/intl-es/track/6jFZUPAjQgRK2Sq0aE39jk?si=e9e05965b3144b82' // PERSONALIZAR: enlace a la canción o playlist de Spotify
    },
    {
      day: 21, type: 'voucher', icon: '🎟️', label: 'Vale por...', title: 'Una canción',
      intro: 'Este me puede dar mucha vergüencita... pero ahora que he vuelto a tocar la guitarra.',
      voucherId: 'puzzle-date', voucherTitle: 'Vale por una canción tocada por mí',
      voucherIcon: '🧩', voucherDetails: 'Incluye: puedes pedirme alguna para que me la aprenda o una que ya sé.',
      voucherFooter: 'CANJEABLE SIEMPRE QUE TENGA LA GUITARRA A MANO'
    },
    {
      day:22,type:'garden',icon:'🌼',label:'Jardín de flores',title:'Nuestro pequeño jardín',
      intro:'Todas las flores que fuiste recogiendo tienen aquí un rinconcito.',
      note:'Hay cosas bonitas que crecen despacio. Me gusta pensar que esta es una de ellas.'
    },
    {
      day: 23, type: 'wishVoucher', icon: '🎟️', label: 'Un deseo especial', title: 'Vale por lo que tú quieras',
      intro: 'Este vale te permite pedirme lo que tú quieras. Solo puedes canjearlo una vez, así que piénsatelo muy, muy bien.',
      voucherTitle: 'Vale por lo que tú quieras',
      voucherFooter: 'UN SOLO DESEO · UNA SOLA OPORTUNIDAD'
    },
    {
      day: 24,
      type: 'finaleSecret',
      icon: '🎵',
      label: 'El último regalito…',
      title: 'Una canción... ¿y el último regalito?',
      intro: 'Antes de despedir diciembre, hay una cancioncita que quiero enseñarte. ♡',

      // PERSONALIZAR LA CANCIÓN
      song: 'duele (menos)',
      artist: 'Miriam Rodríguez',
      songNote: 'Cuando escucho esta canción, me vienen a la mente todas esas personas con la que la vida me duele menos. ♡',
      spotifyUrl: 'https://open.spotify.com/intl-es/track/2cDkYhvF3DV08WwkwdG2kT?si=003e2ecffb104a37',

      // MEME DEL GATITO
      catMemePhoto: 'assets/gatito.jpg',
      catMemeCaption: '¿De verdad pensabas que ya se habían acabado los regalitos?',

      // DEDICATORIA
      finalLetter: 'Te dejo una última florecita… 🌻 aunque quizá el dinosaurio esté escondiendo algo más. ♡'
    }
  ],
  secretDay: {
    day: 25, type: 'secretGift', icon: '🦕', label: 'Casita secreta',
    title: 'Pídeme tu regalito secreto',
    intro: '¡Sorpresa! Falta el regalito que voy a dibujar yo para ti: tu dinosaurio adoptado, con su nombre y el ramo de flores que has creado.'
  }
};
