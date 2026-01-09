// Navbar Scroll Effect
window.onscroll = function() {
    let nav = document.getElementById('navbar');
    window.scrollY > 50 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
};

// Slider Logic
let currentS = 1;
const slides = [
    { title: "MULTIMETER DIGITAL", desc: "Ukur Tegangan, Arus, dan Hambatan dengan presisi tinggi." },
    { title: "TURBIN TECHNOLOGY", desc: "Inovasi alat ukur untuk masa depan industri energi." },
    { title: "AKURASI MUTLAK", desc: "Keamanan dan ketepatan dalam setiap sentuhan probe." }
];

function changeSlide(n) {
    currentS += n;
    if (currentS > 3) currentS = 1;
    if (currentS < 1) currentS = 3;
    updateHero();
}

function updateHero() {
    document.getElementById('hero-title').innerText = slides[currentS-1].title;
    document.getElementById('hero-desc').innerText = slides[currentS-1].desc;
    let dots = document.getElementsByClassName('dot');
    for(let d of dots) d.classList.remove('active');
    dots[currentS-1].classList.add('active');
}

// Database & Filter Logic
const dataItems = [
    { name: "Baterai AA", cat: "Tegangan", val: "1.5V DC" },
    { name: "Resistor 1k", cat: "Hambatan", val: "1000 Ohm" },
    { name: "Listrik PLN", cat: "Tegangan", val: "220V AC" },
    { name: "Aki Mobil", cat: "Tegangan", val: "12.6V DC" },
    { name: "Resistor 220", cat: "Hambatan", val: "220 Ohm" }
];

function renderTable(data) {
    const body = document.getElementById('tableBody');
    body.innerHTML = data.map(i => `<tr><td>${i.name}</td><td>${i.cat}</td><td>${i.val}</td></tr>`).join('');
}

document.getElementById('searchInput').addEventListener('input', filterData);
document.getElementById('filterCategory').addEventListener('change', filterData);

function filterData() {
    const s = document.getElementById('searchInput').value.toLowerCase();
    const c = document.getElementById('filterCategory').value;
    const filtered = dataItems.filter(i => (c === 'all' || i.cat === c) && i.name.toLowerCase().includes(s));
    renderTable(filtered);
}

// Quiz System (10 Soal)
const quizData = [
    { q: "Apa satuan dari hambatan listrik?", a: ["Volt", "Ampere", "Ohm", "Watt"], c: 2 },
    { q: "Warna kabel probe negatif adalah?", a: ["Merah", "Hitam", "Kuning", "Biru"], c: 1 },
    { q: "Lambang AC pada multimeter adalah?", a: ["V=", "V~", "A=", "Ω"], c: 1 },
    { q: "Ukur aki mobil menggunakan mode?", a: ["DCV", "ACV", "Ohm", "Continuity"], c: 0 },
    { q: "Fungsi buzzer untuk mengecek?", a: ["Tegangan", "Kapasitor", "Kabel Putus", "Suhu"], c: 2 },
    { q: "Satuan Tegangan adalah?", a: ["Watt", "Volt", "Ohm", "Farad"], c: 1 },
    { q: "Satuan Arus adalah?", a: ["Ampere", "Volt", "Hz", "Ohm"], c: 0 },
    { q: "Ukur listrik rumah menggunakan mode?", a: ["DCV", "ACV", "10A", "Ohm"], c: 1 },
    { q: "Lambang Ohm adalah?", a: ["A", "V", "Ω", "H"], c: 2 },
    { q: "Posisikan selector ke arah...", a: ["Terendah", "Tertinggi", "Bebas", "Mati"], c: 1 }
];

let curQ = 0;
function loadQuiz() {
    const q = quizData[curQ];
    document.getElementById('question').innerText = q.q;
    document.getElementById('progress').innerText = `Soal ${curQ + 1} dari 10`;
    document.getElementById('options').innerHTML = q.a.map((opt, i) => 
        `<button class="opt-btn" onclick="checkAns(${i})">${opt}</button>`).join('');
}

function checkAns(i) {
    if(i === quizData[curQ].c) alert("Benar!");
    else alert("Salah!");
    curQ++;
    if(curQ < quizData.length) loadQuiz();
    else document.getElementById('quiz-box').innerHTML = "<h3>Quiz Selesai! Skor Anda Tersimpan.</h3>";
}

// Initial
renderTable(dataItems);
loadQuiz();