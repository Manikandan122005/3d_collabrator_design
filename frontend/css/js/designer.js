// Designer page JavaScript - Updated for 3D furniture

console.log('Designer page loaded');

// Colors for different furniture
const furnitureColors = {
    'sofa': 0x8B4513,   // Brown
    'table': 0xD2691E,  // Chocolate
    'lamp': 0xFFD700,   // Gold
    'chair': 0xA0522D,  // Sienna
    'bed': 0xF5F5DC     // Beige
};

// When page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Setting up designer page...');
    
    // Wait for 3D system to load
    setTimeout(() => {
        setupFurnitureButtons();
        setupControlButtons();
        setupOtherButtons();
        updateProjectInfo();
    }, 1500);
});

// Setup furniture buttons (Sofa, Table, Lamp, etc.)
function setupFurnitureButtons() {
    console.log('Setting up furniture buttons...');
    
    const furnitureItems = document.querySelectorAll('.item');
    
    furnitureItems.forEach(item => {
        item.addEventListener('click', function() {
            const model = this.getAttribute('data-model');
            console.log('Clicked on:', model);
            
            // Get furniture name from text (remove emoji)
            const furnitureName = this.textContent.replace(/[^\w\s]/gi, '').trim();
            
            // Create 3D furniture
            if (window.createFurniture) {
                const color = furnitureColors[model] || 0x8B4513;
                const furniture = createFurniture(model, color);
                
                if (furniture) {
                    // Update UI
                    updateSelectedObject(furnitureName);
                    showMessage(`✅ ${furnitureName} added to room!`);
                }
            } else {
                console.error('3D system not loaded yet');
                showMessage('⏳ 3D system loading... please wait');
            }
        });
    });
}

// Setup control buttons (Move, Rotate, Scale, Delete)
function setupControlButtons() {
    console.log('Setting up control buttons...');
    
    const buttons = ['moveBtn', 'rotateBtn', 'scaleBtn', 'deleteBtn'];
    
    buttons.forEach(btnId => {
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                buttons.forEach(id => {
                    document.getElementById(id).classList.remove('active');
                });
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const mode = this.id.replace('Btn', '');
                console.log('Mode changed to:', mode);
                
                // Show mode message
                const modeNames = {
                    'move': 'Move mode - Click and drag to move objects',
                    'rotate': 'Rotate mode - Click and drag to rotate objects',
                    'scale': 'Scale mode - Click and drag to resize objects',
                    'delete': 'Delete mode - Click objects to remove them'
                };
                
                showMessage(`🛠️ ${modeNames[mode]}`);
            });
        }
    });
}

// Setup other buttons (Profile, Save, Download, Logout)
function setupOtherButtons() {
    console.log('Setting up other buttons...');
    
    // Profile button
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        profileBtn.addEventListener('click', function() {
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            alert(`👤 USER PROFILE\n──────────────\nName: ${user.name || 'Not set'}\nEmail: ${user.email || 'Not set'}\n──────────────`);
        });
    }
    
    // Save button
    const saveBtn = document.getElementById('saveBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            showMessage('💾 Saving your design...');
            // Simulate saving
            setTimeout(() => {
                showMessage('✅ Design saved successfully!');
            }, 1000);
        });
    }
    
    // Download button
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            showMessage('⬇️ Preparing download...');
            // Simulate download
            setTimeout(() => {
                showMessage('✅ Image downloaded! Check your Downloads folder.');
            }, 1500);
        });
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('user');
                showMessage('👋 Logging out...');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            }
        });
    }
    
    // Upload room image button
    const uploadBtn = document.getElementById('uploadRoomBtn');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', function() {
            document.getElementById('roomUploadInput').click();
        });
    }
    
    // Camera button
    const cameraBtn = document.getElementById('cameraBtn');
    if (cameraBtn) {
        cameraBtn.addEventListener('click', function() {
            showMessage('📷 AR Camera feature coming in Phase 4!');
        });
    }
}

// Update project information
function updateProjectInfo() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const projectName = document.getElementById('projectName');
    
    if (projectName && user.name) {
        projectName.textContent = `${user.name}'s Design Project`;
    }
}

// Update selected object information
function updateSelectedObject(furnitureName) {
    const objectProperties = document.getElementById('objectProperties');
    if (objectProperties) {
        objectProperties.innerHTML = `
            <p><strong>Selected:</strong> ${furnitureName}</p>
            <p><strong>Status:</strong> Placed in room</p>
            <p><strong>Actions:</strong> Use control buttons to modify</p>
            <p><strong>Tip:</strong> Click furniture to select it</p>
        `;
    }
}

// Show temporary message
function showMessage(message) {
    console.log('Message:', message);
    
    // Create or get message element
    let messageDiv = document.getElementById('tempMessage');
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.id = 'tempMessage';
        messageDiv.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10000;
            font-size: 14px;
            max-width: 300px;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(messageDiv);
        
        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Update message
    messageDiv.textContent = message;
    messageDiv.style.display = 'block';
    
    // Set color based on message type
    if (message.includes('✅') || message.includes('success')) {
        messageDiv.style.background = '#4CAF50'; // Green
    } else if (message.includes('❌') || message.includes('error')) {
        messageDiv.style.background = '#f44336'; // Red
    } else if (message.includes('⏳') || message.includes('wait')) {
        messageDiv.style.background = '#FF9800'; // Orange
    } else {
        messageDiv.style.background = '#2196F3'; // Blue
    }
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            messageDiv.style.display = 'none';
            messageDiv.style.animation = '';
        }, 500);
    }, 3000);
}

// Initialize
console.log('Designer JavaScript ready');