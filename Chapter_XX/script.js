// 1. Buscamos el sello
const openButton = document.getElementById("openEnvelope");

// 2. Buscamos el sobre
const envelope = document.querySelector(".envelope");

// 3. Música de fondo
const backgroundMusic = new Audio("music/prueba.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.25;

// Intentar reproducir música al cargar la invitación
window.addEventListener("load", function() {
    backgroundMusic.play().catch(function() {
        console.log("La música espera el primer toque.");
    });
});

// 4. Escuchamos cuando alguien presiona el sello
openButton.addEventListener("click", function() {

    // 5. Evitamos repetir la animación
    if (envelope.classList.contains("opening")) return;

    // 6. Activamos el giro del sello y la fiesta
    envelope.classList.add("opening");
    backgroundMusic.play();
    lanzarFiesta();
    setTimeout(mostrarQuerida, 8600); // después de Julien

    // 7. Esperamos a que termine el giro del sello
    setTimeout(function() {

        // 8. Abrimos el sobre
        envelope.classList.add("open");

        // 9. Esperamos a que la carta termine de salir
        setTimeout(function() {

            // 10. Mostramos la segunda sección
            const details = document.querySelector(".details");
            details.style.display = "block";

            // Dejamos que el navegador prepare la aparición
            setTimeout(function() {
                details.classList.add("visible");

                // Mostramos el mensaje para deslizar
                document.querySelector(".cover").classList.add("show-scroll");
            }, 50);

        }, 5200);

    }, 11500); // el sobre se abre después de "Querida/o"
});

// Fiesta: Julien, bolas de espejo y confeti
function lanzarFiesta(imagen = "reyjulien.gif") {
    const fiesta = document.createElement("div");
    fiesta.className = "fiesta";
    fiesta.setAttribute("aria-hidden", "true");
    fiesta.innerHTML = `
        <div class="pista">
            <img src="imagenes/descarga.gif" class="bola" alt="">
            <img src="imagenes/${imagen}" class="julien" alt="">
            <img src="imagenes/descarga.gif" class="bola" alt="">
        </div>`;

    const colores = ["#f0d069", "#fff3d1", "#D6B978", "#ff6f91", "#7bdff2"];
    for (let i = 0; i < 120; i++) {
        const papel = document.createElement("span");
        papel.className = "confeti";
        papel.style.left = Math.random() * 100 + "%";
        papel.style.background = colores[i % colores.length];
        papel.style.animationDelay = Math.random() * 1.5 + "s";
        papel.style.animationDuration = 2.5 + Math.random() * 1.5 + "s";
        fiesta.appendChild(papel);
    }

    document.body.appendChild(fiesta);
    setTimeout(() => fiesta.remove(), 9000); // duración total
}

// 11. CONTADOR REGRESIVO

// Fecha de la celebración
const birthdayDate = new Date(2027, 0, 27, 0, 0, 0).getTime();

// Elementos del contador
const countdownElement = document.querySelector(".countdown");
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

// Actualizamos el contador
let countdown;
function updateCountdown() {

    const now = new Date().getTime();
    const distance = birthdayDate - now;

    // Cuando llegue el cumpleaños
    if (distance <= 0) {
        clearInterval(countdown);
        countdownElement.innerHTML = "<p>THE CELEBRATION DAY IS HERE!</p>";
        return;
    }

    // Calculamos el tiempo restante
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Mostramos los resultados con dos dígitos
    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

// Ejecutamos inmediatamente y luego cada segundo
updateCountdown();
countdown = setInterval(updateCountdown, 1000);

// Archivo de calendario con dos avisos:
// el día anterior y el mismo día, a las 8:00
function descargarRecordatorio() {
    const evento = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Invitacion Yari//ES",
        "BEGIN:VEVENT",
        "UID:mis20-yari-20270127",
        "DTSTAMP:20261230T000000Z",
        "DTSTART;VALUE=DATE:20270127",
        "DTEND;VALUE=DATE:20270128",
        "SUMMARY:Mis 20 años - Yari",
        "LOCATION:Dentro de la Universidad",
        "DESCRIPTION:Hora por confirmar",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "DESCRIPTION:Mañana es la reunión de Yari",
        "TRIGGER:-PT16H",
        "END:VALARM",
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "DESCRIPTION:Hoy es la reunión de Yari",
        "TRIGGER:PT8H",
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(new Blob([evento], { type: "text/calendar" }));
    enlace.download = "mis-20-yari.ics";
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
}

// Agradecimiento al confirmar
function mostrarGracias() {
    // Evita que la carta se abra dos veces
    if (document.querySelector(".gracias")) return;

    const capa = document.createElement("div");
    capa.className = "gracias";
    capa.innerHTML = `
        <div class="carta-gracias">
            <h2>¡Gracias por confirmar!</h2>
            <p>Qué bonito saber que vienes. Gracias por apartar un pedacito de tu tiempo para acompañarme en mis 20; de verdad no te imaginas la ilusión y la calma que me da saber que voy a tenerte cerquita.</p>
            <p>Soy de las que guardan los momentos bonitos en el corazón, y que tú estés ahí hace que este día se sienta todavía más especial y más mío. Te espero con una sonrisa enorme… ve afinando las ganas de reírte, porque mi plan es celebrar tan bien que nos toque decir que el otro año igual JAJA. :3</p>
            <div class="recordatorio">
                <p>Guarda la fecha para que no se te olvide ♡</p>
                <a href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Mis%2020%20a%C3%B1os%20-%20Yari&dates=20270127/20270128&details=Hora%20por%20confirmar&location=Dentro%20de%20la%20Universidad" target="_blank" rel="noopener noreferrer">Google Calendar</a>
                <button type="button" class="guardar-ics">iPhone / Otro calendario</button>
            </div>
            <span class="flecha" aria-hidden="true">▼</span>
            <button type="button" class="cerrar-carta">Cerrar</button>
        </div>
    `;

    // Escarcha y estrellas doradas
    for (let i = 0; i < 90; i++) {
        const brillo = document.createElement("span");
        brillo.className = "escarcha";
        if (i % 3 === 0) {
            brillo.classList.add("estrellita");
            brillo.textContent = "✦";
        }
        brillo.style.left = Math.random() * 100 + "%";
        brillo.style.animationDelay = -Math.random() * 3 + "s";
        capa.appendChild(brillo);
    }

    capa.querySelector(".guardar-ics").addEventListener("click", descargarRecordatorio);
    capa.querySelector(".cerrar-carta").addEventListener("click", () => { capa.remove(); lanzarFiesta("baile.gif"); });
    document.body.appendChild(capa);
}

document.querySelector(".sello-confirmar").addEventListener("click", function () {
    setTimeout(function () {
        if (!document.hidden) return mostrarGracias();

        document.addEventListener("visibilitychange", mostrarGracias, { once: true });
    }, 800);
});

// Playlist colaborativa de Spotify
const enlacePlaylist = "https://open.spotify.com/playlist/7Du9LjczAtKM77BUEV8FSi";

document.querySelector(".rsvp").insertAdjacentHTML("beforebegin", `
    <div class="canciones">
        <h2>♫ Ponle música a mi día</h2>
        <p>Añade a la playlist las canciones que deberían sonar.</p>
        <a class="boton-spotify" href="${enlacePlaylist}" target="_blank" rel="noopener noreferrer">Añadir canciones en Spotify</a>
    </div>
`);

// Sellos que revelan fecha, hora y ubicación
document.querySelectorAll(".reunion-info h3").forEach(function (dato, i) {
    const letra = ["d", "h", "u"][i];
    const sello = document.createElement("button");
    sello.type = "button";
    sello.className = "sello-dato";
    sello.setAttribute("aria-label", "Ver " + ["la fecha", "la hora", "la ubicación"][i]);
    sello.innerHTML = `<img src="imagenes/sello-${letra}.png" alt="">`;

    dato.hidden = true;
    dato.before(sello);

    sello.addEventListener("click", function () {
        sello.remove();
        dato.hidden = false;
        dato.classList.add("revelado");
    });
});

// "Querida/o" con letras doradas tipo globo
function mostrarQuerida() {
    const capa = document.createElement("div");
    capa.className = "querida";
    capa.innerHTML = "<span>Querida/o</span>";
    document.body.appendChild(capa);
    setTimeout(() => capa.remove(), 3500);
}