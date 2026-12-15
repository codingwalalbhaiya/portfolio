document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = hamburger.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });
    }

    // 3. Hero Typing Animation
    const typedText = document.getElementById('typedText');
    const phrases = [
        "Full-Stack Websites.",
        "Modern E-Commerce Stores.",
        "Python & SQL Backends.",
        "Firebase Realtime Apps."
    ];
    let pIndex = 0;
    let cIndex = 0;
    let deleting = false;

    function runTyping() {
        if (!typedText) return;
        const current = phrases[pIndex];

        if (deleting) {
            typedText.textContent = current.substring(0, cIndex - 1);
            cIndex--;
        } else {
            typedText.textContent = current.substring(0, cIndex + 1);
            cIndex++;
        }

        let speed = deleting ? 45 : 85;

        if (!deleting && cIndex === current.length) {
            speed = 1800;
            deleting = true;
        } else if (deleting && cIndex === 0) {
            deleting = false;
            pIndex = (pIndex + 1) % phrases.length;
            speed = 400;
        }

        setTimeout(runTyping, speed);
    }
    runTyping();

    // 4. Interactive Project Filter Tabs
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // 5. Copy Custom Project Message
    const copyMsgBtn = document.getElementById('copyMsgBtn');
    const copyBtnLabel = document.getElementById('copyBtnLabel');
    const clientInput = document.getElementById('clientInput');

    if (copyMsgBtn && copyBtnLabel) {
        copyMsgBtn.addEventListener('click', () => {
            const userText = clientInput && clientInput.value.trim()
                ? clientInput.value.trim()
                : "Hi @thewebsitscraft! Mujhe ek nayi website banwani hai.";

            navigator.clipboard.writeText(userText).then(() => {
                copyBtnLabel.textContent = "Message Copied! ✓";
                setTimeout(() => {
                    copyBtnLabel.textContent = "Copy Message";
                }, 2200);
            });
        });
    }
});
