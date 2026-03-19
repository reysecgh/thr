// Variabel game - SUPER MUDAH
let score = 0;
let timeLeft = 8.0;
let gameActive = false;
const targetScore = 8;
let timerInterval;
let moveInterval;

// Element references
const gamePage = document.getElementById('gamePage');
const qrPage = document.getElementById('qrPage');
const ketupat = document.getElementById('ketupat');
const scoreElement = document.getElementById('score');
const timerElement = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const progressFill = document.getElementById('progressFill');
const gameArea = document.getElementById('gameArea');
const qrImage = document.getElementById('qrImage');

// Cek apakah file QR ada, kalau tidak tampilkan pesan
qrImage.onerror = function() {
    qrImage.src = 'https://via.placeholder.com/250?text=GANTI+DENGAN+QR+JPG+ANDA';
    console.log('Ganti file qrcode.jpg dengan QR code Anda');
};

// Fungsi untuk memindahkan ketupat ke posisi random
function moveKetupat() {
    if (!gameActive) return;
    
    // Hitung batasan area
    const maxX = gameArea.offsetWidth - ketupat.offsetWidth - 20;
    const maxY = gameArea.offsetHeight - ketupat.offsetHeight - 20;
    const minX = 10;
    const minY = 10;
    
    // Generate posisi random
    const randomX = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
    const randomY = Math.floor(Math.random() * (maxY - minY + 1)) + minY;
    
    // Update posisi dengan animasi halus
    ketupat.style.transition = 'left 0.3s, top 0.3s';
    ketupat.style.left = randomX + 'px';
    ketupat.style.top = randomY + 'px';
}

// Handle klik ketupat
ketupat.addEventListener('click', function(e) {
    e.stopPropagation();
    
    if (!gameActive) {
        alert('Klik MULAI GAME dulu ya!');
        return;
    }
    
    // Tambah skor
    score++;
    scoreElement.textContent = score;
    updateProgress();
    
    // Animasi ketupat kena pukul
    ketupat.classList.add('punched');
    setTimeout(() => {
        ketupat.classList.remove('punched');
    }, 200);
    
    // Efek getar dikit
    ketupat.style.transform = 'scale(1.2)';
    setTimeout(() => {
        ketupat.style.transform = '';
    }, 100);
    
    // Cek apakah sudah menang
    if (score >= targetScore) {
        win();
    } else {
        // KALAU BENAR, ketupat pindah
        moveKetupat();
    }
});

// Klik area kosong - KETUPAT TIDAK PINDAH (biar gampang)
gameArea.addEventListener('click', function(e) {
    if (e.target === gameArea && gameActive) {
        // Kasih tahu user kalau meleset
        gameArea.style.backgroundColor = 'rgba(255, 0, 0, 0.1)';
        setTimeout(() => {
            gameArea.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
        }, 200);
        
        // TIDAK ADA MOVE KETUPAT - DIAM SAJA
        console.log('Meleset! Tapi ketupat tetap diam');
    }
});

// Update progress bar
function updateProgress() {
    const percentage = (score / targetScore) * 100;
    progressFill.style.width = percentage + '%';
}

// Update timer
function updateTimer() {
    if (timeLeft <= 0) {
        gameOver();
        return;
    }
    
    timeLeft -= 0.1;
    timerElement.textContent = timeLeft.toFixed(1);
    
    // Ubah warna timer kalau waktu tinggal sedikit
    if (timeLeft <= 3) {
        document.querySelector('.timer-box').style.background = 'linear-gradient(135deg, #ff6b6b 0%, #f5576c 100%)';
    }
}

// Game over karena waktu habis
function gameOver() {
    clearInterval(timerInterval);
    clearInterval(moveInterval);
    gameActive = false;
    timerElement.textContent = '0.0';
    
    ketupat.classList.remove('active');
    ketupat.style.transition = '';
    
    // Reset warna timer
    document.querySelector('.timer-box').style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    gameArea.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
    
    if (score >= targetScore) {
        win();
    } else {
        alert(`Waktu habis! Kamu mendapatkan ${score} dari ${targetScore} ketupat. Coba lagi!`);
    }
}

// Fungsi menang
function win() {
    gameActive = false;
    clearInterval(timerInterval);
    clearInterval(moveInterval);
    
    ketupat.classList.remove('active');
    ketupat.style.transition = '';
    
    // Reset warna
    document.querySelector('.timer-box').style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    gameArea.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
    
    // Tampilkan halaman QR
    setTimeout(() => {
        gamePage.style.display = 'none';
        qrPage.style.display = 'block';
    }, 500);
}

// Reset game
function resetGame() {
    // Stop semua interval
    clearInterval(timerInterval);
    clearInterval(moveInterval);
    
    // Reset variabel
    gameActive = false;
    score = 0;
    timeLeft = 8.0;
    
    // Update tampilan
    scoreElement.textContent = score;
    timerElement.textContent = timeLeft.toFixed(1);
    updateProgress();
    
    // Reset posisi ketupat ke tengah
    ketupat.style.transition = '';
    ketupat.style.left = '50%';
    ketupat.style.top = '50%';
    ketupat.style.transform = 'translate(-50%, -50%)';
    
    // Hapus class
    ketupat.classList.remove('active', 'punched');
    
    // Reset warna
    document.querySelector('.timer-box').style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    gameArea.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
}

// Mulai game
function startGame() {
    resetGame();
    
    gameActive = true;
    
    // Beri efek active
    ketupat.classList.add('active');
    
    // Pindahkan ke posisi random pertama
    setTimeout(() => {
        if (gameActive) {
            moveKetupat();
        }
    }, 100);
    
    // Mulai timer
    timerInterval = setInterval(updateTimer, 100);
    
    // Ketupat otomatis pindah SANGAT LAMBAT (1.5 detik)
    moveInterval = setInterval(() => {
        if (gameActive && score < targetScore) {
            moveKetupat();
        }
    }, 1500); // 1.5 detik - SUPER LAMBAT
}

// Event listeners
startBtn.addEventListener('click', startGame);
resetBtn.addEventListener('click', resetGame);

// Set initial position
window.addEventListener('load', () => {
    ketupat.style.left = '50%';
    ketupat.style.top = '50%';
    ketupat.style.transform = 'translate(-50%, -50%)';
});

// Handle resize
window.addEventListener('resize', () => {
    if (gameActive) {
        moveKetupat();
    }
});