// script.js - Client-side form validation

document.getElementById('registrationForm').addEventListener('submit', function(event) {
    let valid = true;

    // Name validation: must be at least 2 characters, only letters and spaces
    const name = document.getElementById('name').value.trim();
    const nameError = document.getElementById('nameError');
    const namePattern = /^[A-Za-z ]{2,}$/;
    if (name === '') {
        nameError.textContent = 'Name is required.';
        valid = false;
    } else if (!namePattern.test(name)) {
        nameError.textContent = 'Name must be at least 2 letters and contain only letters and spaces.';
        valid = false;
    } else {
        nameError.textContent = '';
    }

    // Email validation: must be valid and not from disposable domains
    const email = document.getElementById('email').value.trim();
    const emailError = document.getElementById('emailError');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const disposableDomains = [
        'mailinator.com', '10minutemail.com', 'guerrillamail.com', 'tempmail.com', 'yopmail.com'
    ];
    if (email === '') {
        emailError.textContent = 'Email is required.';
        valid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = 'Please enter a valid email address.';
        valid = false;
    } else if (disposableDomains.some(domain => email.endsWith('@' + domain))) {
        emailError.textContent = 'Disposable email addresses are not allowed.';
        valid = false;
    } else {
        emailError.textContent = '';
    }

    // Password validation: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
    const password = document.getElementById('password').value;
    const passwordError = document.getElementById('passwordError');
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
    if (password === '') {
        passwordError.textContent = 'Password is required.';
        valid = false;
    } else if (!passwordPattern.test(password)) {
        passwordError.textContent = 'Password must be at least 8 characters, include uppercase, lowercase, number, and special character.';
        valid = false;
    } else {
        passwordError.textContent = '';
    }

    if (!valid) {
        event.preventDefault();
    }
});
