const toggle = document.getElementById("langToggle");
let language = "en";
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(el => {
    el.textContent = el.dataset[next];
  });
  toggle.textContent = next === "en" ? "عربي" : "English";
  document.title = next === "en" ? "7ASO — Personal Space" : "7ASO — مساحتي الشخصية";
}
toggle.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
document.getElementById("year").textContent = new Date().getFullYear();
