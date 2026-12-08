// Complete Menu Data from Chai & Co. Menu Card
const menuItems = [
  // Hot Beverages
  { name: "Special Chai", price: "₹10", category: "hot-beverages", desc: "Milk, chaipatti, sugar, adhrak & ilaichi" },
  { name: "Super Special Chai", price: "₹15", category: "hot-beverages", desc: "" },
  { name: "Lemon Chai", price: "₹10", category: "hot-beverages", desc: "Refreshing lemon tea" },
  { name: "Rose Chai", price: "₹20", category: "hot-beverages", desc: "" },
  { name: "Paan Chai", price: "₹20", category: "hot-beverages", desc: "" },
  { name: "Souf Chai", price: "₹20", category: "hot-beverages", desc: "" },
  { name: "Green Chai", price: "₹20", category: "hot-beverages", desc: "" },
  { name: "Chocolate Chai", price: "₹25", category: "hot-beverages", desc: "" },
  { name: "Coffee", price: "₹20", category: "hot-beverages", desc: "" },
  { name: "Chocolate Coffee", price: "₹25", category: "hot-beverages", desc: "" },

  // Shakes & Frappes
  { name: "Classic Cold Coffee", price: "₹89", category: "shakes", desc: "" },
  { name: "Cold Coffee With Ice-Cream", price: "₹99", category: "shakes", desc: "" },
  { name: "Cold Chocolate", price: "₹99", category: "shakes", desc: "" },
  { name: "Mocha Frappe", price: "₹99", category: "shakes", desc: "" },
  { name: "Oreo Shake", price: "₹109", category: "shakes", desc: "" },
  { name: "Kit-Kat Shake", price: "₹109", category: "shakes", desc: "" },
  { name: "Brownie Shake", price: "₹119", category: "shakes", desc: "" },
  { name: "Choco-Chips Shake", price: "₹119", category: "shakes", desc: "" },
  { name: "5-Star Shake", price: "₹129", category: "shakes", desc: "" },
  { name: "Nutella Shake", price: "₹149", category: "shakes", desc: "" },

  // Cold Beverages
  { name: "Hot Chocolate", price: "₹79", category: "beverages", desc: "" },
  { name: "Mojito", price: "₹89", category: "beverages", desc: "Lemon, Raspberry, Peach, Watermelon, Greenapple, Mango, Blue-Curacao" },
  { name: "Redbull Mojito", price: "₹179", category: "beverages", desc: "" },
  { name: "Iced Tea", price: "₹89", category: "beverages", desc: "Lemon, Raspberry, Peach, Watermelon, Greenapple, Mango, Blue-Curacao" },

  // Fries & Nachos
  { name: "French Fries", price: "₹59", category: "fries-nachos", desc: "" },
  { name: "Peri-Peri Fries", price: "₹69", category: "fries-nachos", desc: "" },
  { name: "Loaded Fries", price: "₹89", category: "fries-nachos", desc: "" },
  { name: "Potato Twister", price: "₹89", category: "fries-nachos", desc: "" },
  { name: "Cheese Nachos", price: "₹79", category: "fries-nachos", desc: "" },
  { name: "Salsa Nachos", price: "₹89", category: "fries-nachos", desc: "" },
  { name: "Double Cheese Nachos", price: "₹99", category: "fries-nachos", desc: "" },
  { name: "Loaded Nachos", price: "₹109", category: "fries-nachos", desc: "" },

  // Grilled Sandwiches & Toasties
  { name: "Bread Butter", price: "₹39", category: "sandwiches", desc: "" },
  { name: "Bread Jam", price: "₹39", category: "sandwiches", desc: "" },
  { name: "Bombay Masala Sandwich", price: "₹49", category: "sandwiches", desc: "" },
  { name: "Cheese Corn Sandwich", price: "₹69", category: "sandwiches", desc: "" },
  { name: "Chocolate Sandwich", price: "₹79", category: "sandwiches", desc: "" },
  { name: "Mexican Sandwich", price: "₹89", category: "sandwiches", desc: "" },
  { name: "Double Decker Sandwich", price: "₹99", category: "sandwiches", desc: "" },
  { name: "Pizza Sandwich", price: "₹109", category: "sandwiches", desc: "" },
  { name: "Cheese Garlic Bread", price: "₹79", category: "sandwiches", desc: "" },
  { name: "Veg Delight Garlic Bread", price: "₹89", category: "sandwiches", desc: "" },
  { name: "Paneer Tikka Garlic Bread", price: "₹99", category: "sandwiches", desc: "" },
  { name: "Spicy Paneer Garlic Bread", price: "₹99", category: "sandwiches", desc: "" },
  { name: "Cheese Burst Garlic Bread", price: "₹99", category: "sandwiches", desc: "" },
  { name: "Extravaganza Garlic Bread", price: "₹109", category: "sandwiches", desc: "" },

  // Burgers & Wraps
  { name: "Aaloo Tikki Burger", price: "₹59", category: "burgers-wraps", desc: "" },
  { name: "Chilli Lava Burger", price: "₹79", category: "burgers-wraps", desc: "" },
  { name: "Veg Surprise Burger", price: "₹79", category: "burgers-wraps", desc: "" },
  { name: "American Cheese Burger", price: "₹99", category: "burgers-wraps", desc: "" },
  { name: "In n Out Burger", price: "₹99", category: "burgers-wraps", desc: "" },
  { name: "Paneer Tikka Burger", price: "₹109", category: "burgers-wraps", desc: "" },
  { name: "Mexican Burger", price: "₹109", category: "burgers-wraps", desc: "" },
  { name: "Mahaveer Ji Burger", price: "₹119", category: "burgers-wraps", desc: "" },
  { name: "Hash Brown Wrap", price: "₹89", category: "burgers-wraps", desc: "" },
  { name: "Paneer Wrap", price: "₹109", category: "burgers-wraps", desc: "" },
  { name: "Crispy Paneer Wrap", price: "₹119", category: "burgers-wraps", desc: "" },

  // Maggie & Pastas
  { name: "Classic Maggie", price: "₹49", category: "maggie-pasta", desc: "" },
  { name: "Masala Maggie", price: "₹59", category: "maggie-pasta", desc: "" },
  { name: "Chilli Garlic Maggie", price: "₹69", category: "maggie-pasta", desc: "" },
  { name: "Vegetable Maggie", price: "₹69", category: "maggie-pasta", desc: "" },
  { name: "Punjabi Maggie", price: "₹79", category: "maggie-pasta", desc: "" },
  { name: "Cheese Corn Maggie", price: "₹79", category: "maggie-pasta", desc: "Add Extra Cheese for ₹15" },
  { name: "Alfredo Pasta", price: "₹99", category: "maggie-pasta", desc: "" },
  { name: "Arabiata Pasta", price: "₹109", category: "maggie-pasta", desc: "" },
  { name: "Cheese Corn Pasta", price: "₹109", category: "maggie-pasta", desc: "" },
  { name: "Pink Sauce Pasta", price: "₹119", category: "maggie-pasta", desc: "" },
  { name: "Chilli Paneer Pasta", price: "₹119", category: "maggie-pasta", desc: "" },

  // Chinese
  { name: "Veg Noodles", price: "₹79", category: "chinese", desc: "" },
  { name: "Hakka Noodles", price: "₹89", category: "chinese", desc: "" },
  { name: "Schezwan Noodles", price: "₹99", category: "chinese", desc: "" },
  { name: "Fried Rice", price: "₹89", category: "chinese", desc: "" },
  { name: "Schezwan Fried Rice", price: "₹99", category: "chinese", desc: "" },
  { name: "Manchurian", price: "₹89", category: "chinese", desc: "" },
  { name: "Paneer Chilli", price: "₹109", category: "chinese", desc: "" },
  { name: "Smoky Paneer Chilli", price: "₹129", category: "chinese", desc: "" },
  { name: "Diet Paneer", price: "₹79", category: "chinese", desc: "" }
];

// Render Menu Items
const menuGrid = document.getElementById("menuGrid");
const tabs = document.querySelectorAll(".tab");

function renderMenu(category = "all") {
  menuGrid.innerHTML = "";
  const filtered = category === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === category);

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-item";
    card.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        ${item.desc ? `<small>${item.desc}</small>` : ""}
      </div>
      <span class="price">${item.price}</span>
    `;
    menuGrid.appendChild(card);
  });
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenu(tab.dataset.category);
  });
});

// Initial render
renderMenu();

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.querySelector(".nav-links");
mobileMenuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));

// Reservation Modal Logic
const modal = document.getElementById("reserveModal");
const openBtns = document.querySelectorAll(".open-reserve");
const closeBtn = document.getElementById("closeModal");

openBtns.forEach(btn => btn.addEventListener("click", () => modal.classList.add("show")));
closeBtn.addEventListener("click", () => modal.classList.remove("show"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

// Send Reservation to WhatsApp
const CAFE_WHATSAPP = "919999999999"; // REPLACE WITH YOUR CAFE NUMBER (with 91 country code)

document.getElementById("reservationForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("guestName").value;
  const phone = document.getElementById("guestPhone").value;
  const date = document.getElementById("resDate").value;
  const time = document.getElementById("resTime").value;
  const guests = document.getElementById("guestCount").value;

  const message = `Hello Chai & Co.! I'd like to reserve a table:%0A%0A` +
                  `*Name:* ${name}%0A` +
                  `*Phone:* ${phone}%0A` +
                  `*Date:* ${date}%0A` +
                  `*Time:* ${time}%0A` +
                  `*Guests:* ${guests}`;

  window.open(`https://wa.me{CAFE_WHATSAPP}?text=${message}`, "_blank");
  modal.classList.remove("show");
});
