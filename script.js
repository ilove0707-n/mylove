// Elementleri seç
const heartFlap = document.getElementById('heartFlap');
const letter = document.getElementById('letter');
const instruction = document.getElementById('instruction');

let isOpen = false;

// Kalbe tıklama eventi
heartFlap.addEventListener('click', function() {
    if (!isOpen) {
        // Mektubu aç
        heartFlap.classList.add('opened');
        letter.classList.add('show');
        instruction.classList.add('hide');
        isOpen = true;
    } else {
        // Mektubu kapat
        heartFlap.classList.remove('opened');
        letter.classList.remove('show');
        instruction.classList.remove('hide');
        isOpen = false;
    }
});

// Kalp üzerinde hover efekti için ek animasyon
heartFlap.addEventListener('mouseenter', function() {
    if (!isOpen) {
        this.style.transform = 'translateX(-50%) scale(1.08) rotate(5deg)';
    }
});

heartFlap.addEventListener('mouseleave', function() {
    if (!isOpen) {
        this.style.transform = 'translateX(-50%) scale(1)';
    }
});

// Arkaplan partikülleri için (opsiyonel, görsel zenginlik için)
function createFloatingHearts() {
    const colors = ['#ff6b6b', '#ee5a6f', '#ff8787', '#ffa5a5'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '♥';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.opacity = '0.6';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1';
        heart.style.transition = 'all 4s linear';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.style.top = '-100px';
            heart.style.opacity = '0';
            heart.style.transform = 'translateX(' + (Math.random() * 200 - 100) + 'px)';
        }, 100);
        
        setTimeout(() => {
            heart.remove();
        }, 4100);
    }, 800);
}

// Sayfa yüklendiğinde kalp animasyonunu başlat
window.addEventListener('load', () => {
    createFloatingHearts();
});
