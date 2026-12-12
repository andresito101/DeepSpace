
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// INFORMACIÓN ASTRONÓMICA

const planets = [
    {
        name: 'Sol',
        type: 'Estrella',
        color: '#ffb52e',
        radius: 6,
        distance: 0,
        speed: 0,
        rotation: 0.08,
        texture: 'sol.jpg',
        diameter: '1.392.700 km',
        temperature: '5.500 °C (fotosfera)',
        gravity: '274 m/s²',
        realDistance: '0 km',
        year: 'No aplica',
        description: 'La estrella central de nuestro sistema solar. Contiene aproximadamente el 99,86 % de su masa.'
    },
    {
        name: 'Mercurio',
        type: 'Planeta rocoso',
        color: '#a69b91',
        radius: 0.8,
        distance: 12,
        speed: 0.8,
        rotation: 0.03,
        texture: 'mercurio.jpg',
        diameter: '4.879 km',
        temperature: '167 °C (media)',
        gravity: '3,7 m/s²',
        realDistance: '57,9 millones km',
        year: '88 días',
        description: 'El planeta más cercano al Sol y el más pequeño del sistema solar.'
    },
    {
        name: 'Venus',
        type: 'Planeta rocoso',
        color: '#e5b96c',
        radius: 1.3,
        distance: 18,
        speed: 0.55,
        rotation: -0.015,
        texture: 'venus.jpg',
        diameter: '12.104 km',
        temperature: '464 °C (media)',
        gravity: '8,87 m/s²',
        realDistance: '108,2 millones km',
        year: '225 días',
        description: 'Posee una atmósfera extremadamente densa y es el planeta más caliente del sistema solar.'
    },
    {
        name: 'Tierra',
        type: 'Planeta rocoso',
        color: '#438ad8',
        radius: 1.5,
        distance: 25,
        speed: 0.4,
        rotation: 0.35,
        texture: 'tierra.jpg',
        diameter: '12.742 km',
        temperature: '15 °C (media)',
        gravity: '9,81 m/s²',
        realDistance: '149,6 millones km',
        year: '365,25 días',
        description: 'Nuestro hogar y el único planeta donde se ha confirmado la existencia de vida.'
    },
    {
        name: 'Marte',
        type: 'Planeta rocoso',
        color: '#c35d32',
        radius: 1.05,
        distance: 33,
        speed: 0.3,
        rotation: 0.34,
        texture: 'marte.jpg',
        diameter: '6.779 km',
        temperature: '-65 °C (media)',
        gravity: '3,71 m/s²',
        realDistance: '227,9 millones km',
        year: '687 días',
        description: 'Conocido como el planeta rojo, alberga enormes volcanes, cañones y evidencias de agua en su pasado.'
    },
    {
        name: 'Júpiter',
        type: 'Gigante gaseoso',
        color: '#d6aa83',
        radius: 4.3,
        distance: 48,
        speed: 0.14,
        rotation: 0.8,
        texture: 'jupiter.jpg',
        diameter: '139.820 km',
        temperature: '-110 °C (nubes)',
        gravity: '24,79 m/s²',
        realDistance: '778,6 millones km',
        year: '11,86 años',
        description: 'El planeta más grande del sistema solar, famoso por su Gran Mancha Roja.'
    },
    {
        name: 'Saturno',
        type: 'Gigante gaseoso',
        color: '#dfc78e',
        radius: 3.6,
        distance: 65,
        speed: 0.09,
        rotation: 0.75,
        texture: 'saturno.jpg',
        diameter: '116.460 km',
        temperature: '-140 °C (nubes)',
        gravity: '10,44 m/s²',
        realDistance: '1.434 millones km',
        year: '29,45 años',
        description: 'Reconocido por su espectacular sistema de anillos, compuesto principalmente de hielo y roca.'
    },
    {
        name: 'Urano',
        type: 'Gigante helado',
        color: '#80d7df',
        radius: 2.4,
        distance: 82,
        speed: 0.05,
        rotation: -0.45,
        texture: 'urano.jpg',
        diameter: '50.724 km',
        temperature: '-195 °C (atmósfera)',
        gravity: '8,69 m/s²',
        realDistance: '2.871 millones km',
        year: '84 años',
        description: 'Un gigante helado cuyo eje de rotación está inclinado casi 98 grados.'
    },
    {
        name: 'Neptuno',
        type: 'Gigante helado',
        color: '#426ad1',
        radius: 2.3,
        distance: 99,
        speed: 0.035,
        rotation: 0.5,
        texture: 'neptuno.jpg',
        diameter: '49.244 km',
        temperature: '-200 °C (atmósfera)',
        gravity: '11,15 m/s²',
        realDistance: '4.495 millones km',
        year: '165 años',
        description: 'El planeta más lejano del Sol, con una atmósfera dinámica y vientos extremadamente rápidos.'
    }
];

// CONFIGURACIÓN

const container = document.getElementById('solarScene');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000207);

const camera = new THREE.PerspectiveCamera(
    55,
    container.clientWidth / container.clientHeight,
    0.1,
    2000
);

camera.position.set(0, 145, 190);

let renderer;

try {
    renderer = new THREE.WebGLRenderer({
        antialias: true
    });
} catch (error) {
    container.innerHTML = `
        <div class="scene-error">
            No se pudo iniciar WebGL.
            Comprueba que la aceleración gráfica
            de tu navegador esté activada.
        </div>
    `;
    throw error;
}

renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

container.appendChild(renderer.domElement);

// CONTROLES DE CÁMARA

const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 2;
controls.maxDistance = 500;
controls.enablePan = true;

// ILUMINACIÓN

scene.add(new THREE.AmbientLight(0xffffff, 0.65));

const sunlight = new THREE.PointLight(
    0xffe5ba,
    3,
    0,
    0
);

sunlight.position.set(0, 0, 0);
scene.add(sunlight);

// ESTRELLAS

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

for (let i = 0; i < 6000; i++) {
    const radius = 650 + Math.random() * 250;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    starPositions.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
    );
}

starGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xd6e5ff,
    size: 0.9,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true
});

scene.add(new THREE.Points(starGeometry, starMaterial));

// CREAR PLANETAS

const textureLoader = new THREE.TextureLoader();
const celestialBodies = [];
const orbitLines = [];

function createOrbit(radius) {

    const points = [];

    for (let i = 0; i <= 180; i++) {

        const angle = (i / 180) * Math.PI * 2;

        points.push(
            new THREE.Vector3(
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
            )
        );
    }

    const geometry = new THREE.BufferGeometry()
        .setFromPoints(points);

    const material = new THREE.LineBasicMaterial({
        color: 0x5279ac,
        transparent: true,
        opacity: 0.35
    });

    const orbit = new THREE.Line(geometry, material);

    scene.add(orbit);
    orbitLines.push(orbit);
}

planets.forEach((planet, index) => {

    const geometry = new THREE.SphereGeometry(
        planet.radius,
        64,
        48
    );

    const material = index === 0
        ? new THREE.MeshBasicMaterial({
            color: planet.color
        })
        : new THREE.MeshStandardMaterial({
            color: planet.color,
            roughness: 1
        });

    // La textura se carga si existe.
    // Si no existe, se mantiene el color del planeta.

    textureLoader.load(
        `texturas/${planet.texture}`,
        texture => {
            texture.colorSpace = THREE.SRGBColorSpace;
            material.map = texture;
            material.color.set(0xffffff);
            material.needsUpdate = true;
        },
        undefined,
        () => {}
    );

    const mesh = new THREE.Mesh(geometry, material);

    const group = new THREE.Group();

    group.add(mesh);

    const angle = index * 0.8;

    group.position.set(
        Math.cos(angle) * planet.distance,
        0,
        Math.sin(angle) * planet.distance
    );

    scene.add(group);

    // INCLINACIÓN DE LOS PLANETAS

    if (planet.name === 'Tierra') {
        mesh.rotation.z = 23.4 * Math.PI / 180;
    }

    if (planet.name === 'Urano') {
        mesh.rotation.z = 98 * Math.PI / 180;
    }

    // ANILLOS DE SATURNO

    if (planet.name === 'Saturno') {

        const rings = [
            { inner: 4.5, outer: 5.2, color: 0xc3a477 },
            { inner: 5.3, outer: 6.4, color: 0xe1c99b },
            { inner: 6.6, outer: 7.3, color: 0x9d8b70 }
        ];

        const ringGroup = new THREE.Group();

        rings.forEach(ring => {

            const ringMesh = new THREE.Mesh(
                new THREE.RingGeometry(
                    ring.inner,
                    ring.outer,
                    128
                ),
                new THREE.MeshBasicMaterial({
                    color: ring.color,
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: 0.8
                })
            );

            ringMesh.rotation.x = Math.PI / 2;

            ringGroup.add(ringMesh);
        });

        ringGroup.rotation.z = 0.47;
        mesh.rotation.z = 0.47;

        group.add(ringGroup);
    }

    if (planet.distance > 0) {
        createOrbit(planet.distance);
    }

    celestialBodies.push({
        data: planet,
        mesh,
        group,
        angle
    });

});

// RESPLANDOR DEL SOL

const glowCanvas = document.createElement('canvas');

glowCanvas.width = 256;
glowCanvas.height = 256;

const glowContext = glowCanvas.getContext('2d');

const gradient = glowContext.createRadialGradient(
    128, 128, 10,
    128, 128, 128
);

gradient.addColorStop(0, 'rgba(255,180,50,0.8)');
gradient.addColorStop(0.4, 'rgba(255,120,20,0.25)');
gradient.addColorStop(1, 'rgba(255,80,0,0)');

glowContext.fillStyle = gradient;
glowContext.fillRect(0, 0, 256, 256);

const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(glowCanvas),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })
);

glow.scale.set(23, 23, 1);

scene.add(glow);

// INTERFAZ

const planetList = document.getElementById('planetList');
const planetCatalog = document.getElementById('planetCatalog');

let selectedBody = null;
let cameraTransition = null;
let paused = false;
let simulationSpeed = 1;

function updateInformation(planet) {

    document.getElementById('planetName').textContent = planet.name;
    document.getElementById('planetType').textContent = planet.type.toUpperCase();
    document.getElementById('planetDescription').textContent = planet.description;
    document.getElementById('planetDiameter').textContent = planet.diameter;
    document.getElementById('planetTemperature').textContent = planet.temperature;
    document.getElementById('planetGravity').textContent = planet.gravity;
    document.getElementById('planetDistance').textContent = planet.realDistance;
    document.getElementById('planetYear').textContent = planet.year;

    const preview = document.getElementById('planetPreview');

    preview.style.background = `
        radial-gradient(
            circle at 30% 30%,
            ${planet.color},
            #030711
        )
    `;

    preview.style.boxShadow = `0 0 35px ${planet.color}30`;

    const image = new Image();

    image.onload = () => {
        if (
            document.getElementById('planetName').textContent
            === planet.name
        ) {
            preview.style.background = `
                radial-gradient(
                    circle at 25% 25%,
                    transparent 15%,
                    #0009 100%
                ),
                url('texturas/${planet.texture}') center / cover
            `;
        }
    };

    image.src = `texturas/${planet.texture}`;

    document.querySelectorAll('.planet-button').forEach(button => {

        button.classList.toggle(
            'active',
            button.dataset.planet === planet.name
        );

    });
}

function selectPlanet(index) {

    const body = celestialBodies[index];

    selectedBody = null;

    const distance = body.data.radius * 4 + 4;

    cameraTransition = {
        start: performance.now(),
        duration: 1200,
        fromPosition: camera.position.clone(),
        fromTarget: controls.target.clone(),
        body,
        offset: new THREE.Vector3(
            distance * 0.7,
            distance * 0.45,
            distance
        )
    };

    controls.enabled = false;

    updateInformation(body.data);

    document.getElementById('currentTarget').textContent =
        body.data.name;
}

planets.forEach((planet, index) => {

    const button = document.createElement('button');

    button.className = 'planet-button';
    button.dataset.planet = planet.name;

    button.innerHTML = `
        <span class="planet-dot"
            style="background:${planet.color}">
        </span>
        <span>${planet.name}</span>
    `;

    button.addEventListener('click', () => {
        selectPlanet(index);
    });

    planetList.appendChild(button);

    if (index === 0) return;

    const card = document.createElement('article');

    card.className = 'catalog-card';

    card.innerHTML = `
        <div class="catalog-planet"
            style="background:radial-gradient(
                circle at 30% 30%,
                ${planet.color},
                #030711
            )">
        </div>
        <h3>${planet.name}</h3>
        <p>${planet.type}<br>${planet.diameter}</p>
        <button>Explorar en 3D</button>
    `;

    const image = new Image();

    image.onload = () => {
        card.querySelector('.catalog-planet').style.background =
            `url('texturas/${planet.texture}') center / cover`;
    };

    image.src = `texturas/${planet.texture}`;

    card.querySelector('button').addEventListener('click', () => {

        selectPlanet(index);

        document.getElementById('simulador').scrollIntoView({
            behavior: 'smooth'
        });

    });

    planetCatalog.appendChild(card);

});

updateInformation(planets[0]);

// PAUSAR SIMULACIÓN

const pauseButton = document.getElementById('pauseSimulation');

pauseButton.addEventListener('click', () => {

    paused = !paused;

    pauseButton.innerHTML = paused
        ? '<i data-lucide="play"></i>'
        : '<i data-lucide="pause"></i>';

    pauseButton.setAttribute(
        'aria-label',
        paused ? 'Reanudar simulación' : 'Pausar simulación'
    );

    if (window.lucide) {
        lucide.createIcons();
    }
});

// VELOCIDAD

document.getElementById('simulationSpeed')
    .addEventListener('input', event => {

        simulationSpeed = Number(event.target.value);

        document.getElementById('speedValue').textContent =
            `${simulationSpeed.toFixed(1)}×`;

    });

// MOSTRAR Y OCULTAR ÓRBITAS

document.getElementById('showOrbits')
    .addEventListener('change', event => {

        orbitLines.forEach(orbit => {
            orbit.visible = event.target.checked;
        });

    });

// RESTABLECER CÁMARA

document.getElementById('resetCamera')
    .addEventListener('click', () => {

        selectedBody = null;
        cameraTransition = null;

        camera.position.set(0, 145, 190);
        controls.target.set(0, 0, 0);
        controls.enabled = true;
        controls.update();

        document.getElementById('currentTarget').textContent =
            'Sistema solar';

        updateInformation(planets[0]);

    });

// PANTALLA COMPLETA

document.getElementById('fullscreen')
    .addEventListener('click', async () => {

        try {

            if (!document.fullscreenElement) {
                await document.getElementById('simulatorLayout')
                    .requestFullscreen();
            } else {
                await document.exitFullscreen();
            }

        } catch (error) {
            console.warn('Pantalla completa no disponible.', error);
        }

    });

// SELECCIONAR PLANETAS CON EL MOUSE

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let pointerStart = null;

renderer.domElement.addEventListener('pointerdown', event => {
    pointerStart = {
        x: event.clientX,
        y: event.clientY
    };
});

renderer.domElement.addEventListener('pointerup', event => {

    if (!pointerStart) return;

    const movement = Math.hypot(
        event.clientX - pointerStart.x,
        event.clientY - pointerStart.y
    );

    pointerStart = null;

    if (movement > 5) return;

    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(
        celestialBodies.map(body => body.mesh)
    );

    if (hits.length > 0) {

        const index = celestialBodies.findIndex(
            body => body.mesh === hits[0].object
        );

        if (index !== -1) {
            selectPlanet(index);
        }
    }
});

// AJUSTAR TAMAÑO

const resizeObserver = new ResizeObserver(() => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

});

resizeObserver.observe(container);

// ANIMACIÓN PRINCIPAL

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    const previousTarget = selectedBody
        ? selectedBody.group.position.clone()
        : null;

    if (!paused) {

        celestialBodies.forEach(body => {

            body.angle +=
                body.data.speed * delta * simulationSpeed;

            body.group.position.set(
                Math.cos(body.angle) * body.data.distance,
                0,
                Math.sin(body.angle) * body.data.distance
            );

            body.mesh.rotateY(
                body.data.rotation * delta * simulationSpeed
            );

        });

    }

    // TRANSICIÓN SUAVE DE CÁMARA

    if (cameraTransition) {

        const transition = cameraTransition;

        const progress = Math.min(
            (performance.now() - transition.start)
            / transition.duration,
            1
        );

        const eased = progress * progress * (3 - 2 * progress);

        const target = transition.body.group.position.clone();

        const destination = target.clone()
            .add(transition.offset);

        camera.position.lerpVectors(
            transition.fromPosition,
            destination,
            eased
        );

        controls.target.lerpVectors(
            transition.fromTarget,
            target,
            eased
        );

        if (progress >= 1) {

            selectedBody = transition.body;
            cameraTransition = null;
            controls.enabled = true;

        }

    } else if (selectedBody && previousTarget) {

        // Seguir al planeta durante su órbita.

        const movement = selectedBody.group.position.clone()
            .sub(previousTarget);

        camera.position.add(movement);
        controls.target.add(movement);

    }

    controls.update();

    renderer.render(scene, camera);

}

animate();

if (window.lucide) {
    lucide.createIcons();
}
