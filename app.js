
let cantidadItems = 0;
let totalAcumulado = 0;


const lista = document.querySelector('#lista-carrito');
const badge = document.querySelector('#badge');
const totalSpan = document.querySelector('#total');
const msgVacio = document.querySelector('#msg-vacio');
const btnVaciar = document.querySelector('#btn-vaciar');


const botonesAgregar = document.querySelectorAll('.btn-agregar');

botonesAgregar.forEach(boton => {
  boton.addEventListener('click', () => {
    const nombre = boton.dataset.nombre;
    const precio = parseFloat(boton.dataset.precio);

    agregarAlCarrito(nombre, precio);
  });
});

function agregarAlCarrito(nombre, precio) {

  if (msgVacio) {
    msgVacio.style.display = 'none';
  }


  const li = document.createElement('li');
  li.classList.add('list-group-item');


  const span = document.createElement('span');
  span.textContent = `${nombre} - $${precio.toLocaleString('es-CR', { minimumFractionDigits: 2 })}`;

  
  const botonEliminar = document.createElement('button');
  botonEliminar.textContent = '✕';
  botonEliminar.classList.add('btn-eliminar');


  li.appendChild(span);
  li.appendChild(botonEliminar);

 
  lista.appendChild(li);

  
  cantidadItems++;
  updateBadge();


  totalAcumulado += precio;
  updateTotal();

 
  botonEliminar.addEventListener('click', () => {
    eliminarItem(li, precio);
  });
}


function eliminarItem(li, precio) {

  li.remove();

 
  totalAcumulado -= precio;


  cantidadItems--;

  updateTotal();
  updateBadge();

 
  if (cantidadItems === 0) {
    msgVacio.style.display = 'block';
  }
}


function updateBadge() {
  badge.textContent = cantidadItems;
}


function updateTotal() {
  totalSpan.textContent = '$' + totalAcumulado.toLocaleString('es-CR', { minimumFractionDigits: 2 });
}

//  Tarea Extra: vaciar carrito
btnVaciar.addEventListener('click', () => {
  // Eliminar todos los <li> excepto el mensaje de carrito vacío
  lista.querySelectorAll('li:not(#msg-vacio)').forEach(li => li.remove());

  
  totalAcumulado = 0;
  cantidadItems = 0;

  
  updateTotal();
  updateBadge();

  
  msgVacio.style.display = 'block';
});