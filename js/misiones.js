
// ========================================
// DEEPSPACE - MISIONES ESPACIALES
// ========================================

(() => {

const $ = id => document.getElementById(id);

const format = value => value.toLocaleString('es-CR', {
    maximumFractionDigits: 2
});

function refreshIcons() {
    if (window.lucide) lucide.createIcons();
}

function normalize(text) {
    return text.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

// ========================================
// BASE DE DATOS
// ========================================

const missions = [

    {
        name: 'Sputnik 1',
        year: 1957,
        agency: 'Unión Soviética',
        type: 'robotica',
        category: 'Satélite artificial',
        image: 'sputnik.jpg',
        destination: 'Órbita terrestre',
        date: '4 de octubre de 1957',
        description: 'El primer satélite artificial de la historia. Su lanzamiento marcó el comienzo de la era espacial.',
        achievement: 'Primer satélite artificial en órbita.'
    },

    {
        name: 'Vostok 1',
        year: 1961,
        agency: 'Unión Soviética',
        type: 'tripulada',
        category: 'Misión tripulada',
        image: 'vostok.jpg',
        destination: 'Órbita terrestre',
        date: '12 de abril de 1961',
        description: 'Yuri Gagarin se convirtió en el primer ser humano en viajar al espacio y completar una órbita terrestre.',
        achievement: 'Primer ser humano en el espacio.'
    },

    {
        name: 'Apollo 11',
        year: 1969,
        agency: 'NASA',
        type: 'tripulada',
        category: 'Exploración lunar',
        image: 'apollo11.jpg',
        destination: 'Luna',
        date: '16 de julio de 1969',
        description: 'Neil Armstrong y Buzz Aldrin caminaron sobre la superficie lunar, mientras Michael Collins permanecía en órbita.',
        achievement: 'Primer alunizaje tripulado.'
    },

    {
        name: 'Voyager 1',
        year: 1977,
        agency: 'NASA',
        type: 'robotica',
        category: 'Sonda espacial',
        image: 'voyager.jpg',
        destination: 'Sistema solar exterior',
        date: '5 de septiembre de 1977',
        description: 'Exploró Júpiter y Saturno antes de continuar su viaje hacia el espacio interestelar.',
        achievement: 'Primera nave en cruzar la heliopausa.'
    },

    {
        name: 'STS-1 Columbia',
        year: 1981,
        agency: 'NASA',
        type: 'tripulada',
        category: 'Transbordador espacial',
        image: 'columbia.jpg',
        destination: 'Órbita terrestre',
        date: '12 de abril de 1981',
        description: 'Primer vuelo orbital del programa de transbordadores espaciales de Estados Unidos.',
        achievement: 'Inicio del programa Space Shuttle.'
    },

    {
        name: 'Telescopio Hubble',
        year: 1990,
        agency: 'NASA / ESA',
        type: 'observatorio',
        category: 'Telescopio espacial',
        image: 'hubble.jpg',
        destination: 'Órbita terrestre',
        date: '24 de abril de 1990',
        description: 'Un observatorio que ha permitido estudiar galaxias, nebulosas, estrellas y la expansión del universo.',
        achievement: 'Observaciones astronómicas de gran precisión.'
    },

    {
        name: 'Estación Espacial Internacional',
        year: 1998,
        agency: 'Cooperación internacional',
        type: 'estacion',
        category: 'Laboratorio orbital',
        image: 'iss.jpg',
        destination: 'Órbita terrestre baja',
        date: '20 de noviembre de 1998',
        description: 'Laboratorio construido mediante cooperación internacional. Ha mantenido presencia humana continua desde noviembre del año 2000.',
        achievement: 'Investigación científica internacional en órbita.'
    },

    {
        name: 'Spirit y Opportunity',
        year: 2003,
        agency: 'NASA',
        type: 'robotica',
        category: 'Exploración marciana',
        image: 'opportunity.jpg',
        destination: 'Marte',
        date: 'Junio y julio de 2003',
        description: 'Dos vehículos robóticos diseñados para estudiar las rocas y buscar evidencias de agua en el pasado de Marte.',
        achievement: 'Evidencias geológicas de antiguos ambientes acuosos.'
    },

    {
        name: 'Curiosity',
        year: 2011,
        agency: 'NASA',
        type: 'robotica',
        category: 'Rover marciano',
        image: 'curiosity.jpg',
        destination: 'Marte',
        date: '26 de noviembre de 2011',
        description: 'Laboratorio móvil que estudia la geología, el clima y las condiciones de habitabilidad del planeta rojo.',
        achievement: 'Identificación de antiguos ambientes habitables.'
    },

    {
        name: 'New Horizons',
        year: 2006,
        agency: 'NASA',
        type: 'robotica',
        category: 'Sonda espacial',
        image: 'new-horizons.jpg',
        destination: 'Plutón y cinturón de Kuiper',
        date: '19 de enero de 2006',
        description: 'Realizó el primer reconocimiento cercano de Plutón en julio de 2015.',
        achievement: 'Primer sobrevuelo cercano de Plutón.'
    },

    {
        name: 'Crew Dragon Demo-2',
        year: 2020,
        agency: 'NASA / SpaceX',
        type: 'tripulada',
        category: 'Transporte orbital',
        image: 'crew-dragon.jpg',
        destination: 'Estación Espacial Internacional',
        date: '30 de mayo de 2020',
        description: 'Transportó a Robert Behnken y Douglas Hurley a la Estación Espacial Internacional.',
        achievement: 'Primer vuelo tripulado de Crew Dragon.'
    },

    {
        name: 'Perseverance',
        year: 2020,
        agency: 'NASA',
        type: 'robotica',
        category: 'Rover marciano',
        image: 'perseverance.jpg',
        destination: 'Marte',
        date: '30 de julio de 2020',
        description: 'Explora el cráter Jezero, busca evidencias de antigua vida microbiana y recolecta muestras de roca.',
        achievement: 'Recolección de muestras marcianas.'
    },

    {
        name: 'James Webb',
        year: 2021,
        agency: 'NASA / ESA / CSA',
        type: 'observatorio',
        category: 'Telescopio infrarrojo',
        image: 'james-webb.jpg',
        destination: 'Región del punto L2 Sol-Tierra',
        date: '25 de diciembre de 2021',
        description: 'Observatorio infrarrojo diseñado para estudiar las primeras galaxias, la formación estelar y las atmósferas de exoplanetas.',
        achievement: 'Observación infrarroja del universo profundo.'
    },

    {
        name: 'Artemis I',
        year: 2022,
        agency: 'NASA',
        type: 'robotica',
        category: 'Exploración lunar',
        image: 'artemis.jpg',
        destination: 'Luna',
        date: '16 de noviembre de 2022',
        description: 'Misión de prueba sin tripulación del cohete SLS y la nave Orion alrededor de la Luna.',
        achievement: 'Prueba integrada del sistema Artemis.'
    }

];

missions.sort((a, b) => a.year - b.year);

// ========================================
// LÍNEA DEL TIEMPO
// ========================================

let historyIndex = 0;

missions.forEach((mission, index) => {

    const button = document.createElement('button');

    button.className = 'history-year';
    button.textContent = mission.year;
    button.title = mission.name;

    button.addEventListener('click', () => {
        selectHistory(index);
    });

    $('historyYears').appendChild(button);

});

function selectHistory(index) {

    historyIndex = index;

    const mission = missions[index];

    $('historyImage').src = `img/${mission.image}`;
    $('historyImage').alt = mission.name;

    $('historyAgency').textContent = mission.agency;
    $('historyYear').textContent = mission.year;
    $('historyTitle').textContent = mission.name;
    $('historyDescription').textContent = mission.description;
    $('historyAchievement').textContent = mission.achievement;

    const buttons = document.querySelectorAll('.history-year');

    buttons.forEach((button, i) => {

        button.classList.toggle('active', i === index);

        button.setAttribute('aria-pressed', i === index);

    });

    const container = $('historyYears');
    const button = buttons[index];

    container.scrollTo({
        left: button.offsetLeft - container.offsetLeft
            - container.clientWidth / 2 + button.clientWidth / 2,
        behavior: 'smooth'
    });

}

$('previousHistory').addEventListener('click', () => {

    selectHistory(
        (historyIndex - 1 + missions.length) % missions.length
    );

});

$('nextHistory').addEventListener('click', () => {

    selectHistory((historyIndex + 1) % missions.length);

});

selectHistory(0);

// ========================================
// CATÁLOGO
// ========================================

function renderMissions() {

    const search = normalize($('missionSearch').value);
    const filter = $('missionFilter').value;

    const results = missions.filter(mission => {

        const text = normalize(
            `${mission.name} ${mission.agency} ${mission.destination}`
        );

        return text.includes(search) &&
            (filter === 'todos' || mission.type === filter);

    });

    $('missionCount').textContent =
        `${results.length} de ${missions.length} misiones`;

    $('missionGrid').innerHTML = '';

    if (!results.length) {

        $('missionGrid').innerHTML = `
            <div class="empty-missions">
                No se encontraron misiones.
            </div>
        `;

        return;

    }

    results.forEach(mission => {

        const card = document.createElement('article');

        card.className = 'mission-card';

        card.innerHTML = `
            <div class="mission-card-image">
                <img src="img/${mission.image}"
                    alt="${mission.name}" loading="lazy">

                <span class="mission-card-year">
                    ${mission.year}
                </span>
            </div>

            <div class="mission-card-content">

                <span>${mission.category}</span>

                <h3>${mission.name}</h3>

                <p>${mission.description}</p>

                <button>
                    Consultar misión
                    <i data-lucide="arrow-right"></i>
                </button>

            </div>
        `;

        card.querySelector('button')
            .addEventListener('click', () => {

                openModal({
                    title: mission.name,
                    image: mission.image,
                    tag: mission.category,
                    description: mission.description,
                    data: {
                        'Agencia': mission.agency,
                        'Lanzamiento': mission.date,
                        'Destino': mission.destination,
                        'Logro': mission.achievement
                    }
                });

            });

        $('missionGrid').appendChild(card);

    });

    refreshIcons();

}

$('missionSearch').addEventListener('input', renderMissions);
$('missionFilter').addEventListener('change', renderMissions);

renderMissions();

// ========================================
// MODAL GENERAL
// ========================================

function openModal(item) {

    $('modalMissionImage').src = `img/${item.image}`;
    $('modalMissionImage').alt = item.title;

    $('modalMissionTag').textContent = item.tag;
    $('modalMissionTitle').textContent = item.title;
    $('modalMissionDescription').textContent = item.description;

    $('modalMissionData').innerHTML =
        Object.entries(item.data).map(([key, value]) => `
            <div>
                <span>${key}</span>
                <strong>${value}</strong>
            </div>
        `).join('');

    $('missionModal').showModal();

}

$('closeMissionModal').addEventListener('click', () => {
    $('missionModal').close();
});

$('missionModal').addEventListener('click', event => {

    if (event.target === $('missionModal')) {
        $('missionModal').close();
    }

});

// ========================================
// COMPARADOR DE COHETES
// ========================================

const rockets = [

    {
        name: 'Saturn V',
        height: 110.6,
        mass: 2970,
        payload: 140,
        diameter: 10.1,
        firstFlight: 1967,
        color: '#edf4ff',
        design: 'saturn'
    },

    {
        name: 'Falcon 9',
        height: 70,
        mass: 549,
        payload: 22.8,
        diameter: 3.7,
        firstFlight: 2010,
        color: '#91b8ff',
        design: 'falcon'
    },

    {
        name: 'Falcon Heavy',
        height: 70,
        mass: 1421,
        payload: 63.8,
        diameter: 12.2,
        firstFlight: 2018,
        color: '#dce7ff',
        design: 'heavy'
    },

    {
        name: 'SLS Block 1',
        height: 98.1,
        mass: 2608,
        payload: 95,
        diameter: 8.4,
        firstFlight: 2022,
        color: '#ff9b54',
        design: 'sls'
    },

    {
        name: 'Ariane 5 ECA',
        height: 53,
        mass: 780,
        payload: 21,
        diameter: 5.4,
        firstFlight: 2002,
        color: '#dceaff',
        design: 'ariane'
    }

];

rockets.forEach((rocket, index) => {

    $('rocketA').add(new Option(rocket.name, index));
    $('rocketB').add(new Option(rocket.name, index));

});

$('rocketA').value = 0;
$('rocketB').value = 1;

function rocketSVG(design) {

    let boosters = '';
    let bodyColor = '#e5e9ef';
    let bodyWidth = 36;

    if (design === 'heavy') {

        boosters = `
            <rect x="22" y="75" width="25" height="235"
                rx="7" fill="#c8d0db"/>
            <rect x="73" y="75" width="25" height="235"
                rx="7" fill="#c8d0db"/>
        `;

    }

    if (design === 'sls' || design === 'ariane') {

        bodyColor = design === 'sls' ? '#db8648' : '#e5e9ef';

        boosters = `
            <path d="M22 100 L32 80 L42 100 V310 H22 Z"
                fill="#e5e9ef"/>
            <path d="M78 100 L88 80 L98 100 V310 H78 Z"
                fill="#e5e9ef"/>
        `;

    }

    if (design === 'falcon') bodyWidth = 22;

    const x = 60 - bodyWidth / 2;

    return `
        <svg viewBox="0 0 120 340"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMax meet">

            ${boosters}

            <path d="M${x} 55 L60 0 L${x + bodyWidth} 55 Z"
                fill="#edf4ff"/>

            <rect x="${x}" y="55"
                width="${bodyWidth}" height="255"
                fill="${bodyColor}"/>

            <rect x="${x}" y="95"
                width="${bodyWidth}" height="13"
                fill="#222936"/>

            <rect x="${x}" y="190"
                width="${bodyWidth}" height="14"
                fill="#222936"/>

            <rect x="${x}" y="290"
                width="${bodyWidth}" height="20"
                fill="#5b6370"/>

            <path d="M${x + 5} 310
                L${x} 328
                H${x + bodyWidth}
                L${x + bodyWidth - 5} 310 Z"
                fill="#414957"/>

            <rect x="${x + 4}" y="60"
                width="4" height="225"
                fill="#ffffff" opacity=".35"/>

        </svg>
    `;

}

function updateRocketComparison() {

    const a = rockets[Number($('rocketA').value)];
    const b = rockets[Number($('rocketB').value)];

    const display = document.querySelector('.rocket-display');
    const maxHeight = display.clientHeight;

    function updateRocket(rocket, suffix) {

        $('rocketVisual' + suffix).innerHTML =
            rocketSVG(rocket.design);

        $('rocketVisual' + suffix).style.height =
            `${maxHeight * rocket.height / 120}px`;

        $('rocketHeight' + suffix).textContent =
            `${format(rocket.height)} m`;

        $('rocketName' + suffix).textContent = rocket.name;

    }

    updateRocket(a, 'A');
    updateRocket(b, 'B');

    const metrics = [

        { name: 'Altura', key: 'height', unit: 'm' },
        { name: 'Masa de lanzamiento', key: 'mass', unit: 't' },
        { name: 'Carga aproximada a órbita baja', key: 'payload', unit: 't' },
        { name: 'Diámetro o ancho máximo indicado', key: 'diameter', unit: 'm' }

    ];

    $('rocketMetrics').innerHTML = metrics.map(metric => {

        const valueA = a[metric.key];
        const valueB = b[metric.key];

        const max = Math.max(valueA, valueB);

        return `
            <div class="rocket-metric">

                <h4>${metric.name}</h4>

                <div class="rocket-metric-values">

                    <div>
                        <strong>${format(valueA)} ${metric.unit}</strong>

                        <div class="rocket-metric-track">
                            <div class="rocket-metric-fill"
                                style="width:${valueA / max * 100}%;
                                background:#91b8ff">
                            </div>
                        </div>
                    </div>

                    <div>
                        <strong>${format(valueB)} ${metric.unit}</strong>

                        <div class="rocket-metric-track">
                            <div class="rocket-metric-fill"
                                style="width:${valueB / max * 100}%;
                                background:#ff9b54">
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        `;

    }).join('');

    $('rocketMetrics').innerHTML += `
        <div class="rocket-metric">
            <h4>Primer vuelo de la configuración</h4>

            <div class="rocket-metric-values">
                <strong>${a.firstFlight}</strong>
                <strong>${b.firstFlight}</strong>
            </div>
        </div>
    `;

}

$('rocketA').addEventListener('change', updateRocketComparison);
$('rocketB').addEventListener('change', updateRocketComparison);

window.addEventListener('resize', updateRocketComparison);

updateRocketComparison();

// ========================================
// SIMULADOR DE LANZAMIENTO
// ========================================

const canvas = $('launchCanvas');
const ctx = canvas.getContext('2d');

const phases = [
    'Preparación',
    'Despegue',
    'Ascenso',
    'Separación',
    'Segunda etapa',
    'Inserción orbital'
];

phases.forEach((phase, index) => {

    const element = document.createElement('div');

    element.className = 'launch-phase';

    element.innerHTML = `
        <span>FASE 0${index + 1}</span>
        ${phase}
    `;

    $('launchPhases').appendChild(element);

});

let launchState = 'idle';
let launchStarted = 0;
let flightProgress = 0;
let lastPhase = -1;

const duration = 45000;
const countdownDuration = 5000;

const stars = Array.from({ length: 180 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() * 1.7 + .3,
    opacity: Math.random() * .8 + .2
}));

function resizeLaunch() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

new ResizeObserver(resizeLaunch).observe(canvas);

resizeLaunch();

function setPhase(index) {

    if (index === lastPhase) return;

    lastPhase = index;

    $('launchStage').textContent =
        phases[index].toUpperCase();

    document.querySelectorAll('.launch-phase')
        .forEach((element, i) => {

            element.classList.toggle('active', i === index);
            element.classList.toggle('complete', i < index);

        });

}

function interpolateTelemetry(progress) {

    const points = [
        { p: 0, altitude: 0, speed: 0, fuel: 100 },
        { p: .15, altitude: 12, speed: 1800, fuel: 78 },
        { p: .35, altitude: 75, speed: 7800, fuel: 45 },
        { p: .50, altitude: 120, speed: 10000, fuel: 35 },
        { p: .75, altitude: 190, speed: 22000, fuel: 12 },
        { p: 1, altitude: 400, speed: 27600, fuel: 0 }
    ];

    let a = points[0];
    let b = points[1];

    for (let i = 0; i < points.length - 1; i++) {

        if (progress >= points[i].p) {
            a = points[i];
            b = points[i + 1];
        }

    }

    const ratio = Math.min(
        1,
        (progress - a.p) / (b.p - a.p)
    );

    return {

        altitude: a.altitude + (b.altitude - a.altitude) * ratio,

        speed: a.speed + (b.speed - a.speed) * ratio,

        fuel: a.fuel + (b.fuel - a.fuel) * ratio

    };

}

function updateTelemetry(progress) {

    const data = interpolateTelemetry(progress);

    const seconds = Math.floor(progress * 540);

    const minutes = String(
        Math.floor(seconds / 60)
    ).padStart(2, '0');

    const remainder = String(
        seconds % 60
    ).padStart(2, '0');

    $('launchTime').textContent = `T+${minutes}:${remainder}`;

    $('launchAltitude').textContent =
        `${format(data.altitude)} km`;

    $('launchVelocity').textContent =
        `${format(Math.round(data.speed))} km/h`;

    $('launchFuel').textContent =
        `${Math.round(data.fuel)}%`;

    $('fuelBar').style.width = `${data.fuel}%`;

}

function drawRocket(x, y, scale, flame, angle, separated) {

    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    if (flame) {

        const length = 55 + Math.random() * 45;

        const gradient = ctx.createLinearGradient(
            0, 70, 0, 70 + length
        );

        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(.2, '#ffe8a0');
        gradient.addColorStop(.5, '#ff8b32');
        gradient.addColorStop(1, '#ff4c0000');

        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.moveTo(-12, 65);
        ctx.quadraticCurveTo(-20, 100, 0, 70 + length);
        ctx.quadraticCurveTo(20, 100, 12, 65);
        ctx.closePath();
        ctx.fill();

    }

    const bodyGradient = ctx.createLinearGradient(-18, 0, 18, 0);

    bodyGradient.addColorStop(0, '#8994a7');
    bodyGradient.addColorStop(.4, '#ffffff');
    bodyGradient.addColorStop(1, '#aeb7c4');

    ctx.fillStyle = bodyGradient;

    ctx.beginPath();
    ctx.moveTo(-17, -65);
    ctx.quadraticCurveTo(-10, -95, 0, -110);
    ctx.quadraticCurveTo(10, -95, 17, -65);
    ctx.closePath();
    ctx.fill();

    ctx.fillRect(-17, -65, 34, 130);

    ctx.fillStyle = '#222b39';
    ctx.fillRect(-17, -25, 34, 10);
    ctx.fillRect(-17, 45, 34, 12);

    ctx.fillStyle = '#73849c';
    ctx.fillRect(-12, 65, 24, 8);

    if (!separated) {

        ctx.fillStyle = '#c8d0db';

        ctx.fillRect(-29, -15, 12, 85);
        ctx.fillRect(17, -15, 12, 85);

        ctx.beginPath();
        ctx.moveTo(-29, -15);
        ctx.lineTo(-23, -35);
        ctx.lineTo(-17, -15);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(17, -15);
        ctx.lineTo(23, -35);
        ctx.lineTo(29, -15);
        ctx.fill();

    }

    ctx.restore();

}

function drawScene(progress, timestamp) {

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    if (!w || !h) return;

    ctx.clearRect(0, 0, w, h);

    const sky = ctx.createLinearGradient(0, 0, 0, h);

    if (progress < .25) {

        const darkness = progress / .25;

        sky.addColorStop(0, `rgb(${Math.round(12 - darkness * 9)},
            ${Math.round(35 - darkness * 28)},
            ${Math.round(75 - darkness * 60)})`);

        sky.addColorStop(1, '#526b91');

    } else {

        sky.addColorStop(0, '#01030a');
        sky.addColorStop(1, '#091326');

    }

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Campo estelar

    stars.forEach(star => {

        ctx.globalAlpha =
            star.opacity * Math.min(1, .15 + progress * 3);

        ctx.fillStyle = '#ffffff';

        ctx.beginPath();

        ctx.arc(
            star.x * w,
            star.y * h,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.globalAlpha = 1;

    // Superficie terrestre

    if (progress < .2) {

        const groundY = h * .85 + progress * h * 2;

        ctx.fillStyle = '#202d39';
        ctx.fillRect(0, groundY, w, h);

        ctx.fillStyle = '#55616d';
        ctx.fillRect(w / 2 - 90, groundY - 8, 180, 8);

        ctx.fillStyle = '#5c6875';
        ctx.fillRect(w / 2 - 65, groundY - 170, 12, 170);

        for (let i = 0; i < 7; i++) {

            ctx.fillRect(
                w / 2 - 65,
                groundY - i * 25,
                40,
                4
            );

        }

    } else {

        // Curvatura terrestre ilustrativa

        const earthRadius = w * 1.3;

        const earthY = h + earthRadius -
            h * (.55 - progress * .3);

        const atmosphere = ctx.createRadialGradient(
            w / 2, earthY, earthRadius - 20,
            w / 2, earthY, earthRadius + 30
        );

        atmosphere.addColorStop(0, '#175b91');
        atmosphere.addColorStop(.55, '#247bc8');
        atmosphere.addColorStop(.75, '#75caff');
        atmosphere.addColorStop(1, '#75caff00');

        ctx.fillStyle = atmosphere;

        ctx.beginPath();
        ctx.arc(w / 2, earthY, earthRadius + 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#17446d';

        ctx.beginPath();
        ctx.arc(w / 2, earthY, earthRadius, 0, Math.PI * 2);
        ctx.fill();

    }

    const flying = launchState === 'flying';

    const scale = Math.min(w / 500, h / 500, 1.25);

    let rocketX = w / 2;
    let rocketY = h * .85 - 73 * scale;
    let angle = 0;

    if (progress > 0) {

        rocketY = h * (.70 - Math.min(progress * 1.5, .30));

        rocketX += Math.max(0, progress - .45) * w * .3;

        angle = Math.max(0, progress - .25) * 1.8;

    }

    drawRocket(
        rocketX,
        rocketY,
        scale,
        flying,
        angle,
        progress > .42
    );

    // Separación ilustrativa de etapas

    if (progress > .42 && progress < .60) {

        const separation = (progress - .42) / .18;

        ctx.save();

        ctx.translate(
            rocketX - separation * 90,
            rocketY + 90 + separation * 170
        );

        ctx.rotate(separation * .9);

        ctx.fillStyle = '#b4beca';
        ctx.fillRect(-12, -30, 24, 60);

        ctx.restore();

    }

    // Retícula de telemetría

    ctx.strokeStyle = '#91b8ff40';
    ctx.lineWidth = 1;

    const corners = [
        [15, 15, 1, 1],
        [w - 15, 15, -1, 1],
        [15, h - 15, 1, -1],
        [w - 15, h - 15, -1, -1]
    ];

    corners.forEach(([x, y, sx, sy]) => {

        ctx.beginPath();
        ctx.moveTo(x + sx * 20, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + sy * 20);
        ctx.stroke();

    });

}

function resetLaunch() {

    launchState = 'idle';
    flightProgress = 0;

    $('launchStatus').textContent = 'EN ESPERA';
    $('launchCountdown').textContent = '';

    $('startLaunch').disabled = false;

    $('startLaunch').innerHTML = `
        <i data-lucide="rocket"></i>
        Iniciar lanzamiento
    `;

    setPhase(0);
    updateTelemetry(0);

    refreshIcons();

}

$('startLaunch').addEventListener('click', () => {

    if (launchState !== 'idle') return;

    launchState = 'countdown';
    launchStarted = performance.now();

    $('launchStatus').textContent = 'CUENTA REGRESIVA';
    $('startLaunch').disabled = true;

});

$('resetLaunch').addEventListener('click', resetLaunch);

function animateLaunch(timestamp) {

    if (launchState === 'countdown') {

        const elapsed = timestamp - launchStarted;

        const remaining = Math.ceil(
            (countdownDuration - elapsed) / 1000
        );

        $('launchCountdown').textContent =
            remaining > 0 ? remaining : '';

        if (elapsed >= countdownDuration) {

            launchState = 'flying';
            launchStarted = timestamp;

            $('launchStatus').textContent = 'EN VUELO';

            setPhase(1);

        }

    }

    if (launchState === 'flying') {

        flightProgress = Math.min(
            1,
            (timestamp - launchStarted) / duration
        );

        updateTelemetry(flightProgress);

        if (flightProgress < .15) {
            setPhase(1);
        } else if (flightProgress < .42) {
            setPhase(2);
        } else if (flightProgress < .55) {
            setPhase(3);
        } else if (flightProgress < .90) {
            setPhase(4);
        } else {
            setPhase(5);
        }

        if (flightProgress >= 1) {

            launchState = 'complete';

            $('launchStatus').textContent = 'ÓRBITA ALCANZADA';

            $('launchCountdown').textContent = '';

            document.querySelectorAll('.launch-phase')
                .forEach(element => {

                    element.classList.remove('active');
                    element.classList.add('complete');

                });

        }

    }

    drawScene(flightProgress, timestamp);

    requestAnimationFrame(animateLaunch);

}

resetLaunch();

requestAnimationFrame(animateLaunch);

// ========================================
// ASTRONAUTAS
// ========================================

const astronauts = [

    {
        name: 'Yuri Gagarin',
        country: 'Unión Soviética',
        image: 'gagarin.jpg',
        description: 'Primer ser humano en viajar al espacio, el 12 de abril de 1961.'
    },

    {
        name: 'Valentina Tereshkova',
        country: 'Unión Soviética',
        image: 'tereshkova.jpg',
        description: 'Primera mujer en viajar al espacio, a bordo de Vostok 6 en 1963.'
    },

    {
        name: 'Neil Armstrong',
        country: 'Estados Unidos',
        image: 'armstrong.jpg',
        description: 'Primer ser humano en caminar sobre la Luna durante Apollo 11.'
    },

    {
        name: 'Buzz Aldrin',
        country: 'Estados Unidos',
        image: 'aldrin.jpg',
        description: 'Segundo ser humano en caminar sobre la superficie lunar.'
    },

    {
        name: 'Sally Ride',
        country: 'Estados Unidos',
        image: 'sally-ride.jpg',
        description: 'Primera mujer estadounidense en viajar al espacio, en 1983.'
    },

    {
        name: 'Mae Jemison',
        country: 'Estados Unidos',
        image: 'mae-jemison.jpg',
        description: 'Primera mujer afroamericana en viajar al espacio, en 1992.'
    },

    {
        name: 'Franklin Chang Díaz',
        country: 'Costa Rica / Estados Unidos',
        image: 'franklin-chang.jpg',
        description: 'Astronauta nacido en Costa Rica que participó en siete misiones del transbordador espacial.'
    },

    {
        name: 'Chris Hadfield',
        country: 'Canadá',
        image: 'hadfield.jpg',
        description: 'Astronauta canadiense y comandante de la Estación Espacial Internacional durante la Expedición 35.'
    }

];

$('astronautGrid').innerHTML = astronauts.map(person => `

    <article class="astronaut-card">

        <img src="img/${person.image}"
            alt="${person.name}" loading="lazy">

        <div class="astronaut-content">

            <span>${person.country}</span>

            <h3>${person.name}</h3>

            <p>${person.description}</p>

        </div>

    </article>

`).join('');

// ========================================
// EXPLORACIÓN MARCIANA
// ========================================

const marsVehicles = [

    {
        name: 'Sojourner',
        year: '1997',
        image: 'sojourner.jpg',
        mass: '10,6 kg',
        location: 'Ares Vallis',
        type: 'Rover',
        description: 'Primer rover que operó sobre Marte. Formó parte de la misión Mars Pathfinder.'
    },

    {
        name: 'Spirit',
        year: '2004',
        image: 'spirit.jpg',
        mass: '185 kg',
        location: 'Cráter Gusev',
        type: 'Rover',
        description: 'Estudió la composición de las rocas y encontró evidencias de actividad hidrotermal antigua.'
    },

    {
        name: 'Opportunity',
        year: '2004',
        image: 'opportunity.jpg',
        mass: '185 kg',
        location: 'Meridiani Planum',
        type: 'Rover',
        description: 'Exploró Marte durante más de catorce años y encontró importantes evidencias de antiguos ambientes acuosos.'
    },

    {
        name: 'Curiosity',
        year: '2012',
        image: 'curiosity.jpg',
        mass: '899 kg',
        location: 'Cráter Gale',
        type: 'Laboratorio móvil',
        description: 'Estudia la geología marciana y las condiciones que pudieron permitir ambientes habitables en el pasado.'
    },

    {
        name: 'Perseverance',
        year: '2021',
        image: 'perseverance.jpg',
        mass: '1.025 kg',
        location: 'Cráter Jezero',
        type: 'Rover científico',
        description: 'Busca señales de antigua vida microbiana y recolecta muestras de roca y suelo marciano.'
    },

    {
        name: 'Ingenuity',
        year: '2021',
        image: 'ingenuity.jpg',
        mass: '1,8 kg',
        location: 'Cráter Jezero',
        type: 'Helicóptero',
        description: 'Primera aeronave en realizar un vuelo motorizado y controlado en otro planeta. Completó 72 vuelos.'
    }

];

marsVehicles.forEach((vehicle, index) => {

    const button = document.createElement('button');

    button.className = 'mars-button';
    button.textContent = vehicle.name;

    button.addEventListener('click', () => selectMars(index));

    $('marsNavigation').appendChild(button);

});

function selectMars(index) {

    const vehicle = marsVehicles[index];

    $('marsImage').src = `img/${vehicle.image}`;
    $('marsImage').alt = vehicle.name;

    $('marsYear').textContent = `LLEGADA A MARTE / ${vehicle.year}`;

    $('marsName').textContent = vehicle.name;
    $('marsDescription').textContent = vehicle.description;

    $('marsData').innerHTML = `
        <div>
            <span>Masa</span>
            <strong>${vehicle.mass}</strong>
        </div>

        <div>
            <span>Lugar de exploración</span>
            <strong>${vehicle.location}</strong>
        </div>

        <div>
            <span>Tipo de vehículo</span>
            <strong>${vehicle.type}</strong>
        </div>
    `;

    document.querySelectorAll('.mars-button')
        .forEach((button, i) => {

            button.classList.toggle('active', i === index);

        });

}

selectMars(4);

// ========================================
// ESTACIÓN ESPACIAL INTERNACIONAL
// ========================================

const issSystems = [

    {
        name: 'Paneles solares',
        description: 'Capturan energía solar y la convierten en electricidad para alimentar los sistemas, equipos científicos y módulos habitables de la estación.'
    },

    {
        name: 'Módulos habitables',
        description: 'Espacios presurizados donde los astronautas trabajan, descansan, comen y realizan experimentos científicos.'
    },

    {
        name: 'Canadarm2',
        description: 'Brazo robótico utilizado para manipular equipos, apoyar actividades extravehiculares y colaborar con operaciones de mantenimiento.'
    },

    {
        name: 'Cúpula',
        description: 'Observatorio con siete ventanas que permite contemplar la Tierra y supervisar operaciones robóticas.'
    },

    {
        name: 'Soporte vital',
        description: 'Sistemas que controlan la atmósfera interior, producen oxígeno, eliminan dióxido de carbono y recuperan parte del agua utilizada.'
    },

    {
        name: 'Radiadores',
        description: 'Expulsan al espacio el calor producido por los equipos y mantienen temperaturas adecuadas dentro de la estación.'
    },

    {
        name: 'Acoplamiento',
        description: 'Puertos y mecanismos que permiten la conexión de vehículos de transporte de tripulación y suministros.'
    },

    {
        name: 'Laboratorios',
        description: 'Instalaciones científicas como Destiny, Columbus y Kibo, utilizadas para estudiar fenómenos en condiciones de microgravedad.'
    }

];

issSystems.forEach((system, index) => {

    const button = document.createElement('button');

    button.className = 'iss-button';
    button.textContent = system.name;

    button.addEventListener('click', () => selectISS(index));

    $('issButtons').appendChild(button);

});

function selectISS(index) {

    $('issTitle').textContent = issSystems[index].name;

    $('issDescription').textContent =
        issSystems[index].description;

    document.querySelectorAll('.iss-button')
        .forEach((button, i) => {

            button.classList.toggle('active', i === index);

        });

}

selectISS(0);

// ========================================
// GALERÍA HISTÓRICA
// ========================================

const gallery = [

    {
        title: 'Earthrise',
        image: 'galeria-earthrise.jpg',
        year: '1968',
        mission: 'Apollo 8',
        credit: 'NASA / William Anders',
        description: 'La Tierra observada desde las proximidades de la Luna durante la misión Apollo 8.'
    },

    {
        title: 'Sobre la superficie lunar',
        image: 'galeria-luna.jpg',
        year: '1969',
        mission: 'Apollo 11',
        credit: 'NASA',
        description: 'Una de las fotografías históricas de la primera misión tripulada que aterrizó en la Luna.'
    },

    {
        title: 'Pale Blue Dot',
        image: 'galeria-pale-blue.jpg',
        year: '1990',
        mission: 'Voyager 1',
        credit: 'NASA / JPL-Caltech',
        description: 'La Tierra fotografiada desde aproximadamente seis mil millones de kilómetros, visible como un diminuto punto de luz.'
    },

    {
        title: 'La Tierra desde órbita',
        image: 'galeria-tierra-iss.jpg',
        year: 'Archivo histórico',
        mission: 'Estación Espacial Internacional',
        credit: 'NASA',
        description: 'Vista de nuestro planeta desde la Estación Espacial Internacional.'
    },

    {
        title: 'Exploración de Marte',
        image: 'galeria-marte.jpg',
        year: 'Archivo histórico',
        mission: 'Perseverance',
        credit: 'NASA / JPL-Caltech',
        description: 'La superficie marciana registrada por las cámaras de la misión Mars 2020.'
    },

    {
        title: 'Regreso hacia la Luna',
        image: 'galeria-artemis.jpg',
        year: '2022',
        mission: 'Artemis I',
        credit: 'NASA',
        description: 'Fotografía de la misión de prueba de Orion durante el programa Artemis.'
    }

];

gallery.forEach(item => {

    const button = document.createElement('button');

    button.className = 'gallery-mission-card';

    button.innerHTML = `
        <img src="img/${item.image}"
            alt="${item.title}" loading="lazy">

        <div class="gallery-mission-overlay">

            <span>${item.mission} / ${item.year}</span>

            <h3>${item.title}</h3>

        </div>
    `;

    button.addEventListener('click', () => {

        openModal({
            title: item.title,
            image: item.image,
            tag: 'ARCHIVO FOTOGRÁFICO',
            description: item.description,
            data: {
                'Misión': item.mission,
                'Fecha': item.year,
                'Créditos': item.credit
            }
        });

    });

    $('missionGallery').appendChild(button);

});

refreshIcons();

})();
