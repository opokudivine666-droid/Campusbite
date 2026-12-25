// The vendor's WhatsApp number: 233, then the number without the first 0
const VENDOR_PHONE = "233592339135";
const KEY = "campusbite-cart";

// Sample menu. Change the names and prices here.
const MENU = [
  { id: "jollof", image: "jollof.jpg", name: "Jollof rice and chicken", price: 35, category: "Meals" },
  { id: "waakye", image: "waakye.jpg", name: "Waakye", price: 25, category: "Meals" },
  { id: "fried-rice", image: "fried-rice.jpg", name: "Fried rice and chicken", price: 32, category: "Meals" },
  { id: "banku", image: "banku.jpg", name: "Banku and tilapia", price: 40, category: "Meals" },
  { id: "pizza", image: "pizza.jpg", name: "Meat lovers pizza", price: 70, category: "Meals" },
  { id: "kelewele", image: "kelewele.jpg", name: "Kelewele", price: 10, category: "Snacks" },
  { id: "pie", image: "pie.jpg", name: "Meat pie", price: 8, category: "Snacks" },
  { id: "sobolo", image: "sobolo.webp", name: "Sobolo", price: 5, category: "Drinks" },
  { id: "water", image: "water.jpg", name: "Bottled water", price: 3, category: "Drinks" }
];

// ----- Saving and loading -----
// The cart looks like this: { jollof: 2, water: 1 }
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    const clean = {};
    MENU.forEach(item => {
      const quantity = saved[item.id];
      // only keep whole numbers from 1 to 20
      if (Number.isInteger(quantity) && quantity > 0 && quantity <= 20) {
        clean[item.id] = quantity;
      }
    });
    return clean;
  } catch (error) {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(KEY, JSON.stringify(cart));
  } catch (error) {
    alert("Your cart could not be saved.");
  }
}

let cart = loadCart();

// The menu items that are in the cart
function cartItems() {
  return MENU.filter(item => cart[item.id] > 0);
}

function cartTotal() {
  return cartItems().reduce((sum, item) => sum + item.price * cart[item.id], 0);
}

// textContent shows text as plain text, so it can never run as code
function addElement(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.appendChild(element);
  return element;
}

// Used by the menu and home pages
function addToCart(item) {
  cart[item.id] = Math.min((cart[item.id] || 0) + 1, 20); // 20 at most
  saveCart();
  document.getElementById("status").textContent = item.name + " in cart: " + cart[item.id];
}

// ----- Menu page -----
function setUpMenu(list) {
  const search = document.getElementById("search");
  const category = document.getElementById("category");

  function showMenu() {
    list.textContent = "";
    const words = search.value.trim().toLowerCase();

    const shown = MENU.filter(item =>
      item.name.toLowerCase().includes(words) &&
      (category.value === "all" || item.category === category.value)
    );

    if (shown.length === 0) addElement(list, "li", "No food matches your search.");

    shown.forEach(item => {
      const card = addElement(list, "li", "");
      const picture = addElement(card, "img", "");
      picture.src = "images/" + item.image;
      picture.alt = ""; // the name below already says what it is
      addElement(card, "span", item.category);
      addElement(card, "h2", item.name);
      addElement(card, "p", "GH₵ " + item.price);

      const button = addElement(card, "button", "Add to cart");
      button.setAttribute("aria-label", "Add " + item.name + " to cart");
      button.addEventListener("click", () => {
        addToCart(item);
      });
    });
  }

  search.addEventListener("input", showMenu);
  category.addEventListener("change", showMenu);
  showMenu();
}

// ----- Cart page -----
function showCart() {
  const list = document.getElementById("cart-list");
  list.textContent = "";

  if (cartItems().length === 0) addElement(list, "li", "Your cart is empty.");

  cartItems().forEach(item => {
    const row = addElement(list, "li", "");
    addElement(row, "span", item.name + " (GH₵ " + item.price + ")");

    // Makes a button that changes the quantity
    function quantityButton(text, label, newQuantity) {
      const button = addElement(row, "button", text);
      button.setAttribute("aria-label", label + " " + item.name);
      button.addEventListener("click", () => {
        cart[item.id] = newQuantity;
        saveCart();
        showCart();
        // the list was redrawn, so put keyboard focus back
        const same = document.querySelector('[aria-label="' + label + " " + item.name + '"]');
        const next = same || document.querySelector("#cart-list button") || document.getElementById("name");
        next.focus();
      });
    }

    quantityButton("-", "One less", cart[item.id] - 1);
    addElement(row, "span", cart[item.id]);
    quantityButton("+", "One more", Math.min(cart[item.id] + 1, 20));
    quantityButton("Remove", "Remove", 0);
  });

  document.getElementById("total").textContent = cartTotal();
}

// ----- Order form -----
function setUpOrder(form) {
  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const time = document.getElementById("time");
  const message = document.getElementById("message");

  // Show an error and move to the field that needs fixing
  function showError(text, field) {
    message.textContent = text;
    if (field) field.focus();
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    message.textContent = "";

    const now = new Date();
    const timeNow = now.toTimeString().slice(0, 5); // for example "14:05"

    if (cartItems().length === 0) return showError("Add some food to your cart first.");
    if (name.value.trim() === "") return showError("Please enter your name.", name);
    if (!/^0\d{9}$/.test(phone.value.trim())) {
      return showError("Enter a 10-digit phone number starting with 0.", phone);
    }
    if (time.value === "" || time.value <= timeNow) {
      return showError("Choose a pickup time later today.", time);
    }

    const lines = cartItems().map(item => cart[item.id] + " x " + item.name);
    const order =
      "New CampusBite order\n" +
      lines.join("\n") +
      "\nTotal: GH₵ " + cartTotal() +
      "\nName: " + name.value.trim() +
      "\nPhone: " + phone.value.trim() +
      "\nPickup: " + time.value;

    // Opens WhatsApp with the message ready. The student still presses send.
    location.href = "https://wa.me/" + VENDOR_PHONE + "?text=" + encodeURIComponent(order);
  });
}

// ----- Run the right code for the page we are on -----
const menuList = document.getElementById("menu-list");
const orderForm = document.getElementById("order-form");

if (menuList) setUpMenu(menuList);

// "Add" buttons on the home page
document.querySelectorAll("[data-add]").forEach(button => {
  const item = MENU.find(food => food.id === button.dataset.add);
  button.addEventListener("click", () => addToCart(item));
});
if (orderForm) {
  showCart();
  setUpOrder(orderForm);
}
