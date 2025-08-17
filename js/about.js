import deleteData from "./deleteData.js";
import getData from "./getData.js";
import putData from "./putData.js";

const titleEl = document.querySelector(".about-title");
const imgEl = document.querySelector(".aboutImg");
const deleteBtn = document.querySelector(".delete-btn");
const updateBtn = document.querySelector(".update-btn");
const aboutEl = document.querySelector(".about-desc");
const overlay = document.querySelector(".overlay");
const modalForm = document.querySelector(".modal .form");

const params = new URLSearchParams(window.location.search);
let result = params.get("id");
let { data } = await getData(result);

titleEl.textContent = data.title;
imgEl.src = data.image;
aboutEl.textContent = data.desc;

deleteBtn.addEventListener("click", async () => {
  let result = await deleteData(data.id);
  window.location.pathname = "/";
});

updateBtn.addEventListener("click", () => {
  overlay.style.display = "block";

  for (let key in data) {
    if (key !== "id") {
      modalForm.children[key].value = data[key];
    }
  }
});


modalForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(modalForm);
  const result = Object.fromEntries(formData);
  let { data: newData } = await putData(data.id, result);
  data = newData;
  overlay.style.display = "none";

  titleEl.textContent = newData.title;
  imgEl.src = newData.image;
  aboutEl.textContent = newData.desc;
});
