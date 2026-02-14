document.addEventListener("DOMContentLoaded", () => {

    const startPage = document.getElementById("startPage");
    const questionPage = document.getElementById("questionPage");
    const letterPage = document.getElementById("letterPage");

    const startBtn = document.getElementById("startBtn");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const teaseText = document.getElementById("teaseText");
    const questionText = document.getElementById("questionText");

    const questions = [
        "คิดถึงเค้ามั้ย 💭",
        "ยั๊กเค้ามั้ยค้าบบ 😳",
        "เค้าน่ารักมั้ย 💘"
    ];

    let currentQuestion = 0;
    let chaseCount = 0;

    /* ===== หัวใจลอย ===== */

    const heartsContainer = document.querySelector(".hearts");

    function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";
        heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }

    setInterval(createHeart, 500);

    /* ===== เปลี่ยนหน้า ===== */

    startBtn.onclick = () => {
        startPage.classList.remove("active");
        questionPage.classList.add("active");
        questionText.innerText = questions[currentQuestion];
        centerNoButton();
    };

    yesBtn.onclick = () => {
        currentQuestion++;
        chaseCount = 0;
        teaseText.innerText = "";

        if (currentQuestion < questions.length) {
            questionText.innerText = questions[currentQuestion];
        } else {
            questionPage.classList.remove("active");
            letterPage.classList.add("active");
        }
    };

    /* ===== ปุ่มหนี ===== */

    function centerNoButton() {
        const rect = noBtn.getBoundingClientRect();
        noBtn.style.left = (window.innerWidth / 2 - rect.width / 2) + "px";
        noBtn.style.top = (window.innerHeight / 2 + 50) + "px";
    }

    function moveButton(x, y) {
        const rect = noBtn.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - x;
        const dy = rect.top + rect.height / 2 - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
            chaseCount++;
            const force = 150;

            let newLeft = rect.left + (dx / distance) * force;
            let newTop = rect.top + (dy / distance) * force;

            newLeft = Math.max(0, Math.min(window.innerWidth - rect.width, newLeft));
            newTop = Math.max(0, Math.min(window.innerHeight - rect.height, newTop));

            noBtn.style.left = newLeft + "px";
            noBtn.style.top = newTop + "px";

            if (chaseCount > 15) {
                teaseText.innerText = "ไม่ให้กดหรอกค้าบบ~ 😜";
            }
        }
    }

    document.addEventListener("mousemove", (e) => {
        moveButton(e.clientX, e.clientY);
    });

    document.addEventListener("touchmove", (e) => {
        moveButton(e.touches[0].clientX, e.touches[0].clientY);
    });

});
