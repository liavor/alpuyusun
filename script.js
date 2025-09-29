// Gerekli HTML elementlerini seçiyoruz
const ninniButonu = document.getElementById('ninniButonu');
const ninniMuzigi = document.getElementById('ninniMuzigi');

let caliyorMu = false; // Ninni'nin çalma durumunu takip etmek için

ninniButonu.addEventListener('click', () => {
    if (caliyorMu) {
        // Eğer çalıyorsa, durdur
        ninniMuzigi.pause();
        ninniButonu.textContent = 'Ninniye Başla';
        ninniButonu.style.backgroundColor = '#6a5acd'; // Buton rengini değiştir
        caliyorMu = false;
    } else {
        // Eğer çalmıyorsa, başlat
        ninniMuzigi.play();
        ninniButonu.textContent = 'Ninninin Sesini Kapat';
        ninniButonu.style.backgroundColor = '#cd5c5c'; // Buton rengini değiştir
        caliyorMu = true;
    }
});