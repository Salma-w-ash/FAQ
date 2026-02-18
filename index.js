const items = document.querySelectorAll(".accordion-item");

items.forEach((item) => {
  item.addEventListener("click", () => {
    const currentlyActive = document.querySelector(".accordion-item.active");
    if (currentlyActive && currentlyActive !== item) {
      currentlyActive.classList.remove("active");
      currentlyActive.nextElementSibling.style.maxHeight = 0;
    }

    item.classList.toggle("active");
    const content = item.nextElementSibling;
    if (item.classList.contains("active")) {
      content.style.maxHeight = content.scrollHeight + "px";
    } else {
      content.style.maxHeight = 0;
    }
  });
});
