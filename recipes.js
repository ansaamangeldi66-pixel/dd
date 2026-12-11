// recipes.js — карточки из data.js, поиск, фильтр, сортировка, модалка, избранное

const list = document.getElementById("recipeList");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResult = document.getElementById("noResult");
const sortSelect = document.getElementById("sort");
const favBtn = document.getElementById("favOnly");
const favCount = document.getElementById("favCount");

let currentCategory = "all";
let favOnly = false;


// Render the filtered recipe cards.
function showRecipes(arr) {
    list.replaceChildren();

    noResult.classList.toggle("show", arr.length === 0);

    arr.forEach(function (recipe) {
        const card = document.createElement("article");
        card.className = "recipe-card";

        const img = document.createElement("img");
        img.src = recipe.image;
        img.alt = recipe.name;
        img.loading = "lazy";

        const info = document.createElement("div");
        info.className = "recipe-info";

        const cat = document.createElement("span");
        cat.className = "category";
        cat.textContent = recipe.category;

        const title = document.createElement("h3");
        title.textContent = recipe.name;

        const text = document.createElement("p");
        text.textContent = recipe.text;

        const time = document.createElement("p");
        time.className = "time";
        time.textContent = "⏱ " + recipe.time + " минут · " + recipe.level;

        const btn = document.createElement("button");
        btn.className = "more-btn";
        btn.type = "button";
        btn.textContent = "Толығырақ";
        btn.addEventListener("click", function () {
            openModal(recipe);
        });

        const heart = document.createElement("button");
        heart.className = "heart-btn";
        heart.type = "button";
        heart.textContent = isFavourite(recipe.id) ? "❤️" : "🤍";
        heart.setAttribute("aria-pressed", String(isFavourite(recipe.id)));
        heart.setAttribute("aria-label", recipe.name + " — таңдаулылар");
        heart.addEventListener("click", function () {
            toggleFavourite(recipe.id);
            updateList();
        });

        info.append(cat, title, text, time, btn, heart);
        card.append(img, info);
        list.appendChild(card);
    });
}

// Apply the current search, category, favourites and sort.
function updateList() {
    const word = searchInput.value.trim().toLowerCase();

    const result = recipes.filter(function (r) {
        const okName = r.name.toLowerCase().includes(word);
        const okCat = currentCategory === "all" || r.category === currentCategory;
        const okFav = !favOnly || isFavourite(r.id);
        return okName && okCat && okFav;
    });

    const sortValue = sortSelect.value;
    if (sortValue === "name") {
        result.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (sortValue === "time") {
        result.sort(function (a, b) { return a.time - b.time; });
    }

    favCount.textContent = favourites.length;
    showRecipes(result);
}

searchInput.addEventListener("input", updateList);
sortSelect.addEventListener("change", updateList);

favBtn.addEventListener("click", function () {
    favOnly = !favOnly;
    favBtn.classList.toggle("active", favOnly);
    favBtn.setAttribute("aria-pressed", String(favOnly));
    updateList();
});

filterButtons.forEach(function (button) {
    if (button.id === "favOnly") return;
    button.addEventListener("click", function () {
        filterButtons.forEach(function (b) {
            if (b.id !== "favOnly") b.classList.remove("active");
        });
        button.classList.add("active");
        currentCategory = button.dataset.cat;
        updateList();
    });
});


const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

// Populate and open the native modal dialog.
function openModal(recipe) {
    modalContent.replaceChildren();

    const img = document.createElement("img");
    img.src = recipe.image;
    img.alt = recipe.name;

    const title = document.createElement("h2");
    title.id = "modalTitle";
    title.textContent = recipe.name;

    const desc = document.createElement("p");
    desc.textContent = recipe.text;

    const details = document.createElement("p");

    const catLine = document.createElement("b");
    catLine.textContent = "Санаты:";
    details.appendChild(catLine);
    details.appendChild(document.createTextNode(" " + recipe.category));

    details.appendChild(document.createElement("br"));

    const timeLine = document.createElement("b");
    timeLine.textContent = "Уақыты:";
    details.appendChild(timeLine);
    details.appendChild(document.createTextNode(" " + recipe.time + " минут"));

    details.appendChild(document.createElement("br"));

    const levelLine = document.createElement("b");
    levelLine.textContent = "Күрделілігі:";
    details.appendChild(levelLine);
    details.appendChild(document.createTextNode(" " + recipe.level));

    modalContent.append(img, title, desc, details);

    if (recipe.link !== "") {
        const link = document.createElement("a");
        link.className = "main-button";
        link.href = recipe.link;
        link.textContent = "Дайындау жолын көру →";
        modalContent.appendChild(link);
    } else {
        const soon = document.createElement("p");
        soon.className = "time";
        soon.textContent = "Толық рецепт жақында қосылады 🙂";
        modalContent.appendChild(soon);
    }

    modal.showModal();
}

// Close the dialog and let the browser restore focus.
function closeModal() {
    modal.close();
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
});


updateList();
