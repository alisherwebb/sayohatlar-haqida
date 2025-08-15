import getData from "./getData.js";
import postData from "./postData.js";
import updateUI from "./updateUI.js";

const formEl = document.querySelector(".form");

let { data, error } = await getData();

updateUI(data.data);

formEl.addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = new FormData(formEl);
  const data = Object.fromEntries(formData);

  let posted = await postData(data);
  formEl.reset();

  (async () => {
    let { data, error } = await getData();
    updateUI(data.data);
  })();
});
