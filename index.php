<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MINI STORE CHECKOUT SYSTEM</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; max-width: 600px; }
    .form-group { margin-bottom: 12px; }
    label { display: block; font-weight: bold; margin-bottom: 4px; }
    input, select { width: 100%; padding: 8px; box-sizing: border-box; }
    .product-card { border: 1px solid #ccc; padding: 12px; margin-bottom: 12px; border-radius: 4px; }
    #validationMessage { color: red; font-weight: bold; margin: 10px 0; }
    #orderSummary { background: #f9f9f9; padding: 15px; border: 1px solid #ddd; white-space: pre-wrap; margin-top: 15px; }
    button { padding: 10px 20px; font-weight: bold; cursor: pointer; }
  </style>
</head>
<body>

  <h1>MINI STORE CHECKOUT SYSTEM</h1>

  <div class="form-group">
    <label for="customerName">Customer Name</label>
    <input type="text" id="customerName" placeholder="Enter customer name" />
  </div>

  <div class="form-group">
    <label for="productCount">Number of Products</label>
    <input type="number" id="productCount" min="1" placeholder="Enter number of products" />
  </div>

  <!-- Container for dynamically generated product inputs -->
  <div id="productsContainer"></div>

  <div class="form-group">
    <label for="deliveryOption">Delivery Option</label>
    <select id="deliveryOption">
      <option value="1">Store Pickup</option>
      <option value="2">Standard Delivery</option>
      <option value="3">Express Delivery</option>
    </select>
  </div>

  <button id="calculateBtn">Calculate Order</button>

  <div id="validationMessage"></div>
  <div id="orderSummary"></div>

  <script src="script.js"></script>
</body>
</html>