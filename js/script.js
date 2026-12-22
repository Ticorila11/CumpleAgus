/* =========================================================
   CONFIGURACIÓN: editá únicamente estos valores para personalizar
   ========================================================= */
const CONFIG = {
  nombre: "Agustina",
  fecha: "2027-05-17",              // AAAA-MM-DD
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
  mensajeWhatsApp: "¡Hola! Confirmo mi asistencia a los 15 años de {Agustina}. ¡Muchas gracias por la invitación! ❤️",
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
$("eventDress").textContent = CONFIG.dressCode;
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
const audio = $("backgroundMusic");
audio.src = CONFIG.musica;
$("musicToggle").addEventListener("click", async () => {
  try {
    if (audio.paused) {
      await audio.play();
      $("musicLabel").textContent = "Pausar";
      $("musicToggle").setAttribute("aria-label","Pausar música");
    } else {
      audio.pause();
      $("musicLabel").textContent = "Música";
      $("musicToggle").setAttribute("aria-label","Reproducir música");
    }
  } catch {
    alert("No se pudo reproducir el audio. Verificá que exista audio/cancion.mp3.");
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
