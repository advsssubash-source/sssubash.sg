const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

if (menuBtn && navigation) {
  menuBtn.addEventListener("click", () => {
    navigation.classList.toggle("active");
  });
}

const year = document.getElementById("currentYear");

if (year) {
  year.textContent = new Date().getFullYear();
}
