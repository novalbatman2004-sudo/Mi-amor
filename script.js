// Este script carga automáticamente todas las imágenes de la carpeta 'imagenes' y las muestra en la galería.
const galeria = document.getElementById('galeria');

// Lista de imágenes (agrega aquí los nombres de tus imágenes)
const imagenes = [
  'img1.jpg.jpeg', 'img2.jpg.jpeg', 'img10.jpg.jpeg', 'img11.jpg.jpeg', 'img12.jpg.jpeg',
  'img13.jpg.jpeg', 'img14.jpg.jpeg', 'img15.jpg.jpeg', 'img16.jpg.jpeg', 'img17.jpg.jpeg',
  'img18.jpg.jpeg', 'img19.jpg.jpeg', 'img20.jpg.jpeg', 'img21.jpg.jpeg', 'img22.jpg.jpeg',
  'img23.jpg.jpeg', 'img24.jpg.jpeg', 'img31.jpg.jpeg', 'img35.jpg.jpeg', 'img36.jpg.jpeg'
  // ...agrega más si tienes
];

imagenes.forEach(nombre => {
  const img = document.createElement('img');
  img.src = `imagenes/${nombre}`;
  img.alt = 'Foto juntos';
  img.className = 'foto-galeria';
  galeria.appendChild(img);
});

// Animación de koalas y corazones grises flotando
function crearFlotante() {
  const flotante = document.createElement('div');
  flotante.className = 'corazon';
  // Elige aleatoriamente entre koala y corazón gris
  const opciones = ['🐨', '🩶'];
  flotante.textContent = opciones[Math.floor(Math.random() * opciones.length)];
  flotante.style.left = Math.random() * 95 + 'vw';
  flotante.style.fontSize = (2 + Math.random() * 2) + 'rem';
  flotante.style.animationDuration = (4 + Math.random() * 3) + 's';
  document.body.appendChild(flotante);
  setTimeout(() => flotante.remove(), 7000);
}

setInterval(crearFlotante, 900);
