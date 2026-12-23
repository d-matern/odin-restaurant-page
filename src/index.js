import "./styles.css";
import { homePage } from "./home-page.js";
import { menuPage } from "./menu-page.js";
import { aboutPage } from "./about-page.js";

console.log("odin-restaurant-page");

if (process.env.NODE_ENV !== "production") {
  console.log("Looks like we are in development mode!");
}

const navigationElement = document.getElementById("navigation");
const contentElement = document.getElementById("content");

const pages = { home: homePage, menu: menuPage, about: aboutPage };

navigationElement.addEventListener("click", (e) => {
  const btnTab = e.target.closest("[data-tab]");
  if (!btnTab) return;

  const tab = btnTab.dataset.tab;
  let page = pages[tab];

  if (typeof page === "function") page = page();

  if (!page) {
    const notFound = document.createElement("h1");
    notFound.textContent = `Page '${tab.toUpperCase()}' not found 404`;
    page = notFound;
  }

  contentElement.replaceChildren(page);
});

contentElement.appendChild(pages.home());
