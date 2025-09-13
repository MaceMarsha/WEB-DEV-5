// --- Light/Dark Mode Toggle ---
const modeToggle = document.getElementById('modeToggle');
modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// --- Counter Game ---
const counterBtn = document.getElementById('counterBtn');
const counterValue = document.getElementById('counterValue');
let count = 0;
counterBtn.addEventListener('click', () => {
    count++;
    counterValue.textContent = count;
});

// --- Collapsible FAQ Section ---
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
        const answer = btn.nextElementSibling;
        answer.classList.toggle('hidden');
    });
});

// --- Dropdown Menu ---
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
dropdownBtn.addEventListener('click', () => {
    dropdownMenu.classList.toggle('hidden');
});

// --- Tabbed Interface ---
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        tabContents.forEach(content => {
            content.classList.add('hidden');
        });
        document.getElementById(btn.dataset.tab).classList.remove('hidden');
    });
});

// --- Form Validation ---
const signupForm = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formSuccess = document.getElementById('formSuccess');

// Helper validation functions
function validateName(name) {
    return name.trim().length >= 2;
}
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validatePassword(password) {
    return password.length >= 6;
}

// Real-time validation
nameInput.addEventListener('input', () => {
    nameError.textContent = validateName(nameInput.value) ? '' : 'Name must be at least 2 characters.';
});
emailInput.addEventListener('input', () => {
    emailError.textContent = validateEmail(emailInput.value) ? '' : 'Enter a valid email address.';
});
passwordInput.addEventListener('input', () => {
    passwordError.textContent = validatePassword(passwordInput.value) ? '' : 'Password must be at least 6 characters.';
});

// On form submit
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (!validateName(nameInput.value)) {
        nameError.textContent = 'Name must be at least 2 characters.';
        valid = false;
    } else {
        nameError.textContent = '';
    }

    if (!validateEmail(emailInput.value)) {
        emailError.textContent = 'Enter a valid email address.';
        valid = false;
    } else {
        emailError.textContent = '';
    }

    if (!validatePassword(passwordInput.value)) {
        passwordError.textContent = 'Password must be at least 6 characters.';
        valid = false;
    } else {
        passwordError.textContent = '';
    }

    if (valid) {
        formSuccess.textContent = 'Sign up successful!';
        signupForm.reset();
        setTimeout(() => { formSuccess.textContent = ''; }, 3000);
    } else {
        formSuccess.textContent = '';
    }
});