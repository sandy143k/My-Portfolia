/* =============================================
   PORTFOLIO SCRIPT — Enhanced for mobile & UX
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ─── Three.js Background ─── */
    const container = document.getElementById('canvas-container');
    if (container && typeof THREE !== 'undefined') {
        const scene    = new THREE.Scene();
        const camera   = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 50;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        const count    = window.innerWidth < 768 ? 1000 : 2000; // fewer particles on mobile
        const geo      = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 150;
        }
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const mat  = new THREE.PointsMaterial({ size: 0.18, color: 0xffffff, transparent: true, opacity: 0.75 });
        const mesh = new THREE.Points(geo, mat);
        scene.add(mesh);

        const animate = () => {
            requestAnimationFrame(animate);
            mesh.rotation.y += 0.0004;
            mesh.rotation.x += 0.00015;
            renderer.render(scene, camera);
        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }


    /* ─── Header scroll effect ─── */
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
        toggleScrollTop();
    }, { passive: true });


    /* ─── Mobile Hamburger Menu ─── */
    const hamburger    = document.getElementById('hamburger');
    const navLinks     = document.getElementById('nav-links');
    const mobileOverlay = document.getElementById('mobile-overlay');

    function openMenu() {
        navLinks.classList.add('open');
        hamburger.classList.add('open');
        mobileOverlay.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        mobileOverlay.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.contains('open') ? closeMenu() : openMenu();
        });
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMenu);
    }

    // Close menu on nav link click
    document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });


    /* ─── Scroll to Top ─── */
    const scrollTopBtn = document.getElementById('scroll-top');

    function toggleScrollTop() {
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
        }
    }

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    /* ─── Intersection Observer — fade-in sections ─── */
    const observerOptions = {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity   = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatables = document.querySelectorAll(
        '.glass-card, .skill-tag, .stat-card, .section-title, .hero-badge'
    );

    animatables.forEach((el, i) => {
        el.style.opacity    = '0';
        el.style.transform  = 'translateY(24px)';
        el.style.transition = `opacity 0.55s ease ${i * 0.04}s, transform 0.55s ease ${i * 0.04}s`;
        observer.observe(el);
    });


    /* ─── Chatbot ─── */
    const chatBtn        = document.getElementById('chat-widget-btn');
    const chatWindow     = document.getElementById('chat-window');
    const closeChatBtn   = document.getElementById('close-chat');
    const sendBtn        = document.getElementById('send-btn');
    const chatInput      = document.getElementById('chat-input');
    const messagesContainer = document.getElementById('chat-messages');

    function openChat() {
        chatWindow.style.display = 'flex';
        setTimeout(() => chatInput && chatInput.focus(), 150);
    }

    function closeChat() {
        chatWindow.style.display = 'none';
    }

    if (chatBtn) chatBtn.addEventListener('click', () => {
        chatWindow.style.display === 'flex' ? closeChat() : openChat();
    });

    if (closeChatBtn) closeChatBtn.addEventListener('click', closeChat);

    // Quick reply buttons
    document.querySelectorAll('.quick-reply').forEach(btn => {
        btn.addEventListener('click', () => {
            const msg = btn.getAttribute('data-msg');
            if (msg) {
                addMessage(msg, 'user');
                setTimeout(() => botReply(msg), 500);
                // Remove quick replies after use
                document.querySelectorAll('.quick-replies').forEach(qr => qr.remove());
            }
        });
    });

    const sendMessage = () => {
        const text = chatInput ? chatInput.value.trim() : '';
        if (text) {
            addMessage(text, 'user');
            chatInput.value = '';
            // Remove quick replies
            document.querySelectorAll('.quick-replies').forEach(qr => qr.remove());
            const typing = addTypingIndicator();
            setTimeout(() => {
                typing.remove();
                botReply(text);
            }, 700);
        }
    };

    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    if (chatInput) chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function addTypingIndicator() {
        const div = document.createElement('div');
        div.classList.add('message', 'bot-message');
        div.innerHTML = '<span style="letter-spacing:2px;opacity:0.7;">•••</span>';
        div.style.minWidth = '50px';
        messagesContainer.appendChild(div);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        return div;
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.classList.add('message', `${sender}-message`);
        if (sender === 'bot') {
            div.innerHTML = text;
        } else {
            div.textContent = text;
        }
        messagesContainer.appendChild(div);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function botReply(userText) {
        const t = userText.toLowerCase();
        let reply;

        if (/\b(hi|hello|hey|hola|howdy)\b/.test(t)) {
            reply = "Hello! 👋 I'm Santhosh's virtual assistant. Ask me about his <b>skills</b>, <b>projects</b>, <b>experience</b>, or <b>how to contact</b> him!";
        } else if (/skill|tech|java|spring|stack|language|framework|backend/.test(t)) {
            reply = "🛠️ Santhosh is skilled in:<br><b>Core Java, Spring Boot, Spring Security, JWT, JPA, PostgreSQL, REST APIs, Git/GitHub, Postman</b>. He also has basic HTML/CSS knowledge.";
        } else if (/project|work|build|create|employee/.test(t)) {
            reply = "🚀 His featured project is the <b>Employee Management System</b> — a REST API with Spring Boot, JWT auth, role-based access (RBAC), and BCrypt password hashing. <a href='https://github.com/sandy143k/employee-management' target='_blank' style='color:#60a5fa'>View on GitHub ↗</a>";
        } else if (/contact|email|hire|reach|phone|connect/.test(t)) {
            reply = "📬 Reach Santhosh at:<br><a href='mailto:santhoshkumarm806@gmail.com' style='color:#60a5fa'>santhoshkumarm806@gmail.com</a><br><a href='https://linkedin.com/in/santhosh-kumar-0102b8257' target='_blank' style='color:#60a5fa'>LinkedIn ↗</a>";
        } else if (/intern|experience|icario|company|job/.test(t)) {
            reply = "💼 He was a <b>Spring Boot Intern at Icario Technology</b> (July 2025) — built REST APIs, implemented JPA-based PostgreSQL operations, and tested endpoints with Postman in an agile team.";
        } else if (/education|college|university|degree|study|cgpa|gpa|student/.test(t)) {
            reply = "🎓 Santhosh is a final-year <b>Computer Science</b> student at <b>Government College of Engineering Tirunelveli</b>, graduating in 2026 with a CGPA of <b>7.73</b>.";
        } else if (/resume|cv|download/.test(t)) {
            reply = "📄 You can <a href='santhosh kumar m.pdf' download style='color:#60a5fa'>download his resume here ↗</a> or find the button in the hero section at the top of the page!";
        } else if (/name|who|about|yourself/.test(t)) {
            reply = "I'm the virtual assistant for <b>Santhosh Kumar M</b>, a Software Developer specialising in Java & Spring Boot backend development.";
        } else if (/certificate|cert|udemy|tcs|oracle|quantum/.test(t)) {
            reply = "🏆 Santhosh holds certifications in:<br>• Mastering Advanced Java (Udemy)<br>• TCS iON Career Edge<br>• Oracle APEX (National Engineering College)<br>• Quantum Computing & Security (ICT Academy)";
        } else {
            reply = "🤔 I'm not sure about that. Try asking about <b>skills</b>, <b>projects</b>, <b>experience</b>, <b>education</b>, or <b>contact</b>!";
        }

        addMessage(reply, 'bot');
    }


    /* ─── Smooth anchor scroll (offset for fixed nav) ─── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const id = anchor.getAttribute('href');
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

});
