const button = document.getElementById("button");
const images = document.getElementById("images");
const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const overflow = document.getElementById("overflow");

let count = 0;

button.addEventListener("click", function () {
  const random = Math.floor(Math.random() * 6);
  images.textContent = diceFaces[random];

  const listener = document.createElement("div");
  count = count + 1;

  listener.textContent = "Roll " + count + diceFaces[random];
  overflow.appendChild(listener);
  listener.style.width = "500px";
  listener.style.height = "50px";
  listener.style.border = "solid, black, 1px";
  listener.style.borderRadius = "10px";
listener.style.display="flex";
 listener.style.padding="10px"

});
