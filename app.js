console.log("Set up completed!");

// 1. select both elements so I can use them

const button = document.querySelector("button");
const display = document.querySelector("P");

//adding click
// button.addEventListener.document.querySelector("button");

//adding counting

//let count = 0;
//button.addEventListener.document.que('click', function) {
//     count++
//     display.innerText = count

//     localStorage.setItem('count', count)
// })

// let count = localStorage.getItem("count");

// button.addEventListener("click", function () {
//   count++;
//   display.innerText = count;

//   localStorage.setItem("count", count);
// });

// if localstage.getItme is null, it will return 0 instead
let count = Number(localStorage.getItem("count")) || 0;
console.log(count);

button.addEventListener("click", function () {
  count++;

  display.innerText = count;

  //storage count in local storage
  localStorage.setItem("click", count);
});
