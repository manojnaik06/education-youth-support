// Authentication JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Check if user is already logged in
    checkAuthentication();

    // Prefill login email when redirected from signup
    const params = new URLSearchParams(window.location.search);
    const created = params.get('created');
    const emailParam = params.get('email');
    if (emailParam) {
        const loginEmailInput = document.getElementById('loginEmail');
        if (loginEmailInput) loginEmailInput.value = emailParam;
        if (created) showAuthSuccess('Account created. Please login with your credentials.');
    }
});

// Check authentication
function checkAuthentication() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname;
    
    // If logged in and on login/signup page, redirect to dashboard
    if (isLoggedIn && (currentPage.includes('login.html') || currentPage.includes('signup.html'))) {
        window.location.href = 'index.html';
    }
    
    // If not logged in and trying to access dashboard, redirect to login
    if (!isLoggedIn && currentPage.includes('index.html') && !currentPage.includes('login') && !currentPage.includes('signup')) {
        // Allow dashboard access for now, but could redirect if needed
    }
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validate inputs
    if (!email || !password) {
        showAuthError('Please fill in all fields');
        return;
    }
    
    // Check credentials (simple validation)
    const storedUser = localStorage.getItem('user_' + email);
    
    if (!storedUser) {
        showAuthError('Email or password is incorrect');
        return;
    }
    
    const user = JSON.parse(storedUser);
    
    if (user.password !== password) {
        showAuthError('Email or password is incorrect');
        return;
    }
    
    // Set authentication
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', email);
    localStorage.setItem('userName', user.name);
    
    if (rememberMe) {
        localStorage.setItem('rememberEmail', email);
    }
    
    showAuthSuccess('Login successful! Redirecting...');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Handle Signup
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('signupPhone').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Validate inputs
    if (!name || !email || !phone || !password || !confirm) {
        showAuthError('Please fill in all fields');
        return;
    }
    
    if (password !== confirm) {
        showAuthError('Passwords do not match');
        return;
    }
    
    if (password.length < 6) {
        showAuthError('Password must be at least 6 characters');
        return;
    }
    
    if (!agreeTerms) {
        showAuthError('Please agree to terms and conditions');
        return;
    }
    
    // Check if user already exists
    if (localStorage.getItem('user_' + email)) {
        showAuthError('Email already registered. Please login instead.');
        return;
    }
    
    // Create new user
    const newUser = {
        name: name,
        email: email,
        phone: phone,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('user_' + email, JSON.stringify(newUser));
    
    showAuthSuccess('Account created successfully! Redirecting to login...');
    
    setTimeout(() => {
        window.location.href = 'login.html?email=' + encodeURIComponent(email) + '&created=1';
    }, 1500);
}

// Show error message
function showAuthError(message) {
    const form = document.getElementById('loginForm') || document.getElementById('signupForm');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'auth-error';
    errorDiv.textContent = message;
    
    form.parentElement.insertBefore(errorDiv, form);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 4000);
}

// Show success message
function showAuthSuccess(message) {
    const form = document.getElementById('loginForm') || document.getElementById('signupForm');
    const successDiv = document.createElement('div');
    successDiv.className = 'auth-success';
    successDiv.textContent = message;
    
    form.parentElement.insertBefore(successDiv, form);
}

// Logout function (call this from dashboard)
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userName');
    window.location.href = 'login.html';
}
