/* =========================================================
   CONFIGURACIÓN: editá únicamente estos valores para personalizar
   ========================================================= */
const CONFIG = {
  nombre: "Agustina",
  fecha: "2027-04-17",              // AAAA-MM-DD
  hora: "21:00",
  salon: "Salon Keops",
  direccion: "Av. Bernardo Ader 4048, Villa Adelina, Buenos Aires",
  mapsQuery: "Av. Bernardo Ader 4048, Villa Adelina, Buenos Aires",
  dressCode: "Elegante Sport",
  coloresRecomendados: [
    { hex: "#000000", nombre: "Negro" },
    { hex: "#78288C", nombre: "Violeta" },
    { hex: "#FF007F", nombre: "Rosa" },
    { hex: "#008F39", nombre: "Verde" },
    { hex: "#895129", nombre: "Marron" },
    { hex: "#FFFFFF", nombre: "Blanco" }
  ],
  colorExclusivo: "#000080",
  whatsapp: "5491125732900",        // Argentina: 549 + característica + número, sin + ni espacios
  mensajeWhatsApp: "¡Hola! Confirmo mi asistencia a los 15 años de Agus. ¡Muchas gracias por la invitación! ❤️",
  fotos: [
    "images/foto1.jpg",
    "images/foto2.jpg",
    "images/foto3.jpg",
    "images/foto4.jpg",
    "images/foto5.jpg"
  ],
  portada: "images/portada.jpg",
  musica: "audio/cancion.mp3",
  autoplayCarrusel: true,
  intervaloCarrusel: 4500
};

/* No hace falta editar debajo de esta línea. */
const $ = (id) => document.getElementById(id);
const dateObj = new Date(`${CONFIG.fecha}T${CONFIG.hora || "21:00"}:00`);
const months = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const weekdays = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const pad = (n) => String(n).padStart(2,"0");
const longDate = (d) => `${d.getDate()} de ${months[d.getMonth()]} de ${d.getFullYear()}`;
const upperDate = (d) => `${weekdays[d.getDay()]} · ${pad(d.getDate())} DE ${months[d.getMonth()].toUpperCase()} · ${d.getFullYear()}`;

document.title = `Mis 15 | ${CONFIG.nombre}`;
$("heroName").textContent = CONFIG.nombre;
$("footerName").textContent = CONFIG.nombre;
$("footerYear").textContent = dateObj.getFullYear();
$("heroDate").textContent = upperDate(dateObj);
$("eventDate").textContent = longDate(dateObj);
$("eventTime").textContent = `${CONFIG.hora} hs`;
$("eventVenue").textContent = CONFIG.salon;
$("eventAddress").textContent = CONFIG.direccion;
$("coverPhoto").src = CONFIG.portada;

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery || CONFIG.direccion)}`;
$("mapsLink").href = mapUrl;

const waMessage = CONFIG.mensajeWhatsApp.replaceAll("{NOMBRE}", CONFIG.nombre);
const waNumber = CONFIG.whatsapp.replace(/\D/g, "");
$("whatsappLink").href = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;
$("whatsappLink").addEventListener("click", (event) => {
  if (!waNumber || waNumber.includes("XXXXXXXX")) {
    event.preventDefault();
    alert("Configurá el número de WhatsApp en CONFIG antes de publicar la invitación.");
  }
});

const palette = $("palette");
CONFIG.coloresRecomendados.forEach((color) => {
  const item = document.createElement("div");
  item.className = "palette-item";
  const swatch = document.createElement("div");
  swatch.className = "swatch";
  swatch.style.background = color.hex;
  const name = document.createElement("span");
  name.textContent = color.nombre || color.hex;
  item.append(swatch, name);
  palette.append(item);
});

/* =========================================
   POPUP DE DRESS CODE
========================================= */

$("modalDressCode").textContent = CONFIG.dressCode;

const dressModal = $("dressModal");
const openDressModal = $("openDressModal");
const closeDressModal = $("closeDressModal");
const closeDressOverlay = $("closeDressOverlay");

function openDress() {
    dressModal.classList.add("is-open");
    dressModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeDressModal.focus();
}

function closeDress() {
    dressModal.classList.remove("is-open");
    dressModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openDressModal.focus();
}

openDressModal.addEventListener("click", openDress);
closeDressModal.addEventListener("click", closeDress);
closeDressOverlay.addEventListener("click", closeDress);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dressModal.classList.contains("is-open")) {
        closeDress();
    }
});

$("reservedSwatch").style.background = CONFIG.colorExclusivo;

/* Galería: admite fotos que todavía no fueron cargadas sin romper el diseño. */
const track = $("galleryTrack");
const dots = $("galleryDots");
let currentSlide = 0;
let carouselTimer = null;
const slides = CONFIG.fotos.map((src, index) => {
  const slide = document.createElement("div");
  slide.className = "gallery-slide";
  const frame = document.createElement("div");
  frame.className = "gallery-photo";
  const img = document.createElement("img");
  img.src = src;
  img.alt = `Fotografía ${index + 1} de ${CONFIG.nombre}`;
  img.loading = index === 0 ? "eager" : "lazy";
  img.onerror = () => {
    img.remove();
    const fallback = document.createElement("div");
    fallback.className = "gallery-fallback";
    fallback.textContent = `Fotografía ${index + 1}`;
    frame.append(fallback);
  };
  frame.append(img);
  slide.append(frame);
  track.append(slide);
  const dot = document.createElement("button");
  dot.className = "gallery-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Ver fotografía ${index + 1}`);
  dot.addEventListener("click", () => goTo(index));
  dots.append(dot);
  return slide;
});
function goTo(index) {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  [...dots.children].forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}
$("prevPhoto").addEventListener("click", () => goTo(currentSlide - 1));
$("nextPhoto").addEventListener("click", () => goTo(currentSlide + 1));
goTo(0);
function stopCarousel(){ if(carouselTimer) clearInterval(carouselTimer); carouselTimer = null; }
function startCarousel(){
  stopCarousel();
  if(CONFIG.autoplayCarrusel && slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    carouselTimer = setInterval(() => goTo(currentSlide + 1), CONFIG.intervaloCarrusel);
}
startCarousel();
$("galleryViewport").addEventListener("mouseenter", stopCarousel);
$("galleryViewport").addEventListener("mouseleave", startCarousel);
$("galleryViewport").addEventListener("touchstart", stopCarousel, {passive:true});
$("galleryViewport").addEventListener("touchend", startCarousel, {passive:true});
let touchStartX = 0;
$("galleryViewport").addEventListener("touchstart", e => touchStartX = e.changedTouches[0].screenX, {passive:true});
$("galleryViewport").addEventListener("touchend", e => {
  const delta = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) goTo(currentSlide + (delta < 0 ? 1 : -1));
}, {passive:true});

/* Cuenta regresiva */
function updateCountdown() {
  let diff = dateObj.getTime() - Date.now();
  if (diff <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "00");
    return;
  }
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  $("days").textContent = String(days).padStart(3,"0");
  $("hours").textContent = pad(hours);
  $("minutes").textContent = pad(minutes);
  $("seconds").textContent = pad(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* Música: comienza únicamente cuando el invitado toca el control. */

/* =========================================
   BIENVENIDA + INICIO DE MÚSICA
========================================= */

const audio = $("backgroundMusic");
audio.src = CONFIG.musica;

const welcomeScreen = $("welcomeScreen");
const enterButton = $("enterInvitation");
const musicToggle = $("musicToggle");
const musicLabel = $("musicLabel");

document.body.classList.add("welcome-active");

enterButton.addEventListener("click", () => {

    // Iniciar música al tocar ingresar
    audio.play().then(() => {
        musicLabel.textContent = "Pausar";
        musicToggle.setAttribute("aria-label", "Pausar música");
    }).catch((error) => {
        console.warn("No se pudo iniciar la música:", error);
    });

    // Ocultar pantalla de bienvenida
    welcomeScreen.classList.add("is-hidden");

    document.body.classList.remove("welcome-active");

});

// Control para pausar y reanudar música
musicToggle.addEventListener("click", async () => {
    try {
        if (audio.paused) {
            await audio.play();
            musicLabel.textContent = "Pausar";
            musicToggle.setAttribute("aria-label", "Pausar música");
        } else {
            audio.pause();
            musicLabel.textContent = "CANCIÓN";
            musicToggle.setAttribute("aria-label", "Reproducir música");
        }
    } catch (error) {
        console.warn("No se pudo reproducir el audio:", error);
    }
});

/* Aparición al hacer scroll */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* Cielo estrellado liviano */
const stars = $("stars");
for (let i = 0; i < 65; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  star.style.animationDuration = `${3 + Math.random() * 4}s`;
  stars.append(star);
}


/* =========================================
   TRIVIA AGUSTINA - MOTOR DEL JUEGO
========================================= */

// CONFIGURACIÓN SUPABASE
const TRIVIA_SUPABASE_URL = "https://bzgzjnqajbgsejfycowy.supabase.co";
const TRIVIA_SUPABASE_KEY = "sb_publishable_TqwVTzXtei0u-2eD0fGCrA_ODWWUG5I";

const triviaDB = window.supabase.createClient(
    TRIVIA_SUPABASE_URL,
    TRIVIA_SUPABASE_KEY
);

// PREGUNTAS
const TRIVIA_QUESTIONS = [
    {
        question: "¿Cuál es su comida favorita?",
        answers: [
            "Pizza",
            "Milanesas",
            "Pastas",
            "Hamburguesas"
        ],
        correct: 3
    },
    {
        question: "¿Cuál es su segundo nombre?",
        answers: [
            "Maite",
            "Lucila",
            "Jesica",
            "No tiene"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es su color favorito?",
        answers: [
            "Azul",
            "Lila",
            "Verde",
            "Rojo"
        ],
        correct: 0
    },
    {
        question: "¿A qué lugar sueña viajar?",
        answers: [
            "Disney",
            "Japón",
            "Italia",
            "París"
        ],
        correct: 2
    },
    {
        question: "¿Cómo se llama su mascota?",
        answers: [
            "Mushu",
            "Shuri",
            "Pegaso",
            "Morita"
        ],
        correct: 1
    }
];

// FRASES SEGÚN PUNTAJE
const TRIVIA_PHRASES = [
    "Tan amigos no somos 😂",
    "Tenemos que juntarnos más... 👀",
    "Algo sabés, pero falta mucho 😂",
    "¡Bastante bien! 💙",
    "¡Sos de mi círculo íntimo! ✨",
    "¡NO TENGO SECRETOS PARA VOS! 👑"
];

// ELEMENTOS
const triviaStart = document.getElementById("triviaStart");
const triviaGame = document.getElementById("triviaGame");
const triviaName = document.getElementById("triviaName");
const triviaResult = document.getElementById("triviaResult");

const triviaStartButton = document.getElementById("triviaStartButton");
const triviaQuestion = document.getElementById("triviaQuestion");
const triviaOptions = document.getElementById("triviaOptions");

const triviaProgressText = document.getElementById("triviaProgressText");
const triviaProgressBar = document.getElementById("triviaProgressBar");
const triviaScore = document.getElementById("triviaScore");
const triviaFeedback = document.getElementById("triviaFeedback");

const triviaPlayerName = document.getElementById("triviaPlayerName");
const triviaSaveButton = document.getElementById("triviaSaveButton");
const triviaSaveError = document.getElementById("triviaSaveError");

const triviaFinalScore = document.getElementById("triviaFinalScore");
const triviaFinalPhrase = document.getElementById("triviaFinalPhrase");
const triviaFinalName = document.getElementById("triviaFinalName");

const triviaRankingList = document.getElementById("triviaRankingList");

// ESTADO DEL JUEGO
let triviaCurrentQuestion = 0;
let triviaPoints = 0;
let triviaAnswered = false;
let triviaFinished = false;

function showTriviaScreen(screen) {
    [triviaStart, triviaGame, triviaName, triviaResult]
        .forEach(element => element.hidden = true);

    screen.hidden = false;
}

// INICIAR
triviaStartButton.addEventListener("click", () => {
    triviaCurrentQuestion = 0;
    triviaPoints = 0;
    triviaAnswered = false;
    triviaFinished = false;

    showTriviaScreen(triviaGame);
    renderTriviaQuestion();
});

// MOSTRAR PREGUNTA
function renderTriviaQuestion() {
    const question = TRIVIA_QUESTIONS[triviaCurrentQuestion];

    triviaAnswered = false;

    triviaProgressText.textContent =
        `PREGUNTA ${triviaCurrentQuestion + 1} DE 5`;

    triviaProgressBar.style.width =
        `${((triviaCurrentQuestion + 1) / 5) * 100}%`;

    triviaScore.textContent = `${triviaPoints} PUNTOS`;

    triviaQuestion.textContent = question.question;
    triviaFeedback.textContent = "";
    triviaOptions.replaceChildren();

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "trivia-option";
        button.textContent = `${String.fromCharCode(65 + index)}) ${answer}`;

        button.addEventListener("click", () => {
            selectTriviaAnswer(index, button);
        });

        triviaOptions.appendChild(button);
    });
}

// RESPONDER
function selectTriviaAnswer(selected, selectedButton) {
    if (triviaAnswered) return;

    triviaAnswered = true;

    const question = TRIVIA_QUESTIONS[triviaCurrentQuestion];
    const buttons = triviaOptions.querySelectorAll("button");

    buttons.forEach(button => button.disabled = true);

    if (selected === question.correct) {
        triviaPoints++;
        selectedButton.classList.add("correct");
        triviaFeedback.textContent = "¡Correcto! Sumaste un punto ✨";
    } else {
        selectedButton.classList.add("incorrect");
        triviaFeedback.textContent = "¡Esa no era! Seguimos... 💙";
    }

    // Evitar confusiones: se muestra la respuesta correcta.
    if (selected !== question.correct) {
        buttons[question.correct].classList.add("correct");
    }

    triviaScore.textContent = `${triviaPoints} PUNTOS`;

    setTimeout(() => {
        triviaCurrentQuestion++;

        if (triviaCurrentQuestion < TRIVIA_QUESTIONS.length) {
            renderTriviaQuestion();
        } else {
            finishTrivia();
        }
    }, 1100);
}

// FINALIZAR PREGUNTAS
function finishTrivia() {
    triviaFinished = true;
    showTriviaScreen(triviaName);
    triviaPlayerName.focus();
}

// GUARDAR RESULTADO
triviaSaveButton.addEventListener("click", saveTriviaResult);

triviaPlayerName.addEventListener("keydown", event => {
    if (event.key === "Enter") saveTriviaResult();
});

async function saveTriviaResult() {
    if (!triviaFinished || triviaSaveButton.disabled) return;

    const name = triviaPlayerName.value.trim();

    if (!name) {
        triviaSaveError.textContent = "¡Ingresá tu nombre para continuar!";
        triviaPlayerName.focus();
        return;
    }

    triviaSaveButton.disabled = true;
    triviaSaveError.textContent = "Guardando tu resultado...";

    try {
        const { error } = await triviaDB
            .from("trivia_intentos")
            .insert({
                nombre: name,
                puntaje: triviaPoints
            });

        if (error) throw error;

        triviaFinalScore.textContent = triviaPoints;
        triviaFinalPhrase.textContent = TRIVIA_PHRASES[triviaPoints];
        triviaFinalName.textContent = `${name}, este es tu resultado.`;

        showTriviaScreen(triviaResult);

        await loadTriviaRanking();

    } catch (error) {
        console.error("Error guardando trivia:", error);
        triviaSaveError.textContent =
            "No pudimos guardar tu resultado. Revisá tu conexión e intentá nuevamente.";
        triviaSaveButton.disabled = false;
    }
}

// RANKING: CINCO MEJORES
async function loadTriviaRanking() {
    triviaRankingList.replaceChildren();

    const loading = document.createElement("p");
    loading.className = "trivia-loading";
    loading.textContent = "Actualizando ranking...";
    triviaRankingList.appendChild(loading);

    try {
        const { data, error } = await triviaDB
            .from("trivia_intentos")
            .select("nombre, puntaje, created_at")
            .order("puntaje", { ascending: false })
            .order("created_at", { ascending: true })
            .limit(5);

        if (error) throw error;

        triviaRankingList.replaceChildren();

        if (!data || data.length === 0) {
            const empty = document.createElement("p");
            empty.className = "trivia-empty";
            empty.textContent = "¡Sé el primero en participar!";
            triviaRankingList.appendChild(empty);
            return;
        }

        data.forEach((player, index) => {
            const row = document.createElement("div");
            row.className = "trivia-rank-item";

            const position = document.createElement("span");
            position.className = "trivia-rank-position";
            position.textContent = ["🥇", "🥈", "🥉", "4º", "5º"][index];

            const name = document.createElement("span");
            name.className = "trivia-rank-name";
            name.textContent = player.nombre;

            const score = document.createElement("span");
            score.className = "trivia-rank-score";
            score.textContent = `${player.puntaje}/5`;

            row.append(position, name, score);
            triviaRankingList.appendChild(row);
        });

    } catch (error) {
        console.error("Error cargando ranking:", error);
        triviaRankingList.replaceChildren();

        const message = document.createElement("p");
        message.className = "trivia-empty";
        message.textContent = "No pudimos cargar el ranking. Intentá nuevamente más tarde.";
        triviaRankingList.appendChild(message);
    }
}

// CARGAR RANKING AL ABRIR LA PÁGINA
loadTriviaRanking();



/* =========================================
   PLAYLIST COLABORATIVA - BUSCADOR + VOTOS
   Reutiliza la conexión triviaDB de Supabase.
========================================= */
(() => {
    const searchInput = document.getElementById("songSearch");
    if (!searchInput) return;

    const resultsBox = document.getElementById("songSearchResults");
    const searchStatus = document.getElementById("songSearchStatus");
    const clearSearch = document.getElementById("clearSongSearch");
    const manualToggle = document.getElementById("showManualSong");
    const manualForm = document.getElementById("manualSongForm");
    const manualTitle = document.getElementById("manualSongTitle");
    const manualArtist = document.getElementById("manualSongArtist");
    const actionMessage = document.getElementById("musicActionMessage");
    const rankingBox = document.getElementById("songRanking");

    // Identificador local del navegador. Se conserva entre visitas.
    const VOTER_STORAGE_KEY = "agustina15_music_voter_id";
    const VOTED_STORAGE_KEY = "agustina15_music_voted_songs";

    function getVoterId() {
        let id = localStorage.getItem(VOTER_STORAGE_KEY);
        if (!id) {
            id = (window.crypto && crypto.randomUUID)
                ? crypto.randomUUID()
                : `voter-${Date.now()}-${Math.random().toString(16).slice(2)}`;
            localStorage.setItem(VOTER_STORAGE_KEY, id);
        }
        return id;
    }

    const voterId = getVoterId();

    function getVotedSongs() {
        try {
            return new Set(JSON.parse(localStorage.getItem(VOTED_STORAGE_KEY) || "[]"));
        } catch {
            return new Set();
        }
    }

    let votedSongs = getVotedSongs();
    let searchTimer = null;
    let activeSearchScript = null;
    let searchRequestId = 0;
    let songsCache = [];

    function normalizeText(value) {
        return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    }

    function makeSearchKey(title, artist) {
        return `${normalizeText(title)}::${normalizeText(artist)}`;
    }

    function setActionMessage(message, isError = false) {
        actionMessage.textContent = message;
        actionMessage.classList.toggle("is-error", isError);
    }

    function createSongRow(song, index) {
        const row = document.createElement("div");
        row.className = "song-rank-item";

        const position = document.createElement("span");
        position.className = "song-rank-number";
        position.textContent = index + 1;

        let artwork;
        if (song.artwork_url) {
            artwork = document.createElement("img");
            artwork.className = "song-rank-art";
            artwork.src = song.artwork_url;
            artwork.alt = "";
            artwork.loading = "lazy";
            artwork.onerror = () => {
                const placeholder = document.createElement("div");
                placeholder.className = "song-rank-placeholder";
                placeholder.textContent = "♫";
                artwork.replaceWith(placeholder);
            };
        } else {
            artwork = document.createElement("div");
            artwork.className = "song-rank-placeholder";
            artwork.textContent = "♫";
        }

        const info = document.createElement("div");
        info.className = "song-rank-info";
        const title = document.createElement("strong");
        title.textContent = song.title;
        const artist = document.createElement("span");
        artist.textContent = song.artist || "Artista no especificado";
        info.append(title, artist);

        const count = document.createElement("span");
        count.className = "music-vote-count";
        count.textContent = `🔥 ${song.votes || 0}`;

        const voteButton = document.createElement("button");
        voteButton.type = "button";
        voteButton.className = "music-vote-button";
        const alreadyVoted = votedSongs.has(String(song.id));
        voteButton.disabled = alreadyVoted;
        if (alreadyVoted) voteButton.classList.add("is-voted");
        voteButton.textContent = alreadyVoted ? "VOTADA ✓" : "🔥 VOTAR";
        voteButton.addEventListener("click", () => voteForSong(song, voteButton));

        row.append(position, artwork, info, count, voteButton);
        return row;
    }

    async function loadSongRanking(showLoading = false) {
        if (showLoading) {
            rankingBox.replaceChildren();
            const loading = document.createElement("p");
            loading.className = "music-empty";
            loading.textContent = "Cargando canciones...";
            rankingBox.append(loading);
        }

        const { data, error } = await triviaDB
            .from("playlist_canciones")
            .select("id, titulo, artista, portada_url, votos, created_at")
            .order("votos", { ascending: false })
            .order("created_at", { ascending: true });

        if (error) {
            console.error("Error cargando playlist:", error);
            rankingBox.innerHTML = '<p class="music-empty">No pudimos cargar la playlist. Revisá la conexión e intentá nuevamente.</p>';
            return;
        }

        songsCache = (data || []).map(song => ({
            id: song.id,
            title: song.titulo,
            artist: song.artista,
            artwork_url: song.portada_url,
            votes: song.votos,
            created_at: song.created_at
        }));

        rankingBox.replaceChildren();
        if (!songsCache.length) {
            const empty = document.createElement("p");
            empty.className = "music-empty";
            empty.textContent = "Todavía no hay canciones. ¡Sé el primero en proponer una!";
            rankingBox.append(empty);
            return;
        }

        songsCache.forEach((song, index) => rankingBox.append(createSongRow(song, index)));
    }

    async function addSong(song) {
        const title = String(song.title || "").trim();
        const artist = String(song.artist || "").trim();
        if (!title || !artist) return;

        setActionMessage("Agregando canción...");
        const searchKey = makeSearchKey(title, artist);

        const { data: existing, error: findError } = await triviaDB
            .from("playlist_canciones")
            .select("id")
            .eq("clave_busqueda", searchKey)
            .maybeSingle();

        if (findError) {
            console.error(findError);
            setActionMessage("No pudimos comprobar si la canción ya está cargada.", true);
            return;
        }

        if (existing) {
            setActionMessage("¡Esa canción ya está en la playlist! Podés encontrarla abajo y votarla.");
            await loadSongRanking();
            return;
        }

        const { error } = await triviaDB.from("playlist_canciones").insert({
            titulo: title.slice(0, 120),
            artista: artist.slice(0, 100),
            portada_url: song.artwork_url || null,
            enlace: song.track_url || null,
            clave_busqueda: searchKey
        });

        if (error) {
            // El índice único también evita duplicados si dos invitados la agregan a la vez.
            if (error.code === "23505") {
                setActionMessage("¡Esa canción ya fue agregada por otra persona!");
            } else {
                console.error("Error agregando canción:", error);
                setActionMessage("No pudimos agregarla. Intentá nuevamente.", true);
            }
            await loadSongRanking();
            return;
        }

        setActionMessage(`¡${title} se agregó a la playlist!`);
        searchInput.value = "";
        searchRequestId++;
        if (activeSearchScript) {
            activeSearchScript.remove();
            activeSearchScript = null;
        }
        resultsBox.hidden = true;
        manualForm.hidden = true;
        await loadSongRanking();
    }

    async function voteForSong(song, button) {
        if (votedSongs.has(String(song.id))) return;
        button.disabled = true;
        button.textContent = "ENVIANDO...";

        const { error } = await triviaDB.from("playlist_votos").insert({
            cancion_id: song.id,
            votante_id: voterId
        });

        if (error) {
            console.error("Error registrando voto:", error);
            if (error.code === "23505") {
                votedSongs.add(String(song.id));
                localStorage.setItem(VOTED_STORAGE_KEY, JSON.stringify([...votedSongs]));
                setActionMessage("Ya habías votado esta canción desde este navegador.");
            } else {
                setActionMessage("No pudimos registrar tu voto. Revisá tu conexión e intentá otra vez.", true);
            }
        } else {
            votedSongs.add(String(song.id));
            localStorage.setItem(VOTED_STORAGE_KEY, JSON.stringify([...votedSongs]));
            setActionMessage(`¡Votaste "${song.title}"! Gracias por elegirla 🔥`);
        }

        await loadSongRanking();
    }

    function renderSearchResults(tracks) {
        resultsBox.replaceChildren();
        if (!tracks.length) {
            resultsBox.hidden = true;
            searchStatus.textContent = "No encontramos resultados. Podés proponerla manualmente.";
            return;
        }

        tracks.forEach(track => {
            const row = document.createElement("div");
            row.className = "music-search-result";

            const image = document.createElement("img");
            image.src = (track.artworkUrl100 || "").replace("100x100bb", "200x200bb");
            image.alt = "";
            image.loading = "lazy";

            const info = document.createElement("div");
            info.className = "music-result-info";
            const title = document.createElement("strong");
            title.textContent = track.trackName || "Canción sin título";
            const artist = document.createElement("span");
            artist.textContent = track.artistName || "Artista desconocido";
            info.append(title, artist);

            const addButton = document.createElement("button");
            addButton.type = "button";
            addButton.className = "music-add-button";
            addButton.textContent = "+ SUMAR";
            addButton.addEventListener("click", () => addSong({
                title: track.trackName,
                artist: track.artistName,
                artwork_url: track.artworkUrl100,
                track_url: track.trackViewUrl
            }));

            row.append(image, info, addButton);
            resultsBox.append(row);
        });

        resultsBox.hidden = false;
        searchStatus.textContent = `${tracks.length} resultados. Elegí la versión que querés escuchar.`;
    }

    function searchSongs(term) {
        // JSONP: evita bloqueos CORS cuando la invitación se abre desde file://
        // y sigue funcionando cuando está publicada en GitHub Pages.
        const requestId = ++searchRequestId;
        if (activeSearchScript) {
            activeSearchScript.remove();
            activeSearchScript = null;
        }

        searchStatus.textContent = "Buscando canciones...";
        resultsBox.hidden = true;

        const callbackName = "__agustinaPlaylistSearchCallback";
        let timeoutId;

        window[callbackName] = (result) => {
            if (requestId !== searchRequestId) return;
            clearTimeout(timeoutId);
            if (activeSearchScript) {
                activeSearchScript.remove();
                activeSearchScript = null;
            }
            delete window[callbackName];
            renderSearchResults(result && result.results ? result.results : []);
        };

        const script = document.createElement("script");
        const params = new URLSearchParams({
            term,
            entity: "song",
            limit: "15",
            country: "AR",
            callback: callbackName
        });
        script.src = `https://itunes.apple.com/search?${params.toString()}`;
        script.async = true;
        script.onerror = () => {
            if (requestId !== searchRequestId) return;
            clearTimeout(timeoutId);
            delete window[callbackName];
            script.remove();
            activeSearchScript = null;
            searchStatus.textContent = "No pudimos consultar el catálogo ahora. Podés proponer la canción manualmente.";
        };
        activeSearchScript = script;
        document.head.appendChild(script);

        timeoutId = setTimeout(() => {
            if (requestId !== searchRequestId) return;
            delete window[callbackName];
            if (activeSearchScript) {
                activeSearchScript.remove();
                activeSearchScript = null;
            }
            searchStatus.textContent = "La búsqueda está tardando más de lo esperado. Intentá nuevamente o proponela manualmente.";
        }, 12000);
    }

    searchInput.addEventListener("input", () => {
        clearTimeout(searchTimer);
        const term = searchInput.value.trim();
        if (term.length < 2) {
            searchRequestId++;
            if (activeSearchScript) {
                activeSearchScript.remove();
                activeSearchScript = null;
            }
            resultsBox.hidden = true;
            searchStatus.textContent = "Escribí al menos dos letras para buscar canciones.";
            return;
        }
        searchTimer = setTimeout(() => searchSongs(term), 350);
    });

    clearSearch.addEventListener("click", () => {
        searchInput.value = "";
        searchRequestId++;
        if (activeSearchScript) {
            activeSearchScript.remove();
            activeSearchScript = null;
        }
        resultsBox.hidden = true;
        searchStatus.textContent = "Escribí al menos dos letras para buscar canciones.";
        searchInput.focus();
    });

    manualToggle.addEventListener("click", () => {
        manualForm.hidden = !manualForm.hidden;
        if (!manualForm.hidden) manualTitle.focus();
    });

    manualForm.addEventListener("submit", async event => {
        event.preventDefault();
        await addSong({
            title: manualTitle.value,
            artist: manualArtist.value
        });
        if (!actionMessage.classList.contains("is-error")) manualForm.reset();
    });

    loadSongRanking(true);
    // Actualiza el ranking compartido aunque otro invitado agregue o vote.
    setInterval(() => loadSongRanking(false), 12000);
})();
