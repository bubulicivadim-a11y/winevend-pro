// ============================
// WINEVEND PRO v2.2 — OEM ENGINEERING 3D VIEWER (ENGLISH)
// Prepared for Commercial Refrigerator OEM / ODM Manufacturers
// All dimensions in meters (1.0 unit = 1000 mm). No pricing included.
// ============================

// UI & THEME SETTINGS
const toggleThemeBtn = document.getElementById('btnTheme');
toggleThemeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
    toggleThemeBtn.textContent = current === 'dark' ? '🌞' : '🌙';
});

// Mobile Controls
const mobileMenuBtn = document.getElementById('btnMenu');
const controlsPanel = document.getElementById('controlsPanel');
mobileMenuBtn.addEventListener('click', () => {
    controlsPanel.classList.toggle('open');
});

// Mobile Specs Modal
const btnMobileSpecs = document.getElementById('btnMobileSpecs');
const mobileSpecsOverlay = document.getElementById('mobileSpecsOverlay');
const btnCloseMobileSpecs = document.getElementById('btnCloseMobileSpecs');

btnMobileSpecs.addEventListener('click', () => {
    const content = document.getElementById('desktopInfoPanel').cloneNode(true);
    content.style.display = 'block';
    content.removeAttribute('id');
    content.querySelectorAll('[id]').forEach(el => { el.id = 'm-' + el.id; });
    content.querySelectorAll('[data-target]').forEach(el => {
        el.setAttribute('data-target', 'm-' + el.getAttribute('data-target'));
    });

    const modalContent = document.getElementById('mobileModalContent');
    modalContent.innerHTML = '';
    modalContent.appendChild(content);
    modalContent.appendChild(btnCloseMobileSpecs);

    initTabs(modalContent);
    mobileSpecsOverlay.classList.add('view');
});

btnCloseMobileSpecs.addEventListener('click', () => {
    mobileSpecsOverlay.classList.remove('view');
});

function initTabs(container) {
    const tabs = container.querySelectorAll('.tab-btn');
    const contents = container.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const target = container.querySelector('#' + tab.getAttribute('data-target'));
            if (target) target.classList.add('active');
        });
    });
}
initTabs(document);

// ============================
// SCENE SETUP
// ============================
const canvas = document.getElementById('canvas3d');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.35;

const controls = new THREE.OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 1.2;
controls.maxDistance = 8.5;
controls.target.set(0, 0.95, 0);
camera.position.set(2.5, 1.55, 2.5);
camera.lookAt(0, 0.95, 0);

// Studio Lighting
scene.add(new THREE.AmbientLight(0xffffff, 0.95));
const mainLight = new THREE.DirectionalLight(0xfff8ee, 1.3);
mainLight.position.set(3, 4.2, 2.5);
mainLight.castShadow = true;
mainLight.shadow.mapSize.set(2048, 2048);
scene.add(mainLight);
const fillLight = new THREE.DirectionalLight(0x7aa0dd, 0.35);
fillLight.position.set(-2.5, 2.2, -1.5);
scene.add(fillLight);
const rimLight = new THREE.PointLight(0xc5737a, 0.4, 10);
rimLight.position.set(-1.2, 2.1, -2.2);
scene.add(rimLight);

// Ground Plane & Metric Grid (5m x 5m, 25cm cells)
const groupGround = new THREE.Group();
const groundMat = new THREE.MeshStandardMaterial({ color: 0xe6e6e0, roughness: 0.92 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
groupGround.add(ground);
const grid = new THREE.GridHelper(5, 20, 0xbbbbbb, 0xd4d4d4);
grid.position.y = 0.001;
groupGround.add(grid);
scene.add(groupGround);

// ============================
// MATERIALS
// ============================
const materials = {
    cabinetShell: new THREE.MeshStandardMaterial({ color: 0x3b404e, roughness: 0.42, metalness: 0.55 }), // Powder-coated PCM/VCM dark anthracite steel
    stainless: new THREE.MeshStandardMaterial({ color: 0xa6abb8, roughness: 0.28, metalness: 0.85 }),    // AISI 304 / 316L stainless steel
    stainlessDark: new THREE.MeshStandardMaterial({ color: 0x555b69, roughness: 0.38, metalness: 0.72 }),
    doorPanel: new THREE.MeshStandardMaterial({ color: 0x454b5c, roughness: 0.38, metalness: 0.62, side: THREE.DoubleSide }),
    gasket: new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: 0.85 }),
    hinge: new THREE.MeshStandardMaterial({ color: 0xc0c5d0, roughness: 0.25, metalness: 0.9 }),
    insulation: new THREE.MeshStandardMaterial({ color: 0xd9c26b, roughness: 0.9, transparent: true, opacity: 0.55 }),
    shelf: new THREE.MeshStandardMaterial({ color: 0x9aa2b1, roughness: 0.35, metalness: 0.75 }),
    wineWhite: new THREE.MeshStandardMaterial({ color: 0xf0e68c, roughness: 0.5, transparent: true, opacity: 0.75 }),
    wineRed: new THREE.MeshStandardMaterial({ color: 0x8b2030, roughness: 0.5, transparent: true, opacity: 0.78 }),
    nozzle: new THREE.MeshStandardMaterial({ color: 0xd0d4de, roughness: 0.2, metalness: 0.92 }),
    dripTray: new THREE.MeshStandardMaterial({ color: 0x2e3e52, roughness: 0.55, metalness: 0.4 }),
    compressor: new THREE.MeshStandardMaterial({ color: 0x1d202b, roughness: 0.45, metalness: 0.5 }),
    condenser: new THREE.MeshStandardMaterial({ color: 0x4a5260, roughness: 0.5, metalness: 0.7 }),
    buyerPump: new THREE.MeshStandardMaterial({ color: 0x2980b9, roughness: 0.45, metalness: 0.4 }),
    buyerPsu: new THREE.MeshStandardMaterial({ color: 0x2c6e9b, roughness: 0.5, metalness: 0.5 }),
    screenBezel: new THREE.MeshStandardMaterial({ color: 0x151822, roughness: 0.25 }),
    screenGlow: new THREE.MeshStandardMaterial({ color: 0x102818, emissive: 0x22aa44, emissiveIntensity: 0.55 }),
    conduit: new THREE.MeshStandardMaterial({ color: 0xe67e22, roughness: 0.6 }),
    foot: new THREE.MeshStandardMaterial({ color: 0x20232b, roughness: 0.7, metalness: 0.3 })
};

const parts = {
    cabinet: new THREE.Group(),
    insulation: new THREE.Group(),
    door: new THREE.Group(),
    nozzles: new THREE.Group(),
    bib: new THREE.Group(),
    pumps: new THREE.Group(),
    screen: new THREE.Group()
};
const allMeshes = [];

function addPart(group, geo, mat, pos, name, desc) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { name, desc, group: group.name, origMat: mat };
    group.add(mesh);
    allMeshes.push(mesh);
    return mesh;
}

// ============================
// KEY DIMENSIONS (METERS)
// ============================
const FOOT_H = 0.04;          // 40 mm adjustable heavy-duty feet
const W = 0.90;               // 900 mm outer width
const H = 1.80;               // 1800 mm cabinet body height (total height w/ feet = 1840 mm)
const D = 0.75;               // 750 mm outer depth
const SHELL_T = 0.004;        // Visual shell thickness
const INSUL = 0.045;          // 45 mm injected PU foam insulation
const TECH_H = 0.35;          // 350 mm lower non-insulated compressor/technical bay
const COLD_Y0 = FOOT_H + TECH_H; // 0.39 m (390 mm from floor)
const COLD_H = H - TECH_H;    // 1.45 m (1450 mm cold chamber height)

// Dispensing bay opening: 350 x 450 mm, grate at 900 mm above cabinet base (940 mm from floor)
const BAY_W = 0.35;
const BAY_OPEN_H = 0.45;
const BAY_WALL_H = 0.52;      // +70 mm below grate for removable drip tray
const BAY_D = 0.15;
const GRATE_Y = FOOT_H + 0.90; // 0.94 m from floor (900 mm from cabinet base)
const BAY_TOP_Y = GRATE_Y + BAY_OPEN_H; // 1.39 m from floor (1350 mm from cabinet base)
const BAY_MID_Y = (GRATE_Y + BAY_TOP_Y) / 2; // 1.165 m from floor

function buildModel() {
    // 1. CABINET SHELL & HEAVY-DUTY FEET (OEM SUPPLY)
    parts.cabinet.name = 'cabinet';
    const bodyCenterY = FOOT_H + H / 2;
    addPart(parts.cabinet, new THREE.BoxGeometry(W, H, SHELL_T), materials.cabinetShell, [0, bodyCenterY, -D / 2], 'Rear Cabinet Panel [OEM]', 'PCM/VCM steel 0.6–0.8mm (900 × 1800 mm)');
    addPart(parts.cabinet, new THREE.BoxGeometry(SHELL_T, H, D), materials.cabinetShell, [-W / 2, bodyCenterY, 0], 'Left Side Panel [OEM]', 'PCM/VCM steel 0.6–0.8mm (750 × 1800 mm)');
    addPart(parts.cabinet, new THREE.BoxGeometry(SHELL_T, H, D), materials.cabinetShell, [W / 2, bodyCenterY, 0], 'Right Side Panel [OEM]', 'PCM/VCM steel w/ lower compressor ventilation louvers');
    addPart(parts.cabinet, new THREE.BoxGeometry(W, SHELL_T, D), materials.cabinetShell, [0, FOOT_H + H, 0], 'Top Panel [OEM]', '900 × 750 mm');
    addPart(parts.cabinet, new THREE.BoxGeometry(W, 0.008, D), materials.cabinetShell, [0, FOOT_H + 0.004, 0], 'Reinforced Base Chassis [OEM]', 'Galvanized steel baseplate for ~500 kg loaded weight');

    // Compressor bay ventilation louvers on right panel (8 slots)
    for (let i = 0; i < 8; i++) {
        addPart(parts.cabinet, new THREE.BoxGeometry(0.008, 0.012, 0.24), materials.gasket, [W / 2 + 0.002, FOOT_H + 0.08 + i * 0.028, -0.05], 'Ventilation Louver [OEM]', 'Lower compressor bay intake/exhaust airflow');
    }

    // 4 Heavy-Duty Adjustable M12 Leveling Feet (40 mm height)
    const footCoords = [
        [-W / 2 + 0.09, FOOT_H / 2, -D / 2 + 0.09],
        [W / 2 - 0.09, FOOT_H / 2, -D / 2 + 0.09],
        [-W / 2 + 0.09, FOOT_H / 2, D / 2 - 0.09],
        [W / 2 - 0.09, FOOT_H / 2, D / 2 - 0.09]
    ];
    footCoords.forEach((pos, idx) => {
        addPart(parts.cabinet, new THREE.CylinderGeometry(0.024, 0.032, FOOT_H, 14), materials.foot, pos, `Adjustable Foot #${idx + 1} [OEM]`, 'Heavy-duty M12 leveling foot (≥150 kg rating each)');
    });

    // 2. 6-SIDED INJECTED PU INSULATION (COLD CHAMBER ONLY — OEM SUPPLY)
    parts.insulation.name = 'insulation';
    const coldCenterY = COLD_Y0 + COLD_H / 2;
    // Rear insulation
    addPart(parts.insulation, new THREE.BoxGeometry(W - 0.015, COLD_H - 0.01, INSUL), materials.insulation, [0, coldCenterY, -D / 2 + INSUL / 2 + 0.004], 'Rear PU Insulation [OEM]', '45–50mm cyclopentane PU foam (≥40 kg/m³)');
    // Left insulation
    addPart(parts.insulation, new THREE.BoxGeometry(INSUL, COLD_H - 0.01, D - INSUL - 0.02), materials.insulation, [-W / 2 + INSUL / 2 + 0.004, coldCenterY, 0.01], 'Left PU Insulation [OEM]', '45–50mm injected foam monocoque');
    // Right insulation
    addPart(parts.insulation, new THREE.BoxGeometry(INSUL, COLD_H - 0.01, D - INSUL - 0.02), materials.insulation, [W / 2 - INSUL / 2 - 0.004, coldCenterY, 0.01], 'Right PU Insulation [OEM]', '45–50mm injected foam monocoque');
    // Top ceiling insulation
    addPart(parts.insulation, new THREE.BoxGeometry(W - 0.015, INSUL, D - 0.02), materials.insulation, [0, FOOT_H + H - INSUL / 2 - 0.004, 0], 'Top PU Insulation [OEM]', '45–50mm ceiling thermal barrier');
    // Cold/Tech bay thermal floor separator
    addPart(parts.insulation, new THREE.BoxGeometry(W - 0.015, INSUL, D - 0.02), materials.insulation, [0, COLD_Y0 + INSUL / 2, 0], 'Cold/Tech Thermal Floor [OEM]', '45–50mm separator isolating cold BIB zone from warm compressor bay');

    // 2x Sealed Ø25mm pass-through conduits (OEM interface for buyer tubing & 24V wiring)
    addPart(parts.insulation, new THREE.CylinderGeometry(0.014, 0.014, 0.09, 12), materials.conduit, [-0.08, COLD_Y0 + 0.02, -0.15], 'Sealed Pass-Through Port #1 [OEM Interface]', 'Ø25 mm grommeted conduit for White/Red wine tubing');
    addPart(parts.insulation, new THREE.CylinderGeometry(0.014, 0.014, 0.09, 12), materials.conduit, [0.08, COLD_Y0 + 0.02, -0.15], 'Sealed Pass-Through Port #2 [OEM Interface]', 'Ø25 mm grommeted conduit for 24V power & sensor cables');

    // 3. FULL-HEIGHT INSULATED SERVICE DOOR (900 × 1800 mm — OEM SUPPLY)
    parts.door.name = 'door';
    const doorT = 0.035; // 35 mm insulated refrigerator door thickness
    const doorZ = D / 2 + doorT / 2;
    const topH = (FOOT_H + H) - BAY_TOP_Y;       // 0.45 m (450 mm)
    const botH = GRATE_Y - FOOT_H;               // 0.90 m (900 mm)
    const sideW = (W - BAY_W) / 2;               // 0.275 m (275 mm)

    // Upper door section (900 x 450 mm)
    addPart(parts.door, new THREE.BoxGeometry(W, topH, doorT), materials.doorPanel, [0, BAY_TOP_Y + topH / 2, doorZ], 'Insulated Door — Upper [OEM]', '900 × 450 mm, PU-foamed refrigerator door');
    // Lower door section (900 x 900 mm)
    addPart(parts.door, new THREE.BoxGeometry(W, botH, doorT), materials.doorPanel, [0, FOOT_H + botH / 2, doorZ], 'Insulated Door — Lower [OEM]', '900 × 900 mm, covers lower shelves & technical bay');
    // Left door stile (275 x 450 mm)
    addPart(parts.door, new THREE.BoxGeometry(sideW, BAY_OPEN_H, doorT), materials.doorPanel, [-(BAY_W / 2 + sideW / 2), BAY_MID_Y, doorZ], 'Insulated Door — Left Stile [OEM]', '275 × 450 mm around dispensing cutout');
    // Right door stile (275 x 450 mm)
    addPart(parts.door, new THREE.BoxGeometry(sideW, BAY_OPEN_H, doorT), materials.doorPanel, [(BAY_W / 2 + sideW / 2), BAY_MID_Y, doorZ], 'Insulated Door — Right Stile [OEM]', '275 × 450 mm w/ lockable handle');

    // Magnetic perimeter gasket (back face of door)
    addPart(parts.door, new THREE.BoxGeometry(W - 0.02, 0.016, 0.012), materials.gasket, [0, FOOT_H + H - 0.015, D / 2 - 0.004], 'Magnetic Door Gasket [OEM]', 'Replaceable food-grade perimeter seal');
    addPart(parts.door, new THREE.BoxGeometry(W - 0.02, 0.016, 0.012), materials.gasket, [0, FOOT_H + 0.015, D / 2 - 0.004], 'Magnetic Door Gasket [OEM]', 'Replaceable food-grade perimeter seal');
    addPart(parts.door, new THREE.BoxGeometry(0.016, H - 0.03, 0.012), materials.gasket, [-W / 2 + 0.015, bodyCenterY, D / 2 - 0.004], 'Magnetic Door Gasket [OEM]', 'Replaceable food-grade perimeter seal');
    addPart(parts.door, new THREE.BoxGeometry(0.016, H - 0.03, 0.012), materials.gasket, [W / 2 - 0.015, bodyCenterY, D / 2 - 0.004], 'Magnetic Door Gasket [OEM]', 'Replaceable food-grade perimeter seal');

    // 3 Heavy-Duty Hinges on Left Edge (Top, Middle, Bottom)
    [FOOT_H + 0.14, FOOT_H + H / 2, FOOT_H + H - 0.14].forEach((hy, idx) => {
        addPart(parts.door, new THREE.BoxGeometry(0.018, 0.075, 0.03), materials.hinge, [-W / 2 - 0.006, hy, D / 2 + 0.008], `Door Hinge #${idx + 1} [OEM]`, 'Heavy-duty commercial hinge (3-point support)');
    });

    // Recessed/External Commercial Door Handle + Key Lock on Right Stile
    addPart(parts.door, new THREE.BoxGeometry(0.018, 0.22, 0.035), materials.stainless, [W / 2 - 0.045, BAY_MID_Y, doorZ + doorT / 2 + 0.017], 'Door Handle [OEM]', 'Ergonomic vertical stainless handle');
    addPart(parts.door, new THREE.CylinderGeometry(0.011, 0.011, 0.015, 16), materials.hinge, [W / 2 - 0.045, BAY_MID_Y + 0.15, doorZ + doorT / 2 + 0.004], 'Key Cylinder Lock [OEM]', 'Security service lock for operator access');

    // 4. DISPENSING BAY, GRILLE, DRIP TRAY & NOZZLES (OEM BAY + BUYER NOZZLES)
    parts.nozzles.name = 'nozzles';
    const bayBackZ = D / 2 - BAY_D + 0.003;
    const bayMidZ = D / 2 - BAY_D / 2;
    const bayWallCenterY = BAY_TOP_Y - BAY_WALL_H / 2; // 1.13 m from floor

    // Recessed AISI 304 stainless steel enclosure (350 x 520 x 150 mm)
    addPart(parts.nozzles, new THREE.BoxGeometry(BAY_W, BAY_WALL_H, 0.005), materials.stainlessDark, [0, bayWallCenterY, bayBackZ], 'Dispensing Bay Back Wall [OEM]', 'AISI 304 stainless steel (350 × 520 mm)');
    addPart(parts.nozzles, new THREE.BoxGeometry(BAY_W, 0.005, BAY_D + doorT), materials.stainlessDark, [0, BAY_TOP_Y - 0.0025, bayMidZ + doorT / 2], 'Dispensing Bay Ceiling [OEM]', 'AISI 304 w/ 2× Ø16 mm nozzle mounting holes');
    addPart(parts.nozzles, new THREE.BoxGeometry(0.005, BAY_WALL_H, BAY_D + doorT), materials.stainlessDark, [-BAY_W / 2 + 0.0025, bayWallCenterY, bayMidZ + doorT / 2], 'Dispensing Bay Left Wall [OEM]', 'AISI 304 food-grade recess wall');
    addPart(parts.nozzles, new THREE.BoxGeometry(0.005, BAY_WALL_H, BAY_D + doorT), materials.stainlessDark, [BAY_W / 2 - 0.0025, bayWallCenterY, bayMidZ + doorT / 2], 'Dispensing Bay Right Wall [OEM]', 'AISI 304 food-grade recess wall');

    // Removable Drip Tray + Drain Port (hidden cleanly below grate)
    addPart(parts.nozzles, new THREE.BoxGeometry(0.34, 0.05, 0.14), materials.dripTray, [0, GRATE_Y - 0.045, bayMidZ], 'Removable Drip Tray [OEM]', 'AISI 316L / food-grade tray (340 × 140 × 50 mm, ~2.2L)');
    addPart(parts.nozzles, new THREE.CylinderGeometry(0.008, 0.008, 0.04, 12), materials.stainless, [0, GRATE_Y - 0.085, bayMidZ], 'Drip Tray Drain Port [OEM]', 'Ø12 mm bottom drain stub for external hose/collection');

    // 7-bar stainless steel drip grille at Y = 940 mm from floor
    for (let i = 0; i <= 6; i++) {
        const zPos = (D / 2 - 0.135) + i * 0.022;
        addPart(parts.nozzles, new THREE.BoxGeometry(BAY_W - 0.008, 0.005, 0.009), materials.stainless, [0, GRATE_Y, zPos], 'Stainless Drip Grille [OEM]', 'Removable 7-bar AISI 304 grate @ 940 mm from floor');
    }

    // 2x Buyer-Supplied Dispensing Nozzles (White + Red)
    addPart(parts.nozzles, new THREE.CylinderGeometry(0.006, 0.009, 0.04, 12), materials.nozzle, [-0.095, BAY_TOP_Y - 0.055, D / 2 - 0.055], 'White Wine Nozzle [Buyer Supplied]', 'AISI 316L food-contact nozzle (mounted through Ø16mm OEM hole)');
    addPart(parts.nozzles, new THREE.CylinderGeometry(0.006, 0.009, 0.04, 12), materials.nozzle, [0.095, BAY_TOP_Y - 0.055, D / 2 - 0.055], 'Red Wine Nozzle [Buyer Supplied]', 'AISI 316L food-contact nozzle (mounted through Ø16mm OEM hole)');

    // 5. 5× REINFORCED SHELVES & 15× 25L BAG-IN-BOX (OEM SHELVES + REFERENCE PAYLOAD)
    parts.bib.name = 'bib';
    for (let r = 0; r < 5; r++) {
        const shelfY = COLD_Y0 + INSUL + 0.06 + r * 0.26;
        // Heavy-duty reinforced shelf (≥100 kg static rating)
        addPart(parts.bib, new THREE.BoxGeometry(W - 2 * INSUL - 0.03, 0.012, 0.42), materials.shelf, [0, shelfY, -0.07], `Reinforced BIB Shelf #${r + 1} [OEM]`, 'Rated ≥100 kg/shelf (real load ~80 kg for 3×25L BIB)');
        for (let c = -1; c <= 1; c++) {
            const isWhite = r < 3;
            const mat = isWhite ? materials.wineWhite : materials.wineRed;
            addPart(
                parts.bib,
                new THREE.BoxGeometry(0.245, 0.165, 0.30),
                mat,
                [c * 0.26, shelfY + 0.09, -0.07],
                isWhite ? '25L White Wine BIB [Payload Ref.]' : '25L Red Wine BIB [Payload Ref.]',
                'Standard 25L Bag-in-Box (~26 kg each; 15 total = 375 L)'
            );
        }
    }

    // 6. LOWER TECHNICAL BAY: OEM COOLING UNIT + BUYER INTEGRATION SPACE
    parts.pumps.name = 'pumps';
    // OEM R290/R600a Compressor
    addPart(parts.pumps, new THREE.CylinderGeometry(0.085, 0.09, 0.17, 20), materials.compressor, [-0.22, FOOT_H + 0.10, -0.08], 'Commercial Compressor [OEM]', 'R290 (≤150g) or R600a hermetic compressor, 220–240V/50Hz');
    // OEM Finned Condenser + Fan
    addPart(parts.pumps, new THREE.BoxGeometry(0.24, 0.19, 0.09), materials.condenser, [0.16, FOOT_H + 0.11, -0.14], 'Condenser Coil & Fan [OEM]', 'Forced-air condenser aligned with right/rear ventilation louvers');
    // Buyer-Supplied 2x Peristaltic Pumps (reserved dry mounting zone)
    addPart(parts.pumps, new THREE.CylinderGeometry(0.032, 0.032, 0.065, 16), materials.buyerPump, [-0.04, FOOT_H + 0.07, 0.14], 'Peristaltic Pump #1 — White [Buyer Supplied]', '24V BLDC pump — Buyer installs in reserved lower dry bay');
    addPart(parts.pumps, new THREE.CylinderGeometry(0.032, 0.032, 0.065, 16), materials.buyerPump, [0.05, FOOT_H + 0.07, 0.14], 'Peristaltic Pump #2 — Red [Buyer Supplied]', '24V BLDC pump — Separate fluid path, Buyer installed');
    // Buyer-Supplied 24V PSU & Controller Enclosure
    addPart(parts.pumps, new THREE.BoxGeometry(0.14, 0.09, 0.08), materials.buyerPsu, [0.24, FOOT_H + 0.07, 0.14], '24V PSU & ESP32 Box [Buyer Supplied]', 'Reserved space (~300×200×150 mm) in lower dry technical bay');

    // 7. HMI / LCD & THERMOSTAT INTERFACE ZONE (UPPER DOOR)
    parts.screen.name = 'screen';
    const hmiY = FOOT_H + H - 0.14; // 1.70 m from floor
    const hmiZ = doorZ + doorT / 2 + 0.005;
    addPart(parts.screen, new THREE.BoxGeometry(0.12, 0.055, 0.012), materials.screenBezel, [-0.18, hmiY, hmiZ], 'Buyer LCD Cutout Zone [OEM Cutout]', '100 × 40 mm cutout in upper door for Buyer 20×4 LCD');
    addPart(parts.screen, new THREE.BoxGeometry(0.096, 0.036, 0.004), materials.screenGlow, [-0.18, hmiY, hmiZ + 0.006], '20×4 LCD Display [Buyer Supplied]', 'Operator display (ESP32 WiFi/BLE + RF 433MHz)');
    addPart(parts.screen, new THREE.BoxGeometry(0.08, 0.036, 0.012), materials.screenBezel, [0.22, hmiY, hmiZ], 'Digital Thermostat [OEM Supply]', 'Commercial controller (+4°C to +10°C, Dixell/Carel or eq.)');

    Object.values(parts).forEach(g => scene.add(g));
}
buildModel();

// ============================
// INTRO ANIMATION & URL STATE
// ============================
let appState = {
    view: 'iso', mode: 'solid', rotate: false, explode: false,
    visible: { cabinet: true, insulation: true, door: true, nozzles: true, bib: true, pumps: true, screen: true }
};

function saveStateToURL() {
    try {
        const hash = btoa(JSON.stringify(appState));
        window.history.replaceState(null, '', '#' + hash);
    } catch (e) { /* ignore */ }
}

function runIntroAnimation() {
    controls.enabled = false;
    document.getElementById('loader').classList.add('hidden');
    Object.values(parts).forEach(p => { p.position.y += 1.6; });

    let t = 0;
    function introStep() {
        t += 0.018;
        if (t > 1) t = 1;
        const ease = 1 - Math.pow(1 - t, 3);
        Object.values(parts).forEach(p => { p.position.y = (1 - ease) * 1.6; });
        const angle = (1 - ease) * Math.PI * 1.5 + Math.PI / 4;
        camera.position.set(2.6 * Math.cos(angle), 1.55, 2.6 * Math.sin(angle));
        camera.lookAt(0, 0.95, 0);

        if (t < 1) {
            requestAnimationFrame(introStep);
        } else {
            controls.enabled = true;
            camera.position.set(2.5, 1.55, 2.5);
            controls.target.set(0, 0.95, 0);
            controls.update();
            saveStateToURL();
        }
    }
    requestAnimationFrame(introStep);
}

function loadStateFromURL() {
    if (window.location.hash.length > 1) {
        try {
            const data = JSON.parse(atob(window.location.hash.slice(1)));
            appState = { ...appState, ...data, visible: { ...appState.visible, ...(data.visible || {}) } };
            applyState(false);
            document.getElementById('loader').classList.add('hidden');
        } catch (e) {
            runIntroAnimation();
        }
    } else {
        runIntroAnimation();
    }
}

// ============================
// RAYCASTING TOOLTIP
// ============================
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const tooltip = document.getElementById('tooltip');
let hoveredMesh = null;

function handleInteraction(event) {
    let clientX = event.clientX, clientY = event.clientY;
    if (event.touches && event.touches.length > 0) {
        clientX = event.touches[0].clientX;
        clientY = event.touches[0].clientY;
    }

    mouse.x = (clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(allMeshes).filter(obj => obj.object.parent.visible);

    if (intersects.length > 0 && currentMode !== 'wireframe') {
        const obj = intersects[0].object;
        if (obj.userData.name) {
            tooltip.querySelector('h4').textContent = obj.userData.name;
            tooltip.querySelector('p').textContent = obj.userData.desc || '';

            let ttX = clientX + 15, ttY = clientY + 15;
            if (ttX > window.innerWidth - 240) ttX = clientX - 250;
            if (ttY > window.innerHeight - 100) ttY = clientY - 90;

            tooltip.style.left = ttX + 'px';
            tooltip.style.top = ttY + 'px';
            tooltip.classList.add('show');

            if (hoveredMesh !== obj) {
                if (hoveredMesh && hoveredMesh.userData.origMat) {
                    hoveredMesh.material = hoveredMesh.userData.origMat;
                }
                hoveredMesh = obj;
                obj.material = obj.material.clone();
                obj.material.emissive = new THREE.Color(0xc9a84c);
                obj.material.emissiveIntensity = 0.4;
            }
        }
    } else {
        tooltip.classList.remove('show');
        if (hoveredMesh && hoveredMesh.userData.origMat) {
            hoveredMesh.material = hoveredMesh.userData.origMat;
            hoveredMesh = null;
        }
    }
}

canvas.addEventListener('mousemove', handleInteraction);
canvas.addEventListener('touchstart', handleInteraction, { passive: true });
canvas.addEventListener('touchmove', handleInteraction, { passive: true });

// ============================
// CAMERA & CONTROLS
// ============================
let currentMode = 'solid';

function animateCamera(pos, tgt) {
    const sP = camera.position.clone(), sT = controls.target.clone();
    const eP = new THREE.Vector3(...pos), eT = new THREE.Vector3(...tgt);
    let t = 0;
    function step() {
        t += 0.045;
        if (t > 1) t = 1;
        const e = t * t * (3 - 2 * t);
        camera.position.lerpVectors(sP, eP, e);
        controls.target.lerpVectors(sT, eT, e);
        controls.update();
        if (t < 1) requestAnimationFrame(step);
    }
    step();
}

function setView(vId) {
    appState.view = vId;
    saveStateToURL();
    const targets = {
        front: [[0, 1.0, 3.1], [0, 0.95, 0]],
        back:  [[0, 1.0, -3.1], [0, 0.95, 0]],
        side:  [[3.1, 1.0, 0], [0, 0.95, 0]],
        top:   [[0, 4.6, 0.3], [0, 0.95, 0]],
        iso:   [[2.5, 1.55, 2.5], [0, 0.95, 0]]
    };
    if (targets[vId]) animateCamera(targets[vId][0], targets[vId][1]);
}

document.querySelectorAll('#viewBtns button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('#viewBtns button').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        setView(e.target.dataset.view);
    });
});

const TOGGLE_ID_OVERRIDES = { bib: 'togBIB' };
function toggleIdFor(key) {
    return TOGGLE_ID_OVERRIDES[key] || ('tog' + key.charAt(0).toUpperCase() + key.slice(1));
}

Object.keys(parts).forEach(key => {
    const el = document.getElementById(toggleIdFor(key));
    if (el) {
        el.addEventListener('change', () => {
            parts[key].visible = el.checked;
            appState.visible[key] = el.checked;
            saveStateToURL();
        });
    }
});

function applyMode() {
    allMeshes.forEach(m => {
        if (currentMode === 'wireframe') {
            m.material = m.userData.origMat.clone();
            m.material.wireframe = true;
            m.material.transparent = true;
            m.material.opacity = 0.65;
        } else if (currentMode === 'xray') {
            m.material = m.userData.origMat.clone();
            m.material.transparent = true;
            m.material.opacity = 0.24;
            m.material.wireframe = false;
        } else {
            m.material = m.userData.origMat;
        }
    });
}

document.querySelectorAll('#modeBtns button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('#modeBtns button').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentMode = e.target.dataset.mode;
        appState.mode = currentMode;
        saveStateToURL();
        applyMode();
    });
});

const togRotate = document.getElementById('togRotate');
togRotate.addEventListener('change', () => {
    controls.autoRotate = togRotate.checked;
    controls.autoRotateSpeed = 1.4;
    appState.rotate = togRotate.checked;
    saveStateToURL();
});

const togExplode = document.getElementById('togExplode');
togExplode.addEventListener('change', () => {
    appState.explode = togExplode.checked;
    saveStateToURL();
    doExplode(togExplode.checked ? 1 : 0);
});

function doExplode(f) {
    function ext(g, targetArr) {
        const start = g.position.clone(), end = new THREE.Vector3(...targetArr);
        let time = 0;
        function s() {
            time += 0.05;
            if (time > 1) time = 1;
            g.position.lerpVectors(start, end, time * time * (3 - 2 * time));
            if (time < 1) requestAnimationFrame(s);
        }
        s();
    }
    ext(parts.door, [0, 0, f * 0.45]);
    ext(parts.screen, [0, f * 0.18, f * 0.58]);
    ext(parts.nozzles, [0, f * 0.12, f * 0.28]);
    ext(parts.bib, [-f * 0.18, 0, 0]);
    ext(parts.pumps, [0, -f * 0.25, 0]);
    ext(parts.insulation, [f * 0.22, 0, -f * 0.12]);
}

function applyState(anim = true) {
    if (!anim) {
        camera.position.set(2.5, 1.55, 2.5);
        controls.target.set(0, 0.95, 0);
    }
    Object.keys(parts).forEach(k => {
        parts[k].visible = appState.visible[k];
        const el = document.getElementById(toggleIdFor(k));
        if (el) el.checked = appState.visible[k];
    });
    currentMode = appState.mode;
    applyMode();
    document.querySelectorAll('#modeBtns button').forEach(b => b.classList.toggle('active', b.dataset.mode === appState.mode));
    togRotate.checked = appState.rotate;
    controls.autoRotate = appState.rotate;
    togExplode.checked = appState.explode;
    doExplode(appState.explode ? 1 : 0);
    document.querySelectorAll('#viewBtns button').forEach(b => b.classList.toggle('active', b.dataset.view === appState.view));
    if (!anim) setView(appState.view);
}

// ============================
// EXPORTS
// ============================
function downloadURI(uri, name) {
    const link = document.createElement('a');
    link.download = name;
    link.href = uri;
    link.click();
}

document.getElementById('btnExportPNG').addEventListener('click', () => {
    try {
        renderer.render(scene, camera);
        downloadURI(canvas.toDataURL('image/png'), `WineVend_OEM_${Date.now()}.png`);
    } catch (err) {
        console.error('PNG Export failed:', err);
        alert('PNG export failed. Please reload and try again.');
    }
});

document.getElementById('btnExportPlans').addEventListener('click', async () => {
    const origView = appState.view;
    try {
        const views = ['front', 'side', 'back', 'iso'];
        for (const v of views) {
            setView(v);
            await new Promise(r => setTimeout(r, 850));
            renderer.render(scene, camera);
            downloadURI(canvas.toDataURL('image/png'), `WineVend_OEM_${v}.png`);
        }
    } catch (err) {
        console.error('Multi-view export failed:', err);
    } finally {
        setView(origView);
    }
});

document.getElementById('btnExportGLTF').addEventListener('click', () => {
    try {
        if (typeof THREE.GLTFExporter !== 'function') {
            throw new Error('GLTFExporter not available.');
        }
        const exporter = new THREE.GLTFExporter();
        exporter.parse(scene, (gltf) => {
            const blob = new Blob([JSON.stringify(gltf, null, 2)], { type: 'application/json' });
            downloadURI(URL.createObjectURL(blob), 'WineVend_Pro_OEM_v2.2.gltf');
        }, (err) => {
            console.error('GLTF error:', err);
            alert('GLTF export failed.');
        }, { trs: false, onlyVisible: true, binary: false });
    } catch (err) {
        alert('GLTF export failed: ' + err.message);
    }
});

// ============================
// SUBSYSTEM ISOLATION SPECS (ENGLISH OEM)
// ============================
const componentSpecs = {
    cabinet: {
        icon: '🏗️', title: 'Cabinet Shell & Chassis [OEM]',
        specs: [
            ['Target Dimensions', '1800 × 900 × 750 mm (±40mm flexible)'],
            ['Exterior Material', 'PCM/VCM Coated Steel 0.6–0.8mm (or SS)'],
            ['Interior Liner', 'Food-grade HIPS/ABS or Embossed Alu'],
            ['Est. Empty Weight', '~95–120 kg (foamed monocoque)'],
            ['Leveling Feet', '4–6× Heavy-duty M12 (≥150 kg each)'],
            ['Tech Bay Louvers', 'Side + rear intake/exhaust for compressor']
        ],
        camera: [2.5, 1.5, 2.5], target: [0, 0.95, 0]
    },
    insulation: {
        icon: '🧱', title: '6-Sided PU Foam Insulation [OEM]',
        specs: [
            ['Coverage', 'All 6 faces of refrigerated chamber'],
            ['Thickness', '45–50 mm high-density injected foam'],
            ['Blowing Agent', 'Cyclopentane (CFC/HCFC-free, EU)'],
            ['Density', '≥ 40 kg/m³ (structural monocoque)'],
            ['Thermal Floor', 'Separates +4..+10°C zone from comp. bay'],
            ['Pass-Throughs', '2× Ø25 mm sealed rubber-grommet ports']
        ],
        camera: [2.1, 1.35, 1.8], target: [0, 1.05, 0]
    },
    door: {
        icon: '🚪', title: 'Full-Height Insulated Door [OEM]',
        specs: [
            ['Overall Size', '900 × 1800 mm (full cabinet height)'],
            ['Construction', 'PU-insulated commercial fridge door'],
            ['Cutout Opening', '350 × 450 mm @ 940 mm from floor'],
            ['Seal', 'Replaceable magnetic perimeter gasket'],
            ['Hardware', '3× heavy-duty hinges + vertical handle'],
            ['Security', 'Integrated key cylinder lock']
        ],
        camera: [0, 1.0, 2.7], target: [0, 0.95, 0.39]
    },
    nozzles: {
        icon: '🍷', title: 'Dispensing Bay & Drip System [OEM]',
        specs: [
            ['Clear Opening', '350 × 450 mm (grate @ 940 mm floor)'],
            ['Internal Bay', '350 × 520 × 150 mm, AISI 304 SS'],
            ['Drip Grille', 'Removable 7-bar AISI 304 grate'],
            ['Drip Tray', '340 × 140 × 50 mm (~2.2 L) + Ø12 drain'],
            ['Nozzle Interface', '2× Ø16 mm holes in bay ceiling'],
            ['Nozzles', 'Buyer-supplied AISI 316L (White/Red)']
        ],
        camera: [0, 1.18, 1.45], target: [0, 1.14, 0.32]
    },
    bib: {
        icon: '📦', title: '5× Reinforced Shelves & BIB [OEM]',
        specs: [
            ['Payload Capacity', '15 × 25L Bag-in-Box = 375 L (~375 kg)'],
            ['Shelf Layout', '5 levels × 3 BIBs/level (~80 kg/shelf)'],
            ['Shelf Rating', '≥ 100 kg static load per shelf'],
            ['BIB Footprint', '260 × 160 × 300 mm (standard 25L)'],
            ['Shelf Type', 'Heavy-duty coated steel / SS wire or tray'],
            ['Airflow Gap', 'Rear & side clearance for forced air']
        ],
        camera: [1.7, 1.25, 1.3], target: [0, 1.05, -0.06]
    },
    pumps: {
        icon: '❄️', title: 'Cooling Unit [OEM] + Buyer Bay',
        specs: [
            ['Cooling System', 'Single-zone ventilated (+4°C to +10°C)'],
            ['Refrigerant', 'R290 (≤150g) or R600a (EU compliant)'],
            ['Power / Climate', '220–240V 50Hz · Climate Class 4 min.'],
            ['Defrost', 'Auto-defrost + condensate evaporation'],
            ['Buyer Reserved Zone', '~300×200×150 mm dry bay in lower front'],
            ['Buyer Equipment', '2× 24V peristaltic pumps, PSU, ESP32']
        ],
        camera: [1.55, 0.42, 1.35], target: [0, 0.16, 0]
    },
    screen: {
        icon: '🖥️', title: 'HMI & Thermostat Interface',
        specs: [
            ['OEM Thermostat', 'Digital controller (+4..+10°C, Carel/Dixell)'],
            ['Buyer LCD Cutout', '100 × 40 mm in upper door header'],
            ['Buyer Indicators', '4× Ø5 mm LEDs + Ø12 mm RF antenna'],
            ['Position', 'Upper door header (~1700 mm floor)'],
            ['Wiring Conduit', 'Internal chase from header to lower bay'],
            ['Electronics', 'ESP32 + LCD supplied by Buyer']
        ],
        camera: [-0.1, 1.72, 1.35], target: [0, 1.70, 0.40]
    }
};

let isolatedPart = null;
const compCard = document.getElementById('componentCard');
const compIcon = document.getElementById('compIcon');
const compTitle = document.getElementById('compTitle');
const compBody = document.getElementById('compBody');
const resetBtn = document.getElementById('btnResetDetail');

function isolateComponent(partKey) {
    const spec = componentSpecs[partKey];
    if (!spec) return;
    isolatedPart = partKey;

    Object.keys(parts).forEach(k => { parts[k].visible = (k === partKey); });
    animateCamera(spec.camera, spec.target);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.9;

    document.querySelectorAll('.detail-btn').forEach(b => b.classList.toggle('active', b.dataset.part === partKey));
    compIcon.textContent = spec.icon;
    compTitle.textContent = spec.title;
    compBody.innerHTML = spec.specs.map(([l, v]) => `<div class="info-row"><span>${l}</span><span>${v}</span></div>`).join('');
    compCard.classList.add('visible');
    resetBtn.style.display = 'block';

    Object.keys(parts).forEach(k => {
        const el = document.getElementById(toggleIdFor(k));
        if (el) el.checked = (k === partKey);
    });
}

function resetIsolation() {
    isolatedPart = null;
    Object.keys(parts).forEach(k => {
        parts[k].visible = true;
        const el = document.getElementById(toggleIdFor(k));
        if (el) el.checked = true;
    });
    animateCamera([2.5, 1.55, 2.5], [0, 0.95, 0]);
    controls.autoRotate = false;
    togRotate.checked = false;
    compCard.classList.remove('visible');
    resetBtn.style.display = 'none';
    document.querySelectorAll('.detail-btn').forEach(b => b.classList.remove('active'));
}

document.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const part = btn.dataset.part;
        if (isolatedPart === part) resetIsolation();
        else isolateComponent(part);
    });
});
resetBtn.addEventListener('click', resetIsolation);

// ============================
// RENDER LOOP
// ============================
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

loadStateFromURL();
