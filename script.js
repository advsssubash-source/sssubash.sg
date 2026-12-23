const menuButton = document.getElementById("menuButton");
const mainNavigation = document.getElementById("mainNavigation");
const currentYear = document.getElementById("currentYear");
const bookingForm = document.getElementById("bookingForm");
const faqItems = document.querySelectorAll(".faq-item");


if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (menuButton && mainNavigation) {
  menuButton.addEventListener("click", () => {
    const open = mainNavigation.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("menu-open");
  });

  mainNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNavigation.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      document.body.classList.remove("menu-open");
    });
  });
}

faqItems.forEach((item) => {
  const button = item.querySelector("button");

  button.addEventListener("click", () => {
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});

if (bookingForm) {
  const repairType = document.getElementById("repairType");
  document.querySelectorAll("[data-repair]").forEach(link => {
    link.addEventListener("click", () => {
      repairType.value = link.dataset.repair;
    });
  });
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const customerName = document
      .getElementById("customerName")
      .value
      .trim();

    const phoneModel = document
      .getElementById("phoneModel")
      .value
      .trim();

    const phoneProblem = document
      .getElementById("phoneProblem")
      .value
      .trim();

    const message =
      `Hello SS Subash Communications,%0A%0A` +
      `Name: ${encodeURIComponent(customerName)}%0A` +
      `Service: ${encodeURIComponent(repairType.value)}%0A` +
      `Device Model: ${encodeURIComponent(phoneModel)}%0A` +
      `Problem: ${encodeURIComponent(phoneProblem)}%0A%0A` +
      `I would like to request a repair quotation.`;

    const whatsappUrl =
      `https://wa.me/6591741739?text=${message}`;

    window.open(whatsappUrl, "_blank");
  });
}
