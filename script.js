// ==========================================
// REQUIRED TOP-LEVEL CALCULATION FUNCTIONS
// ==========================================

/**
 * Calculates item amount from price and quantity.
 */
function calculateItemAmount(price, quantity) {
  return price * quantity;
}

/**
 * Calculates discount based on subtotal brackets.
 */
function calculateDiscount(subtotal) {
  let discountRate = 0;

  if (subtotal >= 5000) {
    discountRate = 0.10;
  } else if (subtotal >= 3000) {
    discountRate = 0.07;
  } else if (subtotal >= 1000) {
    discountRate = 0.05;
  } else {
    discountRate = 0.00;
  }

  return subtotal * discountRate;
}

/**
 * Determines delivery fee based on selection.
 */
function getDeliveryFee(option) {
  const opt = Number(option);
  switch (opt) {
    case 1:
      return 0;      // Store Pickup
    case 2:
      return 80;     // Standard Delivery
    case 3:
      return 150;    // Express Delivery
    default:
      return 0;
  }
}

// ==========================================
// EVENT HANDLERS & DOM INTERACTION
// ==========================================

const customerNameInput = document.getElementById("customerName");
const productCountInput = document.getElementById("productCount");
const productsContainer = document.getElementById("productsContainer");
const deliveryOptionSelect = document.getElementById("deliveryOption");
const calculateBtn = document.getElementById("calculateBtn");
const validationMessage = document.getElementById("validationMessage");
const orderSummary = document.getElementById("orderSummary");

// Automatically render product fields when product count changes
productCountInput.addEventListener("input", generateProductFields);

/**
 * Generates input fields dynamically based on product count.
 */
function generateProductFields() {
  productsContainer.innerHTML = "";
  const count = parseInt(productCountInput.value, 10);

  if (isNaN(count) || count <= 0) {
    return;
  }

  for (let i = 0; i < count; i++) {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <h3>Product ${i + 1}</h3>
      <div class="form-group">
        <label for="productName-${i}">Product Name</label>
        <input type="text" id="productName-${i}" placeholder="Product Name" />
      </div>
      <div class="form-group">
        <label for="productPrice-${i}">Price</label>
        <input type="number" id="productPrice-${i}" step="0.01" min="0" placeholder="Price" />
      </div>
      <div class="form-group">
        <label for="productQuantity-${i}">Quantity</label>
        <input type="number" id="productQuantity-${i}" min="1" placeholder="Quantity" />
      </div>
    `;

    productsContainer.appendChild(card);
  }
}

/**
 * Handles validation, computations, and order summary display on button click.
 */
calculateBtn.addEventListener("click", function () {
  // Clear previous outputs
  validationMessage.textContent = "";
  orderSummary.textContent = "";

  const customerName = customerNameInput.value.trim();
  const countRaw = productCountInput.value.trim();
  const productCount = parseInt(countRaw, 10);

  // 1. Validate General Inputs
  if (customerName === "") {
    validationMessage.textContent = "Please enter the customer name.";
    return;
  }

  if (countRaw === "" || isNaN(productCount) || productCount <= 0) {
    validationMessage.textContent = "Please enter a valid number of products (greater than 0).";
    return;
  }

  let subtotal = 0;
  let itemsSummaryText = "";

  // 2. Validate and Process Products via Loop
  for (let i = 0; i < productCount; i++) {
    const nameEl = document.getElementById(`productName-${i}`);
    const priceEl = document.getElementById(`productPrice-${i}`);
    const qtyEl = document.getElementById(`productQuantity-${i}`);

    if (!nameEl || !priceEl || !qtyEl) {
      validationMessage.textContent = "Product inputs missing. Please generate the products properly.";
      return;
    }

    const name = nameEl.value.trim();
    const price = parseFloat(priceEl.value);
    const quantity = parseInt(qtyEl.value, 10);

    if (name === "") {
      validationMessage.textContent = `Please enter a name for Product #${i + 1}.`;
      return;
    }

    if (isNaN(price) || price <= 0) {
      validationMessage.textContent = `Please enter a valid positive price for ${name || "Product " + (i + 1)}.`;
      return;
    }

    if (isNaN(quantity) || quantity <= 0) {
      validationMessage.textContent = `Please enter a valid positive quantity for ${name || "Product " + (i + 1)}.`;
      return;
    }

    // Call required item calculation function
    const itemAmount = calculateItemAmount(price, quantity);
    subtotal += itemAmount; // Accumulator

    itemsSummaryText += `${i + 1}. ${name}\n`;
    itemsSummaryText += `   Price: ₱${price.toFixed(2)}\n`;
    itemsSummaryText += `   Quantity: ${quantity}\n`;
    itemsSummaryText += `   Amount: ₱${itemAmount.toFixed(2)}\n\n`;
  }

  // 3. Perform Final Calculations
  const discountAmount = calculateDiscount(subtotal);
  const selectedOption = deliveryOptionSelect.value;
  const deliveryFee = getDeliveryFee(selectedOption);
  const finalAmount = subtotal - discountAmount + deliveryFee;

  // Compute Discount Rate String for Output
  let discountRateStr = "0%";
  if (subtotal >= 5000) {
    discountRateStr = "10%";
  } else if (subtotal >= 3000) {
    discountRateStr = "7%";
  } else if (subtotal >= 1000) {
    discountRateStr = "5%";
  }

  // Map option to delivery text
  let deliveryTypeText = "Store Pickup";
  if (selectedOption === "2") {
    deliveryTypeText = "Standard Delivery";
  } else if (selectedOption === "3") {
    deliveryTypeText = "Express Delivery";
  }

  // 4. Render Final Summary Output
  const summaryOutput = 
`MINI STORE CHECKOUT SYSTEM

Customer: ${customerName}

${itemsSummaryText.trim()}

ORDER SUMMARY
Subtotal: ₱${subtotal.toFixed(2)}
Discount Rate: ${discountRateStr}
Discount Amount: ₱${discountAmount.toFixed(2)}
Delivery Type: ${deliveryTypeText}
Delivery Fee: ₱${deliveryFee.toFixed(2)}
Final Amount: ₱${finalAmount.toFixed(2)}`;

  orderSummary.textContent = summaryOutput;
});
