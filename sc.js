let cou = 0;

const couEl = document.getElementById("cou");
const incBtn = document.getElementsByClassName("increase");
const decBtn = document.getElementsByClassName("decrease");

incBtn[0].addEventListener("click", () => {
  cou++;
  couEl.textContent = cou;
});

decBtn[0].addEventListener("click", () => {
  cou--;
  couEl.textContent = cou;
});
