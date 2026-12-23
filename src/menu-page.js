export const menuPage = () => {
  const menuPageElement = document.createElement("div");
  const menuPageTitle = document.createElement("h1");
  const menuPageDescription = document.createElement("p");
  const menuPageList = document.createElement("ul");

  const items = [
    "Ужин с премиальной говядиной",
    "Ужин с коллекцией русских вин",
    "Русская классика",
    "Ужин «Шампань и Бургундия»",
  ];

  menuPageList.append(
    ...items.map((item) => {
      const menuPageListItem = document.createElement("li");
      menuPageListItem.textContent = item;
      return menuPageListItem;
    }),
  );

  menuPageTitle.textContent = "Menu";
  menuPageTitle.style.textTransform = "uppercase";

  menuPageDescription.textContent =
    "Дорогие гости! В этом разделе мы собрали меню ужинов, отображающих концепции ресторанов — каждый из них можно заказать для вашего мероприятия. А банкетные и фуршетные предложения дают возможность составить отдельное меню под ваши предпочтения.";
  menuPageDescription.style.fontSize = "2rem";

  menuPageElement.setAttribute("id", "menu-page");
  menuPageElement.append(menuPageTitle, menuPageDescription, menuPageList);

  return menuPageElement;
};
