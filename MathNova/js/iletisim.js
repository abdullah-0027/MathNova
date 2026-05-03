const form = document.getElementById("form");
const btn = document.getElementById("btn");
const success = document.getElementById("successMsg");

form.addEventListener("submit", function() {
    btn.innerText = "Gönderiliyor...";
    btn.disabled = true;

    setTimeout(() => {
        success.style.display = "block";
    }, 1000);
});