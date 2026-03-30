//index.js
import "./styles.css";
import { loadHomePage } from "../modules/homepage.js";
import { loadMenu } from "../modules/menu.js";

document.addEventListener("DOMContentLoaded", loadHomePage);

const menuButton = document.querySelector(".btn-menu");
menuButton.addEventListener("click", loadMenu);

const homeButton = document.querySelector(".btn-home");
homeButton.addEventListener("click", loadHomePage);
