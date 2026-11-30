const botonMenu = document.querySelector('.menu-button');
const menu = document.querySelector('.main-nav');

botonMenu.addEventListener('click', () => {
  const abierto = botonMenu.getAttribute('aria-expanded') === 'true';
  botonMenu.setAttribute('aria-expanded', String(!abierto));
  menu.classList.toggle('abierto', !abierto);
});

menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) {
    menu.classList.remove('abierto');
    botonMenu.setAttribute('aria-expanded', 'false');
  }
});

const buscador = document.querySelector('#buscador');
const tarjetas = [...document.querySelectorAll('.game-card')];
const sinResultados = document.querySelector('#sin-resultados');

buscador.addEventListener('input', () => {
  const texto = buscador.value.toLowerCase().trim();
  let visibles = 0;

  tarjetas.forEach((tarjeta) => {
    const coincide = tarjeta.dataset.nombre.includes(texto) || tarjeta.dataset.genero.includes(texto);
    tarjeta.hidden = !coincide;
    if (coincide) visibles++;
  });

  sinResultados.hidden = visibles !== 0;
});

const dialogo = document.querySelector('#dialogo-ficha');
const nombreFicha = document.querySelector('#nombre-ficha');

document.querySelectorAll('[data-ficha]').forEach((boton) => {
  boton.addEventListener('click', () => {
    nombreFicha.textContent = boton.dataset.ficha;
    if (typeof dialogo.showModal === 'function') dialogo.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialogo.close());

dialogo.addEventListener('click', (evento) => {
  if (evento.target === dialogo) dialogo.close();
});

const formulario = document.querySelector('#formulario');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  let valido = true;

  const nombre = document.querySelector('#nombre');
  const email = document.querySelector('#email');
  const tema = document.querySelector('#tema');
  const mensaje = document.querySelector('#mensaje');

  const errores = {
    nombre: nombre.value.trim().length < 2 ? 'Escribe un nombre de al menos 2 caracteres.' : '',
    email: !email.validity.valid ? 'Introduce un correo electrónico válido.' : '',
    tema: !tema.value ? 'Selecciona un tema.' : '',
    mensaje: mensaje.value.trim().length < 10 ? 'El mensaje debe tener al menos 10 caracteres.' : ''
  };

  Object.entries(errores).forEach(([campo, texto]) => {
    document.querySelector(`#error-${campo}`).textContent = texto;
    if (texto) valido = false;
  });

  if (valido) {
    document.querySelector('#estado-formulario').textContent = 'Formulario validado. En esta versión de demostración no se envían los datos.';
    formulario.reset();
  } else {
    document.querySelector('#estado-formulario').textContent = '';
  }
});
