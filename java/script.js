// ==================================
// YUM JUNCTION
// MODULE 1: VARIABLES AND SCOPE
// ==================================

// Global Variables
var canteenName = "Yum Junction";

let foodItem = "Veg Fried Rice";

const gstRate = 5;

let price = 80;
let quantity = 2;


// Function to explore variable scope
function exploreScope() {

    console.log("===== YUM JUNCTION =====");

    // Demonstrating Variables
    console.log("Canteen Name:", canteenName);
    console.log("Food Item:", foodItem);
    console.log("Price:", price);
    console.log("Quantity:", quantity);
    console.log("GST Rate:", gstRate);

    // Global Scope
    function displayCanteen() {
        console.log("Global Scope:", canteenName);
    }

    displayCanteen();

    // Function Scope
    function calculateBill() {
        let total = price * quantity;
        console.log("Function Scope - Total:", total);
    }

    calculateBill();

    // Block Scope
    if (true) {
        let discount = 50;
        const gst = 5;

        console.log("Block Scope - Discount:", discount);
        console.log("Block Scope - GST:", gst);
    }

    // Lexical Scope
    function cart() {
        let total = 500;

        function displayTotal() {
            console.log("Lexical Scope - Total:", total);
        }

        displayTotal();
    }

    cart();

    console.log("===== END OF MODULE 1 =====");
}
// ==================================
// MODULE 2: JAVASCRIPT FUNCTIONS
// ==================================

// 1. Function Declaration
function executeDeclaration() {
    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    console.log("Function Declaration");
    console.log("Total:", calculateTotal(100, 2));
}


// 2. Function Expression
function executeExpression() {
    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    console.log("Function Expression");
    console.log("GST:", calculateGST(500));
}


// 3. Arrow Function
function executeArrow() {
    const calculateDiscount = (amount) => amount * 0.10;

    console.log("Arrow Function");
    console.log("Discount:", calculateDiscount(500));
}


// 4. Anonymous Function
function executeAnonymous() {
    console.log("Anonymous Function");

    document.getElementById("anonymousResult")
        .textContent = "Order button clicked!";

    console.log("Order button clicked");
}


// 5. Immediately Invoked Function Expression
(function() {
    console.log("Yum Junction Application Initialized");
})();
// ==================================
// MODULE 3: JAVASCRIPT EVENTS
// ==================================

// 1. Mouse Events

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    document.getElementById("mouseResult").textContent =
        "Button clicked!";
});

mouseBtn.addEventListener("dblclick", function() {
    document.getElementById("mouseResult").textContent =
        "Button double clicked!";
});

mouseBtn.addEventListener("mouseover", function() {
    this.style.backgroundColor = "orange";
});

mouseBtn.addEventListener("mouseout", function() {
    this.style.backgroundColor = "";
});

mouseBtn.addEventListener("mousedown", function() {
    console.log("Mouse button pressed");
});

mouseBtn.addEventListener("mouseup", function() {
    console.log("Mouse button released");
});

mouseBtn.addEventListener("mousemove", function() {
    console.log("Mouse moving over button");
});


// 2. Keyboard Events

const keyInput = document.getElementById("keyInput");

keyInput.addEventListener("keydown", function(event) {
    document.getElementById("keyResult").textContent =
        "Key pressed: " + event.key;
});

keyInput.addEventListener("keyup", function(event) {
    console.log("Key released:", event.key);
});


// 3. Form Events

const eventForm = document.getElementById("eventForm");

const customerName = document.getElementById("customerName");

customerName.addEventListener("focus", function() {
    this.style.backgroundColor = "lightyellow";
});

customerName.addEventListener("blur", function() {
    this.style.backgroundColor = "";
});

eventForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formResult").textContent =
        "Welcome, " + customerName.value + "!";
});
// ==================================
// MODULE 4: EVENT TRIGGERS
// ==================================

// 1. Inline Event Handling

function showInlineMessage() {
    document.getElementById("triggerResult").textContent =
        "Inline event executed successfully!";
}


// 2. DOM Event Property

document.getElementById("domEventBtn").onclick = function() {
    document.getElementById("triggerResult").textContent =
        "DOM event property executed!";
};


// 3. addEventListener()

const listenerBtn = document.getElementById("listenerBtn");

function showListenerMessage() {
    document.getElementById("triggerResult").textContent =
        "Event listener executed successfully!";
}

listenerBtn.addEventListener("click", showListenerMessage);


// 4. removeEventListener()

document.getElementById("removeListenerBtn")
    .addEventListener("click", function() {

        listenerBtn.removeEventListener(
            "click",
            showListenerMessage
        );

        document.getElementById("triggerResult").textContent =
            "Event listener removed!";
    });


// 5. click() Method

const cartBtn = document.getElementById("cartBtn");

cartBtn.addEventListener("click", function() {
    document.getElementById("triggerResult").textContent =
        "Item added to cart!";
});

document.getElementById("autoAddBtn")
    .addEventListener("click", function() {

        cartBtn.click();
    });


// 6. dispatchEvent()

const cartDemo = document.getElementById("cartDemo");

cartDemo.addEventListener("itemAdded", function() {
    document.getElementById("triggerResult").textContent =
        "Cart updated using dispatchEvent()!";
});

document.getElementById("triggerBtn")
    .addEventListener("click", function() {

        const event = new Event("itemAdded");

        cartDemo.dispatchEvent(event);
    });


// 7. Custom Events

document.addEventListener("orderPlaced", function(event) {

    document.getElementById("triggerResult").textContent =
        "Order ID: " + event.detail.orderId +
        " | Status: " + event.detail.status;

});

document.getElementById("customEventBtn")
    .addEventListener("click", function() {

        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: 101,
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);
    });
    // MODULE 5: JavaScript Popup Boxes

// 1. Alert Box
function showAlert() {
    alert("Order placed successfully!");
}

// 2. Confirm Box
function confirmOrder() {
    let result = confirm("Do you want to place the order?");

    if (result) {
        console.log("Order Confirmed");
        document.getElementById("popupResult").textContent =
            "Your order is confirmed!";
    } else {
        console.log("Order Cancelled");
        document.getElementById("popupResult").textContent =
            "Your order was cancelled.";
    }
}

// 3. Prompt Box
function getCustomerName() {
    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("popupResult").textContent =
            "Welcome to Yum Junction, " + customerName + "!";
    } else {
        document.getElementById("popupResult").textContent =
            "No name entered.";
    }
}
// MODULE 5: JavaScript Popup Boxes

// 1. Alert Box
function showAlert() {
    alert("Order placed successfully!");
}

// 2. Confirm Box
function confirmOrder() {
    let result = confirm("Do you want to place the order?");

    if (result) {
        console.log("Order Confirmed");
        document.getElementById("popupResult").textContent =
            "Your order is confirmed!";
    } else {
        console.log("Order Cancelled");
        document.getElementById("popupResult").textContent =
            "Your order was cancelled.";
    }
}

// 3. Prompt Box
function getCustomerName() {
    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("popupResult").textContent =
            "Welcome to Yum Junction, " + customerName + "!";
    } else {
        document.getElementById("popupResult").textContent =
            "No name entered.";
    }
}
// MINI PROJECT: FOOD MENU & SHOPPING CART

let cart = [];

function addToCart(itemName, itemPrice) {

    let existingItem = cart.find(item => item.name === itemName);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: itemName,
            price: itemPrice,
            quantity: 1
        });
    }

    displayCart();
}

function displayCart() {

    let cartItems = document.getElementById("cartItems");
    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function(item, index) {

        let subtotal = item.price * item.quantity;
        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>

                <button onclick="decreaseQuantity(${index})">-</button>

                <span> ${item.quantity} </span>

                <button onclick="increaseQuantity(${index})">+</button>

                <p>Subtotal: ₹${subtotal}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

  document.getElementById("cartTotal").textContent =
    "Total: ₹" + total;

// Calculate GST
let gst = total * 0.05;

// Calculate Discount
let discount = total * 0.10;

// Calculate Final Bill
let finalAmount = total + gst - discount;

document.getElementById("gstAmount").textContent =
    "GST (5%): ₹" + gst.toFixed(2);

document.getElementById("discountAmount").textContent =
    "Discount (10%): ₹" + discount.toFixed(2);

document.getElementById("finalBill").textContent =
    "Final Bill: ₹" + finalAmount.toFixed(2);
}
function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}
// Place Order Function

function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add food items.");
        return;
    }

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter your name to continue.");
        return;
    }

    let confirmation = confirm(
        "Hello " + customerName +
        "! Do you want to confirm your order?"
    );

    if (confirmation) {

        alert(
            "Congratulations " + customerName +
            "! Your order has been placed successfully!"
        );

        document.getElementById("orderResult").textContent =
            "Thank you " + customerName +
            "! Your order is confirmed at Yum Junction.";

        cart = [];
        displayCart();

    } else {

        document.getElementById("orderResult").textContent =
            "Order cancelled.";

    }
}
// ==================================
// TYPEWRITER.JS ANIMATION
// ==================================

const typingEffect = new Typewriter(
    "#typingText",
    {
        loop: true,
        delay: 75,
        deleteSpeed: 50
    }
);

typingEffect
    .typeString("Welcome to Yum Junction!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Order Your Favourite Food!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Fresh Food, Happy Campus!")
    .pauseFor(1500)
    .deleteAll()
    .start();

    // ==================================
// PARTICLES.JS ANIMATION
// ==================================

particlesJS("particles-js", {

    "particles": {
        "number": {
            "value": 50,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },

        "color": {
            "value": "#9ed30c"
        },

        "shape": {
            "type": "circle"
        },

        "opacity": {
            "value": 0.6
        },

        "size": {
            "value": 4,
            "random": true
        },

        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#228B22",
            "opacity": 0.4,
            "width": 1
        },

        "move": {
            "enable": true,
            "speed": 3,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out"
        }
    },

    "interactivity": {
        "detect_on": "canvas",

        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },

            "onclick": {
                "enable": true,
                "mode": "push"
            }
        },

        "modes": {
            "grab": {
                "distance": 140
            },

            "push": {
                "particles_nb": 4
            }
        }
    },

    "retina_detect": true

});
// ==================================
// VANILLA TILT.JS ANIMATION
// ==================================

VanillaTilt.init(document.querySelectorAll(".menu-item"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2
});