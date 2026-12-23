export const homePage = () => {
  const homePageElement = document.createElement("div");
  const homePageTitle = document.createElement("h1");
  const homePageDescription = document.createElement("p");

  homePageTitle.textContent = "Restaurant Page — площадка для мероприятий";
  homePageTitle.style.textTransform = "uppercase";

  homePageDescription.textContent =
    "Атмосферное пространство в центре Town для корпоративных и частных событий любого масштаба";
  homePageDescription.style.fontSize = "2rem";

  homePageElement.setAttribute("id", "home-page");
  homePageElement.append(homePageTitle, homePageDescription);

  return homePageElement;
};
