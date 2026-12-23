export const aboutPage = () => {
  const aboutPageElement = document.createElement("div");
  const aboutPageTitle = document.createElement("h1");
  const aboutPageDescription = document.createElement("div");

  const paragraphs = [
    "Новая площадка для мероприятий в историческом центре. Пространство расположено у Английской набережной, рядом с Дворцом бракосочетания №1.",
    "Это современная локация для торжественных и деловых мероприятий, оборудованная профессиональным звуковым и световым оборудованием.",
    "У нас гибкое зонирование пространства, где можно организовать банкеты до 100 гостей и фуршеты до 150 гостей. Мы предлагаем готовые пакеты организации «под ключ».",
  ];

  aboutPageTitle.textContent = "О площадке";
  aboutPageTitle.style.textTransform = "uppercase";

  aboutPageDescription.append(
    ...paragraphs.map((item) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = item;
      paragraph.style.fontSize = "1.5rem";
      return paragraph;
    }),
  );

  aboutPageElement.setAttribute("id", "about-page");
  aboutPageElement.append(aboutPageTitle, aboutPageDescription);

  return aboutPageElement;
};
