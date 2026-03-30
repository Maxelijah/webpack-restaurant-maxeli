export function loadMenu() {
  const masterDiv = document.querySelector("#content");

  // clear previous content
  masterDiv.textContent = "";

  const menuDiv = document.createElement("div");
  menuDiv.classList.add("menu");

  const menuItems = [
    { name: "Krabby Patty", price: "$1.25" },
    { name: "Double Krabby Patty", price: "$2.00" },
    { name: "Triple Krabby Patty", price: "$3.00" },
    { name: "Kelp Fries", price: "$1.50" },
    { name: "Kelp Shake", price: "$2.50" },
    { name: "Salty Sea Dog", price: "$1.75" },
    { name: "Coral Bits", price: "$1.00" },
  ];

  menuItems.forEach((item) => {
    const menuItemDiv = document.createElement("div");
    menuItemDiv.classList.add("menuItem");

    const itemName = document.createElement("h3");
    itemName.textContent = item.name;

    const itemPrice = document.createElement("p");
    itemPrice.textContent = item.price;

    menuItemDiv.appendChild(itemName);
    menuItemDiv.appendChild(itemPrice);

    menuDiv.appendChild(menuItemDiv);
  });

  masterDiv.appendChild(menuDiv);
}
