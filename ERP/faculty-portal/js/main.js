document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const currentPage = body.dataset.page;

    // Sidebar active state
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.page === currentPage) {
            link.classList.add('active');
        }
    });

    // Sidebar toggle for mobile
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('hidden');
        });
    }

    // Card hover effect reinforcement
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', () => card.classList.add('active-card'));
        card.addEventListener('mouseleave', () => card.classList.remove('active-card'));
    });

    // Dropdown toggles
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (event) => {
            event.stopPropagation();
            const header = toggle.closest('.panel-header');
            if (!header) return;
            header.classList.toggle('open');
        });
    });

    document.addEventListener('click', (event) => {
        dropdownToggles.forEach(toggle => {
            const header = toggle.closest('.panel-header');
            if (header && !header.contains(event.target)) {
                header.classList.remove('open');
            }
        });
    });

    // Basic form validation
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
            } else {
                showFormMessage(form, 'Form submitted successfully!', true);
                if (body.dataset.page === 'login') {
                    event.preventDefault();
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 500);
                }
            }
        });
    });

    function showFormMessage(form, message, success = false) {
        const targetSelector = form.dataset.messageTarget;
        const messageElement = targetSelector ? document.querySelector(targetSelector) : form.querySelector('.form-message');
        if (messageElement) {
            messageElement.textContent = message;
            messageElement.style.color = success ? 'var(--success)' : 'var(--danger)';
        }
    }
});

