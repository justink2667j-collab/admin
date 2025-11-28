document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;

    // Highlight active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });

    // Sidebar toggle
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    if (sidebar && menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('hidden');
        });
    }

    // Card hover animation reinforcement
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', () => card.classList.add('active-card'));
        card.addEventListener('mouseleave', () => card.classList.remove('active-card'));
    });

    // Dropdown toggles
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', event => {
            event.stopPropagation();
            const header = toggle.closest('.panel-header');
            if (header) {
                header.classList.toggle('open');
            }
        });
    });

    document.addEventListener('click', event => {
        document.querySelectorAll('.panel-header.open').forEach(header => {
            if (!header.contains(event.target)) {
                header.classList.remove('open');
            }
        });
    });

    // Form validation for upload forms
    document.querySelectorAll('form[data-validate="true"]').forEach(form => {
        form.addEventListener('submit', event => {
            let isValid = true;
            const fields = form.querySelectorAll('input, select, textarea');
            fields.forEach(field => {
                if (field.hasAttribute('required') && !field.value.trim()) {
                    isValid = false;
                    field.classList.add('field-error');
                } else {
                    field.classList.remove('field-error');
                }
            });

            if (!isValid) {
                event.preventDefault();
                showFormMessage(form, 'Please complete the required fields.');
                return;
            }

            showFormMessage(form, 'Submitted successfully!', true);

            if (page === 'login') {
                event.preventDefault();
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 500);
            }
        });
    });

    function showFormMessage(form, message, success = false) {
        const targetSelector = form.dataset.messageTarget;
        const element = targetSelector ? document.querySelector(targetSelector) : form.querySelector('.form-message');
        if (element) {
            element.textContent = message;
            element.style.color = success ? 'var(--success)' : 'var(--danger)';
        }
    }

    // Dummy notification counter update
    const notificationCard = document.querySelector('.card.notifications h2');
    if (notificationCard) {
        let count = parseInt(notificationCard.textContent, 10) || 0;
        setInterval(() => {
            count = (count % 9) + 1;
            notificationCard.textContent = count.toString().padStart(2, '0');
        }, 5000);
    }
});

