document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Age Calculation
    const dobDisplay = document.getElementById('dob-display');
    const ageDisplay = document.getElementById('age-display');

    if (dobDisplay && ageDisplay) {
        const birthDateString = dobDisplay.getAttribute('data-birth');
        const birthDate = new Date(birthDateString);
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();

        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        // Animate the number
        animateValue(ageDisplay, 0, age, 1500);
    }

    // 2. 3D Tilt Effect for Glass Panels
    const panels = document.querySelectorAll('.glass-panel, .profile-card');

    panels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calculate rotation based on cursor position relative to center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -2; // Max -2deg to 2deg
            const rotateY = ((x - centerX) / centerX) * 2;

            panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            panel.style.transition = 'transform 0.1s ease'; // Quick follow
        });

        panel.addEventListener('mouseleave', () => {
            panel.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            panel.style.transition = 'transform 0.5s ease'; // Smooth return
        });
    });

    // 3. Scroll Animation (Simple Reveal)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial styles for animation
    panels.forEach((panel, index) => {
        // Only apply fade-in if not already handled by AOS or initial CSS
        // For this script, we'll manually add a simple fade-up class logic
        panel.style.opacity = '0';
        panel.style.transform = 'translateY(20px)';
        panel.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(panel);
    });

    // Helper: Number Animation
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            obj.innerHTML = value + " Tahun";
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
