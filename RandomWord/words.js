// TRIZ용 단어 목록 (newkdata.js 의 nk)
const trizWords = (typeof nk !== "undefined") ? nk : [];

// 목록에서 랜덤으로 하나 뽑기
function pickRandom(list) {
    if (!list || list.length === 0) return "No data";
    return list[Math.floor(Math.random() * list.length)];
}

// 3칸을 각자 선택한 종류에 맞게 채우기
function showWords() {
    for (let i = 1; i <= 3; i++) {
        const type = document.getElementById("type" + i).value;  // noun / verb / adjective / situation
        document.getElementById("word" + i).textContent = pickRandom(words[type]);
    }
}

// TRIZ 단어 하나 보여주기
function showTriz() {
    const box = document.getElementById("newOutput");
    box.innerHTML = "";
    const p = document.createElement("p");
    p.className = "triz-highlight";
    p.textContent = pickRandom(trizWords);
    box.appendChild(p);
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("wordButton").addEventListener("click", showWords);
    document.getElementById("trizButton").addEventListener("click", showTriz);

    // 선택 상자를 바꾸면 그 칸만 바로 새 단어로 교체
    for (let i = 1; i <= 3; i++) {
        document.getElementById("type" + i).addEventListener("change", () => {
            const type = document.getElementById("type" + i).value;
            document.getElementById("word" + i).textContent = pickRandom(words[type]);
        });
    }

    // 단어 상자를 누르면 그 칸만 새 단어로 교체
    for (let i = 1; i <= 3; i++) {
        const box = document.getElementById("word" + i).parentElement;
        box.title = "Click to change this word";
        box.addEventListener("click", () => {
            const type = document.getElementById("type" + i).value;
            document.getElementById("word" + i).textContent = pickRandom(words[type]);
        });
    }

    // TRIZ 상자를 누르면 원리만 교체
    const trizBox = document.querySelector(".triz-section");
    trizBox.title = "Click to change the principle";
    trizBox.addEventListener("click", showTriz);

    // 처음 화면에 한 번 보여주기
    showWords();
    showTriz();
});