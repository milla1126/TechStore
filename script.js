/* =====================
   PRODUCTOS
===================== */
const products = [
  { id: 1, name: "Notebook Gamer Lenovo", price: 899990 },
  { id: 2, name: "Audífonos Gamer", price: 59990 },
  { id: 3, name: "Mouse RGB Gamer", price: 29990 }
];

/* =====================
   CARRITO
===================== */
let cart = [];

const cartCountEl = document.getElementById("contador");
const cartPanel = document.getElementById("cart-panel");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

/* ABRIR / CERRAR CARRITO */
function toggleCart(forceOpen = false) {
  const isOpen = cartPanel.classList.contains("activo");

  if (!isOpen || forceOpen) {
    cartPanel.classList.add("activo");
  } else {
    cartPanel.classList.remove("activo");
  }
}

/* Alias para mantener compatibilidad */
function abrirCarrito() {
  toggleCart();
}

/* AGREGAR PRODUCTO */
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
}

/* CAMBIAR CANTIDAD */
function changeQuantity(id, change) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    updateCartUI();
  }
}

/* ELIMINAR PRODUCTO */
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

/* ACTUALIZAR CARRITO */
function updateCartUI() {
  cartItemsEl.innerHTML = "";

  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name}</span>
      <button class="btn-menos" onclick="changeQuantity(${item.id}, -1)">−</button>
      <span>${item.quantity}</span>
      <button class="btn-mas" onclick="changeQuantity(${item.id}, 1)">+</button>
      <button class="btn-eliminar" onclick="removeFromCart(${item.id})">X</button>
    `;

    cartItemsEl.appendChild(div);
  });

  cartCountEl.innerText = totalItems;
  cartTotalEl.innerText = totalPrice.toLocaleString("es-CL");
}
function checkout() {
  if (cart.length === 0) {
    alert("Agrega productos primero.");
    return;
  }

  alert(
    "¡Gracias por tu compra!\n" +
    "Total: $" + cartTotalEl.innerText
  );

  cart = [];
  updateCartUI();
  toggleCart();
}
let isLogin = true;

function toggleAccount() {
  document.getElementById("account-modal").classList.toggle("hidden");
}

function abrirCuenta() {
  toggleAccount();
}

/* CAMBIAR ENTRE LOGIN Y REGISTRO */
function switchAccountMode() {
  isLogin = !isLogin;

  document.getElementById("account-title").innerText =
    isLogin ? "Iniciar Sesión" : "Registrarse";

  document.getElementById("account-btn").innerText =
    isLogin ? "Ingresar" : "Crear cuenta";

  document.querySelector(".switch").innerHTML =
    isLogin
      ? '¿No tienes cuenta? <span onclick="switchAccountMode()">Regístrate</span>'
      : '¿Ya tienes cuenta? <span onclick="switchAccountMode()">Inicia sesión</span>';

  document.querySelectorAll(".register-field").forEach(field => {
    field.classList.toggle("hidden", isLogin);
  });
}

/* LOGIN / REGISTRO */
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (isLogin) {
    if (!email || !password) {
      alert("Completa todos los campos");
      return;
    }
    alert("Bienvenido " + email);
  } else {
    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const telefono = document.getElementById("telefono").value;

    if (!nombre || !apellido || !telefono || !email || !password) {
      alert("Completa todos los campos de registro");
      return;
    }

    alert(
      "Cuenta creada:\n" +
      nombre + " " + apellido + "\n" +
      email + "\n" +
      "Tel: " + telefono
    );
  }

  toggleAccount();
}
function autoCompletar() {
  const input = document.querySelector(".busqueda").value.toLowerCase();
  const contenedor = document.getElementById("sugerencias");

  contenedor.innerHTML = "";

  if (input === "") return;

  const resultados = products.filter(product =>
    product.name.toLowerCase().includes(input)
  );

  resultados.forEach(product => {
    const div = document.createElement("div");
    div.innerText = product.name;

    div.onclick = () => {
      document.querySelector(".busqueda").value = product.name;
      contenedor.innerHTML = "";
    };

    contenedor.appendChild(div);
  });
}


