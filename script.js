
document.addEventListener("DOMContentLoaded", () => {
    const languageButtons = document.querySelectorAll(".lang-btn");
    const translatableElements = document.querySelectorAll("[data-en][data-fr]");

    function setLanguage(language) {
        translatableElements.forEach((element) => {
            element.innerHTML = element.getAttribute(`data-${language}`);
        });

        languageButtons.forEach((button) => {
            const isActive = button.dataset.lang === language;
            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive);
        });

        document.documentElement.lang = language;
    }

    languageButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });

    setLanguage("en");
});
