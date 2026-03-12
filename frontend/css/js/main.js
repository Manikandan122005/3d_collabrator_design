// Check login status
if (window.location.pathname.includes('designer.html')) {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        alert('Please login first');
        window.location.href = 'index.html';
    }
}

// Logout button
if (document.getElementById('logoutBtn')) {
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('user');
            window.location.href = 'index.html';
        }
    });
}

// Initialize color palettes
function initializeColorPalettes() {
    // Curtain colors
    const curtainColors = [
        '#FFFFFF', '#F5F5DC', '#F0E68C', '#FFD700', '#FFA500',
        '#8B4513', '#A0522D', '#696969', '#2F4F4F', '#000000'
    ];
    
    // Paint colors
    const paintColors = [
        '#FFFFFF', '#F5F5F5', '#E8E8E8', '#D3D3D3', '#A9A9A9',
        '#696969', '#808080', '#FF6B6B', '#FFA726', '#66BB6A',
        '#42A5F5', '#5C6BC0', '#AB47BC', '#EC407A', '#8D6E63'
    ];
    
    // Add curtain colors
    const curtainsPalette = document.getElementById('curtainsColors');
    curtainColors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;
        colorBox.addEventListener('click', function() {
            selectColor('curtain', color);
        });
        curtainsPalette.appendChild(colorBox);
    });
    
    // Add paint colors
    const paintPalette = document.getElementById('paintColors');
    paintColors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;
        colorBox.addEventListener('click', function() {
            selectColor('paint', color);
        });
        paintPalette.appendChild(colorBox);
    });
}

function selectColor(type, color) {
    document.querySelectorAll('.color-box').forEach(box => {
        box.classList.remove('active');
    });
    event.target.classList.add('active');
    console.log(`Selected ${type} color:`, color);
}

// Room upload
if (document.getElementById('uploadRoomBtn')) {
    document.getElementById('uploadRoomBtn').addEventListener('click', function() {
        document.getElementById('roomUploadInput').click();
    });
    
    document.getElementById('roomUploadInput').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const imgContainer = document.getElementById('roomImageContainer');
                imgContainer.innerHTML = `<img src="${event.target.result}" alt="Room">`;
                imgContainer.style.display = 'block';
                document.getElementById('arCanvas').style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });
}

// Camera button
if (document.getElementById('cameraBtn')) {
    document.getElementById('cameraBtn').addEventListener('click', function() {
        alert('Camera/AR feature will be available in Phase 4');
        document.getElementById('roomImageContainer').style.display = 'none';
        document.getElementById('arCanvas').style.display = 'block';
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeColorPalettes();
});