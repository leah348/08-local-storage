console.log("Test");
const colorPicker = document.querySelector("imput");

colorPicker.addEventListener("input", function (e) {
  console.log(e.target.value);

  const globalUserColor = hexToRgb(e.tager.value);
  console.log(globalUserColor);
  document.body.style.backgroundColor = `rgb(${globalUserColor.r},${globalUserColor.g}, ${globalUserColor.b})`;

  localStorage.setItem("userColor", JSON.parse//stringify(globalUserColor));
});

// like a very small if statement
// if globalUserColor has a value, we set colors to be that
// otherwise, it falls back to the default object
const colors = JSON.parse(localStorage.getItem("userColor")) || {
  r: 15,
  g: 118,
  b: 176,
};

console.log("In globle scope", colors);
