/*MENU HAMBURGER*/

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");
const overlay = document.getElementById("overlay");

function toggleMenu() {

    menuButton.classList.toggle("active");
    navigation.classList.toggle("active");
    overlay.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

    document.body.style.overflow = isOpen ? "hidden" : "";

}

menuButton.addEventListener("click", toggleMenu);

overlay.addEventListener("click", toggleMenu);


// Fermer le menu après un clic sur un lien

document.querySelectorAll(".navigation a").forEach(link => {

    link.addEventListener("click", () => {

        if (navigation.classList.contains("active")) {
            toggleMenu();
        }

    });

});


/* MUSIQUE DE FOND*/

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

musicButton.addEventListener("click", async () => {

    if (!musicPlaying) {

        try {

            await music.play();

            musicPlaying = true;
            musicButton.innerHTML = "♫ <span>Musique activée</span>";

        } catch (error) {

            musicButton.innerHTML = "♫ <span>Réessayer</span>";

        }

    } else {

        music.pause();

        musicPlaying = false;

        musicButton.innerHTML = "♫ <span>Musique</span>";

    }

});


/*ANIMATION AU DEFILEMENT*/

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    observer.observe(element);

});


/*FENETRE DE MESSAGE*/

const messageButton = document.getElementById("messageButton");
const messageModal = document.getElementById("messageModal");
const closeModal = document.getElementById("closeModal");

messageButton.addEventListener("click", () => {

    messageModal.classList.add("active");

});

closeModal.addEventListener("click", () => {

    messageModal.classList.remove("active");

});

messageModal.addEventListener("click", (event) => {

    if (event.target === messageModal) {

        messageModal.classList.remove("active");

    }

});


// Fermer la fenêtre avec la touche Echap

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        messageModal.classList.remove("active");

    }

});


/*WHATSAPP*/

// Numéro malgache au format international
// 0381129412 devient 261381129412

const whatsappNumber = "261381129412";


// Bouton anniversaire

const birthdayButton = document.getElementById("birthdayButton");

birthdayButton.addEventListener("click", () => {

    const message =
        "Joyeux anniversaire Sitrakiniaina ! 🎂🎉 " +
        "Je te souhaite beaucoup de bonheur, de réussite " +
        "et de belles choses dans ta vie. Continue de poursuivre tes rêves !";

    openWhatsApp(message);

});


// Formulaire de message personnel

const messageForm = document.getElementById("messageForm");

messageForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();

    const message = document.getElementById("visitorMessage").value.trim();

    if (!name || !message) {

        alert("Veuillez remplir tous les champs.");

        return;

    }

    const finalMessage =
        "Bonjour Sitrakiniaina ! 🎂\n\n" +
        "De la part de : " + name + "\n\n" +
        "Mon message :\n" + message;

    openWhatsApp(finalMessage);

    messageModal.classList.remove("active");

});


// Fonction commune pour ouvrir WhatsApp

function openWhatsApp(message) {

    const url =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");

}


/*ANNEE AUTOMATIQUE*/

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ANIMATION CONFETTIS*/

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

let confettiParticles = [];

let animationRunning = false;


// Adapter le canvas à la taille de l'écran

function resizeCanvas() {

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// Créer les confettis

function createConfetti() {

    confettiParticles = [];

    const total = 160;

    for (let i = 0; i < total; i++) {

        confettiParticles.push({

            x: Math.random() * window.innerWidth,

            y: -Math.random() * window.innerHeight,

            size: Math.random() * 7 + 4,

            speed: Math.random() * 3 + 2,

            rotation: Math.random() * 360,

            rotationSpeed: Math.random() * 6 - 3,

            horizontalSpeed: Math.random() * 2 - 1,

            color: Math.random() > 0.5
                ? "#d6b779"
                : "#f0dfb8"

        });

    }

}


// Dessiner les confettis

function drawConfetti() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    confettiParticles.forEach(particle => {

        particle.y += particle.speed;

        particle.x += particle.horizontalSpeed;

        particle.rotation += particle.rotationSpeed;

        ctx.save();

        ctx.translate(particle.x, particle.y);

        ctx.rotate(particle.rotation * Math.PI / 180);

        ctx.fillStyle = particle.color;

        ctx.fillRect(
            -particle.size / 2,
            -particle.size / 2,
            particle.size,
            particle.size * 0.6
        );

        ctx.restore();

    });

    confettiParticles = confettiParticles.filter(particle => {

        return particle.y < window.innerHeight + 20;

    });

    if (confettiParticles.length > 0) {

        requestAnimationFrame(drawConfetti);

    } else {

        animationRunning = false;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

    }

}


// Lancer une célébration

function launchConfetti() {

    if (animationRunning) return;

    createConfetti();

    animationRunning = true;

    drawConfetti();

}


// Déclencher les confettis avec le bouton anniversaire

birthdayButton.addEventListener("click", launchConfetti);


// Déclencher également les confettis depuis l'accueil

document.querySelectorAll('a[href="#merci"]').forEach(link => {

    link.addEventListener("click", () => {

        launchConfetti();

    });

});