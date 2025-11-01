// Scene Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 8, 20);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting Setup
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
mainLight.position.set(10, 15, 10);
mainLight.castShadow = true;
mainLight.shadow.mapSize.width = 2048;
mainLight.shadow.mapSize.height = 2048;
scene.add(mainLight);

const fillLight = new THREE.DirectionalLight(0x4a90e2, 0.3);
fillLight.position.set(-10, 5, -5);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xff6b9d, 0.4);
rimLight.position.set(0, 5, -10);
scene.add(rimLight);

// Lab Desk Background
function createLabDesk() {
    const deskGeometry = new THREE.BoxGeometry(40, 0.5, 25);
    const deskMaterial = new THREE.MeshStandardMaterial({
        color: 0x2c3e50,
        roughness: 0.3,
        metalness: 0.6
    });
    const desk = new THREE.Mesh(deskGeometry, deskMaterial);
    desk.position.y = -3;
    desk.receiveShadow = true;
    scene.add(desk);

    // Add grid pattern on desk
    const gridHelper = new THREE.GridHelper(30, 30, 0x34495e, 0x2c3e50);
    gridHelper.position.y = -2.7;
    scene.add(gridHelper);
}

// Create Resistor Network (Center)
function createResistorNetwork() {
    const group = new THREE.Group();
    
    // Main circuit board base
    const boardGeometry = new THREE.BoxGeometry(4, 0.1, 3);
    const boardMaterial = new THREE.MeshStandardMaterial({
        color: 0x1e8449,
        roughness: 0.7,
        metalness: 0.3
    });
    const board = new THREE.Mesh(boardGeometry, boardMaterial);
    board.castShadow = true;
    group.add(board);

    // Create resistors
    const resistorPositions = [
        { x: -1, y: 0.3, z: 0, rotation: 0 },
        { x: 1, y: 0.3, z: 0, rotation: 0 },
        { x: 0, y: 0.3, z: -0.8, rotation: Math.PI / 2 },
        { x: 0, y: 0.3, z: 0.8, rotation: Math.PI / 2 }
    ];

    resistorPositions.forEach(pos => {
        const resistor = createResistor();
        resistor.position.set(pos.x, pos.y, pos.z);
        resistor.rotation.z = pos.rotation;
        group.add(resistor);
    });

    // Add connection wires
    const wireMaterial = new THREE.MeshStandardMaterial({
        color: 0xc0392b,
        roughness: 0.4,
        metalness: 0.8
    });

    const wireGeometry = new THREE.CylinderGeometry(0.02, 0.02, 2, 8);
    const wire1 = new THREE.Mesh(wireGeometry, wireMaterial);
    wire1.position.set(0, 0.3, 0);
    wire1.rotation.z = Math.PI / 2;
    group.add(wire1);

    group.position.y = 0;
    scene.add(group);
    
    return group;
}

function createResistor() {
    const group = new THREE.Group();
    
    // Resistor body
    const bodyGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.8, 16);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.6,
        metalness: 0.2
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.rotation.z = Math.PI / 2;
    body.castShadow = true;
    group.add(body);

    // Color bands
    const bandColors = [0xe74c3c, 0xf39c12, 0x3498db];
    bandColors.forEach((color, i) => {
        const bandGeometry = new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16);
        const bandMaterial = new THREE.MeshStandardMaterial({ color });
        const band = new THREE.Mesh(bandGeometry, bandMaterial);
        band.rotation.z = Math.PI / 2;
        band.position.x = -0.2 + i * 0.2;
        group.add(band);
    });

    // Metal leads
    const leadGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8);
    const leadMaterial = new THREE.MeshStandardMaterial({
        color: 0xbdc3c7,
        roughness: 0.3,
        metalness: 0.9
    });
    
    const lead1 = new THREE.Mesh(leadGeometry, leadMaterial);
    lead1.rotation.z = Math.PI / 2;
    lead1.position.x = -0.55;
    group.add(lead1);
    
    const lead2 = new THREE.Mesh(leadGeometry, leadMaterial);
    lead2.rotation.z = Math.PI / 2;
    lead2.position.x = 0.55;
    group.add(lead2);

    return group;
}

// Create Glowing Meter
function createMeter(color, position, isLeft) {
    const group = new THREE.Group();
    
    // Meter housing
    const housingGeometry = new THREE.BoxGeometry(2, 2.5, 0.5);
    const housingMaterial = new THREE.MeshStandardMaterial({
        color: 0x2c3e50,
        roughness: 0.4,
        metalness: 0.7
    });
    const housing = new THREE.Mesh(housingGeometry, housingMaterial);
    housing.castShadow = true;
    group.add(housing);

    // Meter display (glowing)
    const displayGeometry = new THREE.BoxGeometry(1.6, 1.6, 0.1);
    const displayMaterial = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.8,
        roughness: 0.2,
        metalness: 0.1
    });
    const display = new THREE.Mesh(displayGeometry, displayMaterial);
    display.position.z = 0.3;
    group.add(display);

    // Add point light for glow effect
    const glowLight = new THREE.PointLight(color, 2, 5);
    glowLight.position.set(0, 0, 1);
    group.add(glowLight);

    // Meter needle
    const needleGeometry = new THREE.ConeGeometry(0.05, 0.8, 8);
    const needleMaterial = new THREE.MeshStandardMaterial({
        color: 0xff0000,
        emissive: 0xff0000,
        emissiveIntensity: 0.5
    });
    const needle = new THREE.Mesh(needleGeometry, needleMaterial);
    needle.position.set(0.2, -0.3, 0.3);
    needle.rotation.z = isLeft ? -0.5 : 0.5;
    group.add(needle);

    group.position.set(position.x, position.y, position.z);
    scene.add(group);
    
    return group;
}

// Create Arrow
function createArrow(color, startPos, endPos) {
    const direction = new THREE.Vector3().subVectors(endPos, startPos);
    const length = direction.length();
    const arrowHelper = new THREE.ArrowHelper(
        direction.normalize(),
        startPos,
        length,
        color,
        0.5,
        0.3
    );
    
    // Make arrow glow
    arrowHelper.line.material.linewidth = 3;
    arrowHelper.cone.material.emissive = new THREE.Color(color);
    arrowHelper.cone.material.emissiveIntensity = 0.5;
    
    scene.add(arrowHelper);
    return arrowHelper;
}

// Create Digital Display Panel
function createDisplayPanel() {
    const group = new THREE.Group();
    
    // Panel base
    const panelGeometry = new THREE.BoxGeometry(6, 2, 0.3);
    const panelMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        roughness: 0.3,
        metalness: 0.8
    });
    const panel = new THREE.Mesh(panelGeometry, panelMaterial);
    panel.castShadow = true;
    group.add(panel);

    // LED Display screen
    const screenGeometry = new THREE.BoxGeometry(5.5, 1.5, 0.1);
    const screenMaterial = new THREE.MeshStandardMaterial({
        color: 0x000000,
        roughness: 0.1,
        metalness: 0.9
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.z = 0.2;
    group.add(screen);

    // Glowing display elements
    const digitGeometry = new THREE.PlaneGeometry(4, 0.8);
    const digitMaterial = new THREE.MeshStandardMaterial({
        color: 0xffff00,
        emissive: 0xffff00,
        emissiveIntensity: 1.2,
        side: THREE.DoubleSide
    });
    const digits = new THREE.Mesh(digitGeometry, digitMaterial);
    digits.position.z = 0.25;
    group.add(digits);

    // Add glow light
    const glowLight = new THREE.PointLight(0xffff00, 3, 8);
    glowLight.position.set(0, 0, 1);
    group.add(glowLight);

    group.position.set(0, -4, 0);
    scene.add(group);
    
    return group;
}

// Create all elements
createLabDesk();
const resistorNetwork = createResistorNetwork();

// Left meter (Blue - V1)
const leftMeter = createMeter(0x3498db, { x: -7, y: 1, z: 0 }, true);

// Right meter (Red - V2)
const rightMeter = createMeter(0xe74c3c, { x: 7, y: 1, z: 0 }, false);

// Arrows pointing to center
const blueArrow = createArrow(
    0x3498db,
    new THREE.Vector3(-5, 1, 0),
    new THREE.Vector3(-2, 0, 0)
);

const redArrow = createArrow(
    0xe74c3c,
    new THREE.Vector3(5, 1, 0),
    new THREE.Vector3(2, 0, 0)
);

// Bottom display panel
const displayPanel = createDisplayPanel();

// Add atmospheric particles
function createParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 50;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0x4a90e2,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    return particlesMesh;
}

const particles = createParticles();

// Animation loop
let time = 0;
function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Rotate resistor network slightly
    resistorNetwork.rotation.y = Math.sin(time * 0.5) * 0.1;

    // Pulse meters
    leftMeter.scale.set(
        1 + Math.sin(time * 2) * 0.02,
        1 + Math.sin(time * 2) * 0.02,
        1
    );
    
    rightMeter.scale.set(
        1 + Math.sin(time * 2 + Math.PI) * 0.02,
        1 + Math.sin(time * 2 + Math.PI) * 0.02,
        1
    );

    // Pulse display panel
    displayPanel.scale.set(
        1 + Math.sin(time * 1.5) * 0.01,
        1 + Math.sin(time * 1.5) * 0.01,
        1
    );

    // Animate particles
    particles.rotation.y += 0.0005;

    renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
