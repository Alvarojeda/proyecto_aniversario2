const images = [
  "assets/images/foto1.jpg",
  "assets/images/foto2.jpg",
  "assets/images/foto3.jpg",
  "assets/images/foto4.jpg", 
  "assets/images/foto5.jpg", 
  "assets/images/foto6.jpg", 
  "assets/images/foto7.jpg", 
  "assets/images/foto8.jpg", 
  "assets/images/foto9.jpg", 
  "assets/images/foto10.jpg", 
  "assets/images/foto11.jpg", 
  "assets/images/foto12.jpg", 
  "assets/images/foto13.jpg", 
  "assets/images/foto14.jpg", 
  "assets/images/foto15.jpg", 
  "assets/images/foto16.jpg",
  "assets/images/foto17.jpg", 
  "assets/images/foto18.jpg", 
  "assets/images/foto19.jpg", 
  "assets/images/foto20.jpg", 
  "assets/images/foto21.jpg", 
  "assets/images/foto22.jpg", 
  "assets/images/foto23.jpg", 
  "assets/images/foto24.jpg", 
  "assets/images/foto25.jpg", 
  "assets/images/foto26.jpg", 
  "assets/images/foto27.jpg", 
  "assets/images/foto28.jpg", 
  "assets/images/foto29.jpg", 
  "assets/images/foto30.jpg", 
  "assets/images/foto31.jpg", 
  "assets/images/foto32.jpg", 
  "assets/images/foto33.jpg", 
  "assets/images/foto34.jpg", 
  "assets/images/foto35.jpg", 
  "assets/images/foto36.jpg", 
  "assets/images/foto37.jpg", 
  "assets/images/foto38.jpg", 
  "assets/images/foto39.jpg", 
  "assets/images/foto40.jpg", 

];

const captions = [
  "Hoy celebramos 4 años de amor 💕",
  "Gracias por ser mi felicidad 🌹",
  "Eres lo mejor que me pasó ❤️",
  "Nuestro amor es eterno ✨",
  "Cada día a tu lado es un regalo 🎁",
  "Tu sonrisa ilumina mi vida ☀️",
  "Eres mi lugar favorito en el mundo 🌎",
  "Juntos somos invencibles 💪",
  "Tú eres mi paz y mi alegría 🌸",
  "Me haces creer en el amor verdadero 💖",
  "Cada instante contigo es perfecto ⏳",
  "Mi corazón es tuyo para siempre 🔒",
  "Eres mi mejor historia de amor 📖",
  "Gracias por tantos momentos inolvidables 🥰",
  "Siempre serás mi sueño cumplido 🌙",
  "Amarte es lo más fácil de mi vida 💕",
  "Tú y yo, por siempre ❤️",
  "Eres mi otra mitad 💞",
  "Qué suerte la mía encontrarte 🍀",
  "Contigo aprendí lo que es amar 💫",
  "Eres mi motivación cada día ✨",
  "Mi felicidad tiene tu nombre 💕",
  "Tú haces que todo valga la pena 🌹",
  "Gracias por hacerme tan feliz 🎉",
  "A tu lado, todo es mejor 🌈",
  "Tu amor es mi tesoro más grande 💎",
  "No necesito nada más que a ti ❤️",
  "Tú eres mi presente y mi futuro 🌟",
  "Amar es fácil cuando se trata de ti 💖",
  "Gracias por estos 4 años mágicos ✨",
  "Eres mi razón de sonreír cada día 😊",
  "Lo mejor de mi vida eres tú 💕",
  "Tú completas mi mundo 🌍",
  "Eres mi mayor bendición 🙏",
  "Nuestro amor es infinito ♾️",
  "Tenerte es un sueño hecho realidad 🌙",
  "A tu lado todo tiene sentido 💫",
  "Gracias por amarme tal como soy ❤️",
  "El amor de mi vida eres tú 💖",
  "Y que sean muchos años más juntos 💍"
];

let currentIndex = 0;
const slideshow = document.getElementById("slideshow");
const caption = document.getElementById("caption");

window.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-btn");
  const musicMsg = document.getElementById("music-msg");

  if (music && musicBtn) {
    music.volume = 0.5; // volumen moderado

    musicBtn.addEventListener("click", () => {
      if (music.paused) {
        music.play();
        musicBtn.textContent = "⏸️"; // cambia icono a pausa
        if (musicMsg) musicMsg.style.display = "none"; // oculta el mensaje
      } else {
        music.pause();
        musicBtn.textContent = "🎵"; // vuelve al icono
      }
    });
  }
});

function showSlide(index) {
  slideshow.innerHTML = `<img src="${images[index]}" class="active">`;
  caption.textContent = captions[index] || "";
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  showSlide(currentIndex);
}

// cambia cada 4 segundos automáticamente
setInterval(nextSlide, 4000);

// muestra la primera
showSlide(currentIndex);