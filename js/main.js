const themeButton = document.querySelector("#themeButton");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});



let count = 0

const countDisplay = document.querySelector("#count");
const incrementBtn = document.querySelector("#incrementBtn");

incrementBtn.addEventListener("click", () => {
  count += 1;
  countDisplay.textContent = count;
});
