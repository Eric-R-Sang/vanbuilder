const tabButtons = document.querySelectorAll(".tabs button");
const tabSections = document.querySelectorAll(".panel section");

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        tabButtons.forEach((b) => {
            b.classList.remove("active");
        });
        tabSections.forEach((section) => {
            section.hidden = true;
        });
        button.classList.add("active");
        document.querySelector(`#tab-${button.dataset.tab}`).hidden = false;
    });
});
