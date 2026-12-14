const videoPlayer = document.querySelector(".billigstyling-player");
const video = videoPlayer.querySelector("video");
const videoToggle = videoPlayer.querySelector("button");
let pauseTimeout;

function hidePauseIcon() {
    clearTimeout(pauseTimeout);
    videoPlayer.removeAttribute("data-show-pause");
}

function syncVideoControls() {
    const isPlaying = !video.paused && !video.ended;
    videoPlayer.toggleAttribute("data-playing", isPlaying);
    videoToggle.setAttribute("aria-label", isPlaying ? "Sæt video på pause" : "Afspil video");
    hidePauseIcon();
}

videoToggle.addEventListener("click", () => {
    if (video.paused || video.ended) {
        video.play().catch(syncVideoControls);
    } else {
        video.pause();
    }
});

videoPlayer.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse" && !video.paused && !video.ended) {
        clearTimeout(pauseTimeout);
        videoPlayer.setAttribute("data-show-pause", "");
        pauseTimeout = setTimeout(hidePauseIcon, 1500);
    }
});

videoPlayer.addEventListener("pointerleave", hidePauseIcon);
video.addEventListener("play", syncVideoControls);
video.addEventListener("pause", syncVideoControls);
video.addEventListener("ended", syncVideoControls);

syncVideoControls();
videoToggle.hidden = false;
