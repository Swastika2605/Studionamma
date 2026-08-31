const menuItem = document.querySelector("#menu-item");
const talkItem = document.querySelector("#talk-item");
const darkModeItem = document.querySelector("#dark-mode-item");

const heroContainer = document.querySelector(".hero-container");
const cursorVideo = document.querySelector(".cursor-follower-video-container");

const navContainer = document.querySelector(".nav-container");
const secondPage = document.querySelector(".second-page-container");

const menuOverlay = document.querySelector(".menubar-overlay-container");

if (menuItem && menuOverlay) {

    menuItem.addEventListener("mouseenter", () => {
        menuItem.textContent = menuOverlay.classList.contains("show")
            ? "CLOSE"
            : "OPEN";
    });

    menuItem.addEventListener("mouseleave", () => {
        menuItem.textContent = menuOverlay.classList.contains("show")
            ? "CLOSE"
            : "MENU";
    });

    menuItem.addEventListener("click", () => {
        menuOverlay.classList.toggle("show");

        menuItem.textContent = menuOverlay.classList.contains("show")
            ? "CLOSE"
            : "MENU";
    });

}

if (talkItem) {

    talkItem.addEventListener("mouseenter", () => {
        talkItem.textContent = "CONTACT US";
    });

    talkItem.addEventListener("mouseleave", () => {
        talkItem.textContent = "LET'S TALK";
    });

}

let darkMode = false;

if (darkModeItem) {

    darkModeItem.addEventListener("click", () => {

        darkMode = !darkMode;

        document.body.classList.toggle("dark");

        darkModeItem.textContent = darkMode
            ? "LIGHT MODE"
            : "DARK MODE";

    });

}

if (cursorVideo) {

    document.addEventListener("mousemove", (e) => {

        cursorVideo.style.left = `${e.clientX}px`;
        cursorVideo.style.top = `${e.clientY}px`;

    });

}

if (heroContainer && cursorVideo) {

    heroContainer.addEventListener("mouseenter", () => {
        cursorVideo.classList.add("active");
    });

    heroContainer.addEventListener("mouseleave", () => {
        cursorVideo.classList.remove("active");
    });

}

if (navContainer && cursorVideo) {

    navContainer.addEventListener("mouseenter", () => {
        cursorVideo.classList.remove("active");
    });

}

if (secondPage && cursorVideo) {

    secondPage.addEventListener("mouseenter", () => {
        cursorVideo.classList.remove("active");
    });

}

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {

    const video = card.querySelector("video");

    if (!video) return;

    card.addEventListener("mouseenter", () => {
        video.currentTime = 0;
        video.play().catch(() => {});
    });

    card.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
    });

    card.addEventListener("focusin", () => {
        video.currentTime = 0;
        video.play().catch(() => {});
    });

    card.addEventListener("focusout", () => {
        video.pause();
        video.currentTime = 0;
    });

});

const serviceItems = document.querySelectorAll(".service-item");

serviceItems.forEach((item) => {

    const video = item.querySelector("video");

    if (!video) return;

    const playVideo = () => {
        video.currentTime = 0;
        video.muted = true;
        video.play().catch(() => {});
    };

    const stopVideo = () => {
        video.pause();
        video.currentTime = 0;
    };

    item.addEventListener("mouseenter", playVideo);
    item.addEventListener("mouseleave", stopVideo);
    item.addEventListener("focusin", playVideo);
    item.addEventListener("focusout", stopVideo);

});

const introVideo = document.getElementById("introVideo");
const introOverlay = document.getElementById("introOverlay");

let introShown = false;

function finishIntro() {

    if (introShown) return;

    introShown = true;

    if (introOverlay) {

        introOverlay.setAttribute("aria-hidden", "true");

    }

    document.body.classList.remove("intro-playing");

}

if (introVideo) {

    introVideo.muted = true;

    const playPromise = introVideo.play();

    if (playPromise !== undefined) {

        playPromise.catch(() => {});

    }

    introVideo.addEventListener("ended", finishIntro);

    introVideo.addEventListener("error", finishIntro);

    setTimeout(() => {

        if (!introShown) {

            finishIntro();

        }

    }, 22000);

} else {

    finishIntro();

}

const popup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");

const hoverTriggers = document.querySelectorAll(".hover-preview-trigger");

const previewImages = [
    "assets/winston-chen-erAwtFf5eeU-unsplash.jpg",
    "assets/preview-1.svg",
    "assets/preview-2.svg",
    "assets/preview-3.svg"
];

let previewIndex = 0;
let activeCycleId = null;
let activeTrigger = null;
let isVisible = false;

let targetX = window.innerWidth * 0.55;
let targetY = window.innerHeight * 0.34;

let currentX = targetX;
let currentY = targetY;

let targetRotateX = 0;
let targetRotateY = 0;

let currentRotateX = 0;
let currentRotateY = 0;

let popupWidth = 172;
let popupHeight = 230;

let rafId = null;

const cycleDelay = 650;

// =====================================

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function updatePopupSize() {

    if (!popup) return;

    const rect = popup.getBoundingClientRect();

    popupWidth = rect.width || 172;
    popupHeight = rect.height || 230;

}

function setTargetFromPointer(x, y) {

    targetX = clamp(
        x + 24,
        20,
        window.innerWidth - popupWidth - 20
    );

    targetY = clamp(
        y - popupHeight - 16,
        20,
        window.innerHeight - popupHeight - 20
    );

    targetRotateX = 0;
    targetRotateY = 0;

}

function setPreviewImage(next = false) {

    if (!popupImage) return;

    if (next) {
        previewIndex = (previewIndex + 1) % previewImages.length;
    }

    popupImage.src = previewImages[previewIndex];
    popupImage.alt = `Studio Preview ${previewIndex + 1}`;

}

function stopPreviewCycle() {

    if (activeCycleId) {
        clearInterval(activeCycleId);
        activeCycleId = null;
    }

}

function startPreviewCycle() {

    stopPreviewCycle();

    activeCycleId = setInterval(() => {

        if (isVisible) {
            setPreviewImage(true);
        }

    }, cycleDelay);

}

function showPopup(x, y, changeImage = false) {

    if (!popup) return;

    if (changeImage) {
        setPreviewImage(true);
    }

    isVisible = true;

    updatePopupSize();

    setTargetFromPointer(x, y);

    popup.classList.add("is-visible");
    popup.setAttribute("aria-hidden", "false");

}

function hidePopup() {

    if (!popup) return;

    isVisible = false;
    activeTrigger = null;

    stopPreviewCycle();

    popup.classList.remove("is-visible");
    popup.setAttribute("aria-hidden", "true");

}

function animatePopup() {

    if (popup) {

        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;

        currentRotateX += (targetRotateX - currentRotateX) * 0.1;
        currentRotateY += (targetRotateY - currentRotateY) * 0.1;

        const scale = isVisible ? 1 : 0.9;

        popup.style.transform = `
            translate3d(${currentX}px, ${currentY}px, 0)
            rotateX(${currentRotateX}deg)
            rotateY(${currentRotateY}deg)
            scale(${scale})
        `;
    }

    rafId = requestAnimationFrame(animatePopup);

}

if (popupImage) {
    popupImage.addEventListener("load", updatePopupSize);
}

if (popup) {

    setPreviewImage(false);

    updatePopupSize();

    popup.classList.remove("is-visible");
    popup.setAttribute("aria-hidden", "true");

    animatePopup();

}

window.addEventListener("resize", updatePopupSize);

hoverTriggers.forEach((trigger) => {

    trigger.addEventListener("mouseenter", (e) => {

        activeTrigger = trigger;

        showPopup(e.clientX, e.clientY, true);

        startPreviewCycle();

    });

    trigger.addEventListener("mousemove", (e) => {

        if (activeTrigger !== trigger) return;

        setTargetFromPointer(e.clientX, e.clientY);

    });

    trigger.addEventListener("mouseleave", () => {

        if (activeTrigger === trigger) {
            hidePopup();
        }

    });

    trigger.addEventListener("focus", () => {

        activeTrigger = trigger;

        showPopup(
            window.innerWidth * 0.55,
            window.innerHeight * 0.35,
            true
        );

        startPreviewCycle();

    });

    trigger.addEventListener("blur", () => {

        if (activeTrigger === trigger) {
            hidePopup();
        }

    });

    trigger.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {
            hidePopup();
        }

    });

});

window.addEventListener("beforeunload", () => {

    stopPreviewCycle();

    if (rafId) {
        cancelAnimationFrame(rafId);
    }

});

(function () {

    const tiles = document.querySelectorAll(".play-tile");

    if (!tiles.length) return;

    tiles.forEach((tile) => {

        const video = tile.querySelector("video");

        if (!video) return;

        video.autoplay = false;
        video.pause();
        video.currentTime = 0;

        function playVideo() {

            video.currentTime = 0;

            const promise = video.play();

            if (promise !== undefined) {
                promise.catch(() => {});
            }

        }

        function stopVideo() {

            video.pause();
            video.currentTime = 0;

        }

        tile.addEventListener("mouseenter", playVideo);
        tile.addEventListener("mouseleave", stopVideo);

        tile.addEventListener("touchstart", playVideo, {
            passive: true
        });

        tile.addEventListener("touchend", stopVideo, {
            passive: true
        });

    });

})();