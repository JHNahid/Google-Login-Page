const stepEmail = document.getElementById('step-email');
const stepPassword = document.getElementById('step-password');
const btnNext = document.getElementById('btn-next');
const btnBack = document.getElementById('btn-back');
const emailInput = document.getElementById('email');
const displayEmail = document.getElementById('display-email');

// Next Button Click Logic
btnNext.addEventListener('click', () => {
    // Check if email is valid before moving to next step
    if (emailInput.checkValidity()) {
        displayEmail.innerText = emailInput.value; 
        stepEmail.style.display = 'none';
        stepPassword.style.display = 'block';
    } else {
        alert('Please enter a valid email address.');
    }
});

// Back Button Click Logic
btnBack.addEventListener('click', () => {
    stepPassword.style.display = 'none';
    stepEmail.style.display = 'block';
});

// Final Submit Animation (Optional)
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', () => {
    const loginBtn = loginForm.querySelector('button[type="submit"]');
    loginBtn.innerText = "Signing in...";
    loginBtn.disabled = true;
});