// ==========================
// CORAÇÕES FLUTUANDO
// ==========================

const heartsContainer = document.getElementById("hearts-container");

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-50px";

    heart.style.fontSize =
        Math.random() * 25 + 15 + "px";

    heart.style.opacity =
        Math.random() * 0.6 + 0.4;

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "999";

    heart.style.transition = "transform linear";

    heartsContainer.appendChild(heart);

    let posY = 0;

    const speed =
        Math.random() * 2 + 1;

    const drift =
        (Math.random() - 0.5) * 2;

    const interval = setInterval(() => {

        posY += speed;

        heart.style.transform =
            `translate(${posY * drift}px,-${posY}px)`;

        if (posY > window.innerHeight + 200) {

            clearInterval(interval);

            heart.remove();

        }

    }, 20);

}

setInterval(createHeart, 400);

// ==========================
// ABRIR CARTA
// ==========================

const openLetterBtn =
    document.getElementById("openLetter");

const letter =
    document.getElementById("letter");

if (openLetterBtn && letter) {

    openLetterBtn.addEventListener("click", () => {

        letter.scrollIntoView({
            behavior: "smooth"
        });

    });

}

// ==========================
// BOTÃO SURPRESA
// ==========================

const surpriseBtn =
    document.getElementById("surpriseBtn");

const finalScreen =
    document.getElementById("finalScreen");

if (surpriseBtn && finalScreen) {

    surpriseBtn.addEventListener("click", () => {

        finalScreen.scrollIntoView({
            behavior: "smooth"
        });

        massiveHearts();

    });

}

// ==========================
// EXPLOSÃO DE CORAÇÕES
// ==========================

function massiveHearts() {

    for (let i = 0; i < 150; i++) {

        setTimeout(() => {

            createHeart();

        }, i * 20);

    }

}

// ==========================
// ANIMAÇÃO AO ROLAR
// ==========================

const sections =
    document.querySelectorAll(".section");

const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },

        {
            threshold: 0.15
        }

    );

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform =
        "translateY(60px)";

    section.style.transition =
        "all 1s ease";

    observer.observe(section);

});

// ==========================
// BRILHO NO TÍTULO
// ==========================

const title =
    document.querySelector(".main-title");

if (title) {

    setInterval(() => {

        title.style.textShadow = `
        0 0 20px #ff7ab8,
        0 0 40px #ff7ab8,
        0 0 80px #ff7ab8
        `;

        setTimeout(() => {

            title.style.textShadow = `
            0 0 10px #ff7ab8,
            0 0 20px #ff7ab8,
            0 0 40px #ff7ab8
            `;

        }, 1000);

    }, 2000);

}

// ==========================
// TEXTO DIGITANDO
// ==========================

const heroText =
    document.querySelector(".hero-text");

if (heroText) {

    const text =
        "Você é a minha oração mais sincera.";

    heroText.innerHTML = "";

    let i = 0;

    function typeWriter() {

        if (i < text.length) {

            heroText.innerHTML += text.charAt(i);

            i++;

            setTimeout(typeWriter, 70);

        }

    }

    typeWriter();

}

// ==========================
// ESTRELAS AO MOVER O MOUSE
// ==========================

document.addEventListener("mousemove", e => {

    const stars =
        document.querySelector(".stars");

    if (!stars) return;

    const x =
        (e.clientX / window.innerWidth) * 10;

    const y =
        (e.clientY / window.innerHeight) * 10;

    stars.style.transform =
        `translate(${x}px, ${y}px)`;

});

// ==========================
// MENSAGEM FINAL
// ==========================

setTimeout(() => {

    console.log(
        "Ana Clara ❤️"
    );

}, 3000);