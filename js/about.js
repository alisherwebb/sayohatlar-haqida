import getData from "./getData.js";

const titleEl = document.querySelector(".about-title");
const imgEl = document.querySelector(".aboutImg");
const aboutEl = document.querySelector(".about-desc")

const params = new URLSearchParams(window.location.search);

let result = params.get("id");

let data = await getData(result);

titleEl.textContent = data.data.title;
imgEl.src = data.data.image;
aboutEl.textContent = data.data.desc;