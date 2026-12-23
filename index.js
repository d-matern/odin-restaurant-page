/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/about-page.js"
/*!***************************!*\
  !*** ./src/about-page.js ***!
  \***************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutPage: () => (/* binding */ aboutPage)\n/* harmony export */ });\nconst aboutPage = () => {\r\n  const aboutPageElement = document.createElement(\"div\");\r\n  const aboutPageTitle = document.createElement(\"h1\");\r\n  const aboutPageDescription = document.createElement(\"div\");\r\n\r\n  const paragraphs = [\r\n    \"Новая площадка для мероприятий в историческом центре. Пространство расположено у Английской набережной, рядом с Дворцом бракосочетания №1.\",\r\n    \"Это современная локация для торжественных и деловых мероприятий, оборудованная профессиональным звуковым и световым оборудованием.\",\r\n    \"У нас гибкое зонирование пространства, где можно организовать банкеты до 100 гостей и фуршеты до 150 гостей. Мы предлагаем готовые пакеты организации «под ключ».\",\r\n  ];\r\n\r\n  aboutPageTitle.textContent = \"О площадке\";\r\n  aboutPageTitle.style.textTransform = \"uppercase\";\r\n\r\n  aboutPageDescription.append(\r\n    ...paragraphs.map((item) => {\r\n      const paragraph = document.createElement(\"p\");\r\n      paragraph.textContent = item;\r\n      paragraph.style.fontSize = \"1.5rem\";\r\n      return paragraph;\r\n    }),\r\n  );\r\n\r\n  aboutPageElement.setAttribute(\"id\", \"about-page\");\r\n  aboutPageElement.append(aboutPageTitle, aboutPageDescription);\r\n\r\n  return aboutPageElement;\r\n};\r\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvYWJvdXQtcGFnZS5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQU87QUFDUDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4tcmVzdGF1cmFudC1wYWdlLy4vc3JjL2Fib3V0LXBhZ2UuanM/YzUxMCJdLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgY29uc3QgYWJvdXRQYWdlID0gKCkgPT4ge1xyXG4gIGNvbnN0IGFib3V0UGFnZUVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xyXG4gIGNvbnN0IGFib3V0UGFnZVRpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xyXG4gIGNvbnN0IGFib3V0UGFnZURlc2NyaXB0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcclxuXHJcbiAgY29uc3QgcGFyYWdyYXBocyA9IFtcclxuICAgIFwi0J3QvtCy0LDRjyDQv9C70L7RidCw0LTQutCwINC00LvRjyDQvNC10YDQvtC/0YDQuNGP0YLQuNC5INCyINC40YHRgtC+0YDQuNGH0LXRgdC60L7QvCDRhtC10L3RgtGA0LUuINCf0YDQvtGB0YLRgNCw0L3RgdGC0LLQviDRgNCw0YHQv9C+0LvQvtC20LXQvdC+INGDINCQ0L3Qs9C70LjQudGB0LrQvtC5INC90LDQsdC10YDQtdC20L3QvtC5LCDRgNGP0LTQvtC8INGBINCU0LLQvtGA0YbQvtC8INCx0YDQsNC60L7RgdC+0YfQtdGC0LDQvdC40Y8g4oSWMS5cIixcclxuICAgIFwi0K3RgtC+INGB0L7QstGA0LXQvNC10L3QvdCw0Y8g0LvQvtC60LDRhtC40Y8g0LTQu9GPINGC0L7RgNC20LXRgdGC0LLQtdC90L3Ri9GFINC4INC00LXQu9C+0LLRi9GFINC80LXRgNC+0L/RgNC40Y/RgtC40LksINC+0LHQvtGA0YPQtNC+0LLQsNC90L3QsNGPINC/0YDQvtGE0LXRgdGB0LjQvtC90LDQu9GM0L3Ri9C8INC30LLRg9C60L7QstGL0Lwg0Lgg0YHQstC10YLQvtCy0YvQvCDQvtCx0L7RgNGD0LTQvtCy0LDQvdC40LXQvC5cIixcclxuICAgIFwi0KMg0L3QsNGBINCz0LjQsdC60L7QtSDQt9C+0L3QuNGA0L7QstCw0L3QuNC1INC/0YDQvtGB0YLRgNCw0L3RgdGC0LLQsCwg0LPQtNC1INC80L7QttC90L4g0L7RgNCz0LDQvdC40LfQvtCy0LDRgtGMINCx0LDQvdC60LXRgtGLINC00L4gMTAwINCz0L7RgdGC0LXQuSDQuCDRhNGD0YDRiNC10YLRiyDQtNC+IDE1MCDQs9C+0YHRgtC10LkuINCc0Ysg0L/RgNC10LTQu9Cw0LPQsNC10Lwg0LPQvtGC0L7QstGL0LUg0L/QsNC60LXRgtGLINC+0YDQs9Cw0L3QuNC30LDRhtC40LggwqvQv9C+0LQg0LrQu9GO0YfCuy5cIixcclxuICBdO1xyXG5cclxuICBhYm91dFBhZ2VUaXRsZS50ZXh0Q29udGVudCA9IFwi0J4g0L/Qu9C+0YnQsNC00LrQtVwiO1xyXG4gIGFib3V0UGFnZVRpdGxlLnN0eWxlLnRleHRUcmFuc2Zvcm0gPSBcInVwcGVyY2FzZVwiO1xyXG5cclxuICBhYm91dFBhZ2VEZXNjcmlwdGlvbi5hcHBlbmQoXHJcbiAgICAuLi5wYXJhZ3JhcGhzLm1hcCgoaXRlbSkgPT4ge1xyXG4gICAgICBjb25zdCBwYXJhZ3JhcGggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcclxuICAgICAgcGFyYWdyYXBoLnRleHRDb250ZW50ID0gaXRlbTtcclxuICAgICAgcGFyYWdyYXBoLnN0eWxlLmZvbnRTaXplID0gXCIxLjVyZW1cIjtcclxuICAgICAgcmV0dXJuIHBhcmFncmFwaDtcclxuICAgIH0pLFxyXG4gICk7XHJcblxyXG4gIGFib3V0UGFnZUVsZW1lbnQuc2V0QXR0cmlidXRlKFwiaWRcIiwgXCJhYm91dC1wYWdlXCIpO1xyXG4gIGFib3V0UGFnZUVsZW1lbnQuYXBwZW5kKGFib3V0UGFnZVRpdGxlLCBhYm91dFBhZ2VEZXNjcmlwdGlvbik7XHJcblxyXG4gIHJldHVybiBhYm91dFBhZ2VFbGVtZW50O1xyXG59O1xyXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/about-page.js\n\n}");

/***/ },

/***/ "./src/home-page.js"
/*!**************************!*\
  !*** ./src/home-page.js ***!
  \**************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   homePage: () => (/* binding */ homePage)\n/* harmony export */ });\nconst homePage = () => {\r\n  const homePageElement = document.createElement(\"div\");\r\n  const homePageTitle = document.createElement(\"h1\");\r\n  const homePageDescription = document.createElement(\"p\");\r\n\r\n  homePageTitle.textContent = \"Restaurant Page — площадка для мероприятий\";\r\n  homePageTitle.style.textTransform = \"uppercase\";\r\n\r\n  homePageDescription.textContent =\r\n    \"Атмосферное пространство в центре Town для корпоративных и частных событий любого масштаба\";\r\n  homePageDescription.style.fontSize = \"2rem\";\r\n\r\n  homePageElement.setAttribute(\"id\", \"home-page\");\r\n  homePageElement.append(homePageTitle, homePageDescription);\r\n\r\n  return homePageElement;\r\n};\r\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZS1wYWdlLmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBTztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vb2Rpbi1yZXN0YXVyYW50LXBhZ2UvLi9zcmMvaG9tZS1wYWdlLmpzPzVjODYiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGNvbnN0IGhvbWVQYWdlID0gKCkgPT4ge1xyXG4gIGNvbnN0IGhvbWVQYWdlRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XHJcbiAgY29uc3QgaG9tZVBhZ2VUaXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcclxuICBjb25zdCBob21lUGFnZURlc2NyaXB0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XHJcblxyXG4gIGhvbWVQYWdlVGl0bGUudGV4dENvbnRlbnQgPSBcIlJlc3RhdXJhbnQgUGFnZSDigJQg0L/Qu9C+0YnQsNC00LrQsCDQtNC70Y8g0LzQtdGA0L7Qv9GA0LjRj9GC0LjQuVwiO1xyXG4gIGhvbWVQYWdlVGl0bGUuc3R5bGUudGV4dFRyYW5zZm9ybSA9IFwidXBwZXJjYXNlXCI7XHJcblxyXG4gIGhvbWVQYWdlRGVzY3JpcHRpb24udGV4dENvbnRlbnQgPVxyXG4gICAgXCLQkNGC0LzQvtGB0YTQtdGA0L3QvtC1INC/0YDQvtGB0YLRgNCw0L3RgdGC0LLQviDQsiDRhtC10L3RgtGA0LUgVG93biDQtNC70Y8g0LrQvtGA0L/QvtGA0LDRgtC40LLQvdGL0YUg0Lgg0YfQsNGB0YLQvdGL0YUg0YHQvtCx0YvRgtC40Lkg0LvRjtCx0L7Qs9C+INC80LDRgdGI0YLQsNCx0LBcIjtcclxuICBob21lUGFnZURlc2NyaXB0aW9uLnN0eWxlLmZvbnRTaXplID0gXCIycmVtXCI7XHJcblxyXG4gIGhvbWVQYWdlRWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJpZFwiLCBcImhvbWUtcGFnZVwiKTtcclxuICBob21lUGFnZUVsZW1lbnQuYXBwZW5kKGhvbWVQYWdlVGl0bGUsIGhvbWVQYWdlRGVzY3JpcHRpb24pO1xyXG5cclxuICByZXR1cm4gaG9tZVBhZ2VFbGVtZW50O1xyXG59O1xyXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/home-page.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_page_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home-page.js */ \"./src/home-page.js\");\n/* harmony import */ var _menu_page_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu-page.js */ \"./src/menu-page.js\");\n/* harmony import */ var _about_page_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about-page.js */ \"./src/about-page.js\");\n\r\n\r\n\r\n\r\n\r\nconsole.log(\"odin-restaurant-page\");\r\n\r\nconst navigationElement = document.getElementById(\"navigation\");\r\nconst contentElement = document.getElementById(\"content\");\r\n\r\nconst pages = { home: _home_page_js__WEBPACK_IMPORTED_MODULE_0__.homePage, menu: _menu_page_js__WEBPACK_IMPORTED_MODULE_1__.menuPage, about: _about_page_js__WEBPACK_IMPORTED_MODULE_2__.aboutPage };\r\n\r\nnavigationElement.addEventListener(\"click\", (e) => {\r\n  const btnTab = e.target.closest(\"[data-tab]\");\r\n  if (!btnTab) return;\r\n\r\n  const tab = btnTab.dataset.tab;\r\n  let page = pages[tab];\r\n\r\n  if (typeof page === \"function\") page = page();\r\n\r\n  if (!page) {\r\n    const notFound = document.createElement(\"h1\");\r\n    notFound.textContent = `Page '${tab.toUpperCase()}' not found 404`;\r\n    page = notFound;\r\n  }\r\n\r\n  contentElement.replaceChildren(page);\r\n});\r\n\r\ncontentElement.appendChild(pages.home());\r\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFzQjtBQUNvQjtBQUNBO0FBQ0U7QUFDNUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCLE1BQU0sbURBQVEsUUFBUSxtREFBUSxTQUFTLHFEQUFTO0FBQ2hFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9DQUFvQyxrQkFBa0I7QUFDdEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDQUFDO0FBQ0Q7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4tcmVzdGF1cmFudC1wYWdlLy4vc3JjL2luZGV4LmpzPzZlMDEiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFwiLi9zdHlsZXMuY3NzXCI7XHJcbmltcG9ydCB7IGhvbWVQYWdlIH0gZnJvbSBcIi4vaG9tZS1wYWdlLmpzXCI7XHJcbmltcG9ydCB7IG1lbnVQYWdlIH0gZnJvbSBcIi4vbWVudS1wYWdlLmpzXCI7XHJcbmltcG9ydCB7IGFib3V0UGFnZSB9IGZyb20gXCIuL2Fib3V0LXBhZ2UuanNcIjtcclxuXHJcbmNvbnNvbGUubG9nKFwib2Rpbi1yZXN0YXVyYW50LXBhZ2VcIik7XHJcblxyXG5jb25zdCBuYXZpZ2F0aW9uRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibmF2aWdhdGlvblwiKTtcclxuY29uc3QgY29udGVudEVsZW1lbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbnRlbnRcIik7XHJcblxyXG5jb25zdCBwYWdlcyA9IHsgaG9tZTogaG9tZVBhZ2UsIG1lbnU6IG1lbnVQYWdlLCBhYm91dDogYWJvdXRQYWdlIH07XHJcblxyXG5uYXZpZ2F0aW9uRWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKGUpID0+IHtcclxuICBjb25zdCBidG5UYWIgPSBlLnRhcmdldC5jbG9zZXN0KFwiW2RhdGEtdGFiXVwiKTtcclxuICBpZiAoIWJ0blRhYikgcmV0dXJuO1xyXG5cclxuICBjb25zdCB0YWIgPSBidG5UYWIuZGF0YXNldC50YWI7XHJcbiAgbGV0IHBhZ2UgPSBwYWdlc1t0YWJdO1xyXG5cclxuICBpZiAodHlwZW9mIHBhZ2UgPT09IFwiZnVuY3Rpb25cIikgcGFnZSA9IHBhZ2UoKTtcclxuXHJcbiAgaWYgKCFwYWdlKSB7XHJcbiAgICBjb25zdCBub3RGb3VuZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcclxuICAgIG5vdEZvdW5kLnRleHRDb250ZW50ID0gYFBhZ2UgJyR7dGFiLnRvVXBwZXJDYXNlKCl9JyBub3QgZm91bmQgNDA0YDtcclxuICAgIHBhZ2UgPSBub3RGb3VuZDtcclxuICB9XHJcblxyXG4gIGNvbnRlbnRFbGVtZW50LnJlcGxhY2VDaGlsZHJlbihwYWdlKTtcclxufSk7XHJcblxyXG5jb250ZW50RWxlbWVudC5hcHBlbmRDaGlsZChwYWdlcy5ob21lKCkpO1xyXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu-page.js"
/*!**************************!*\
  !*** ./src/menu-page.js ***!
  \**************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menuPage: () => (/* binding */ menuPage)\n/* harmony export */ });\nconst menuPage = () => {\r\n  const menuPageElement = document.createElement(\"div\");\r\n  const menuPageTitle = document.createElement(\"h1\");\r\n  const menuPageDescription = document.createElement(\"p\");\r\n  const menuPageList = document.createElement(\"ul\");\r\n\r\n  const items = [\r\n    \"Ужин с премиальной говядиной\",\r\n    \"Ужин с коллекцией русских вин\",\r\n    \"Русская классика\",\r\n    \"Ужин «Шампань и Бургундия»\",\r\n  ];\r\n\r\n  menuPageList.append(\r\n    ...items.map((item) => {\r\n      const menuPageListItem = document.createElement(\"li\");\r\n      menuPageListItem.textContent = item;\r\n      return menuPageListItem;\r\n    }),\r\n  );\r\n\r\n  menuPageTitle.textContent = \"Menu\";\r\n  menuPageTitle.style.textTransform = \"uppercase\";\r\n\r\n  menuPageDescription.textContent =\r\n    \"Дорогие гости! В этом разделе мы собрали меню ужинов, отображающих концепции ресторанов — каждый из них можно заказать для вашего мероприятия. А банкетные и фуршетные предложения дают возможность составить отдельное меню под ваши предпочтения.\";\r\n  menuPageDescription.style.fontSize = \"2rem\";\r\n\r\n  menuPageElement.setAttribute(\"id\", \"menu-page\");\r\n  menuPageElement.append(menuPageTitle, menuPageDescription, menuPageList);\r\n\r\n  return menuPageElement;\r\n};\r\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS1wYWdlLmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBTztBQUNQO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4tcmVzdGF1cmFudC1wYWdlLy4vc3JjL21lbnUtcGFnZS5qcz80NTVkIl0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjb25zdCBtZW51UGFnZSA9ICgpID0+IHtcclxuICBjb25zdCBtZW51UGFnZUVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xyXG4gIGNvbnN0IG1lbnVQYWdlVGl0bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIik7XHJcbiAgY29uc3QgbWVudVBhZ2VEZXNjcmlwdGlvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xyXG4gIGNvbnN0IG1lbnVQYWdlTGlzdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ1bFwiKTtcclxuXHJcbiAgY29uc3QgaXRlbXMgPSBbXHJcbiAgICBcItCj0LbQuNC9INGBINC/0YDQtdC80LjQsNC70YzQvdC+0Lkg0LPQvtCy0Y/QtNC40L3QvtC5XCIsXHJcbiAgICBcItCj0LbQuNC9INGBINC60L7Qu9C70LXQutGG0LjQtdC5INGA0YPRgdGB0LrQuNGFINCy0LjQvVwiLFxyXG4gICAgXCLQoNGD0YHRgdC60LDRjyDQutC70LDRgdGB0LjQutCwXCIsXHJcbiAgICBcItCj0LbQuNC9IMKr0KjQsNC80L/QsNC90Ywg0Lgg0JHRg9GA0LPRg9C90LTQuNGPwrtcIixcclxuICBdO1xyXG5cclxuICBtZW51UGFnZUxpc3QuYXBwZW5kKFxyXG4gICAgLi4uaXRlbXMubWFwKChpdGVtKSA9PiB7XHJcbiAgICAgIGNvbnN0IG1lbnVQYWdlTGlzdEl0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGlcIik7XHJcbiAgICAgIG1lbnVQYWdlTGlzdEl0ZW0udGV4dENvbnRlbnQgPSBpdGVtO1xyXG4gICAgICByZXR1cm4gbWVudVBhZ2VMaXN0SXRlbTtcclxuICAgIH0pLFxyXG4gICk7XHJcblxyXG4gIG1lbnVQYWdlVGl0bGUudGV4dENvbnRlbnQgPSBcIk1lbnVcIjtcclxuICBtZW51UGFnZVRpdGxlLnN0eWxlLnRleHRUcmFuc2Zvcm0gPSBcInVwcGVyY2FzZVwiO1xyXG5cclxuICBtZW51UGFnZURlc2NyaXB0aW9uLnRleHRDb250ZW50ID1cclxuICAgIFwi0JTQvtGA0L7Qs9C40LUg0LPQvtGB0YLQuCEg0JIg0Y3RgtC+0Lwg0YDQsNC30LTQtdC70LUg0LzRiyDRgdC+0LHRgNCw0LvQuCDQvNC10L3RjiDRg9C20LjQvdC+0LIsINC+0YLQvtCx0YDQsNC20LDRjtGJ0LjRhSDQutC+0L3RhtC10L/RhtC40Lgg0YDQtdGB0YLQvtGA0LDQvdC+0LIg4oCUINC60LDQttC00YvQuSDQuNC3INC90LjRhSDQvNC+0LbQvdC+INC30LDQutCw0LfQsNGC0Ywg0LTQu9GPINCy0LDRiNC10LPQviDQvNC10YDQvtC/0YDQuNGP0YLQuNGPLiDQkCDQsdCw0L3QutC10YLQvdGL0LUg0Lgg0YTRg9GA0YjQtdGC0L3Ri9C1INC/0YDQtdC00LvQvtC20LXQvdC40Y8g0LTQsNGO0YIg0LLQvtC30LzQvtC20L3QvtGB0YLRjCDRgdC+0YHRgtCw0LLQuNGC0Ywg0L7RgtC00LXQu9GM0L3QvtC1INC80LXQvdGOINC/0L7QtCDQstCw0YjQuCDQv9GA0LXQtNC/0L7Rh9GC0LXQvdC40Y8uXCI7XHJcbiAgbWVudVBhZ2VEZXNjcmlwdGlvbi5zdHlsZS5mb250U2l6ZSA9IFwiMnJlbVwiO1xyXG5cclxuICBtZW51UGFnZUVsZW1lbnQuc2V0QXR0cmlidXRlKFwiaWRcIiwgXCJtZW51LXBhZ2VcIik7XHJcbiAgbWVudVBhZ2VFbGVtZW50LmFwcGVuZChtZW51UGFnZVRpdGxlLCBtZW51UGFnZURlc2NyaXB0aW9uLCBtZW51UGFnZUxpc3QpO1xyXG5cclxuICByZXR1cm4gbWVudVBhZ2VFbGVtZW50O1xyXG59O1xyXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/menu-page.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;