// 1. Sticky Navbar Effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.15)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }
});

// 2. Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Tambahkan animasi pada ikon hamburger jika perlu
    hamburger.classList.toggle('is-active');
});

// 3. Flash Sale Countdown Timer
const countdownDate = new Date("Dec 31, 2025 23:59:59").getTime();

const updateCountdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update elemen HTML (pastikan ID sesuai dengan HTML)
    const countdownElements = document.querySelectorAll('.countdown-number');
    if(countdownElements.length >= 4) {
        countdownElements[0].innerHTML = days.toString().padStart(2, '0');
        countdownElements[1].innerHTML = hours.toString().padStart(2, '0');
        countdownElements[2].innerHTML = minutes.toString().padStart(2, '0');
        countdownElements[3].innerHTML = seconds.toString().padStart(2, '0');
    }

    if (distance < 0) {
        clearInterval(updateCountdown);
        document.querySelector(".countdown").innerHTML = "PROMO BERAKHIR";
    }
}, 1000);

// 4. Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

// Daftarkan elemen yang ingin di-reveal
document.querySelectorAll('.product-card, .service-card, .category-card').forEach((el) => {
    el.classList.add('hidden-element'); // Tambahkan class awal di CSS
    observer.observe(el);
});

// 5. Add to Cart Notification
const cartBtns = document.querySelectorAll('.btn-add-cart');
cartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const productName = btn.parentElement.querySelector('h4').innerText;
        alert(`Sukses! ${productName} telah ditambahkan ke keranjang.`);
        
        // Update badge keranjang secara sederhana
        const badge = document.querySelector('.cart-badge');
        badge.innerText = parseInt(badge.innerText) + 1;
    });
});
