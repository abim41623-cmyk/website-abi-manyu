// Konfigurasi Teachable Machine (Ganti URL dengan Model Anda)
const URL_MODEL = "https://teachablemachine.withgoogle.com/models/YOUR_MODEL_ID/"; 
let model, labelContainer, maxPredictions;

// 1. Fungsi Login Sederhana
function auth(action) {
    const loginPage = document.getElementById('login-page');
    const mainPage = document.getElementById('main-page');
    const user = document.getElementById('username').value;

    if (action === 'login' && user !== "") {
        loginPage.style.display = 'none';
        mainPage.style.display = 'block';
        document.getElementById('user-display').innerText = "Halo, " + user;
        initAI(); // Load model saat login
    } else {
        location.reload(); // Logout sederhana
    }
}

// 2. Load Model AI
async function initAI() {
    const modelURL = URL_MODEL + "model.json";
    const metadataURL = URL_MODEL + "metadata.json";
    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();
}

// 3. Pratinjau Gambar & Prediksi
const imageUpload = document.getElementById('imageUpload');
imageUpload.addEventListener('change', function() {
    const reader = new FileReader();
    reader.onload = function() {
        const dataURL = reader.result;
        const img = document.createElement('img');
        img.src = dataURL;
        img.id = "target-image";
        document.getElementById('image-preview').innerHTML = "";
        document.getElementById('image-preview').appendChild(img);
    };
    reader.readAsDataURL(this.files[0]);
});

async function predict() {
    const img = document.getElementById('target-image');
    if (!img) return alert("Unggah gambar dulu!");

    const prediction = await model.predict(img);
    
    // Cari probabilitas tertinggi
    let highest = { className: "", probability: 0 };
    prediction.forEach(p => {
        if (p.probability > highest.probability) highest = p;
    });

    document.getElementById('label-result').innerText = highest.className;
    showEduSocial(highest.className);
}

// 4. Edukasi Sosial (Produk Digital)
function showEduSocial(label) {
    const tips = {
        "Plastik": "Sampah plastik butuh 500 tahun untuk terurai. Gunakan botol minum sendiri (Tumblr)!",
        "Kertas": "Kertas bisa didaur ulang menjadi bubur kertas. Jangan dibakar karena menambah emisi CO2.",
        "Organik": "Bagus! Sampah ini bisa kamu jadikan pupuk kompos untuk tanaman di rumah."
    };
    document.getElementById('edu-tips').innerText = tips[label] || "Mari jaga kebersihan bersama!";
}
