function getItemList() {
  const savedItems = localStorage.getItem("items");
  return savedItems === null ? [] : JSON.parse(savedItems);
}

function renderItemControls(button, item) {
  const quantityController = button.nextElementSibling;
  button.classList.toggle("dsp_none", Boolean(item));
  quantityController.classList.toggle("dsp_none", !item);

  if (item) {
    quantityController.querySelector(".quantity").textContent = item.unit;
  }
}

function changeQuantity(button, change) {
  const itemId = button.getAttribute("itemId");        
  const itemList = getItemList();
  const itemIndex = itemList.findIndex((item) => item.item_id === itemId);

  if (itemIndex === -1) {
    if (change < 1) {
      return;
    }

    const priceElement = button.previousElementSibling;
    const descriptionElement = priceElement.previousElementSibling;
    const nameElement = descriptionElement.previousElementSibling;

    itemList.push({
      item_id: itemId,
      name: nameElement.textContent.trim(),
      description: descriptionElement.textContent.trim(),
      price: Number(priceElement.textContent.replace("Price -", "").trim()),
      unit: change
    });
  } else {
    itemList[itemIndex].unit += change;
    if (itemList[itemIndex].unit <= 0) {
      itemList.splice(itemIndex, 1);
    }
  }

  localStorage.setItem("items", JSON.stringify(itemList));
  renderItemControls(
    button,
    itemList.find((item) => item.item_id === itemId)
  );
}

document.querySelectorAll(".addBtn").forEach((button) => {
  const itemId = button.getAttribute("itemId");
  const quantityController = button.nextElementSibling;
  const item = getItemList().find((storedItem) => storedItem.item_id === itemId);

  renderItemControls(button, item);
  button.addEventListener("click", () => changeQuantity(button, 1));
  quantityController.querySelector(".increase-btn").addEventListener("click", () => {
    changeQuantity(button, 1);
  });
  quantityController.querySelector(".decrease-btn").addEventListener("click", () => {
    changeQuantity(button, -1);
  });
});


