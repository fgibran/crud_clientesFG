const header = document.querySelector('header');

window.addEventListener('scroll', function() {
    header.classList.toggle('sticky', window.scrollY > 60);
});

const imagenes = [
    'img/contrato.jpg',
    'img/grupo.jpg',
    'img/imagen_empleo.jpg',
    'img/saludo.jpg'
]

const heroSection = document.querySelector('.hero');
const intervalo = 5000;
let indiceImagen = 0;

function cambiarImagen() {
    heroSection.style.backgroundImage = `linear-gradient(to left, 
        rgba(137,41,73,0.6),
        rgba(67,106,172,0.6),
        rgba(67,183,184,0.6)), url(${imagenes[indiceImagen]})`;
    indiceImagen = (indiceImagen + 1) % imagenes.length;
}
setInterval(cambiarImagen, intervalo);

// muestra el menu en pantallas pequeñas
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.menu');
let enlaces = document.querySelectorAll('.menu a');

menu.onclick = () => {
    navbar.classList.toggle('open');
    menu.classList.toggle('bx-x');
};

enlaces.forEach(link => {
    link.onclick = () => {
        navbar.classList.remove('open');
        menu.classList.remove('bx-x');
    };
});

var typed = new Typed('#typed', {
    strings: ['<i>Conectamos tu talento con oportunidades</i>', 
        'Tu futuro laboral comienza aquí',
        'Impulsamos tu futuro profesional',
        'Tu carrera, nuestro compromiso'
    ],
    typeSpeed: 50,
    backSpeed: 50,
    loop: "true",
    cursorChar : ""
})

const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});