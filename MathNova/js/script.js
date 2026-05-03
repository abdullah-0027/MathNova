
const questions = [
    { q: "Bir sayının %20 fazlası 60 ise sayı kaçtır?", a: "50" },
    { q: "15 × 4 işleminin sonucu nedir?", a: "60" },
    { q: "9² kaçtır?", a: "81" },
    { q: "Bir üçgenin iç açıları toplamı kaçtır?", a: "180°" },
    { q: "√64 kaçtır?", a: "8" },
    { q: "5 + 3 × 2 kaçtır?", a: "11" },
    { q: "100'ün %25'i kaçtır?", a: "25" }
];


const topics = [
    "Olasılık – Günlük hayatta olasılık nerede karşımıza çıkar?",
    "Üslü Sayılar – Sayıları daha hızlı nasıl büyütürüz?",
    "Karekök – Sayıların gizli değerleri",
    "Geometri – Şekillerin dünyası",
    "Problemler – Mantık yürütme teknikleri",
    "Yüzdeler – Günlük hayat hesapları",
    "Rasyonel Sayılar – Kesirlerin gücü"
];


function getDailyIndex(listLength) {
    const today = new Date();
    const start = new Date(2024, 0, 1); // sabit başlangıç

    const diffDays = Math.floor((today - start) / (1000 * 60 * 60 * 24));

    return diffDays % listLength;
}


const qIndex = getDailyIndex(questions.length);
const tIndex = getDailyIndex(topics.length);

document.getElementById("question").innerText = questions[qIndex].q;
document.getElementById("answer").innerText = "👉 Cevap: " + questions[qIndex].a;

document.getElementById("topic").innerText = topics[tIndex];


function showAnswer() {
    document.getElementById("answer").style.display = "block";
}
