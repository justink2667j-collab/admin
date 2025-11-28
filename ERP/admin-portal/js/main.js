document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const currentPage = body.dataset.page;

    // Sidebar active link
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.page === currentPage) {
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

    // Theme toggle button (dashboard + settings)
    const themeToggle = document.getElementById('theme-toggle');
    const themeSelect = document.getElementById('themeSelect');
    function toggleTheme(mode) {
        if (mode === 'dark') {
            body.classList.add('theme-dark');
        } else if (mode === 'light') {
            body.classList.remove('theme-dark');
        } else {
            body.classList.toggle('theme-dark');
        }
    }
    if (themeToggle) {
        themeToggle.addEventListener('click', () => toggleTheme());
    }
    if (themeSelect) {
        themeSelect.addEventListener('change', () => toggleTheme(themeSelect.value));
    }

    // Animated counters on dashboard
    const counters = document.querySelectorAll('[data-counter]');
    counters.forEach(card => {
        const value = parseInt(card.dataset.counter, 10);
        if (!value) return;
        let start = 0;
        const step = Math.ceil(value / 40);
        const h2 = card.querySelector('h2');
        const interval = setInterval(() => {
            start += step;
            if (start >= value) {
                start = value;
                clearInterval(interval);
            }
            if (h2) h2.textContent = start.toLocaleString();
        }, 40);
    });

    // Dropdown toggles
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', event => {
            event.stopPropagation();
            const header = toggle.closest('.panel-header');
            header?.classList.toggle('open');
        });
    });

    document.addEventListener('click', event => {
        document.querySelectorAll('.panel-header.open').forEach(header => {
            if (!header.contains(event.target)) header.classList.remove('open');
        });
    });

    // Generic form validation / message
    document.querySelectorAll('form[data-validate="true"]').forEach(form => {
        form.addEventListener('submit', event => {
            let valid = true;
            form.querySelectorAll('input[required], select[required], textarea[required]').forEach(field => {
                if (!field.value.trim()) {
                    field.classList.add('field-error');
                    valid = false;
                } else {
                    field.classList.remove('field-error');
                }
            });

            if (!valid) {
                event.preventDefault();
                showFormMessage(form, 'Please complete required fields.');
                return;
            }

            showFormMessage(form, 'Saved successfully!', true);

            if (currentPage === 'login') {
                event.preventDefault();
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 400);
            }
        });
    });

    function showFormMessage(form, message, success = false) {
        const target = form.dataset.messageTarget ? document.querySelector(form.dataset.messageTarget) : form.querySelector('.form-message');
        if (target) {
            target.textContent = message;
            target.style.color = success ? 'var(--success)' : 'var(--danger)';
        }
    }

    // Modal helpers
    const modal = document.getElementById('confirm-modal') || document.getElementById('global-modal');
    const modalCloseButtons = document.querySelectorAll('[data-close-modal]');
    function openModal(text = '') {
        if (!modal) return;
        const body = modal.querySelector('.modal-body');
        if (body && text) body.textContent = text;
        modal.classList.add('active');
    }
    function closeModal() {
        modal?.classList.remove('active');
    }
    modalCloseButtons.forEach(btn => btn.addEventListener('click', closeModal));

    document.addEventListener('click', event => {
        const action = event.target.dataset.action;
        if (action === 'delete') {
            openModal('Are you sure you want to delete this record?');
        } else if (action === 'edit') {
            openModal('Load record into edit form (frontend demo).');
        }
    });

    if (modal) {
        modal.addEventListener('click', event => {
            if (event.target === modal) closeModal();
        });
    }

    // File upload preview
    document.querySelectorAll('input[type="file"]').forEach(input => {
        input.addEventListener('change', () => {
            const label = input.closest('.upload-chip');
            if (label && input.files?.length) {
                label.dataset.fileName = input.files[0].name;
                label.textContent = `Selected: ${input.files[0].name}`;
            }
        });
    });

    // Page specific dummy CRUD behaviors
    if (currentPage === 'faculty') {
        const form = document.querySelector('form');
        const table = document.getElementById('faculty-table');
        form?.addEventListener('submit', event => {
            event.preventDefault();
            const name = document.getElementById('facultyName').value;
            const email = document.getElementById('facultyEmail').value;
            const dept = document.getElementById('facultyDept').value.toUpperCase();
            const phone = document.getElementById('facultyPhone').value;
            if (!table) return;
            table.insertAdjacentHTML('beforeend', `
                <tr>
                    <td>${name}</td>
                    <td>${email}</td>
                    <td>${dept}</td>
                    <td>${phone}</td>
                    <td>
                        <button class="btn secondary-btn btn-small" data-action="edit">Edit</button>
                        <button class="btn ghost-btn btn-small" data-action="delete">Delete</button>
                    </td>
                </tr>
            `);
            form.reset();
            showFormMessage(form, 'Faculty added!', true);
        });
    }

    if (currentPage === 'students') {
        const form = document.querySelector('form');
        const table = document.getElementById('student-table');
        form?.addEventListener('submit', event => {
            event.preventDefault();
            const reg = document.getElementById('studentReg').value;
            const name = document.getElementById('studentName').value;
            const dept = document.getElementById('studentDept').value.toUpperCase();
            const year = document.getElementById('studentYear').value;
            const email = document.getElementById('studentEmail').value;
            table?.insertAdjacentHTML('beforeend', `
                <tr>
                    <td>${reg}</td>
                    <td>${name}</td>
                    <td>${dept}</td>
                    <td>${year}</td>
                    <td>${email}</td>
                    <td>
                        <button class="btn secondary-btn btn-small" data-action="edit">Edit</button>
                        <button class="btn ghost-btn btn-small" data-action="delete">Delete</button>
                    </td>
                </tr>
            `);
            form.reset();
            showFormMessage(form, 'Student saved!', true);
        });
    }

    if (currentPage === 'settings') {
        document.getElementById('toggleSidebar')?.addEventListener('click', () => {
            sidebar?.classList.toggle('hidden');
        });
        document.getElementById('resetData')?.addEventListener('click', () => {
            openModal('Demo data reset! (Frontend only).');
        });
    }
});

