function getItemList() {
  const savedItems = localStorage.getItem("items");
  return savedItems === null ? [] : JSON.parse(savedItems);
}

function createQuantityButton(label, action, itemId, accessibleName) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `btn ${action}-btn`;
  button.textContent = label;
  button.dataset.itemId = itemId;
  button.setAttribute("aria-label", accessibleName);
  return button;
}

function createItemDiv(item) {
  const productDiv = document.createElement("div");
  productDiv.classList.add("cart-item");

  const name = document.createElement("h3");
  name.textContent = item.name;

  const description = document.createElement("p");
  description.textContent = item.description;

  const price = document.createElement("p");
  price.textContent = `Price: ₹${item.price}`;

  const subtotal = document.createElement("p");
  subtotal.textContent = `Total: ₹${Number(item.price) * item.unit}`;

  const quantityController = document.createElement("div");
  quantityController.className = "quantity-controller";
  quantityController.append(
    createQuantityButton("-", "decrease", item.item_id, "Decrease quantity"),
  );

  const quantity = document.createElement("span");
  quantity.className = "quantity";
  quantity.textContent = item.unit;
  quantityController.append(quantity);

  quantityController.append(
    createQuantityButton("+", "increase", item.item_id, "Increase quantity"),
  );

  productDiv.append(name, description, price, subtotal, quantityController);
  return productDiv;
}

function renderItems() {
  const list = getItemList();
  const cart = document.getElementById("cart");
  cart.replaceChildren();
  renderBill();

  if (list.length === 0) {
    const emptyMessage = document.createElement("h2");
    emptyMessage.textContent = "There is nothing in your cart.";

    const shopLink = document.createElement("a");
    shopLink.href = "/get";
    shopLink.textContent = "Go and shop now";

    cart.append(emptyMessage, shopLink);
    return;
  }

  list.forEach((item) => {
    cart.appendChild(createItemDiv(item));
  });
}

document.getElementById("cart").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-item-id]");
  if (!button) {
    return;
  }

  const list = getItemList();
  const itemIndex = list.findIndex(
    (item) => item.item_id === button.dataset.itemId,
  );
  if (itemIndex === -1) {
    return;
  }

  if (button.classList.contains("increase-btn")) {
    list[itemIndex].unit += 1;
  } else if (button.classList.contains("decrease-btn")) {
    list[itemIndex].unit -= 1;
    if (list[itemIndex].unit <= 0) {
      list.splice(itemIndex, 1);
    }
  }

  localStorage.setItem("items", JSON.stringify(list));
  renderItems();
});

renderItems();

function countTotal() {
  return getItemList().reduce((total, item) => {
    return total + Number(item.price) * Number(item.unit);
  }, 0);
}

function renderBill() {
  const bill = document.querySelector(".bill");
  bill.replaceChildren();
  const list = getItemList();
  if (list.length) {
    const orderBtn = document.getElementById("placeOrder")
    orderBtn.classList.remove("dsp_none")
    const total = document.createElement("div");
    total.textContent = `Total = ₹${countTotal().toFixed(2)}`;
    bill.appendChild(total);
  }
}

async function placeOrder() {
  const items = JSON.parse(localStorage.getItem("items")) || [];

  try {
    const response = await fetch("/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items: JSON.stringify(items)
      })
    });

    const result = await response.json();

    if (response.ok && result.success) {
      localStorage.removeItem("items");

      alert("Order placed successfully!");

      // Update your cart UI
      location.reload();
    } else {
      alert("Order failed!");
    }

  } catch (err) {
    console.log(err);
    alert("Something went wrong!");
  }
}
