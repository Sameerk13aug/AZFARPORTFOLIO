// ========== PRELOADER ==========
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('mainContent');
    
    function finishReveal() {
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                if (mainContent) mainContent.style.display = 'block';
                initAllFeatures();
            }, 500);
        } else if (mainContent) {
            mainContent.style.display = 'block';
            initAllFeatures();
        }
    }
    
    function initAllFeatures() {
        initParticles();
        animateNumbers();
        animateSkills();
        observeTimeline();
        observeCards();
        initThemeToggle();
    }
    
    if (!preloader) {
        if (mainContent) mainContent.style.display = 'block';
        initAllFeatures();
        return;
    }
    
    setTimeout(finishReveal, 1500);
});

// ========== TYPING EFFECT ==========
const words = ["Relationship Manager", "Banking Expert", "Sales Professional", "Wealth Advisor"];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typingElement = document.getElementById('typingText');

function typeEffect() {
    if (!typingElement) return;
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        charIndex = Math.max(0, charIndex - 1);
        typingElement.textContent = currentWord.substring(0, charIndex);
    } else {
        charIndex = Math.min(currentWord.length, charIndex + 1);
        typingElement.textContent = currentWord.substring(0, charIndex);
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => { isDeleting = true; typeEffect(); }, 1500);
        return;
    }
    
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 400);
        return;
    }
    
    setTimeout(typeEffect, isDeleting ? 60 : 120);
}
typeEffect();

// ========== MOUSE GLOW ==========
const mouseGlow = document.getElementById('mouseGlow');
if (mouseGlow) {
    document.addEventListener('mousemove', (e) => {
        mouseGlow.style.left = e.clientX + 'px';
        mouseGlow.style.top = e.clientY + 'px';
    });
}

// ========== PARTICLES ==========
function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    
    const particleCount = Math.min(100, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.5 + 0.2
        });
    }
    
    function animate() {
        if (!canvas || !ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(155, 77, 255, ${p.alpha})`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
    
    window.addEventListener('resize', () => {
        resizeCanvas();
        for (let i = 0; i < particles.length; i++) {
            particles[i].x = Math.random() * canvas.width;
            particles[i].y = Math.random() * canvas.height;
        }
    });
}

// ========== ANIMATE NUMBERS ==========
function animateNumbers() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                let current = 0;
                const increment = target / 50;
                const update = () => {
                    if (current < target) {
                        current = Math.min(current + increment, target);
                        counter.innerText = Math.floor(current);
                        requestAnimationFrame(update);
                    } else {
                        counter.innerText = target;
                    }
                };
                update();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.3 });
    counters.forEach(counter => observer.observe(counter));
}

// ========== ANIMATE SKILLS ==========
function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.dataset.width;
                entry.target.style.width = width + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    skillBars.forEach(bar => observer.observe(bar));
}

// ========== TIMELINE OBSERVER ==========
function observeTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    timelineItems.forEach(item => observer.observe(item));
}

// ========== CARD REVEAL ==========
function observeCards() {
    const cards = document.querySelectorAll('.card, .info-card, .achievement-card, .badge');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// ========== THEME TOGGLE ==========
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;
    
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        if (document.body.classList.contains('light-theme')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }
    });
}

// ========== MOBILE MENU ==========
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

// ========== BACK TO TOP ==========
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========== CV HTML CONTENT (Reusable) ==========
function getCVHTML() {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Azfar Ahmad Siddiqui - Executive CV</title>
    <style>
        *{margin:0;padding:0;box-sizing:border-box}
        body{font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;background:linear-gradient(135deg,#f0f2f5,#e9edf2);padding:40px}
        .cv-wrapper{max-width:1100px;margin:0 auto;background:white;border-radius:24px;box-shadow:0 30px 60px rgba(0,0,0,0.15);overflow:hidden}
        .cv-header{background:linear-gradient(135deg,#1a1a2e,#16213e);color:white;padding:45px 40px;text-align:center}
        .cv-header h1{font-size:38px;font-weight:800;letter-spacing:2px;margin-bottom:12px;background:linear-gradient(135deg,#fff,#c896ff);-webkit-background-clip:text;background-clip:text;color:transparent}
        .cv-header h3{color:#9b4dff;font-size:18px;font-weight:500;margin-bottom:10px}
        .cv-header p{color:#aaa;font-size:14px}
        .cv-badge{display:inline-block;background:rgba(155,77,255,0.25);padding:6px 18px;border-radius:40px;font-size:12px;margin-top:15px;border:1px solid rgba(155,77,255,0.5)}
        .cv-body{display:flex;flex-wrap:wrap}
        .cv-sidebar{width:33%;background:#f8f9fc;padding:30px;border-right:1px solid #e0e4e8}
        .cv-main{width:67%;padding:30px}
        .section{margin-bottom:28px}
        .section-title{font-size:18px;font-weight:700;color:#9b4dff;margin-bottom:15px;padding-bottom:8px;border-bottom:2px solid #9b4dff;display:inline-block}
        .contact-item{display:flex;align-items:center;gap:12px;margin-bottom:15px;font-size:13px;color:#333}
        .contact-item i{width:30px;color:#9b4dff;font-size:16px}
        .skill-tag{display:inline-block;background:linear-gradient(135deg,#9b4dff15,#00c6ff15);border:1px solid rgba(155,77,255,0.3);padding:6px 14px;border-radius:25px;font-size:12px;font-weight:500;margin:4px;color:#333}
        .exp-item{margin-bottom:22px}
        .exp-header{display:flex;justify-content:space-between;flex-wrap:wrap;margin-bottom:6px}
        .exp-title{font-weight:800;color:#1a1f2e;font-size:15px}
        .exp-date{color:#9b4dff;font-size:12px;font-weight:600}
        .exp-company{color:#666;font-size:13px;margin-bottom:8px}
        .exp-desc{font-size:13px;line-height:1.5;color:#444}
        .stat-card{background:linear-gradient(135deg,#9b4dff,#00c6ff);color:white;padding:12px;border-radius:16px;text-align:center;margin-bottom:20px}
        .stat-card strong{font-size:22px;display:block}
        .achievement-list{list-style:none;padding-left:0}
        .achievement-list li{margin-bottom:10px;padding-left:22px;position:relative;font-size:13px;color:#444}
        .achievement-list li:before{content:"✓";color:#00c6ff;position:absolute;left:0;font-weight:bold}
        .cv-footer{background:#1a1a2e;color:#888;text-align:center;padding:20px;font-size:11px}
        @media print{body{padding:0;background:white}.cv-wrapper{box-shadow:none}}
        @media (max-width:768px){body{padding:20px}.cv-sidebar,.cv-main{width:100%}.cv-sidebar{border-right:none;border-bottom:1px solid #e0e4e8}}
    </style>
</head>
<body>
    <div class="cv-wrapper">
        <div class="cv-header">
            <h1>AZFAR AHMAD SIDDIQUI</h1>
            <h3>🏦 Relationship Manager | Banking Expert | Sales Professional</h3>
            <p>33+ Years of Excellence in Banking, Operations & Wealth Management</p>
            <div class="cv-badge">🔹 Dubai-Class Banking Professional 🔹</div>
        </div>
        <div class="cv-body">
            <div class="cv-sidebar">
                <div class="stat-card"><strong>💰 200M+</strong><span>Portfolio Managed</span></div>
                <div class="stat-card" style="background:linear-gradient(135deg,#00c6ff,#9b4dff)"><strong>🏆 33+ Years</strong><span>Banking Experience</span></div>
                <div class="section"><div class="section-title">📞 Contact</div>
                    <div class="contact-item"><i>📧</i><span>azfar.photo@gmail.com</span></div>
                    <div class="contact-item"><i>📱</i><span>+92 343 3899614</span></div>
                    <div class="contact-item"><i>📍</i><span>Karachi, Pakistan</span></div>
                </div>
                <div class="section"><div class="section-title">💎 Core Skills</div>
                    <span class="skill-tag">Relationship Management</span><span class="skill-tag">Sales Target Achievement</span>
                    <span class="skill-tag">KPI Management</span><span class="skill-tag">Customer Service Excellence</span>
                    <span class="skill-tag">Auto Loan / House Loan</span><span class="skill-tag">Credit Cards & Wealth</span>
                    <span class="skill-tag">Team Leadership</span><span class="skill-tag">Portfolio Management</span>
                </div>
                <div class="section"><div class="section-title">🎓 Education</div>
                    <div class="exp-item"><div class="exp-title">Bachelor in Commerce</div><div class="exp-company">University of Karachi - 1991</div></div>
                </div>
                <div class="section"><div class="section-title">🌐 Languages</div>
                    <span class="skill-tag">English (Professional)</span><span class="skill-tag">Urdu (Native)</span>
                </div>
            </div>
            <div class="cv-main">
                <div class="section"><div class="section-title">⚡ Professional Summary</div>
                    <p style="font-size:13px;line-height:1.6">Experienced professional with over thirty-three years of diversified experience in Banks, DFIs, Retail Operations, Relationship Management and Wealth Advisory.</p>
                </div>
                <div class="section"><div class="section-title">📌 Executive Experience</div>
                    <div class="exp-item"><div class="exp-header"><span class="exp-title">UBL Ameen</span><span class="exp-date">2024 – Present</span></div><div class="exp-company">Relationship Manager</div><div class="exp-desc">Managing 200M+ portfolio, Auto Loan, House Loan, KPI Management</div></div>
                    <div class="exp-item"><div class="exp-header"><span class="exp-title">Bank Alfalah</span><span class="exp-date">2022 – 2024</span></div><div class="exp-company">Relationship Manager</div><div class="exp-desc">150M portfolio, Wealth Management, Credit Cards, Banca Assurance</div></div>
                    <div class="exp-item"><div class="exp-header"><span class="exp-title">Standard Chartered Bank</span><span class="exp-date">2006 – 2011</span></div><div class="exp-company">Ops Officer</div><div class="exp-desc">RCMS, Cheque Processing, MIS for Auto Loans</div></div>
                    <div class="exp-item"><div class="exp-header"><span class="exp-title">Investment Corporation of Pakistan</span><span class="exp-date">1993 – 2003</span></div><div class="exp-company">PRO</div><div class="exp-desc">Media Relations, Stock Exchange, Advertising Strategy</div></div>
                </div>
                <div class="section"><div class="section-title">🏅 Key Achievements</div>
                    <ul class="achievement-list">
                        <li>Successfully managed 200M+ portfolio</li>
                        <li>Exceeded KPI targets by 25% year after year</li>
                        <li>Built network of 1500+ satisfied customers</li>
                        <li>98% customer satisfaction rating</li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="cv-footer"><p>References available upon request | Dubai-Class Banking Excellence</p></div>
    </div>
</body>
</html>`;
}

// ========== MULTI-OPTION CV DOWNLOAD ==========
// Dropdown Toggle
const dropdownBtn = document.getElementById('cvDropdownBtn');
const dropdown = document.querySelector('.dropdown');

if (dropdownBtn) {
    dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
    });
    
    document.addEventListener('click', () => {
        dropdown.classList.remove('active');
    });
}

function downloadHTML() {
    const cvContent = getCVHTML();
    const blob = new Blob([cvContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Azfar_Ahmad_Siddiqui_Executive_CV.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('✅ HTML CV Downloaded!');
}

function downloadPDF() {
    const cvContent = getCVHTML();
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = cvContent;
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px';
    document.body.appendChild(tempDiv);
    
    const element = tempDiv.querySelector('.cv-wrapper');
    
    if (typeof html2pdf !== 'undefined') {
        html2pdf().set({
            margin: [0.5, 0.5, 0.5, 0.5],
            filename: 'Azfar_Ahmad_Siddiqui_Executive_CV.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
        }).from(element).save().then(() => {
            document.body.removeChild(tempDiv);
            showToast('✅ PDF CV Downloaded!');
        }).catch(() => {
            document.body.removeChild(tempDiv);
            showToast('⚠️ Use Print > Save as PDF', 'warning');
        });
    } else {
        document.body.removeChild(tempDiv);
        showToast('⚠️ PDF generator loading... Try again', 'warning');
    }
}

function copyCVLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        showToast('🔗 CV Link Copied!');
    }).catch(() => {
        showToast('⚠️ Could not copy link', 'warning');
    });
}

function sendCVEmail() {
    window.location.href = `mailto:?subject=Azfar Ahmad Siddiqui - Executive CV&body=View my CV at: ${window.location.href}`;
    showToast('📧 Email client opened!');
}

function showToast(message, type = 'success') {
    let toast = document.getElementById('cvToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'cvToast';
        toast.style.cssText = `
            position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
            background: linear-gradient(135deg, #1a1f2e, #0f1420);
            color: ${type === 'success' ? '#00ffaa' : '#ffaa44'};
            padding: 12px 24px; border-radius: 50px; font-size: 14px;
            z-index: 10000; border: 1px solid ${type === 'success' ? '#00ffaa' : '#ffaa44'};
            box-shadow: 0 10px 30px rgba(0,0,0,0.3); opacity: 0; transition: opacity 0.3s;
            pointer-events: none; font-weight: 500;
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 3000);
}

document.querySelectorAll('.dropdown-content a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        dropdown.classList.remove('active');
        const type = link.getAttribute('data-type');
        if (type === 'pdf') downloadPDF();
        else if (type === 'html') downloadHTML();
        else if (type === 'copy') copyCVLink();
        else if (type === 'email') sendCVEmail();
    });
});

// ========== EMAILJS ==========
(function() {
    try {
        emailjs.init("ROu4ImrTNsS4T-oFM");
    } catch(e) { console.log("EmailJS init error:", e); }
})();

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const status = document.getElementById('formStatus');
        const submitBtn = this.querySelector('button');
        const originalText = submitBtn.innerHTML;
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;
        
        if (!name || !email || !message) {
            status.innerHTML = "❌ Please fill all required fields";
            status.style.color = "#ff6666";
            setTimeout(() => { status.innerHTML = ""; }, 3000);
            return;
        }
        
        status.innerHTML = "⏳ Sending secure message...";
        status.style.color = "#9b4dff";
        submitBtn.disabled = true;
        submitBtn.innerHTML = "Sending...";
        
        emailjs.send("service_qe4n5kq", "template_q2a3eex", {
            from_name: name,
            from_email: email,
            phone: phone || "Not provided",
            message: message
        }).then(() => {
            status.innerHTML = "✔ Message sent successfully! I'll reply within 24 hours.";
            status.style.color = "#00ffaa";
            contactForm.reset();
            setTimeout(() => { status.innerHTML = ""; }, 5000);
        }).catch((error) => {
            status.innerHTML = "⚠️ Message noted! Please email me directly at azfar.photo@gmail.com";
            status.style.color = "#ffaa44";
            const savedMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
            savedMessages.push({name, email, phone, message, date: new Date().toLocaleString()});
            localStorage.setItem('portfolio_messages', JSON.stringify(savedMessages));
            contactForm.reset();
            setTimeout(() => { status.innerHTML = ""; }, 8000);
        }).finally(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        });
    });
}

// ========== ACTIVE NAV LINK ==========
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
});

// ========== PAGE TRANSITION ==========
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s';
setTimeout(() => { document.body.style.opacity = '1'; }, 100);