// Ссылка на RAW JSON твоего репозитория GitHub для проверки ключей
const KEYS_DB_URL = "https://raw.githubusercontent.com/musind459-hash/ZEROKS-PROGRAMS/main/keys.json";

const verifyBtn = document.getElementById('verifyBtn');
const keyInput = document.getElementById('licenseKey');
const terminalStatus = document.getElementById('terminalStatus');
const downloadLink = document.getElementById('downloadLink');

// Логика проверки ключа авторизации
verifyBtn.addEventListener('click', async () => {
    const userKey = keyInput.value.trim();
    
    if (!userKey) {
        terminalStatus.innerHTML = '<span style="color: #ff0033;">> Ошибка: Поле ввода не должно быть пустым.</span>';
        return;
    }

    terminalStatus.innerHTML = '<span style="color: var(--neon-cyan);">> Подключение к удаленной БД ключей...</span>';

    try {
        const response = await fetch(KEYS_DB_URL);
        if (!response.ok) throw new Error('Network error');
        
        const data = await response.json();

        if (data.valid_keys && data.valid_keys.includes(userKey)) {
            terminalStatus.innerHTML = '<span style="color: #00ff66;">> Ключ успешно верифицирован! Доступ к лоадеру открыт.</span>';
            downloadLink.href = data.download_url;
            downloadLink.style.display = 'block';
            
            keyInput.disabled = true;
            verifyBtn.disabled = true;
            verifyBtn.style.opacity = '0.5';
        } else {
            terminalStatus.innerHTML = '<span style="color: #ff0033;">> Доступ отклонен: Введен неверный или неактивный ключ.</span>';
        }
    } catch (error) {
        terminalStatus.innerHTML = '<span style="color: #ff0033;">> Ошибка сети: Не удалось получить данные репозитория.</span>';
        console.error(error);
    }
});

// УПРАВЛЕНИЕ КАСТОМНЫМ КУРСОРОМ
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

window.addEventListener('mousemove', (e) => {
    cursorDot.style.left = e.clientX + 'px'; 
    cursorDot.style.top = e.clientY + 'px';
    setTimeout(() => { 
        cursorRing.style.left = e.clientX + 'px'; 
        cursorRing.style.top = e.clientY + 'px'; 
    }, 50);
});

document.querySelectorAll('a, button, input, .product-card').forEach(el => {
    el.addEventListener('mouseover', () => {
        cursorRing.style.width = '50px'; 
        cursorRing.style.height = '50px';
        cursorRing.style.borderColor = '#00ffff'; 
        cursorRing.style.background = 'rgba(0, 255, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '30px'; 
        cursorRing.style.height = '30px';
        cursorRing.style.borderColor = '#d946ef'; 
        cursorRing.style.background = 'transparent';
    });
});

// TILT (3D-НАКЛОН) ЭФФЕКТ ДЛЯ КАРТОЧКИ ТОВАРА
const card = document.getElementById('tiltCard');
card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const centerX = rect.width / 2, centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
});
card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.transition = 'transform 0.5s ease';
});
card.addEventListener('mouseenter', () => { 
    card.style.transition = 'none'; 
});

// ПЛАВНОЕ ПОЯВЛЕНИЕ БЛОКОВ ПРИ СКРОЛЛЕ (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { 
        if (entry.isIntersecting) entry.target.classList.add('show'); 
    });
});
document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

// ИНТЕРАКТИВНЫЙ ХОЛСТ С НЕОНОВЫМИ ЧАСТИЦАМИ (HTML5 Canvas)
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; 
canvas.height = window.innerHeight;

let particlesArray = [];
let mouse = { x: null, y: null, radius: 100 };

window.addEventListener('mousemove', (e) => { 
    mouse.x = e.x; 
    mouse.y = e.y; 
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width; 
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1; 
        this.baseX = this.x; 
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        this.color = Math.random() > 0.5 ? '#d946ef' : '#00ffff';
    }
    draw() { 
        ctx.fillStyle = this.color; 
        ctx.beginPath(); 
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); 
        ctx.fill(); 
    }
    update() {
        let dx = mouse.x - this.x, dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
            let force = (mouse.radius - distance) / mouse.radius;
            this.x -= (dx / distance) * force * this.density;
            this.y -= (dy / distance) * force * this.density;
        } else {
            if (this.x !== this.baseX) this.x -= (this.x - this.baseX) / 10;
            if (this.y !== this.baseY) this.y -= (this.y - this.baseY) / 10;
        }
    }
}

function initParticles() { 
    particlesArray = []; 
    for (let i = 0; i < 150; i++) particlesArray.push(new Particle()); 
}

initParticles();

function animateParticles() { 
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    particlesArray.forEach(p => { 
        p.update(); 
        p.draw(); 
    }); 
    requestAnimationFrame(animateParticles); 
}

animateParticles();

window.addEventListener('resize', () => { 
    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight; 
    initParticles(); 
});