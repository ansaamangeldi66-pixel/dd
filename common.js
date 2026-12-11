// common.js — работает на всех страницах
// 1) Бургер-меню 2) Тема с localStorage 3) Кнопка "наверх"


const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

if (burger && menu) {
    // Keep the menu and its accessibility state in sync.
    function closeMenu() {
        menu.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
    }

    burger.addEventListener("click", function () {
        const open = menu.classList.toggle("open");
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", String(open));
    });

    menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menu.classList.contains("open")) {
            closeMenu();
            burger.focus();
        }
    });
}

const themeBtn = document.getElementById("themeBtn");

// Read a preference even when browser storage is unavailable.
function readPreference(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

// Keep the interface usable when the browser blocks storage.
function writePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // The preference still applies until the page is closed.
    }
}

// Apply the theme and reflect it on the toggle button.
function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-pressed", String(dark));
}

if (themeBtn) {
    applyTheme(readPreference("theme") === "dark");
    themeBtn.addEventListener("click", function () {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
        writePreference("theme", dark ? "dark" : "light");
    });
}

const toTop = document.getElementById("toTop");

if (toTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            toTop.classList.add("show");
        } else {
            toTop.classList.remove("show");
        }
    });

    toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
