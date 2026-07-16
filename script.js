// ----------------------------------
// LITTLE LADY
// script.js - cinematic scene engine
// ----------------------------------

const starsContainer = document.getElementById("stars");
const line = document.getElementById("line");
const button = document.getElementById("continueBtn");
const background = document.getElementById("background");
const backgroundB = document.getElementById("backgroundB");
const flash = document.getElementById("flash");
const petalContainer = document.getElementById("petals");
const sceneAtmosphere = document.getElementById("sceneAtmosphere");
const burstLayer = document.getElementById("burstLayer");
const musicToggle = document.getElementById("musicToggle");

const ending = document.getElementById("ending");
const endingCard = document.getElementById("endingCard");
const endingHeart = document.getElementById("endingHeart");
const endingTitle = document.getElementById("endingTitle");
const endingMessage = document.getElementById("endingMessage");
const endingSecret = document.getElementById("endingSecret");
const endingSignature = document.getElementById("endingSignature");
const restartBtn = document.getElementById("restartBtn");

const wake = document.getElementById("wake");
const languageSelect = document.getElementById("languageSelect");
const languagePrompt = document.getElementById("languagePrompt");
const langEnBtn = document.getElementById("langEn");
const langEsBtn = document.getElementById("langEs");

const TWO_PI = Math.PI * 2;

languagePrompt.textContent = "Choose your language \u00b7 Elige tu idioma";
langEsBtn.textContent = "Espa\u00f1ol";
endingHeart.textContent = "\ud83e\udd0d";

// ==============================
// ARTWORK - one sequence, both languages
// ==============================

const sceneImages = [
    "assets/images/01_night_sky_overlook.png",
    "assets/images/02_star_gate.png",
    "assets/images/03_memory_garden.png",
    "assets/images/04_dream_lake.png",
    "assets/images/05_promise_isles.png",
    "assets/images/06_castle_of_wishes.png",
    "assets/images/07_library_of_letters.png",
    "assets/images/08_clocktower_station.png",
    "assets/images/09_starlight_bridge.png",
    "assets/images/10_whispering_forest.png",
    "assets/images/11_final_balcony.png",
    "assets/images/12_celestial_horizon.png"
];

function preloadSceneImages() {
    sceneImages.forEach((src) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
    });
}

// ==============================
// STORY TEXT - English & Spanish
// ==============================

const content = {
    en: {
        scenes: [
            {
                lines: [
                    "Four months ago, I was just a man who stared at stars because there was nothing else waiting for me in the dark.",
                    "Now, every single one of the stars remind me of you, and I couldn't tell you the exact moment the sky changed.",
                    "Some nights, thirteen thousand kilometers feels like an impossible number to say out loud.",
                    "But I keep looking up anyway, because the sky we share still feels smaller than the distance between us.",
                    "Come closer, Little Lady. Let me show you where all that staring finally brought me..."
                ],
                buttonText: "Take My Hand"
            },
            {
                lines: [
                    "This gate has always stood here. I just never had a reason to find the key.",
                    "Every star carved into its frame is a night I spent tracing your name in my thoughts instead of sleeping.",
                    "Some of those nights were peaceful. Others came after endless days that left me with nothing else to give the world.",
                    "But even when everything else felt heavy, loving you was the most joyful part of my day.",
                    "Step through with me. What lies on the other side is worth every sleepless hour."
                ],
                buttonText: "Step Through with me"
            },
            {
                lines: [
                    "This tree bears something far sweeter than fruit. It holds every memory we've ever made.",
                    "Every photo hanging from these branches is a moment I've replayed in my mind until it wore thin.",
                    "A single season of waiting isn't very long, I know. Yet, somehow, it was enough to grow an entire forest.",
                    "I have never been good at translating my heart into spoken words, so I built a sanctuary to speak for me.",
                    "Every leaf remembers you, Little Lady. And so do I."
                ],
                buttonText: "Follow along the Path"
            },
            {
                lines: [
                    "I send a prayer out onto this water most nights, even when the world is quiet and you are fast asleep.",
                    "A small paper lantern, carrying the words I couldn't find the breath to send across the ocean.",
                    "There are days when work and worry steal my voice entirely, leaving me with nothing left to say.",
                    "But I light the flame anyway. Because the thought of going silent felt far worse than being tired.",
                    "Tonight, the tide brought it back. And for the first time, I get to watch you read it by my side."
                ],
                buttonText: "Cross the Water onto the sky"
            },
            {
                lines: [
                    "By all laws of nature, these islands should have drifted apart. Half a world of open ocean usually washes away even the deepest roots.",
                    "Yet, every time we reached out—a late-night text, a sleepy call, a promise we had every excuse to break—another stone laid itself down to bridge the gap.",
                    "It hasn't been simple. Time zones, exhausting shifts—the world tried its best to talk us out of this.",
                    "But the world lost.",
                    "This isn't a map of distance anymore, Little Lady. This is just the shape our closeness had to take to survive."
                ],
                buttonText: "Cross the Bridge"
            },
            {
                lines: [
                    "I used to believe a castle was built to prove a king's strength.",
                    "Now I know it is only ever built to keep what is sacred safe from the storm.",
                    "I don't have my life perfectly figured out. There are weeks when the ground feels unsteady, and days where I am barely keeping my head above water.",
                    "But every whispered wish from these past months has been carved into these stone walls.",
                    "Come inside, Little Lady. I want to show you what I managed to build out of nothing but missing you."
                ],
                buttonText: "Enter the Castle Made With My Heart"
            },
            {
                lines: [
                    "Every syllable we have ever exchanged is preserved here, captured in its purest form.",
                    "The groggy morning greetings. The lingering goodnights. The frantic 3 a.m. thoughts when sleep refused to come.",
                    "Some of these I typed with aching hands at the end of long days, typing nonsense—yet your voice was always there to catch them.",
                    "A lifetime of words can be spoken in four months, and I have kept every single letter.",
                    "This room stands as proof that you never let the silence win, even when the world made it so hard for us to hear each other."
                ],
                buttonText: "Turn the Page and Reach the Station"
            },
            {
                lines: [
                    "Time is a cruel thief when you love someone across an ocean. It drags its feet all week, only to vanish the moment I hear your voice.",
                    "This clock has measured every second of these four months—ticking through exhausting shifts and the dull hum of daily survival.",
                    "I will not lie to you; the waiting has bruised me. There were nights it nearly broke my spirit.",
                    "But it never once made me look back.",
                    "I believe this is the very last platform I will ever have to wait on. The next train doesn't carry me away—it finally brings me home, to you."
                ],
                buttonText: "Board the Train"
            },
            {
                lines: [
                    "Only one bridge remains. I can see the lights on the other side.",
                    "A journey of thirteen thousand kilometers, and every single step was secretly leading to this very plank.",
                    "I have crossed a desert of distance to stand here, Little Lady, and none of those miles matter anymore.",
                    "The same stars that watched me wander home exhausted night after night are looking down on us now.",
                    "Except tonight, they don't have to watch me walk. They get to watch me arrive."
                ],
                buttonText: "Visit the Woods"
            },
            {
                lines: [
                    "These woods only appear to those who carry something quiet in their hearts.",
                    "I have months of quiet things saved up for you. Things that a screen could never hold.",
                    "Not the grand gestures. Just the small, breathing moments.",
                    "The kind of words that only make sense when they are whispered close. With nothing left between us.",
                    "Come closer. Let me say them where you can finally feel the breath behind them."
                ],
                buttonText: "Join the Table and Listen Closer"
            },
            {
                lines: [
                    "This is Rasull's World.",
                    "But the truth is, it was only ever an empty space until it found you.",
                    "I wasn't falling through the dark all those nights. I was being pulled by your gravity.",
                    "Look at us, Pia. After half a world of trying... we are finally sitting at the very same table."
                ],
                buttonText: "Gaze Upon Our World"
            },
            {
                lines: [
                    "Come stand with me for just a moment before the night takes us back inside.",
                    "Look back from here. You can see the whole path glowing behind us in the dark.",
                    "It was a difficult road to build. I raised these stones on nights when sleep was the only thing I should have wanted.",
                    "But I needed you to see it just once: unbroken, real, and entirely ours.",
                    "Whatever the future holds, Little Lady... this part will always remain true."
                ]
            }
        ],

        closingLines: [
            "Pia... every gate, every garden, and every trembling star in this world was only my quiet way of saying your name.",
            "Four months and thirteen thousand kilometers... I looked at the map once just to see the distance, and for the first time in my life, a vast ocean didn't terrify me.",
            "I will not pretend the path was smooth. The exhaustion, the endless time-zone math, and the quiet battles no one else could see—yet I never stopped trying to make your days a little brighter.",
            "And somehow, despite the physical divide, you became closer to me than my own shadow. It is as if my soul learned the cadence of your voice before my ears could even hear it.",
            "I know you have felt it too. The strange, quiet magic of reaching for the same song, speaking the same unprompted thought, sharing the exact same silence from opposite sides of the earth.",
            "A love like ours doesn't ask permission from maps, or clocks, or the weight of a hard day. It reaches through the dark. It arrives despite the odds.",
            "When the day comes that I finally get to marry you, I do not believe I will be beginning a new life.",
            "I will simply be returning to the one my heart has been trying to remember since the dawn of time.",
            "I love you with every fiber of my being, my Little Lady. I would give you every single sunrise I have left in this life, and still wake up wishing I had more to offer."
        ],

        ending: {
            title: "Happy 4th Monthsary, Pia",
            message: "Here is to the distance surrendering, the stars bearing witness, and the two of us becoming home.",
            signature: "With all my love, always, and forever i am yours."
        },

        restartLabel: "relive the journey"
    },
    es: {
        scenes: [
            {
                lines: [
                    "Hace cuatro meses, yo era solo un hombre que contemplaba las estrellas porque no había nada más esperándome en la oscuridad.",
                    "Ahora, cada una de esas estrellas me recuerda a ti, y no sabría decirte el momento exacto en que cambió el cielo.",
                    "Algunas noches, trece mil kilómetros se sienten como un número imposible de pronunciar en voz alta.",
                    "Pero sigo mirando hacia arriba de todos modos, porque el cielo que compartimos todavía se siente más pequeño que la distancia que nos separa.",
                    "Acércate, Pequeña Dama. Déjame mostrarte a dónde me trajo finalmente todo ese mirar..."
                ],
                buttonText: "Toma Mi Mano"
            },
            {
                lines: [
                    "Este portal siempre ha estado aquí. Solo que nunca tuve una razón para buscar la llave.",
                    "Cada estrella tallada en su marco es una noche que pasé dibujando tu nombre en mis pensamientos en lugar de dormir.",
                    "Algunas de esas noches fueron tranquilas. Otras llegaron después de días interminables que me dejaron sin nada más que ofrecerle al mundo.",
                    "Pero incluso cuando todo lo demás se sentía pesado, amarte era la parte más alegre de mi día.",
                    "Cruza conmigo. Lo que aguarda al otro lado vale cada hora de desvelo."
                ],
                buttonText: "Cruza Conmigo"
            },
            {
                lines: [
                    "Este árbol da algo mucho más dulce que cualquier fruto. Guarda cada recuerdo que hemos creado juntos.",
                    "Cada fotografía que cuelga de estas ramas es un instante que he revivido en mi mente hasta desgastarlo.",
                    "Una sola temporada de espera no es mucho tiempo, lo sé. Sin embargo, de algún modo, fue suficiente para ver crecer un bosque entero.",
                    "Nunca he sido bueno traduciendo mi corazón a palabras habladas, así que construí un santuario para que hable por mí.",
                    "Cada hoja te recuerda, Pequeña Dama. Y yo también."
                ],
                buttonText: "Sigue el Camino"
            },
            {
                lines: [
                    "Envío una plegaria sobre estas aguas la mayoría de las noches, incluso cuando el mundo está en silencio y tú duermes profundamente.",
                    "Un pequeño farol de papel, llevando las palabras que no encontré el aliento para enviar a través del océano.",
                    "Hay días en que el trabajo y las preocupaciones me roban la voz por completo, dejándome sin nada más que decir.",
                    "Pero enciendo la llama de todos modos. Porque la idea de quedarme en silencio se sentía mucho peor que estar cansado.",
                    "Esta noche, la marea lo trajo de vuelta. Y por primera vez, puedo verte leerlo a mi lado."
                ],
                buttonText: "Cruza el Agua Hacia el Cielo"
            },
            {
                lines: [
                    "Por todas las leyes de la naturaleza, estas islas ya deberían haberse distanciado. Medio mundo de océano abierto suele borrar hasta las raíces más profundas.",
                    "Sin embargo, cada vez que nos buscamos —un mensaje a altas horas de la noche, una llamada somnolienta, una promesa que teníamos cualquier excusa para romper— otra piedra se colocó para cruzar el abismo.",
                    "No ha sido fácil. Diferencias de horario, turnos agotadores... el mundo hizo todo lo posible para convencernos de renunciar.",
                    "Pero el mundo perdió.",
                    "Esto ya no es un mapa de distancia, Pequeña Dama. Es simplemente la forma que nuestra cercanía tuvo que tomar para sobrevivir."
                ],
                buttonText: "Cruza el Puente"
            },
            {
                lines: [
                    "Antes creía que un castillo se construía para demostrar la fuerza de un rey.",
                    "Ahora sé que solo se construye para mantener a salvo de la tormenta lo que es sagrado.",
                    "No tengo mi vida completamente resuelta. Hay semanas en las que el suelo se siente inestable, y días en los que apenas logro mantener la cabeza fuera del agua.",
                    "But cada deseo susurrado a lo largo de estos últimos meses ha quedado grabado en estas paredes de piedra.",
                    "Entra, Pequeña Dama. Quiero mostrarte lo que logré construir de la nada, solo extrañándote."
                ],
                buttonText: "Entra al Castillo Hecho con mi Corazón"
            },
            {
                lines: [
                    "Cada sílaba que hemos intercambiado está preservada aquí, capturada en su forma más pura.",
                    "Los saludos adormilados de la mañana. Las largas despedidas de las buenas noches. Los pensamientos caóticos a las tres de la madrugada cuando el sueño se negaba a llegar.",
                    "Algunos de estos mensajes los escribí con manos doloridas al final de largas jornadas, escribiendo incoherencias; sin embargo, tu voz siempre estuvo allí para recibirlos.",
                    "Toda una vida de palabras se puede pronunciar en cuatro meses, y yo he guardado cada una de las letras.",
                    "Esta habitación es la prueba de que nunca dejaste ganar al silencio, incluso cuando el mundo nos lo puso tan difícil para escucharnos."
                ],
                buttonText: "Pasa la Página y Llega a la Estación"
            },
            {
                lines: [
                    "El tiempo es un ladrón cruel cuando amas a alguien al otro lado del océano. Arrastra los pies toda la semana, solo para desvanecerse en el instante en que escucho tu voz.",
                    "Este reloj ha medido cada segundo de estos cuatro meses, marcando el paso a través de turnos agotadores y el monótono murmullo de la supervivencia diaria.",
                    "No te voy a mentir; la espera me ha lastimado. Hubo noches en las que casi quiebra mi espíritu.",
                    "Pero ni una sola vez me hizo mirar atrás.",
                    "Creo que esta es la última plataforma en la que tendré que esperar. El próximo tren no me aleja... por fin me trae a casa, contigo."
                ],
                buttonText: "Sube al Tren"
            },
            {
                lines: [
                    "Solo queda un puente. Puedo ver las luces al otro lado.",
                    "Un viaje de trece mil kilómetros, y cada paso nos conducía secretamente a este preciso madero.",
                    "He cruzado un desierto de distancia para estar aquí, Pequeña Dama, y ya ninguno de esos kilómetros importa.",
                    "Las mismas estrellas que me vieron caminar a casa agotado noche tras noche nos miran ahora desde arriba.",
                    "Excepto que esta noche, no tienen que verme caminar. Pueden verme llegar."
                ],
                buttonText: "Visita el Bosque"
            },
            {
                lines: [
                    "Este bosque solo se les aparece a quienes llevan algo silencioso en el corazón.",
                    "Tengo meses de palabras silenciosas guardadas para ti. Cosas que una pantalla jamás podría contener.",
                    "No los grandes gestos. Solo los pequeños momentos que respiran.",
                    "El tipo de palabras que solo tienen sentido cuando se susurran de cerca. Sin nada más de por medio entre nosotros.",
                    "Acércate más. Déjame decirlas donde finalmente puedas sentir el aliento detrás de ellas."
                ],
                buttonText: "Únete a la Mesa y Escucha Más de Cerca"
            },
            {
                lines: [
                    "Este es el Mundo de Rasull.",
                    "But la verdad es que solo era un espacio vacío hasta que te encontró.",
                    "No estaba cayendo a través de la oscuridad todas esas noches. Estaba siendo atraído por tu gravedad.",
                    "Míranos, Pia. Después de medio mundo de intentarlo... por fin estamos sentados en la misma mesa."
                ],
                buttonText: "Contempla Nuestro Mundo"
            },
            {
                lines: [
                    "Ven a pararte conmigo un momento antes de que la noche nos lleve adentro otra vez.",
                    "Mira hacia atrás desde aquí. Puedes ver todo el camino brillando detrás de nosotros en la oscuridad.",
                    "Fue un camino difícil de construir. Levanté estas piedras en noches en las que el sueño era lo único que debería haber deseado.",
                    "Pero necesitaba que lo vieras al menos una vez: intacto, real y completamente nuestro.",
                    "Depare lo que depare el futuro, Pequeña Dama... esta parte siempre seguirá siendo verdad."
                ]
            }
        ],

        closingLines: [
            "Pia... cada portal, cada jardín y cada estrella temblorosa en este mundo era solo mi forma silenciosa de decir tu nombre.",
            "Cuatro meses y trece mil kilómetros... Miré el mapa una vez solo para ver la distancia, y por primera vez en mi vida, un océano inmenso no me aterrorizó.",
            "No fingiré que el camino fue fácil. El agotamiento, el eterno cálculo de las diferencias de horario y las batallas silenciosas que nadie más podía ver... y, aun así, nunca dejé de intentar hacer tus días un poco más brillantes.",
            "Y de algún modo, a pesar de la división física, te volviste más cercana a mí que mi propia sombra. Es como si mi alma hubiera aprendido la cadencia de tu voz antes de que mis oídos pudieran siquiera escucharla.",
            "Sé que tú también lo has sentido. La extraña y silenciosa magia de buscar la misma canción, pronunciar el mismo pensamiento espontáneo, compartir el mismísimo silencio desde lados opuestos de la Tierra.",
            "Un amor como el nuestro no le pide permiso a los mapas, ni a los relojes, ni al peso de un día difícil. Se abre paso a través de la oscuridad. Llega a pesar de todo.",
            "Cuando llegue el día en que finalmente pueda casarme contigo, no creo que esté comenzando una nueva vida.",
            "Simplemente estaré regresando a la que mi corazón ha estado intentando recordar desde el principio de los tiempos.",
            "Te amo con cada fibra de mi ser, mi Pequeña Dama. Te daría cada uno de los amaneceres que me quedan en esta vida, y aun así despertaría deseando tener más que ofrecerte."
        ],

        ending: {
            title: "Feliz 4.° Mesversario, Pia",
            message: "Brindo por que la distancia se rinda, las estrellas sean testigos y nosotros dos nos convirtamos en nuestro hogar.",
            signature: "Con todo mi amor, siempre, y por siempre tuyo."
        },

        restartLabel: "revivir el viaje"
    }
};
let lang = "en";
let sceneIndex = 0;
let lineIndex = 0;
let closingIndex = 0;

// ==============================
// AMBIENT MUSIC
// ==============================
//
// HOW TO USE YOUR OWN SONG:
// 1. Put your audio file in assets/audio/ (e.g. assets/audio/song.mp3)
// 2. Set CUSTOM_TRACK_URL below to that path, in quotes:
//        const CUSTOM_TRACK_URL = "assets/audio/song.mp3";
// 3. Save. That's it — your song will loop softly instead of the
//    generated music. Leave it as null to keep the generated music.
//
// The music button and the "relive the journey" restart both keep
// working the same either way.

const CUSTOM_TRACK_URL = "assets/audio/song.mp3";
const CUSTOM_TRACK_VOLUME = 0.7;

let customAudioElement;

let audioContext;
let masterGain;
let musicPlaying = false;
let musicReady = false;
let ambientElement;
let fallbackFadeTimer;
let chordTimer;
let beatTimer;
let shootingStarTimer;
let hatNoiseBuffer;
let fireflyFrame;
let finaleLifeTimer;
let finaleLifeStartTimer;
let cursorTrailActive = false;
let lastPointerX = window.innerWidth / 2;
let lastPointerY = window.innerHeight / 2;

const lofiProgression = [
    [174.61, 220.00, 261.63, 329.63],
    [130.81, 164.81, 196.00, 246.94],
    [146.83, 174.61, 220.00, 261.63],
    [196.00, 246.94, 293.66, 369.99]
];

const sceneClasses = [
    "scene-0",
    "scene-1",
    "scene-2",
    "scene-3",
    "scene-4",
    "scene-5",
    "scene-6",
    "scene-7",
    "scene-8",
    "scene-9",
    "scene-10",
    "scene-11"
];

const transitionClasses = [
    "transition-sky",
    "transition-gate",
    "transition-petals",
    "transition-water",
    "transition-bridge",
    "transition-castle",
    "transition-library",
    "transition-station",
    "transition-starbridge",
    "transition-forest",
    "transition-final",
    "transition-horizon"
];

const secretLines = {
    en: "One day this will not be a screen between us. It will be your hand, my hand, and the quiet proof that every mile was worth surviving.",
    es: "Un d\u00eda esto ya no ser\u00e1 una pantalla entre nosotros. Ser\u00e1 tu mano, mi mano, y la prueba silenciosa de que cada kil\u00f3metro vali\u00f3 la pena."
};

function setMusicButton() {
    musicToggle.textContent = musicPlaying ? "Music On" : "Music Off";
    musicToggle.classList.toggle("playing", musicPlaying);
}

function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

function setSceneAtmosphere(index) {
    document.body.classList.remove(...sceneClasses);
    document.body.classList.add(sceneClasses[index] || sceneClasses[0]);
    sceneAtmosphere.replaceChildren();

    const ornamentCounts = [8, 0, 14, 6, 10, 16, 8, 10, 14, 12, 18, 16];
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < ornamentCounts[index]; i++) {
        const orb = document.createElement("span");

        orb.className = "scene-orb";
        orb.style.setProperty("--orb-left", randomBetween(8, 92) + "%");
        orb.style.setProperty("--orb-top", randomBetween(16, 86) + "%");
        orb.style.setProperty("--orb-size", randomBetween(3, (index === 10 || index === 11) ? 8 : 6) + "px");
        orb.style.setProperty("--orb-drift", randomBetween(-34, 34) + "px");
        orb.style.setProperty("--orb-duration", randomBetween(4.8, 9.5) + "s");
        orb.style.setProperty("--orb-delay", randomBetween(-5, 0) + "s");

        fragment.appendChild(orb);
    }

    if (index === 5 || index === 8 || index === 10 || index === 11) {
        for (let i = 0; i < 12; i++) {
            const spark = document.createElement("span");

            spark.className = "castle-spark";
            spark.style.left = randomBetween(34, 72) + "%";
            spark.style.top = randomBetween(18, 64) + "%";
            spark.style.setProperty("--spark-delay", randomBetween(-4, 0) + "s");

            fragment.appendChild(spark);
        }
    }

    sceneAtmosphere.appendChild(fragment);
}

function createButtonBurst(target) {
    const rect = target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const fragment = document.createDocumentFragment();
    const colors = ["#fff8e8", "#ffc6d5", "#ffd991", "#cfefff"];

    for (let i = 0; i < 18; i++) {
        const spark = document.createElement("span");
        const angle = (TWO_PI / 18) * i + randomBetween(-.16, .16);
        const distance = randomBetween(48, 118);

        spark.className = i % 4 === 0 ? "burst-petal" : "burst-spark";
        spark.style.setProperty("--burst-x", x + "px");
        spark.style.setProperty("--burst-y", y + "px");
        spark.style.setProperty("--burst-dx", Math.cos(angle) * distance + "px");
        spark.style.setProperty("--burst-dy", Math.sin(angle) * distance + "px");
        spark.style.setProperty("--burst-size", randomBetween(3, 7) + "px");
        spark.style.setProperty("--burst-color", colors[Math.floor(Math.random() * colors.length)]);
        spark.style.setProperty("--burst-rotate", randomBetween(-80, 80) + "deg");

        spark.addEventListener("animationend", () => spark.remove(), { once: true });
        fragment.appendChild(spark);
    }

    burstLayer.appendChild(fragment);
}

function createFinaleLife() {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 3; i++) {
        const piece = document.createElement("span");

        piece.className = i % 2 === 0 ? "finale-petal" : "finale-star";
        piece.style.setProperty("--finale-left", randomBetween(8, 92) + "%");
        piece.style.setProperty("--finale-drift", randomBetween(-90, 90) + "px");
        piece.style.setProperty("--finale-duration", randomBetween(12, 20) + "s");
        piece.style.animationDelay = randomBetween(.6, 2.4) + "s";
        piece.addEventListener("animationend", () => piece.remove(), { once: true });

        fragment.appendChild(piece);
    }

    burstLayer.appendChild(fragment);
}

function startFinaleLife() {
    window.clearInterval(finaleLifeTimer);
    window.clearTimeout(finaleLifeStartTimer);
    finaleLifeStartTimer = window.setTimeout(createFinaleLife, 900);
    finaleLifeTimer = window.setInterval(createFinaleLife, 5200);
}

function stopFinaleLife() {
    window.clearInterval(finaleLifeTimer);
    window.clearTimeout(finaleLifeStartTimer);
    finaleLifeTimer = null;
    finaleLifeStartTimer = null;

    burstLayer.querySelectorAll(".finale-petal, .finale-star").forEach((item) => {
        item.remove();
    });
}

function writeString(view, offset, text) {
    for (let i = 0; i < text.length; i++) {
        view.setUint8(offset + i, text.charCodeAt(i));
    }
}

function createFallbackAmbientTrack() {
    if (ambientElement) {
        return ambientElement;
    }

    if (typeof Audio === "undefined") {
        return null;
    }

    const sampleRate = 22050;
    const duration = 20;
    const totalSamples = sampleRate * duration;
    const samples = new Int16Array(totalSamples);
    const bpm = 64;
    const beatLength = 60 / bpm;
    const barLength = beatLength * 4;

    for (let i = 0; i < totalSamples; i++) {
        const t = i / sampleRate;
        const beat = (t % beatLength) / beatLength;
        const beatStep = Math.floor(t / beatLength) % 4;
        const bar = Math.floor(t / barLength) % lofiProgression.length;
        const chord = lofiProgression[bar];
        const breath = .46 + .34 * Math.sin((TWO_PI * t) / duration);
        const wobble = 1 + Math.sin(TWO_PI * t * .14) * .0012;
        let sample = 0;

        for (let n = 0; n < chord.length; n++) {
            const freq = chord[n] * wobble;
            const voice = Math.sin(TWO_PI * freq * t) + Math.sin(TWO_PI * (freq * 2.003) * t) * .12;
            sample += voice * (.028 / (n + 1)) * breath;
        }

        const bass = chord[0] / 2;
        sample += Math.sin(TWO_PI * bass * t) * .026 * breath;

        const kickHit = beat < .16 && (beatStep === 0 || beatStep === 2);
        if (kickHit) {
            sample += Math.sin(TWO_PI * (52 - beat * 22) * t) * .08 * Math.exp(-beat * 19);
        }

        const brushHit = beat < .1 && beatStep === 1;
        if (brushHit) {
            sample += (Math.random() * 2 - 1) * .026 * Math.exp(-beat * 28);
        }

        const hatHit = beat < .045 || (beat > .54 && beat < .58);
        if (hatHit) {
            sample += (Math.random() * 2 - 1) * .009 * Math.exp(-beat * 42);
        }

        sample += (Math.random() * 2 - 1) * .0022;
        sample += Math.random() > .9994 ? (Math.random() * 2 - 1) * .04 : 0;
        samples[i] = Math.max(-1, Math.min(1, sample)) * 32767;
    }

    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);

    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(view, 36, "data");
    view.setUint32(40, samples.length * 2, true);

    for (let i = 0; i < samples.length; i++) {
        view.setInt16(44 + i * 2, samples[i], true);
    }

    ambientElement = new Audio(URL.createObjectURL(new Blob([buffer], { type: "audio/wav" })));
    ambientElement.id = "ambientMusic";
    ambientElement.setAttribute("aria-hidden", "true");
    ambientElement.loop = true;
    ambientElement.volume = 0;
    document.body.appendChild(ambientElement);

    return ambientElement;
}

function fadeFallbackAudio(targetVolume) {
    if (!ambientElement) {
        return;
    }

    window.clearInterval(fallbackFadeTimer);

    const startVolume = ambientElement.volume;
    const startedAt = Date.now();
    const duration = 1200;

    fallbackFadeTimer = window.setInterval(() => {
        const progress = Math.min(1, (Date.now() - startedAt) / duration);
        ambientElement.volume = startVolume + (targetVolume - startVolume) * progress;

        if (progress >= 1) {
            window.clearInterval(fallbackFadeTimer);

            if (targetVolume === 0) {
                ambientElement.pause();
            }
        }
    }, 50);
}

async function startFallbackAmbientMusic() {
    const fallback = createFallbackAmbientTrack();

    if (!fallback) {
        musicPlaying = false;
        setMusicButton();
        return;
    }

    musicPlaying = true;
    setMusicButton();

    try {
        await fallback.play();
        fadeFallbackAudio(.42);
    } catch (error) {
        musicPlaying = true;
        setMusicButton();
    }
}

function createPad(freq, gainValue, detune) {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();

    oscillator.type = "sine";
    oscillator.frequency.value = freq;
    oscillator.detune.value = detune;

    filter.type = "lowpass";
    filter.frequency.value = 430;
    filter.Q.value = .9;

    gain.gain.value = gainValue;

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    oscillator.start();
}

function createVinylAir() {
    const bufferSize = audioContext.sampleRate * 2;
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * .08;
    }

    const source = audioContext.createBufferSource();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();

    source.buffer = buffer;
    source.loop = true;
    filter.type = "bandpass";
    filter.frequency.value = 920;
    filter.Q.value = .3;
    gain.gain.value = .012;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    source.start();
}

function playLofiChord() {
    if (!musicPlaying || !audioContext) {
        return;
    }

    const now = audioContext.currentTime;
    const chord = lofiProgression[Math.floor(Math.random() * lofiProgression.length)];

    chord.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();

        oscillator.type = "sine";
        oscillator.frequency.value = freq * 1.5;
        oscillator.detune.value = Math.random() * 5 - 2.5;

        filter.type = "lowpass";
        filter.frequency.value = 560;
        filter.Q.value = .9;

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(.024 / (index + 1), now + .32);
        gain.gain.exponentialRampToValueAtTime(.001, now + 5.8);

        oscillator.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        oscillator.start(now);
        oscillator.stop(now + 6);
    });

    chordTimer = window.setTimeout(playLofiChord, 7800 + Math.random() * 2400);
}

function getHatNoiseBuffer() {
    if (hatNoiseBuffer) {
        return hatNoiseBuffer;
    }

    hatNoiseBuffer = audioContext.createBuffer(1, Math.floor(audioContext.sampleRate * .08), audioContext.sampleRate);
    const data = hatNoiseBuffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }

    return hatNoiseBuffer;
}

function playLofiBeat() {
    if (!musicPlaying || !audioContext) {
        return;
    }

    const now = audioContext.currentTime;
    const kick = audioContext.createOscillator();
    const kickGain = audioContext.createGain();

    kick.type = "sine";
    kick.frequency.setValueAtTime(58, now);
    kick.frequency.exponentialRampToValueAtTime(42, now + .24);
    kickGain.gain.setValueAtTime(0, now);
    kickGain.gain.linearRampToValueAtTime(.052, now + .025);
    kickGain.gain.exponentialRampToValueAtTime(.001, now + .62);
    kick.connect(kickGain);
    kickGain.connect(masterGain);
    kick.start(now);
    kick.stop(now + .68);

    const hat = audioContext.createBufferSource();
    const hatGain = audioContext.createGain();
    const hatFilter = audioContext.createBiquadFilter();

    hat.buffer = getHatNoiseBuffer();
    hatFilter.type = "highpass";
    hatFilter.frequency.value = 2600;
    hatGain.gain.value = .009;
    hat.connect(hatFilter);
    hatFilter.connect(hatGain);
    hatGain.connect(masterGain);
    hat.start(now + .42);

    beatTimer = window.setTimeout(playLofiBeat, 1875);
}

function playSceneAccent(index) {
    if (!musicPlaying || !audioContext || !masterGain) {
        return;
    }

    const now = audioContext.currentTime;
    const accentMap = [
        [329.63, 392.00],
        [523.25, 659.25, 783.99],
        [392.00, 493.88, 659.25],
        [293.66, 392.00, 587.33],
        [329.63, 440.00, 659.25],
        [261.63, 392.00, 523.25],
        [349.23, 440.00, 523.25],
        [392.00, 493.88, 587.33],
        [440.00, 554.37, 659.25],
        [369.99, 440.00, 554.37],
        [392.00, 523.25, 783.99],
        [440.00, 587.33, 880.00]
    ];
    const notes = accentMap[index] || accentMap[0];

    notes.forEach((freq, noteIndex) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        const start = now + noteIndex * .11;

        oscillator.type = "sine";
        oscillator.frequency.value = freq;
        oscillator.detune.value = randomBetween(-3, 3);

        filter.type = "lowpass";
        filter.frequency.value = (index === 1 || index === 8 || index === 11) ? 1500 : 980;
        filter.Q.value = .8;

        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime((index === 10 || index === 11) ? .052 : .032, start + .08);
        gain.gain.exponentialRampToValueAtTime(.001, start + 2.4);

        oscillator.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        oscillator.start(start);
        oscillator.stop(start + 2.6);
    });
}

async function startCustomTrack() {
    if (!customAudioElement) {
        customAudioElement = new Audio(CUSTOM_TRACK_URL);
        customAudioElement.id = "customMusic";
        customAudioElement.loop = true;
        customAudioElement.volume = 0;
        document.body.appendChild(customAudioElement);
    }

    musicPlaying = true;
    setMusicButton();

    try {
        await customAudioElement.play();
        fadeCustomTrack(CUSTOM_TRACK_VOLUME);
    } catch (error) {
        musicPlaying = false;
        setMusicButton();
    }
}

function fadeCustomTrack(targetVolume) {
    if (!customAudioElement) {
        return;
    }

    window.clearInterval(fallbackFadeTimer);

    const startVolume = customAudioElement.volume;
    const startedAt = Date.now();
    const duration = 1200;

    fallbackFadeTimer = window.setInterval(() => {
        const progress = Math.min(1, (Date.now() - startedAt) / duration);
        customAudioElement.volume = startVolume + (targetVolume - startVolume) * progress;

        if (progress >= 1) {
            window.clearInterval(fallbackFadeTimer);

            if (targetVolume === 0) {
                customAudioElement.pause();
            }
        }
    }, 50);
}

async function startAmbientMusic() {
    if (CUSTOM_TRACK_URL) {
        await startCustomTrack();
        return;
    }

    const AudioConstructor = window.AudioContext || window.webkitAudioContext;

    if (!AudioConstructor) {
        await startFallbackAmbientMusic();
        return;
    }

    try {
        if (!musicReady) {
            audioContext = new AudioConstructor();
            masterGain = audioContext.createGain();
            masterGain.gain.value = 0;
            masterGain.connect(audioContext.destination);

            createPad(174.61, .027, -5);
            createPad(220.00, .022, 4);
            createPad(261.63, .018, -2);
            createPad(329.63, .013, 3);
            createVinylAir();

            musicReady = true;
        }

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        musicPlaying = true;
        masterGain.gain.cancelScheduledValues(audioContext.currentTime);
        masterGain.gain.linearRampToValueAtTime(.32, audioContext.currentTime + 2.6);
        setMusicButton();
        window.clearTimeout(chordTimer);
        window.clearTimeout(beatTimer);
        chordTimer = window.setTimeout(playLofiChord, 1200);
        beatTimer = window.setTimeout(playLofiBeat, 1400);
    } catch (error) {
        audioContext = null;
        musicReady = false;
        await startFallbackAmbientMusic();
    }
}

function stopAmbientMusic() {
    if (CUSTOM_TRACK_URL) {
        musicPlaying = false;
        fadeCustomTrack(0);
        setMusicButton();
        return;
    }

    if (ambientElement && !audioContext) {
        musicPlaying = false;
        fadeFallbackAudio(0);
        setMusicButton();
        return;
    }

    if (!audioContext || !masterGain) {
        return;
    }

    musicPlaying = false;
    masterGain.gain.cancelScheduledValues(audioContext.currentTime);
    masterGain.gain.linearRampToValueAtTime(0, audioContext.currentTime + 1.2);
    window.clearTimeout(chordTimer);
    window.clearTimeout(beatTimer);
    setMusicButton();
}

musicToggle.addEventListener("click", () => {
    if (musicPlaying) {
        stopAmbientMusic();
    } else {
        startAmbientMusic();
    }
});

// ==============================
// PACING
// ==============================

function readDuration(text) {
    const words = text.trim().split(/\s+/).length;
    return Math.min(12500, Math.max(5200, 2100 + words * 430));
}

// ==============================
// TYPEWRITER — card grows naturally as words appear
// ==============================

const TYPE_SPEED = 30;
let typeTimer = null;

function typeInto(text, onDone) {
    window.clearTimeout(typeTimer);

    line.textContent = "";
    line.classList.add("typing");

    let i = 0;

    function step() {
        if (i < text.length) {
            line.textContent += text.charAt(i);
            i++;
            typeTimer = window.setTimeout(step, TYPE_SPEED);
        } else {
            line.classList.remove("typing");

            if (onDone) {
                onDone();
            }
        }
    }

    step();
}

function typeDuration(text) {
    return text.length * TYPE_SPEED;
}

function sizeEndingCard(title, message, signature) {
    const len = (title + message + signature).trim().length;

    const minLen = 70;
    const maxLen = 320;
    const minWidth = 560;
    const maxWidth = 920;

    const t = Math.min(1, Math.max(0, (len - minLen) / (maxLen - minLen)));
    const targetWidth = minWidth + (maxWidth - minWidth) * t;

    const cap = Math.min(targetWidth, window.innerWidth * 0.88);

    endingCard.style.width = Math.round(cap) + "px";
}

// ==============================
// SKY AND PETALS
// ==============================

function createShootingStar() {
    const star = document.createElement("div");

    const angle = randomBetween(14, 42);
    const distance = randomBetween(650, 1500);
    const duration = randomBetween(1.1, 2.6);
    const rad = (angle * Math.PI) / 180;

    star.className = "shooting-star";
    star.style.top = Math.random() * 45 + "%";
    star.style.left = randomBetween(-320, -160) + "px";
    star.style.setProperty("--shoot-angle", angle + "deg");
    star.style.setProperty("--shoot-length", randomBetween(140, 250) + "px");
    star.style.setProperty("--shoot-duration", duration + "s");
    star.style.setProperty("--shoot-dx", Math.cos(rad) * distance + "px");
    star.style.setProperty("--shoot-dy", Math.sin(rad) * distance + "px");

    starsContainer.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, duration * 1000 + 300);
}

function scheduleShootingStar() {
    window.clearTimeout(shootingStarTimer);

    if (document.hidden) {
        shootingStarTimer = null;
        return;
    }

    shootingStarTimer = window.setTimeout(() => {
        shootingStarTimer = null;
        createShootingStar();
        scheduleShootingStar();
    }, 5000 + Math.random() * 4000);
}

function createStars() {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 290; i++) {
        const star = document.createElement("div");

        star.classList.add("star");

        if (Math.random() > 0.9) {
            star.classList.add("large");
        }

        if (Math.random() > 0.78) {
            star.classList.add("blush");
        }

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDuration = (2 + Math.random() * 5) + "s";
        star.style.animationDelay = (Math.random() * 5) + "s";

        fragment.appendChild(star);
    }

    starsContainer.appendChild(fragment);
}

function createPetals() {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 14; i++) {
        const petal = document.createElement("div");

        petal.className = "petal";
        petal.style.left = Math.random() * 100 + "%";
        petal.style.setProperty("--petal-drift", (Math.random() * 220 - 110) + "px");
        petal.style.animationDuration = (34 + Math.random() * 26) + "s";
        petal.style.animationDelay = (Math.random() * 40) + "s";

        fragment.appendChild(petal);
    }

    petalContainer.appendChild(fragment);
}

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        window.clearTimeout(shootingStarTimer);
        shootingStarTimer = null;
    } else if (!shootingStarTimer) {
        scheduleShootingStar();
    }
});

// ==============================
// DIALOGUE PLAYBACK
// ==============================

function playLine() {
    const scene = content[lang].scenes[sceneIndex];
    const isFinalScene = sceneIndex === content[lang].scenes.length - 1;

    if (lineIndex >= scene.lines.length) {
        if (isFinalScene) {
            setTimeout(() => {
                line.classList.remove("show");
                setTimeout(playClosingLine, 1800);
            }, 2000);
        } else {
            setTimeout(() => {
                button.textContent = scene.buttonText;
                button.classList.add("show");
            }, 600);
        }

        return;
    }

    line.classList.remove("show");

    setTimeout(() => {
        const text = scene.lines[lineIndex];

        line.classList.add("show");
        typeInto(text);
        lineIndex++;

        setTimeout(playLine, typeDuration(text) + readDuration(text));
    }, 1200);
}

function startClimaxMoment() {
    line.classList.add("climax");
    document.getElementById("heartbeat").classList.add("intense");

    createButtonBurst(line);
    startFinaleLife();

    playSceneAccent(11);
    window.setTimeout(() => playSceneAccent(11), 860);
}

function stopClimaxMoment() {
    line.classList.remove("climax");
    document.getElementById("heartbeat").classList.remove("intense");

    stopFinaleLife();
}

function playClosingLine() {
    const lines = content[lang].closingLines;

    if (closingIndex >= lines.length) {
        setTimeout(showEndingCard, 700);
        return;
    }

    const isClimax = closingIndex === lines.length - 1;

    line.classList.remove("show");

    setTimeout(() => {
        const text = lines[closingIndex];

        line.classList.add("show");
        closingIndex++;

        typeInto(text, () => {
            if (isClimax) {
                startClimaxMoment();
            }
        });

        setTimeout(() => {
            if (isClimax) {
                stopClimaxMoment();
            }

            playClosingLine();
        }, typeDuration(text) + readDuration(text) + (isClimax ? 1900 : 900));
    }, 1200);
}

function showEndingCard() {
    line.classList.remove("show");

    const e = content[lang].ending;

    endingTitle.textContent = e.title;
    endingMessage.textContent = e.message;
    endingSecret.textContent = secretLines[lang];
    endingSecret.classList.remove("show");
    endingSignature.textContent = e.signature;
    restartBtn.textContent = content[lang].restartLabel;

    sizeEndingCard(e.title, e.message, e.signature);

    setTimeout(() => {
        ending.classList.add("show");
        startFinaleLife();
        playSceneAccent(11);
    }, 500);
}

function revealEndingSecret() {
    endingSecret.classList.add("show");
    createButtonBurst(endingHeart);
    playSceneAccent(11);
}

endingHeart.addEventListener("click", revealEndingSecret);
endingHeart.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        revealEndingSecret();
    }
});

restartBtn.addEventListener("click", () => {
    ending.classList.remove("show");
    endingSecret.classList.remove("show");
    stopFinaleLife();
    closingIndex = 0;

    setTimeout(() => {
        goToScene(0);
    }, 1500);
});

// ==============================
// SCENE TRANSITION
// ==============================

let activeLayer = "A";

function getLayers() {
    return activeLayer === "A"
        ? { current: background, next: backgroundB }
        : { current: backgroundB, next: background };
}

function goToScene(index) {
    stopFinaleLife();
    line.classList.remove("show");
    button.classList.remove("show");

    const { current, next } = getLayers();

    next.style.backgroundImage = `url('${sceneImages[index]}')`;
    next.style.transform = "scale(1.10)";
    next.style.filter = "brightness(1.04) saturate(1.03)";

    flash.classList.remove(...transitionClasses);
    flash.classList.add(transitionClasses[index] || transitionClasses[0]);
    flash.classList.add("active");

    playSceneAccent(index);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            next.classList.add("active");
            current.classList.remove("active");
        });
    });

    setTimeout(() => {
        next.style.transform = "scale(1.08)";
        next.style.filter = "brightness(1) saturate(1.08)";
    }, 200);

    setTimeout(() => {
        sceneIndex = index;
        activeLayer = activeLayer === "A" ? "B" : "A";
        setSceneAtmosphere(sceneIndex);
    }, 900);

    setTimeout(() => {
        flash.classList.remove("active");
    }, 1900);

    setTimeout(() => {
        flash.classList.remove(...transitionClasses);
    }, 2600);

    setTimeout(() => {
        lineIndex = 0;
        playLine();
    }, 2900);
}

button.addEventListener("click", () => {
    createButtonBurst(button);
    goToScene(sceneIndex + 1);
});

// ==============================
// FIREFLIES
// ==============================

const fireflyContainer = document.getElementById("fireflies");
const fireflies = [];
const fireflyFragment = document.createDocumentFragment();

for (let i = 0; i < 14; i++) {
    const fly = document.createElement("div");

    fly.className = "firefly";
    fly.dataset.x = String(window.innerWidth / 2);
    fly.dataset.y = String(window.innerHeight / 2);
    fly.style.transform = `translate3d(${window.innerWidth / 2}px, ${window.innerHeight / 2}px, 0) translate(-50%,-50%) scale(${.7 + i * .018})`;

    fireflyFragment.appendChild(fly);
    fireflies.push(fly);
}

fireflyContainer.appendChild(fireflyFragment);

function moveFireflies() {
    if (!cursorTrailActive) {
        fireflyFrame = null;
        return;
    }

    fireflies.forEach((fly, index) => {
        const currentX = Number(fly.dataset.x);
        const currentY = Number(fly.dataset.y);
        const angle = index * .78 + Date.now() * .0012;
        const radius = 10 + index * 2.25;
        const targetX = lastPointerX + Math.cos(angle) * radius;
        const targetY = lastPointerY + Math.sin(angle) * radius;
        const ease = .14 - Math.min(index, 10) * .006;
        const nextX = currentX + (targetX - currentX) * ease;
        const nextY = currentY + (targetY - currentY) * ease;
        const scale = .62 + (fireflies.length - index) * .018;

        fly.dataset.x = String(nextX);
        fly.dataset.y = String(nextY);
        fly.style.opacity = String(Math.max(.26, .86 - index * .038));
        fly.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) translate(-50%,-50%) scale(${scale})`;
    });

    fireflyFrame = requestAnimationFrame(moveFireflies);
}

function updatePointerPosition(x, y) {
    lastPointerX = x;
    lastPointerY = y;
    cursorTrailActive = true;

    if (!fireflyFrame) {
        fireflyFrame = requestAnimationFrame(moveFireflies);
    }
}

document.addEventListener("pointermove", (e) => {
    updatePointerPosition(e.clientX, e.clientY);
}, { passive: true });

document.addEventListener("pointerleave", () => {
    cursorTrailActive = false;
}, { passive: true });

document.addEventListener("mousemove", (e) => {
    updatePointerPosition(e.clientX, e.clientY);
}, { passive: true });

// ==============================
// PARTICLES
// ==============================

const particleContainer = document.getElementById("particles");
const particleFragment = document.createDocumentFragment();

for (let i = 0; i < 130; i++) {
    const p = document.createElement("div");

    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = (15 + Math.random() * 15) + "s";
    p.style.animationDelay = Math.random() * 20 + "s";

    particleFragment.appendChild(p);
}

particleContainer.appendChild(particleFragment);

// ==============================
// LANGUAGE CHOICE
// ==============================

function beginStory(chosenLang) {
    lang = chosenLang;
    languageSelect.classList.remove("show");
    musicToggle.classList.add("show");
    startAmbientMusic();

    sceneIndex = 0;
    lineIndex = 0;

    setTimeout(playLine, 1500);
}

langEnBtn.addEventListener("click", () => beginStory("en"));
langEsBtn.addEventListener("click", () => beginStory("es"));

// ==============================
// START
// ==============================

background.style.backgroundImage = `url('${sceneImages[0]}')`;
background.classList.add("active");

setSceneAtmosphere(0);
preloadSceneImages();
createStars();
createPetals();
scheduleShootingStar();
setMusicButton();

setTimeout(() => {
    wake.classList.add("hidden");
}, 1000);

setTimeout(() => {
    languageSelect.classList.add("show");
}, 5200);
