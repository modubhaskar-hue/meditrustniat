document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Active Link Switching based on Scroll position
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 3. Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal-bottom, .reveal-left, .reveal-right');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 4. Services Tabs System
    const tabs = document.querySelectorAll('.service-tab');
    const panes = document.querySelectorAll('.service-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs & panes
            tabs.forEach(t => t.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));

            // Add active to clicked tab
            tab.classList.add('active');
            
            // Show corresponding pane
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // 5. Mobile Navbar Toggle (Simplified)
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    toggleBtn.addEventListener('click', () => {
        // Toggle basic inline display for mobile
        if(navLinksContainer.style.display === 'flex') {
            navLinksContainer.style.display = 'none';
        } else {
            navLinksContainer.style.display = 'flex';
            navLinksContainer.style.flexDirection = 'column';
            navLinksContainer.style.position = 'absolute';
            navLinksContainer.style.top = '100%';
            navLinksContainer.style.left = '0';
            navLinksContainer.style.width = '100%';
            navLinksContainer.style.background = 'var(--white)';
            navLinksContainer.style.padding = '20px';
            navLinksContainer.style.boxShadow = 'var(--shadow-md)';
        }
    });

    // 6. Appointment Modal – close button & overlay click
    const modal = document.getElementById('appointmentModal');
    const closeBtn = document.getElementById('modalCloseBtn');

    closeBtn.addEventListener('click', closeAppointmentModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAppointmentModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeAppointmentModal();
        }
    });
});

// ---- Appointment Modal Functions (global scope) ----

function openAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';

    // Reset after close animation
    setTimeout(() => {
        document.getElementById('appointmentForm').reset();
        document.getElementById('pastVisitDetails').style.display = 'none';
        document.getElementById('modalFormView').style.display = '';
        document.getElementById('modalSuccessView').style.display = 'none';
    }, 350);
}

function togglePastVisitDetails() {
    const isChecked = document.getElementById('pastVisitToggle').checked;
    document.getElementById('pastVisitDetails').style.display = isChecked ? 'block' : 'none';
}

function submitAppointment(e) {
    e.preventDefault();

    // Collect values (could be sent to a backend later)
    const data = {
        name: document.getElementById('patientName').value,
        age: document.getElementById('patientAge').value,
        phone: document.getElementById('patientPhone').value,
        problem: document.getElementById('patientProblem').value,
        pastVisit: document.getElementById('pastVisitToggle').checked,
        pastVisitInfo: document.getElementById('pastVisitInfo').value
    };
    console.log('Appointment data:', data);

    // Show success view
    document.getElementById('modalFormView').style.display = 'none';
    document.getElementById('modalSuccessView').style.display = 'block';
}
