import { loadMenu } from "../modules/menu.js";

function loadHomePage() {
  const masterDiv = document.querySelector("#content");
  masterDiv.textContent = "";

  // ELEMENT CREATION
  const containingDiv = document.createElement("div");
  const herocontent = document.createElement("div");
  herocontent.classList.add("hero-content");
  containingDiv.classList.add("hero");

  const heroH2 = document.createElement("h2");
  heroH2.classList.add("heroH2");
  const heroButton = document.createElement("button");
  heroButton.classList.add("heroButton");
  const heroText = document.createElement("p");
  heroText.classList.add("heroText");

  heroH2.textContent = "KRUSTY SOUL";
  heroText.textContent =
    "Elevate your dining experience. Krusty soul brings modern, locally-sourced flavors to your table. Join us for an evening of exceptional cuisine and handcrafted cocktails. ";
  heroButton.textContent = "View our menu";

  masterDiv.appendChild(containingDiv);
  containingDiv.appendChild(herocontent);
  herocontent.append(heroH2, heroText, heroButton);

  const menuButton2 = document.querySelector(".heroButton");
  menuButton2.addEventListener("click", loadMenu);
}

export { loadHomePage };
