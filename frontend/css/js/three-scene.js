// Three.js 3D Scene for Interior Design
// This file creates a 3D room where you can place furniture

console.log('Three-scene.js loaded');

// Create global variable for the 3D scene
let threeScene = null;

// Function to initialize the 3D scene
function initThreeScene() {
    console.log('Initializing 3D scene...');
    
    // Get the canvas element from HTML
    const canvas = document.getElementById('arCanvas');
    if (!canvas) {
        console.error('Cannot find canvas element');
        return;
    }
    
    try {
        // 1. Create the 3D scene (like a virtual room)
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf0f0f0); // Light gray background
        
        // 2. Create the camera (our view into the 3D world)
        const camera = new THREE.PerspectiveCamera(
            75, // Field of view (how wide we can see)
            canvas.clientWidth / canvas.clientHeight, // Aspect ratio
            0.1, // Near clipping plane
            1000 // Far clipping plane
        );
        camera.position.set(5, 5, 10); // Position camera: x=5, y=5, z=10
        camera.lookAt(0, 0, 0); // Look at the center
        
        // 3. Create the renderer (draws the 3D scene)
        const renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true // Smooth edges
        });
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        renderer.shadowMap.enabled = true; // Enable shadows
        
        // 4. Add lights to the scene
        // Ambient light (soft overall light)
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);
        
        // Directional light (like sunlight)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 5);
        directionalLight.castShadow = true;
        scene.add(directionalLight);
        
        // 5. Create a floor
        const floorGeometry = new THREE.PlaneGeometry(20, 20); // 20x20 units
        const floorMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x808080, // Gray color
            roughness: 0.8
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = -Math.PI / 2; // Rotate to be horizontal
        floor.receiveShadow = true; // Floor can have shadows on it
        scene.add(floor);
        
        // 6. Add a grid to help with placement
        const gridHelper = new THREE.GridHelper(20, 20, 0x888888, 0x444444);
        scene.add(gridHelper);
        
        // Store everything in an object
        threeScene = {
            scene: scene,
            camera: camera,
            renderer: renderer,
            objects: [], // Array to store furniture
            selectedObject: null
        };
        
        console.log('✅ 3D scene created successfully');
        
        // 7. Start the animation loop
        animate();
        
        // 8. Handle window resize
        window.addEventListener('resize', onWindowResize);
        
    } catch (error) {
        console.error('❌ Error creating 3D scene:', error);
    }
}

// Function to create furniture
function createFurniture(type, color) {
    if (!threeScene) {
        console.error('3D scene not initialized');
        return null;
    }
    
    console.log(`Creating ${type} with color ${color}`);
    
    let geometry;
    let material;
    let mesh;
    
    // Create different shapes for different furniture
    switch(type) {
        case 'sofa':
            geometry = new THREE.BoxGeometry(3, 1, 1.5); // Width, Height, Depth
            material = new THREE.MeshStandardMaterial({ color: color || 0x8B4513 });
            mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(0, 0.5, 0); // Position above floor
            break;
            
        case 'table':
            geometry = new THREE.CylinderGeometry(0.8, 0.8, 0.1, 32); // Radius top, radius bottom, height
            material = new THREE.MeshStandardMaterial({ color: color || 0xD2691E });
            mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(0, 0.05, 0);
            break;
            
        case 'lamp':
            geometry = new THREE.ConeGeometry(0.3, 2, 32); // Radius, height
            material = new THREE.MeshStandardMaterial({ color: color || 0xFFD700 });
            mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(0, 1, 0);
            break;
            
        case 'chair':
            geometry = new THREE.BoxGeometry(0.8, 1, 0.8);
            material = new THREE.MeshStandardMaterial({ color: color || 0xA0522D });
            mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(0, 0.5, 0);
            break;
            
        case 'bed':
            geometry = new THREE.BoxGeometry(2, 0.5, 1.5);
            material = new THREE.MeshStandardMaterial({ color: color || 0xF5F5DC });
            mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(0, 0.25, 0);
            break;
            
        default:
            geometry = new THREE.BoxGeometry(1, 1, 1);
            material = new THREE.MeshStandardMaterial({ color: color || 0x8B4513 });
            mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(0, 0.5, 0);
    }
    
    // Enable shadows
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    
    // Add to scene
    threeScene.scene.add(mesh);
    
    // Store in objects array
    const furnitureObject = {
        mesh: mesh,
        type: type,
        color: color,
        id: Date.now() // Unique ID
    };
    
    threeScene.objects.push(furnitureObject);
    
    // Update object properties panel
    updateObjectProperties(furnitureObject);
    
    console.log(`✅ ${type} created successfully`);
    return furnitureObject;
}

// Animation loop
function animate() {
    if (!threeScene) return;
    
    requestAnimationFrame(animate);
    
    // Rotate lamp for visual effect
    threeScene.objects.forEach(obj => {
        if (obj.type === 'lamp') {
            obj.mesh.rotation.y += 0.01;
        }
    });
    
    // Render the scene
    threeScene.renderer.render(threeScene.scene, threeScene.camera);
}

// Handle window resize
function onWindowResize() {
    if (!threeScene) return;
    
    const canvas = document.getElementById('arCanvas');
    if (!canvas) return;
    
    threeScene.camera.aspect = canvas.clientWidth / canvas.clientHeight;
    threeScene.camera.updateProjectionMatrix();
    threeScene.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
}

// Update object properties panel
function updateObjectProperties(obj) {
    const propertiesDiv = document.getElementById('objectProperties');
    if (propertiesDiv) {
        propertiesDiv.innerHTML = `
            <p><strong>Type:</strong> ${obj.type}</p>
            <p><strong>Position:</strong> X: ${obj.mesh.position.x.toFixed(2)}, Y: ${obj.mesh.position.y.toFixed(2)}, Z: ${obj.mesh.position.z.toFixed(2)}</p>
            <p><strong>Color:</strong> <span style="color:${obj.color}">■</span> ${obj.color}</p>
        `;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, setting up 3D scene...');
    
    // Wait for Three.js library to load
    if (typeof THREE === 'undefined') {
        console.error('Three.js library not loaded');
        return;
    }
    
    // Initialize after a short delay
    setTimeout(() => {
        initThreeScene();
    }, 1000);
});

// Make functions available globally
window.createFurniture = createFurniture;
window.threeScene = threeScene;