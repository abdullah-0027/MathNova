// --- SEKME KONTROLÜ ---
function switchGame(e, gameId) {
    document.querySelectorAll('.game-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.tab-link').forEach(btn => btn.classList.remove('active'));
    document.getElementById(gameId).classList.add('active');
    e.currentTarget.classList.add('active');
}

// --- OYUN 1: HIZLI İŞLEM ---
let h_cevap, h_puan = 0;
function soruHizli() {
    let n1 = Math.floor(Math.random() * 20) + 5;
    let n2 = Math.floor(Math.random() * 20) + 5;
    h_cevap = n1 + n2;
    document.getElementById('hizli-soru').innerText = `${n1} + ${n2}`;
    document.getElementById('hizli-cevap').value = '';
}

function checkHizli() {
    if(document.getElementById('hizli-cevap').value == h_cevap) {
        h_puan += 10;
        document.getElementById('hizli-skor').innerText = h_puan;
        soruHizli();
    }
}

// --- OYUN 2: EKSİK SAYI ---
let e_cevap, e_puan = 0;
function soruEksik() {
    let x = Math.floor(Math.random() * 10) + 1;
    let y = Math.floor(Math.random() * 10) + 1;
    e_cevap = x;
    document.getElementById('eksik-soru').innerText = `? × ${y} = ${x * y}`;
    document.getElementById('eksik-cevap').value = '';
}

function checkEksik() {
    if(document.getElementById('eksik-cevap').value == e_cevap) {
        e_puan++;
        document.getElementById('eksik-skor').innerText = e_puan;
        soruEksik();
    }
}

// --- OYUN 3: TAHMİN ---
let t_hedef = Math.floor(Math.random() * 100) + 1;
let t_sayac = 0;
function checkTahmin() {
    let user = document.getElementById('tahmin-input').value;
    t_sayac++;
    document.getElementById('tahmin-skor').innerText = t_sayac;
    let msg = document.getElementById('tahmin-msg');
    
    if(user < t_hedef) msg.innerText = "Daha büyük bir sayı!";
    else if(user > t_hedef) msg.innerText = "Daha küçük bir sayı!";
    else {
        msg.innerText = "Tebrikler! Yeni sayı tutuldu.";
        t_hedef = Math.floor(Math.random() * 100) + 1;
        t_sayac = 0;
    }
}

// --- OYUN 4: KIYASLAMA ---
let k_cevap, k_puan = 0;
function soruKiyas() {
    let s1 = Math.floor(Math.random() * 100);
    let s2 = Math.floor(Math.random() * 100);
    document.getElementById('kiyas-soru').innerText = `${s1} | ${s2}`;
    k_cevap = s1 > s2 ? 1 : (s1 < s2 ? 2 : 0);
    document.getElementById('kiyas-cevap').value = '';
}

function checkKiyas() {
    if(document.getElementById('kiyas-cevap').value == k_cevap) {
        k_puan += 5;
        document.getElementById('kiyas-skor').innerText = k_puan;
        soruKiyas();
    }
}

// --- OYUN 5: RİTİM ---
let r_cevap, r_puan = 0;
function soruRitim() {
    let baslangic = Math.floor(Math.random() * 20);
    let artis = Math.floor(Math.random() * 5) + 2;
    r_cevap = baslangic + (artis * 3);
    document.getElementById('ritim-soru').innerText = 
        `${baslangic}, ${baslangic+artis}, ${baslangic+(artis*2)}, ?`;
    document.getElementById('ritim-cevap').value = '';
}

function checkRitim() {
    if(document.getElementById('ritim-cevap').value == r_cevap) {
        r_puan++;
        document.getElementById('ritim-skor').innerText = r_puan;
        soruRitim();
    }
}

// Sayfa açıldığında ilk soruları oluştur
window.onload = () => {
    soruHizli();
    soruEksik();
    soruKiyas();
    soruRitim();
};
// --- OYUN 6: MATEMATİK HAFIZASI ---
let flippedCards = [];
let hafizaHamle = 0;

function initHafiza() {
    const data = [
        {q: '2+2', a: '4'}, {q: '10-3', a: '7'}, 
        {q: '5x2', a: '10'}, {q: '12/3', a: '4'},
        {q: '9+6', a: '15'}, {q: '20-5', a: '15'}
    ];
    // Kartları karıştır ve oluştur
    let cards = [];
    data.forEach(item => {
        cards.push({text: item.q, val: item.a});
        cards.push({text: item.a, val: item.a});
    });
    cards.sort(() => Math.random() - 0.5);

    const grid = document.getElementById('hafiza-grid');
    grid.innerHTML = '';
    cards.forEach((card, index) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerText = '?';
        div.onclick = () => flipCard(div, card);
        grid.appendChild(div);
    });
}

function flipCard(div, cardData) {
    if(flippedCards.length < 2 && !div.classList.contains('flipped')) {
        div.innerText = cardData.text;
        div.classList.add('flipped');
        flippedCards.push({div, val: cardData.val});

        if(flippedCards.length === 2) {
            hafizaHamle++;
            document.getElementById('hafiza-skor').innerText = hafizaHamle;
            setTimeout(checkMatch, 800);
        }
    }
}

function checkMatch() {
    const [c1, c2] = flippedCards;
    if(c1.val === c2.val) {
        c1.div.classList.add('matched');
        c2.div.classList.add('matched');
    } else {
        c1.div.classList.remove('flipped');
        c2.div.classList.remove('flipped');
        c1.div.innerText = '?';
        c2.div.innerText = '?';
    }
    flippedCards = [];
}

// --- OYUN 7: NEGATİF AVİ ---
let n_ans, n_skor = 0;
function genNegatif() {
    let n1 = Math.floor(Math.random() * 20) - 10;
    let n2 = Math.floor(Math.random() * 20) - 10;
    n_ans = n1 + n2;
    document.getElementById('negatif-soru').innerText = `(${n1}) + (${n2})`;
    document.getElementById('negatif-cevap').value = '';
}

function checkNegatif() {
    if(document.getElementById('negatif-cevap').value == n_ans) {
        n_skor += 15;
        document.getElementById('negatif-skor').innerText = n_skor;
        genNegatif();
    }
}

// --- OYUN 8: ÇARPAN BUL ---
let c_ans, c_skor = 0;
function genCarpan() {
    const sayilar = [12, 15, 18, 20, 24, 30, 36];
    let num = sayilar[Math.floor(Math.random() * sayilar.length)];
    document.getElementById('carpan-soru').innerText = `${num} sayısının bir çarpanı hangisidir?`;
    
    // Doğru çarpanı bul
    let multipliers = [];
    for(let i=2; i<num; i++) if(num % i === 0) multipliers.push(i);
    c_ans = multipliers[Math.floor(Math.random() * multipliers.length)];

    // Yanlış seçenekler
    let options = [c_ans];
    while(options.length < 3) {
        let fake = Math.floor(Math.random() * 10) + 7;
        if(num % fake !== 0 && !options.includes(fake)) options.push(fake);
    }
    options.sort(() => Math.random() - 0.5);

    const optDiv = document.getElementById('carpan-options');
    optDiv.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => {
            if(opt == c_ans) { c_skor++; genCarpan(); }
            document.getElementById('carpan-skor').innerText = c_skor;
        };
        optDiv.appendChild(btn);
    });
}

// Sayfa yüklendiğinde yeni oyunları da başlat
window.onload = () => {
    soruHizli(); soruEksik(); soruKiyas(); soruRitim();
    initHafiza(); genNegatif(); genCarpan();
};
// --- OYUN 9: ASAL SAYI MI? ---
let a_sayi, a_skor = 0;
function genAsal() {
    a_sayi = Math.floor(Math.random() * 50) + 2;
    document.getElementById('asal-sayi').innerText = a_sayi;
}

function isAsal(n) {
    for(let i = 2; i <= Math.sqrt(n); i++) if(n % i === 0) return false;
    return n > 1;
}

function checkAsal(userChoice) {
    if(isAsal(a_sayi) === userChoice) {
        a_skor += 10;
    } else {
        a_skor = Math.max(0, a_skor - 5); // Yanlışta puan kırma opsiyonel
    }
    document.getElementById('asal-skor').innerText = a_skor;
    genAsal();
}
// --- OYUN 10: OPERATÖR TAHMİNİ ---
let op_ans, op_skor = 0;

function genOp() {
    let n1 = Math.floor(Math.random() * 10) + 2;
    let n2 = Math.floor(Math.random() * 10) + 2;
    let ops = ['+', '-', '*'];
    op_ans = ops[Math.floor(Math.random() * ops.length)];
    
    let result;
    if(op_ans === '+') result = n1 + n2;
    else if(op_ans === '-') result = n1 - n2;
    else if(op_ans === '*') result = n1 * n2;

    document.getElementById('op-soru').innerText = `${n1} ? ${n2} = ${result}`;
    
    const opDiv = document.getElementById('op-options');
    opDiv.innerHTML = ''; // Eski butonları temizle
    
    ops.forEach(o => {
        const btn = document.createElement('button');
        btn.className = 'btn-main';
        btn.innerText = o;
        btn.style.margin = "0 8px";
        btn.style.fontSize = "24px";
        btn.onclick = function() {
            if(this.innerText === op_ans) {
                op_skor++;
                document.getElementById('op-skor').innerText = op_skor;
                genOp(); // Doğruysa yeni soruya geç
            } else {
                this.style.background = "#dc3545"; // Yanlışsa kırmızı yap
                setTimeout(() => this.style.background = "var(--primary)", 500);
            }
        };
        opDiv.appendChild(btn);
    });
}

// --- OYUN 11: RASYONEL KIYAS ---
let r_val1, r_val2, r_skor = 0;

function genRas() {
    // Karmaşık kesirler üretelim
    let n1 = Math.floor(Math.random() * 5) + 1; 
    let d1 = Math.floor(Math.random() * 5) + 6; // n1/d1 her zaman basit kesir
    let n2 = Math.floor(Math.random() * 5) + 1;
    let d2 = Math.floor(Math.random() * 5) + 6;

    r_val1 = n1 / d1;
    r_val2 = n2 / d2;
    
    // Değerler eşitse tekrar üret (sonsuz döngü olmaması için basit kontrol)
    if(r_val1 === r_val2) { genRas(); return; }

    document.getElementById('ras-1').innerText = `${n1}/${d1}`;
    document.getElementById('ras-2').innerText = `${n2}/${d2}`;
}

function checkRas(choice) {
    let isFirstSmaller = r_val1 < r_val2;
    let userWon = (choice === 1 && isFirstSmaller) || (choice === 2 && !isFirstSmaller);

    if(userWon) {
        r_skor += 15;
        document.getElementById('ras-skor').innerText = r_skor;
        genRas();
    } else {
        // Yanlış cevap efekti
        let el = document.getElementById(`ras-${choice}`);
        el.style.borderColor = "#dc3545";
        setTimeout(() => el.style.borderColor = "var(--glass)", 500);
    }
}

// --- BAŞLATMA FONKSİYONU ---
// Sayfa yüklendiğinde tüm oyunları tetikle
window.addEventListener('load', () => {
    // Önceki oyunların başlatıcıları:
    if(typeof soruHizli === "function") soruHizli();
    if(typeof soruEksik === "function") soruEksik();
    if(typeof soruKiyas === "function") soruKiyas();
    if(typeof soruRitim === "function") soruRitim();
    if(typeof initHafiza === "function") initHafiza();
    if(typeof genNegatif === "function") genNegatif();
    if(typeof genCarpan === "function") genCarpan();
    if(typeof genAsal === "function") genAsal();

    // Yeni düzelttiklerimiz:
    genOp();
    genRas();
});