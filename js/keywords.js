const keywordStrip = document.querySelector(".keyword-strip");
const keywordToggle = document.querySelector(".keyword-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Gentagelsen lukker løkken visuelt. Hjælpemidler læser kun den originale liste.
const keywordList = keywordStrip.querySelector(".keywords");
const keywordCopy = keywordList.cloneNode(true);
keywordCopy.setAttribute("aria-hidden", "true");
keywordList.after(keywordCopy);

function setKeywordAnimation(isPlaying) {
    keywordStrip.classList.toggle("is-animated", isPlaying);
    keywordStrip.tabIndex = isPlaying ? 0 : -1;
    keywordToggle.textContent = isPlaying ? "Sluk animation" : "Start animation";
}

keywordToggle.addEventListener("click", () => {
    setKeywordAnimation(!keywordStrip.classList.contains("is-animated"));
});

reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
        setKeywordAnimation(false);
    }
});

setKeywordAnimation(!reducedMotion.matches);
keywordToggle.hidden = false;
