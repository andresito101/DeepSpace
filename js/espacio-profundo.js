
// =========================================
// DEEPSPACE - ESPACIO PROFUNDO
// =========================================

const cosmicObjects = [

    {
        name: 'Galaxia de Andrómeda',
        category: 'galaxia',
        type: 'Galaxia espiral',
        image: 'andromeda.png',
        short: 'Nuestra gran galaxia vecina.',
        description: 'Andrómeda es una galaxia espiral perteneciente al Grupo Local. Es la galaxia grande más cercana a la Vía Láctea y contiene cientos de miles de millones de estrellas.',
        details: {
            'Designación': 'M31',
            'Distancia': '2,5 millones de años luz',
            'Constelación': 'Andrómeda',
            'Tipo': 'Espiral'
        }
    },

    {
        name: 'Galaxia del Sombrero',
        category: 'galaxia',
        type: 'Galaxia',
        image: 'sombrero.png',
        short: 'Una estructura cósmica de apariencia singular.',
        description: 'La galaxia del Sombrero destaca por su brillante región central y una prominente banda de polvo que rodea su disco.',
        details: {
            'Designación': 'M104',
            'Distancia': '31 millones de años luz',
            'Constelación': 'Virgo',
            'Tipo': 'Galaxia de disco'
        }
    },

    {
        name: 'Nebulosa de Orión',
        category: 'nebulosa',
        type: 'Nebulosa de emisión',
        image: 'orion.png',
        short: 'Una enorme región de formación estelar.',
        description: 'La nebulosa de Orión es una nube de gas y polvo donde nacen nuevas estrellas. Es una de las regiones de formación estelar más estudiadas.',
        details: {
            'Designación': 'M42',
            'Distancia': '1.350 años luz',
            'Constelación': 'Orión',
            'Tipo': 'Nebulosa de emisión'
        }
    },

    {
        name: 'Pilares de la Creación',
        category: 'nebulosa',
        type: 'Región de formación estelar',
        image: 'pilares.png',
        short: 'Columnas gigantescas de gas y polvo.',
        description: 'Los Pilares de la Creación forman parte de la nebulosa del Águila. Sus estructuras contienen gas y polvo relacionados con el nacimiento de nuevas estrellas.',
        details: {
            'Nebulosa': 'M16',
            'Distancia': '6.500 años luz aprox.',
            'Constelación': 'Serpens',
            'Composición': 'Gas y polvo'
        }
    },

    {
        name: 'Sagitario A*',
        category: 'agujero',
        type: 'Agujero negro supermasivo',
        image: 'sagitario.png',
        short: 'El gigante oculto en nuestra galaxia.',
        description: 'Sagitario A* es el agujero negro supermasivo ubicado en el centro de la Vía Láctea. Su masa equivale aproximadamente a cuatro millones de soles.',
        details: {
            'Masa': '4 millones de masas solares',
            'Distancia': '26.000 años luz',
            'Ubicación': 'Centro de la Vía Láctea',
            'Tipo': 'Supermasivo'
        }
    },

    {
        name: 'M87*',
        category: 'agujero',
        type: 'Agujero negro supermasivo',
        image: 'm87.png',
        short: 'El primer agujero negro cuya sombra fue fotografiada.',
        description: 'M87* se encuentra en el centro de la galaxia Messier 87. En 2019, el Event Horizon Telescope presentó la primera imagen de su sombra.',
        details: {
            'Masa': '6.500 millones de masas solares',
            'Distancia': '55 millones de años luz',
            'Galaxia': 'Messier 87',
            'Primera imagen': '2019'
        }
    },

    {
        name: 'Estrella de neutrones',
        category: 'estrella',
        type: 'Remanente estelar',
        image: 'neutrones.png',
        short: 'Materia comprimida a densidades extremas.',
        description: 'Una estrella de neutrones puede formarse después del colapso del núcleo de una estrella masiva. Concentra una masa comparable a la del Sol en una esfera de apenas unas decenas de kilómetros.',
        details: {
            'Diámetro típico': '20 - 25 km',
            'Masa típica': '1,4 masas solares',
            'Composición': 'Materia extremadamente densa',
            'Origen': 'Colapso estelar'
        }
    },

    {
        name: 'Púlsar',
        category: 'estrella',
        type: 'Estrella de neutrones',
        image: 'pulsar.png',
        short: 'Un faro natural del universo.',
        description: 'Un púlsar es una estrella de neutrones que emite haces de radiación. Su rotación puede producir pulsos periódicos observables desde la Tierra.',
        details: {
            'Naturaleza': 'Estrella de neutrones',
            'Emisión': 'Radiación electromagnética',
            'Rotación': 'Variable',
            'Campo magnético': 'Intenso'
        }
    },

    {
        name: 'Betelgeuse',
        category: 'estrella',
        type: 'Supergigante roja',
        image: 'betelgeuse.png',
        short: 'Una estrella gigantesca en la constelación de Orión.',
        description: 'Betelgeuse es una supergigante roja que se encuentra en una etapa avanzada de su evolución. Su tamaño es cientos de veces superior al del Sol.',
        details: {
            'Constelación': 'Orión',
            'Tipo espectral': 'M',
            'Temperatura': '3.500 K aprox.',
            'Etapa': 'Supergigante roja'
        }
    }

];

// =========================================
// EXPLORADOR Y FILTROS
// =========================================

const cosmicGrid = document.getElementById('cosmicGrid');

function renderCosmicObjects(filter = 'todos') {

    cosmicGrid.innerHTML = '';

    cosmicObjects.forEach((object, index) => {

        if (filter !== 'todos' && object.category !== filter) {
            return;
        }

        const card = document.createElement('article');

        card.className = 'cosmic-card';

        card.innerHTML = `
            <img src="img/${object.image}"
                 alt="${object.name}"
                 loading="lazy">

            <div class="cosmic-card-content">
                <span>${object.type}</span>
                <h3>${object.name}</h3>
                <p>${object.short}</p>
                <button>
                    Explorar objeto
                    <i data-lucide="arrow-right"></i>
                </button>
            </div>
        `;

        card.querySelector('button')
            .addEventListener('click', () => {
                openCosmicModal(cosmicObjects[index]);
            });

        cosmicGrid.appendChild(card);

    });

    if (window.lucide) {
        lucide.createIcons();
    }

}

document.querySelectorAll('.filter-btn').forEach(button => {

    button.addEventListener('click', () => {

        document.querySelectorAll('.filter-btn')
            .forEach(btn => btn.classList.remove('active'));

        button.classList.add('active');

        renderCosmicObjects(button.dataset.filter);

    });

});

// =========================================
// VENTANA MODAL
// =========================================

const cosmicModal = document.getElementById('cosmicModal');

function openCosmicModal(object) {

    document.getElementById('modalImage').src =
        `img/${object.image}`;

    document.getElementById('modalImage').alt =
        object.name;

    document.getElementById('modalTitle').textContent =
        object.name;

    document.getElementById('modalCategory').textContent =
        object.type;

    document.getElementById('modalDescription').textContent =
        object.description;

    document.getElementById('modalCredit').textContent =
        object.credit || 'Ilustración astronómica educativa.';

    const details = document.getElementById('modalDetails');

    details.innerHTML = '';

    Object.entries(object.details || {}).forEach(([key, value]) => {

        const item = document.createElement('div');

        item.innerHTML = `
            <span>${key}</span>
            <strong>${value}</strong>
        `;

        details.appendChild(item);

    });

    cosmicModal.showModal();

}

document.getElementById('closeCosmicModal')
    .addEventListener('click', () => cosmicModal.close());

cosmicModal.addEventListener('click', event => {

    if (event.target === cosmicModal) {
        cosmicModal.close();
    }

});

renderCosmicObjects();

// =========================================
// SIMULACIÓN VISUAL DEL AGUJERO NEGRO
// =========================================

const canvas = document.getElementById('blackholeCanvas');
const ctx = canvas.getContext('2d');

let width = 0;
let height = 0;
let blackholeMass = 10;
let diskSpeed = 1;
let diskAngle = 25;

let blackholePaused =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let animationTime = 0;
let lastFrame = 0;

const stars = Array.from({ length: 400 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.5 + 0.2,
    opacity: Math.random() * 0.8 + 0.1
}));

const particles = Array.from({ length: 4500 }, () => ({
    angle: Math.random() * Math.PI * 2,
    radius: 1.15 + Math.random() * 2.1,
    size: Math.random() * 1.6 + 0.3,
    brightness: Math.random(),
    height: (Math.random() - 0.5) * 0.08
}));

function resizeBlackhole() {

    width = canvas.clientWidth;
    height = canvas.clientHeight;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}

new ResizeObserver(resizeBlackhole).observe(canvas);

resizeBlackhole();

function drawBlackhole(now) {

    requestAnimationFrame(drawBlackhole);

    if (!width || !height) return;

    const delta = lastFrame
        ? Math.min((now - lastFrame) / 1000, 0.05)
        : 0;

    lastFrame = now;

    if (!blackholePaused) {
        animationTime += delta * diskSpeed;
    }

    ctx.fillStyle = '#010104';
    ctx.fillRect(0, 0, width, height);

    // Fondo de estrellas

    stars.forEach(star => {

        ctx.beginPath();

        ctx.arc(
            star.x * width,
            star.y * height,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(200,220,255,${star.opacity})`;

        ctx.fill();

    });

    const cx = width / 2;
    const cy = height / 2;

    const radius = Math.min(width, height) *
        (0.085 + Math.sqrt(blackholeMass / 100) * 0.065);

    const inclination = Math.max(
        0.035,
        Math.sin(diskAngle * Math.PI / 180)
    );

    // Resplandor ambiental

    const glow = ctx.createRadialGradient(
        cx, cy, radius,
        cx, cy, radius * 3.8
    );

    glow.addColorStop(0, 'rgba(255,160,60,0.2)');
    glow.addColorStop(0.5, 'rgba(255,80,10,0.09)');
    glow.addColorStop(1, 'rgba(255,50,0,0)');

    ctx.fillStyle = glow;

    ctx.fillRect(
        cx - radius * 4,
        cy - radius * 4,
        radius * 8,
        radius * 8
    );

    function drawDisk(front) {

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.12);
        ctx.globalCompositeOperation = 'lighter';

        particles.forEach(particle => {

            const angle = particle.angle +
                animationTime / Math.pow(particle.radius, 1.5);

            const isFront = Math.sin(angle) > 0;

            if (isFront !== front) return;

            const distance = radius * particle.radius;

            const x = Math.cos(angle) * distance;

            const y = Math.sin(angle) *
                distance * inclination +
                particle.height * radius;

            const heat = 1 -
                (particle.radius - 1.15) / 2.1;

            const red = 255;
            const green = Math.round(55 + heat * 180);
            const blue = Math.round(10 + heat * heat * 150);

            ctx.fillStyle =
                `rgba(${red},${green},${blue},${0.12 + particle.brightness * 0.55})`;

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

        ctx.restore();

    }

    // Parte posterior del disco

    drawDisk(false);

    // Anillo luminoso estilizado

    ctx.save();

    ctx.shadowColor = '#ff9a35';
    ctx.shadowBlur = 25;
    ctx.strokeStyle = '#ffb76b';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.06, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();

    // Región oscura central

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#000';
    ctx.fill();

    // Parte delantera del disco

    drawDisk(true);

}

requestAnimationFrame(drawBlackhole);

// Controles de simulación

const massInput = document.getElementById('blackholeMass');
const speedInput = document.getElementById('diskSpeed');
const angleInput = document.getElementById('diskAngle');

massInput.addEventListener('input', event => {

    blackholeMass = Number(event.target.value);

    document.getElementById('massValue').textContent =
        `${blackholeMass} M☉`;

    document.getElementById('schwarzschildValue').textContent =
        `${(blackholeMass * 2.953).toLocaleString('es-CR', {
            maximumFractionDigits: 2
        })} km`;

});

speedInput.addEventListener('input', event => {

    diskSpeed = Number(event.target.value);

    document.getElementById('diskSpeedValue').textContent =
        `${diskSpeed.toFixed(1)}×`;

});

angleInput.addEventListener('input', event => {

    diskAngle = Number(event.target.value);

    document.getElementById('angleValue').textContent =
        `${diskAngle}°`;

});

const pauseBlackhole = document.getElementById('pauseBlackhole');

function updatePauseButton() {

    pauseBlackhole.innerHTML = blackholePaused
        ? '<i data-lucide="play"></i> Reanudar animación'
        : '<i data-lucide="pause"></i> Pausar animación';

    if (window.lucide) {
        lucide.createIcons();
    }

}

pauseBlackhole.addEventListener('click', () => {

    blackholePaused = !blackholePaused;

    updatePauseButton();

});

updatePauseButton();

// =========================================
// COMPARADOR DE TAMAÑOS
// =========================================

const lightYear = 9.4607e12;

const scaleObjects = [

    {
        name: 'Estrella de neutrones',
        diameter: 24,
        label: '24 km',
        color: '#b6dfff'
    },

    {
        name: 'Luna',
        diameter: 3474,
        label: '3.474 km',
        color: '#b7b6b2'
    },

    {
        name: 'Tierra',
        diameter: 12742,
        label: '12.742 km',
        color: '#438ad8',
        texture: 'tierra.jpg'
    },

    {
        name: 'Júpiter',
        diameter: 139820,
        label: '139.820 km',
        color: '#d6aa83',
        texture: 'jupiter.jpg'
    },

    {
        name: 'Sol',
        diameter: 1392700,
        label: '1,39 millones de km',
        color: '#ffb52e',
        texture: 'sol.jpg'
    },

    {
        name: 'Betelgeuse',
        diameter: 1.1e9,
        label: '1.100 millones de km aprox.',
        color: '#ed5727'
    },

    {
        name: 'Horizonte de Sagitario A*',
        diameter: 2.36e7,
        label: '23,6 millones de km aprox.',
        color: '#120d1d'
    },

    {
        name: 'Nebulosa de Orión',
        diameter: 24 * lightYear,
        label: '24 años luz aprox.',
        color: '#a276df'
    },

    {
        name: 'Vía Láctea',
        diameter: 100000 * lightYear,
        label: '100.000 años luz aprox.',
        color: '#b3a7df'
    },

    {
        name: 'Universo observable',
        diameter: 93e9 * lightYear,
        label: '93.000 millones de años luz',
        color: '#b174d6'
    }

];

const objectA = document.getElementById('objectA');
const objectB = document.getElementById('objectB');

scaleObjects.forEach((object, index) => {

    objectA.add(new Option(object.name, index));
    objectB.add(new Option(object.name, index));

});

objectA.value = '2';
objectB.value = '4';

function updateComparison() {

    const a = scaleObjects[Number(objectA.value)];
    const b = scaleObjects[Number(objectB.value)];

    const maxDiameter = Math.max(a.diameter, b.diameter);

    const maxVisualSize = Math.min(
        220,
        document.querySelector('.scale-object').clientWidth - 10
    );

    function updateCircle(object, suffix) {

        const ratio = object.diameter / maxDiameter;

        const size = Math.max(
            14,
            maxVisualSize / (1 + Math.abs(Math.log10(ratio)))
        );

        const circle = document.getElementById(`circle${suffix}`);

        circle.style.width = `${size}px`;
        circle.style.height = `${size}px`;

        circle.style.background = object.texture
            ? `radial-gradient(circle at 25% 25%, transparent, #0008),
               url('texturas/${object.texture}') center / cover`
            : `radial-gradient(circle at 30% 30%,
                ${object.color}, #030711)`;

        document.getElementById(`name${suffix}`).textContent =
            object.name;

        document.getElementById(`size${suffix}`).textContent =
            object.label;

    }

    updateCircle(a, 'A');
    updateCircle(b, 'B');

    const larger = a.diameter >= b.diameter ? a : b;
    const smaller = a.diameter >= b.diameter ? b : a;

    const ratio = larger.diameter / smaller.diameter;

    const result = document.getElementById('comparisonResult');

    if (ratio === 1) {

        result.textContent =
            'Ambos objetos tienen el mismo diámetro.';

    } else {

        const formattedRatio = ratio >= 1e12
            ? ratio.toExponential(2)
            : ratio.toLocaleString('es-CR', {
                maximumFractionDigits: 2
            });

        result.textContent =
            `El diámetro de ${larger.name} es ${formattedRatio} veces el de ${smaller.name}.`;

    }

}

objectA.addEventListener('change', updateComparison);
objectB.addEventListener('change', updateComparison);

window.addEventListener('resize', updateComparison);

updateComparison();

// =========================================
// GALERÍA ASTRONÓMICA
// =========================================

const galleryImages = [

    {
        name: 'Acantilados cósmicos',
        type: 'Telescopio espacial James Webb',
        image: 'galeria-carina.jpg',
        description: 'Una región de formación estelar en NGC 3324, ubicada en la nebulosa de Carina.',
        credit: 'NASA, ESA, CSA y STScI.',
        details: {
            'Observatorio': 'James Webb',
            'Publicación': '2022'
        }
    },

    {
        name: 'Campo profundo de Webb',
        type: 'Telescopio espacial James Webb',
        image: 'galeria-deepfield.jpg',
        description: 'El cúmulo de galaxias SMACS 0723 y numerosas galaxias distantes observadas mediante el telescopio James Webb.',
        credit: 'NASA, ESA, CSA y STScI.',
        details: {
            'Observatorio': 'James Webb',
            'Publicación': '2022'
        }
    },

    {
        name: 'Nebulosa del Anillo del Sur',
        type: 'Telescopio espacial James Webb',
        image: 'galeria-anillo.jpg',
        description: 'Una nebulosa planetaria formada por material expulsado por una estrella en una etapa avanzada de su evolución.',
        credit: 'NASA, ESA, CSA y STScI.',
        details: {
            'Designación': 'NGC 3132',
            'Publicación': '2022'
        }
    },

    {
        name: 'Quinteto de Stephan',
        type: 'Telescopio espacial James Webb',
        image: 'galeria-quinteto.jpg',
        description: 'Una agrupación aparente de cinco galaxias, cuatro de las cuales forman un grupo físicamente relacionado.',
        credit: 'NASA, ESA, CSA y STScI.',
        details: {
            'Observatorio': 'James Webb',
            'Publicación': '2022'
        }
    },

    {
        name: 'Pilares de la Creación',
        type: 'Telescopio espacial James Webb',
        image: 'galeria-pilares.jpg',
        description: 'Una observación infrarroja de las estructuras de gas y polvo de la nebulosa del Águila.',
        credit: 'NASA, ESA, CSA y STScI.',
        details: {
            'Nebulosa': 'M16',
            'Publicación': '2022'
        }
    }

];

const galleryGrid = document.getElementById('galleryGrid');

galleryImages.forEach(object => {

    const item = document.createElement('button');

    item.className = 'gallery-item';

    item.innerHTML = `
        <img src="img/${object.image}"
             alt="${object.name}"
             loading="lazy">

        <div class="gallery-caption">
            <h3>${object.name}</h3>
            <span>${object.type}</span>
        </div>
    `;

    item.addEventListener('click', () => {
        openCosmicModal(object);
    });

    galleryGrid.appendChild(item);

});

if (window.lucide) {
    lucide.createIcons();
}
