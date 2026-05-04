document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("languageSelect");
  const initialLang = getCurrentLang();
  setLanguage(initialLang);

  if (select) {
    select.addEventListener("change", (event) => {
      setLanguage(event.target.value);
    });
  }
});
