// share.js — валидация формы + счётчик символов

const form = document.getElementById("recipeForm");
const success = document.getElementById("success");
const instructionsField = document.getElementById("instructions");
const counter = document.getElementById("counter");

// Show a field error and mark the field invalid.
function showError(id, message) {
    document.getElementById(id + "-error").textContent = message;
    document.getElementById(id).classList.add("invalid");
    document.getElementById(id).setAttribute("aria-invalid", "true");
}

// Remove the previous validation result.
function clearError(id) {
    document.getElementById(id + "-error").textContent = "";
    document.getElementById(id).classList.remove("invalid");
    document.getElementById(id).removeAttribute("aria-invalid");
}


form.addEventListener("submit", function (e) {
    e.preventDefault();
    success.classList.remove("show");

    let ok = true;

    const name = document.getElementById("recipe-name").value.trim();
    const category = document.getElementById("category").value;
    const time = document.getElementById("time").value.trim();
    const ingredients = document.getElementById("ingredients").value.trim();
    const instructions = document.getElementById("instructions").value.trim();
    const author = document.getElementById("author").value.trim();
    const email = document.getElementById("email").value.trim();

    ["recipe-name", "category", "time", "ingredients", "instructions", "author", "email"]
        .forEach(clearError);

    if (name === "") { showError("recipe-name", "Тағамның атауын жаз."); ok = false; }
    if (category === "") { showError("category", "Санатты таңда."); ok = false; }

    if (time === "") {
        showError("time", "Дайындау уақытын жаз.");
        ok = false;
    } else if (!Number.isInteger(Number(time)) || Number(time) < 1 || Number(time) > 300) {
        showError("time", "Уақытты 1 мен 300 аралығындағы бүтін санмен жаз.");
        ok = false;
    }

    if (ingredients === "") { showError("ingredients", "Қажетті өнімдерді жаз."); ok = false; }

    if (instructions.length < 20) {
        showError("instructions", "Дайындау жолын толығырақ жаз (кемінде 20 таңба).");
        ok = false;
    }

    if (author === "") { showError("author", "Атыңды жаз."); ok = false; }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
    if (email === "") {
        showError("email", "Электрондық поштаңды жаз.");
        ok = false;
    } else if (!emailPattern.test(email)) {
        showError("email", "Поштаны name@mail.kz сияқты жаз.");
        ok = false;
    }

    if (!ok) {
        form.querySelector(".invalid").focus();
        return;
    }

    success.classList.add("show");
    form.reset();
    counter.textContent = "0 / 500";
    counter.classList.remove("warn");
});


instructionsField.addEventListener("input", function () {
    const len = instructionsField.value.length;
    counter.textContent = len + " / 500";
    if (len > 450) {
        counter.classList.add("warn");
    } else {
        counter.classList.remove("warn");
    }
});
