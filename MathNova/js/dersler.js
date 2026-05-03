document.addEventListener("DOMContentLoaded", () => {
    
    const cevaplar = document.querySelectorAll(".cevap-btn");
    cevaplar.forEach(btn => {
        btn.addEventListener("click", function() {
            const cevap = this.parentElement.querySelector(".cevap-btn").getAttribute("data-cevap");
            this.textContent = "✅ Cevap: " + cevap;
            this.style.background = "#fff";
            this.style.color = "#32408F";
            this.style.cursor = "default";
        });
    });

   
    const cubuklar = document.querySelectorAll(".bar-doluluk");
    
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cubuk = entry.target.querySelector(".bar-doluluk");
                const yuzdeText = entry.target.querySelector(".yuzde-text").textContent;
                const yuzde = yuzdeText.split("%")[1];
                cubuk.style.width = yuzde + "%";
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll(".ders-karti").forEach(kart => observer.observe(kart));
});