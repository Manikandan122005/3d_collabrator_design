const API_BASE = 'http://localhost:5000/api';

// Tab switching
function switchTab(tabName) {
    document.getElementById('loginTab').classList.toggle('active', tabName === 'login');
    document.getElementById('signupTab').classList.toggle('active', tabName === 'signup');
    document.getElementById('loginForm').classList.toggle('active', tabName === 'login');
    document.getElementById('signupForm').classList.toggle('active', tabName === 'signup');
}

// Login form
document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await fetch(API_BASE + '/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password})
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('user', JSON.stringify(data.user));
            localStorage.setItem('isLoggedIn', 'true');
            alert('Login successful!');
            window.location.href = 'designer.html';
        } else {
            alert('Login failed: ' + data.message);
        }
    } catch (error) {
        alert('Cannot connect to server. Make sure backend is running.');
    }
});

// Signup form
document.getElementById('signupForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    try {
        const response = await fetch(API_BASE + '/register', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name, email, password})
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Account created! Please login.');
            switchTab('login');
            document.getElementById('signupForm').reset();
        } else {
            alert('Registration failed: ' + data.message);
        }
    } catch (error) {
        alert('Cannot connect to server.');
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Tab click handlers
    document.getElementById('loginTab').addEventListener('click', () => switchTab('login'));
    document.getElementById('signupTab').addEventListener('click', () => switchTab('signup'));
    
    // Test backend
    fetch(API_BASE + '/test')
        .then(res => res.json())
        .then(data => console.log('Backend:', data.message))
        .catch(err => console.log('Backend not responding'));
});