const paginas = [
{
    img: "fondo1.jpg",
    texto: "Sé que tu labor no es sencilla 💙\npero cada paso que das\nmarca la diferencia.."
  },
  {
    img: "fondo2.jpg",
    texto: "Admiro tu valentía,\ntu entrega y tu forma de cuidar.\nSer policía no es fácil,\npero tú lo haces con el corazón ✨"
  },
  {
    img: "fondo3.jpg",
    texto: "Aunque el día sea pesado\ny el cansancio se sienta,\ntu esencia sigue siendo fuerte\ny hermosa 🛡️💫"
  },
  {
    img: "policia.jpg",
    texto: "No te imaginas lo mucho que me gusta tu forma de ser💙"
  }
];

let actual = 0;
const libro = document.getElementById("libro");
const imagen = document.getElementById("imagen");
const mensaje = document.getElementById("mensaje");

function mostrar() {
  imagen.src = paginas[actual].img;
  mensaje.innerHTML = paginas[actual].texto.replace(/\n/g, "<br>");
}

mostrar();

/* 👉 tocar pantalla */
libro.addEventListener("click", (e) => {
  const mitad = window.innerWidth / 2;

  if (e.clientX > mitad && actual < paginas.length - 1) {
    // siguiente
    libro.classList.add("anim-next");
    setTimeout(() => {
      actual++;
      mostrar();
      libro.classList.remove("anim-next");
    }, 300);
  }

  if (e.clientX < mitad && actual > 0) {
    // anterior
    libro.classList.add("anim-prev");
    setTimeout(() => {
      actual--;
      mostrar();
      libro.classList.remove("anim-prev");
    }, 300);
  }
});
