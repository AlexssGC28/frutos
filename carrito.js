function mostrarFrutas() {
  document.getElementById("caja-frutas").style.display = "block";
  document.getElementById("caja-jugos").style.display = "none";
}

function mostrarJugos() {
  document.getElementById("caja-jugos").style.display = "block";
  document.getElementById("caja-frutas").style.display = "none";
}

function agregarConCantidad(nombre, precio, idInput) {
  const cantidadElegida = Number(document.getElementById(idInput).value) || 1;

  let productos = JSON.parse(localStorage.getItem("productos")) || [];
  let precios = JSON.parse(localStorage.getItem("precios")) || [];
  let cantidades = JSON.parse(localStorage.getItem("cantidades")) || [];

  let posicion = productos.indexOf(nombre);

  if (posicion !== -1) {
    cantidades[posicion] = cantidades[posicion] + cantidadElegida;
  } else {
    productos.push(nombre);
    precios.push(Number(precio));
    cantidades.push(cantidadElegida);
  }

  localStorage.setItem("productos", JSON.stringify(productos));
  localStorage.setItem("precios", JSON.stringify(precios));
  localStorage.setItem("cantidades", JSON.stringify(cantidades));

  mostrarCarritoArriba();
  alert("Agregaste " + cantidadElegida + " de " + nombre);
}

function mostrarCarritoArriba() {
  const cajaArriba = document.getElementById("carrito-arriba");
  if (!cajaArriba) return;

  let productos = JSON.parse(localStorage.getItem("productos")) || [];
  let precios = JSON.parse(localStorage.getItem("precios")) || [];
  let cantidades = JSON.parse(localStorage.getItem("cantidades")) || [];

  if (productos.length === 0) {
    cajaArriba.innerHTML = "<b>Carrito:</b> vacío";
    return;
  }

  let listaCorta = [];
  let totalGeneral = 0;

  for (let i = 0; i < productos.length; i++) {
    let subtotal = precios[i] * cantidades[i];
    totalGeneral = totalGeneral + subtotal;
    listaCorta.push(cantidades[i] + "x " + productos[i] + " ($" + subtotal + ")");
  }

  cajaArriba.innerHTML =
    "<b>Carrito:</b> " + listaCorta.join(" | ") +
    " — <b>Total: $" + totalGeneral + "</b>";
}

function mostrarEnCarrito() {
  const cajaProducto = document.getElementById("producto-elegido");
  if (!cajaProducto) return;

  let productos = JSON.parse(localStorage.getItem("productos")) || [];
  let precios = JSON.parse(localStorage.getItem("precios")) || [];
  let cantidades = JSON.parse(localStorage.getItem("cantidades")) || [];

  if (productos.length === 0) {
    cajaProducto.innerHTML = "Aún no has elegido ningún producto.";
    return;
  }

  let listaTexto = "";
  let totalGeneral = 0;

  for (let i = 0; i < productos.length; i++) {
    let subtotal = precios[i] * cantidades[i];
    totalGeneral = totalGeneral + subtotal;

    listaTexto += "• " + cantidades[i] + "x " + productos[i] + " ($" + precios[i] + " c/u) = <b>$" + subtotal + "</b><br>";
  }

  cajaProducto.innerHTML =
    "<b>Productos elegidos:</b><br>" +
    listaTexto +
    "<br><b>Total a pagar: $" + totalGeneral + "</b>";
}

function vaciarCarrito() {
  localStorage.removeItem("productos");
  localStorage.removeItem("precios");
  localStorage.removeItem("cantidades");
  mostrarCarritoArriba();
  mostrarEnCarrito();
  const res = document.getElementById("resultado");
  if (res) res.innerHTML = "";
}

function comprar() {
  const nombreCliente = document.getElementById("nombre").value;
  const formaPago = document.getElementById("pago").value;
  let productos = JSON.parse(localStorage.getItem("productos")) || [];
  let precios = JSON.parse(localStorage.getItem("precios")) || [];
  let cantidades = JSON.parse(localStorage.getItem("cantidades")) || [];

  if (productos.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  let resumen = "";
  let totalGeneral = 0;

  for (let i = 0; i < productos.length; i++) {
    let subtotal = precios[i] * cantidades[i];
    totalGeneral = totalGeneral + subtotal;
    resumen += cantidades[i] + " " + productos[i] + " ($" + subtotal + "), ";
  }

  document.getElementById("resultado").innerHTML =
    "Cliente: " + nombreCliente + "<br>" +
    "Forma de pago: <b>" + formaPago + "</b><br>" +
    "Pedido: " + resumen + "<br>" +
    "Total a pagar: <b>$" + totalGeneral + "</b>";

  localStorage.removeItem("productos");
  localStorage.removeItem("precios");
  localStorage.removeItem("cantidades");
  mostrarCarritoArriba();
  mostrarEnCarrito();
}

mostrarCarritoArriba();
mostrarEnCarrito();