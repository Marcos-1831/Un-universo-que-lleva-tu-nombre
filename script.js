
/* ================================
   UN UNIVERSO QUE LLEVA TU NOMBRE
   JavaScript - Para Aleja ❤️
================================ */

// Elementos principales
const enterButton = document.getElementById("enterButton");
const letterButton = document.getElementById("letterButton");

const welcomeScreen = document.querySelector(".welcome-screen");
const secondScreen = document.getElementById("secondScreen");
const letterScreen = document.getElementById("letterScreen");

// ENTRAR AL UNIVERSO
enterButton.addEventListener("click", () => {

    welcomeScreen.classList.add("hidden");

    secondScreen.classList.remove("hidden");

});

// ABRIR LA CARTA
letterButton.addEventListener("click", () => {

    secondScreen.classList.add("hidden");

    letterScreen.classList.remove("hidden");

});

// ESTRELLAS FUGACES
function createShootingStar() {

    const star = document.createElement("div");

    star.classList.add("shooting-star");

    star.style.top = Math.random() * 70 + "%";
    star.style.left = Math.random() * 100 + "%";

    document.querySelector(".universe").appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2000);

}

// Crear estrellas fugaces cada cierto tiempo
setInterval(createShootingStar, 2500);


// ESTRELLITAS AL HACER CLIC
document.addEventListener("click", (event) => {

    const sparkle = document.createElement("span");

    sparkle.classList.add("click-sparkle");

    sparkle.textContent = "✦";

    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1000);

});

console.log("El universo de Aleja está listo. ❤️");
