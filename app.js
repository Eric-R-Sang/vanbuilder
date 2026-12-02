
const pageButton = document.querySelector("button");
let firstItem = document.querySelector("li:first-child");

function onClick() {
    if (firstItem.textContent !== "Code") {
        firstItem.textContent = "Code";
    } else {
        firstItem.textContent = "Eat";
    }
}

pageButton.addEventListener("click", () => {
    onClick();
});