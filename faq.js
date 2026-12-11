// faq.js — аккордеон FAQ: клик по вопросу открывает ответ

const questions = document.querySelectorAll(".faq-question");

questions.forEach(function (q) {
    q.addEventListener("click", function () {
        const item = q.parentElement;
        const open = item.classList.toggle("open");
        q.setAttribute("aria-expanded", String(open));
        document.getElementById(q.getAttribute("aria-controls")).hidden = !open;
        q.querySelector("span").textContent = open ? "−" : "+";
    });
});
