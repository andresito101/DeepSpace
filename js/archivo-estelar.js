
// ========================================
// DEEPSPACE - ARCHIVO ESTELAR
// ========================================

(() => {

const $ = id => document.getElementById(id);

const format = value => value.toLocaleString('es-CR', {
    maximumFractionDigits: 4
});

function refreshIcons() {
    if (window.lucide) {
        lucide.createIcons();
    }
}

// ========================================
// CLASIFICACIÓN ESPECTRAL
// ========================================

const spectralClasses = [

    {
        type: 'O',
        name: 'Estrellas de tipo O',
        color: '#9bb0ff',
        colorName: 'Azul',
        temperature: 'Más de 30.000 K',
        example: 'Zeta Puppis',
        frequency: 'Extremadamente rara',
        description: 'Son estrellas muy calientes y luminosas. Las de secuencia principal suelen tener masas elevadas y vidas relativamente cortas.'
    },

    {
        type: 'B',
        name: 'Estrellas de tipo B',
        color: '#aabfff',
        colorName: 'Azul blanquecino',
        temperature: '10.000 - 30.000 K',
        example: 'Rigel',
        frequency: 'Poco común',
        description: 'Presentan temperaturas elevadas y una intensa emisión de radiación. Muchas son considerablemente más luminosas que el Sol.'
    },

    {
        type: 'A',
        name: 'Estrellas de tipo A',
        color: '#cad7ff',
        colorName: 'Blanco',
        temperature: '7.500 - 10.000 K',
        example: 'Sirio A',
        frequency: 'Poco común',
        description: 'Sus espectros muestran líneas de absorción de hidrógeno muy marcadas. Sirio y Vega son ejemplos conocidos.'
    },

    {
        type: 'F',
        name: 'Estrellas de tipo F',
        color: '#f8f7ff',
        colorName: 'Blanco amarillento',
        temperature: '6.000 - 7.500 K',
        example: 'Proción A',
        frequency: 'Moderada',
        description: 'Son estrellas con temperaturas intermedias entre las clases A y G. Generalmente presentan un color blanco ligeramente cálido.'
    },

    {
        type: 'G',
        name: 'Estrellas de tipo G',
        color: '#fff4d6',
        colorName: 'Blanco amarillento',
        temperature: '5.200 - 6.000 K',
        example: 'Sol',
        frequency: 'Moderada',
        description: 'Nuestro Sol pertenece a esta clase espectral. Las estrellas G de secuencia principal pueden permanecer estables durante miles de millones de años.'
    },

    {
        type: 'K',
        name: 'Estrellas de tipo K',
        color: '#ffc27a',
        colorName: 'Anaranjado',
        temperature: '3.700 - 5.200 K',
        example: 'Arturo',
        frequency: 'Común',
        description: 'Son más frías que el Sol. Las enanas de tipo K pueden tener vidas muy prolongadas, mientras que otras estrellas K son gigantes evolucionadas.'
    },

    {
        type: 'M',
        name: 'Estrellas de tipo M',
        color: '#ff7852',
        colorName: 'Rojizo',
        temperature: '2.400 - 3.700 K',
        example: 'Próxima Centauri',
        frequency: 'Muy común',
        description: 'Incluyen las abundantes enanas rojas y también algunas gigantes y supergigantes rojas. Son las estrellas más frías de estas siete clases.'
    }

];

function paintStar(element, color) {

    element.style.background = `
        radial-gradient(
            circle at 35% 30%,
            #ffffff 0%,
            ${color} 32%,
            ${color} 65%,
            #231522 100%
        )
    `;

    element.style.boxShadow = `
        0 0 25px ${color}80,
        0 0 65px ${color}35,
        inset -12px -8px 25px #0003
    `;

}

spectralClasses.forEach((star, index) => {

    const button = document.createElement('button');

    button.className = 'spectral-button';

    button.style.setProperty('--star-color', star.color);

    button.innerHTML = `
        <strong>${star.type}</strong>
        <span>${star.colorName}</span>
    `;

    button.addEventListener('click', () => selectSpectral(index));

    $('spectralButtons').appendChild(button);

});

function selectSpectral(index) {

    const star = spectralClasses[index];

    document.querySelectorAll('.spectral-button')
        .forEach((button, i) => {

            button.classList.toggle('active', i === index);
            button.setAttribute('aria-pressed', i === index);

        });

    paintStar($('spectralStar'), star.color);

    $('spectralVisualLabel').textContent = `CLASE ${star.type}`;
    $('spectralName').textContent = star.name;
    $('spectralDescription').textContent = star.description;
    $('spectralTemperature').textContent = star.temperature;
    $('spectralColor').textContent = star.colorName;
    $('spectralExample').textContent = star.example;
    $('spectralFrequency').textContent = star.frequency;

}

selectSpectral(4);

// ========================================
// BASE DE DATOS ESTELAR
// Valores aproximados en unidades solares
// ========================================

const stellarDatabase = [

    {
        name: 'Sol',
        type: 'G2 V',
        group: 'principal',
        classification: 'Secuencia principal',
        temperature: 5772,
        mass: 1,
        radius: 1,
        luminosity: 1,
        distance: '8,3 minutos luz',
        color: '#fff4d6',
        description: 'La estrella central de nuestro sistema solar y la principal fuente de energía para la Tierra.'
    },

    {
        name: 'Sirio A',
        type: 'A1 V',
        group: 'principal',
        classification: 'Secuencia principal',
        temperature: 9940,
        mass: 2.06,
        radius: 1.71,
        luminosity: 25.4,
        distance: '8,6 años luz',
        color: '#cad7ff',
        description: 'La estrella más brillante del cielo nocturno terrestre. Forma un sistema binario junto a Sirio B.'
    },

    {
        name: 'Vega',
        type: 'A0 V',
        group: 'principal',
        classification: 'Secuencia principal',
        temperature: 9600,
        mass: 2.1,
        radius: 2.36,
        luminosity: 40,
        distance: '25 años luz',
        color: '#d6e2ff',
        description: 'Una estrella brillante de la constelación de Lira, conocida por su rápida rotación.'
    },

    {
        name: 'Próxima Centauri',
        type: 'M5.5 V',
        group: 'principal',
        classification: 'Enana roja',
        temperature: 3042,
        mass: 0.122,
        radius: 0.154,
        luminosity: 0.0017,
        distance: '4,24 años luz',
        color: '#ff7852',
        description: 'La estrella conocida más cercana al Sol. Pertenece al sistema de Alfa Centauri.'
    },

    {
        name: 'Alfa Centauri A',
        type: 'G2 V',
        group: 'principal',
        classification: 'Secuencia principal',
        temperature: 5790,
        mass: 1.1,
        radius: 1.22,
        luminosity: 1.52,
        distance: '4,37 años luz',
        color: '#fff4d6',
        description: 'Una estrella similar al Sol que forma parte de nuestro sistema estelar vecino.'
    },

    {
        name: 'Alfa Centauri B',
        type: 'K1 V',
        group: 'principal',
        classification: 'Enana naranja',
        temperature: 5230,
        mass: 0.91,
        radius: 0.86,
        luminosity: 0.5,
        distance: '4,37 años luz',
        color: '#ffd29c',
        description: 'La segunda estrella principal del sistema Alfa Centauri, ligeramente más pequeña y fría que el Sol.'
    },

    {
        name: 'Betelgeuse',
        type: 'M1-M2 Ia-ab',
        group: 'supergigante',
        classification: 'Supergigante roja',
        temperature: 3500,
        mass: 16.5,
        radius: 764,
        luminosity: 79000,
        distance: '550 años luz aprox.',
        color: '#ff6741',
        description: 'Una supergigante roja variable situada en Orión. Su masa, radio y distancia tienen incertidumbres importantes.'
    },

    {
        name: 'Rigel',
        type: 'B8 Ia',
        group: 'supergigante',
        classification: 'Supergigante azul',
        temperature: 12100,
        mass: 21,
        radius: 79,
        luminosity: 120000,
        distance: '860 años luz aprox.',
        color: '#aabfff',
        description: 'Una supergigante azul extremadamente luminosa situada en la constelación de Orión.'
    },

    {
        name: 'Arturo',
        type: 'K1.5 III',
        group: 'gigante',
        classification: 'Gigante naranja',
        temperature: 4286,
        mass: 1.08,
        radius: 25.4,
        luminosity: 170,
        distance: '36,7 años luz',
        color: '#ffc27a',
        description: 'Una gigante naranja brillante de la constelación del Boyero.'
    },

    {
        name: 'Aldebarán',
        type: 'K5 III',
        group: 'gigante',
        classification: 'Gigante naranja',
        temperature: 3900,
        mass: 1.16,
        radius: 44,
        luminosity: 440,
        distance: '65 años luz',
        color: '#ffab65',
        description: 'Una gigante naranja que representa el ojo del toro en la constelación de Tauro.'
    },

    {
        name: 'Antares',
        type: 'M1.5 Iab',
        group: 'supergigante',
        classification: 'Supergigante roja',
        temperature: 3660,
        mass: 12,
        radius: 680,
        luminosity: 75000,
        distance: '550 años luz aprox.',
        color: '#ff6944',
        description: 'Una supergigante roja situada en Escorpio, reconocible por su intenso color rojizo.'
    },

    {
        name: 'Deneb',
        type: 'A2 Ia',
        group: 'supergigante',
        classification: 'Supergigante blanca',
        temperature: 8525,
        mass: 19,
        radius: 203,
        luminosity: 196000,
        distance: '2.600 años luz aprox.',
        color: '#e1eaff',
        description: 'Una estrella extremadamente luminosa de la constelación del Cisne.'
    },

    {
        name: 'Sirio B',
        type: 'DA',
        group: 'enana',
        classification: 'Enana blanca',
        temperature: 25200,
        mass: 1.02,
        radius: 0.0084,
        luminosity: 0.025,
        distance: '8,6 años luz',
        color: '#dceaff',
        description: 'El remanente compacto de una estrella evolucionada. Posee una masa similar a la solar en un volumen comparable al terrestre.'
    },

    {
        name: 'Proción A',
        type: 'F5 IV-V',
        group: 'principal',
        classification: 'Secuencia principal tardía / subgigante',
        temperature: 6530,
        mass: 1.5,
        radius: 2.05,
        luminosity: 6.9,
        distance: '11,5 años luz',
        color: '#fff7e8',
        description: 'Una estrella cercana que se encuentra en transición hacia una etapa más avanzada de su evolución.'
    },

    {
        name: 'Zeta Puppis',
        type: 'O4 I',
        group: 'supergigante',
        classification: 'Supergigante azul',
        temperature: 40000,
        mass: 40,
        radius: 18,
        luminosity: 750000,
        distance: '1.100 años luz aprox.',
        color: '#9bb0ff',
        description: 'Una estrella muy caliente y masiva, caracterizada por sus intensos vientos estelares.'
    },

    {
        name: 'Estrella de Barnard',
        type: 'M4 V',
        group: 'principal',
        classification: 'Enana roja',
        temperature: 3134,
        mass: 0.16,
        radius: 0.196,
        luminosity: 0.0035,
        distance: '5,96 años luz',
        color: '#ff8055',
        description: 'Una pequeña estrella cercana conocida por su elevado movimiento propio en el cielo.'
    }

];

// ========================================
// CATÁLOGO Y BUSCADOR
// ========================================

function normalizeText(text) {

    return text.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

}

function renderStars() {

    const search = normalizeText($('starSearch').value);
    const filter = $('starFilter').value;

    const results = stellarDatabase.filter(star => {

        const matchesSearch = normalizeText(
            `${star.name} ${star.type} ${star.classification}`
        ).includes(search);

        const matchesFilter =
            filter === 'todos' || star.group === filter;

        return matchesSearch && matchesFilter;

    });

    $('stellarGrid').innerHTML = '';

    $('starCount').textContent =
        `${results.length} de ${stellarDatabase.length} estrellas`;

    if (!results.length) {

        $('stellarGrid').innerHTML = `
            <div class="empty-stars">
                No se encontraron estrellas con esos criterios.
            </div>
        `;

        return;

    }

    results.forEach(star => {

        const card = document.createElement('article');

        card.className = 'stellar-card';

        card.innerHTML = `
            <div class="stellar-card-visual">
                <div class="stellar-card-sphere"></div>
            </div>

            <div class="stellar-card-content">
                <span>${star.classification}</span>
                <h3>${star.name}</h3>
                <p>${format(star.temperature)} K · ${star.type}</p>

                <button>
                    Consultar ficha
                    <i data-lucide="arrow-right"></i>
                </button>
            </div>
        `;

        paintStar(
            card.querySelector('.stellar-card-sphere'),
            star.color
        );

        card.querySelector('button')
            .addEventListener('click', () => openStarModal(star));

        $('stellarGrid').appendChild(card);

    });

    refreshIcons();

}

$('starSearch').addEventListener('input', renderStars);
$('starFilter').addEventListener('change', renderStars);

function openStarModal(star) {

    paintStar($('modalStarSphere'), star.color);

    $('modalStarName').textContent = star.name;
    $('modalStarType').textContent = star.classification;
    $('modalStarDescription').textContent = star.description;

    const data = {
        'Tipo espectral': star.type,
        'Temperatura': `${format(star.temperature)} K`,
        'Masa': `${format(star.mass)} M☉`,
        'Radio': `${format(star.radius)} R☉`,
        'Luminosidad': `${format(star.luminosity)} L☉`,
        'Distancia': star.distance
    };

    $('modalStarData').innerHTML =
        Object.entries(data).map(([key, value]) => `
            <div>
                <span>${key}</span>
                <strong>${value}</strong>
            </div>
        `).join('');

    $('starModal').showModal();

}

$('closeStarModal').addEventListener('click', () => {
    $('starModal').close();
});

$('starModal').addEventListener('click', event => {

    if (event.target === $('starModal')) {
        $('starModal').close();
    }

});

renderStars();

// ========================================
// EVOLUCIÓN ESTELAR
// ========================================

const stages = {

    proto: {
        title: 'Protoestrella',
        image: 'protoestrella.png',
        description: 'Una nube de gas y polvo comienza a colapsar bajo su propia gravedad. El material se concentra y aumenta su temperatura.'
    },

    main: {
        title: 'Secuencia principal',
        image: 'estrella-principal.png',
        description: 'La estrella obtiene energía mediante la fusión de hidrógeno en su núcleo y permanece en una etapa relativamente estable.'
    },

    giant: {
        title: 'Gigante roja',
        image: 'gigante-roja.png',
        description: 'Al agotarse el hidrógeno central, el núcleo se contrae y las capas exteriores se expanden.'
    },

    nebula: {
        title: 'Nebulosa planetaria',
        image: 'nebulosa-planetaria.png',
        description: 'La estrella expulsa sus capas exteriores, formando una nube de gas iluminada por el núcleo caliente restante.'
    },

    dwarf: {
        title: 'Enana blanca',
        image: 'enana-blanca.png',
        description: 'El núcleo compacto permanece como un remanente estelar que se enfría lentamente durante miles de millones de años.'
    },

    massive: {
        title: 'Estrella masiva',
        image: 'estrella-masiva.png',
        description: 'Una estrella de gran masa consume su combustible rápidamente y libera cantidades extraordinarias de energía.'
    },

    supergiant: {
        title: 'Supergigante',
        image: 'betelgeuse.png',
        description: 'La estrella entra en etapas avanzadas de fusión nuclear. Su estructura cambia y puede experimentar una gran pérdida de masa.'
    },

    supernova: {
        title: 'Supernova',
        image: 'supernova.png',
        description: 'El colapso del núcleo puede provocar una explosión que expulsa material estelar y elementos químicos al espacio.'
    },

    neutron: {
        title: 'Estrella de neutrones',
        image: 'neutrones.png',
        description: 'El núcleo colapsado puede formar un objeto extremadamente compacto, con una masa comparable a la solar y apenas decenas de kilómetros de diámetro.'
    },

    blackhole: {
        title: 'Agujero negro',
        image: 'm87.png',
        description: 'Si el remanente del colapso es suficientemente masivo, puede formarse un agujero negro. La imagen es una representación ilustrativa.'
    }

};

let currentStages = [];
let currentStage = 0;
let evolutionTimer = null;

function stopEvolution() {

    clearInterval(evolutionTimer);
    evolutionTimer = null;

    $('playEvolution').innerHTML = `
        <i data-lucide="play"></i>
        Reproducir evolución
    `;

    refreshIcons();

}

function configureEvolution() {

    stopEvolution();

    const mass = Number($('initialMass').value);

    $('initialMassValue').textContent = `${format(mass)} M☉`;

    if (mass < 8) {

        currentStages = [
            stages.proto,
            stages.main,
            stages.giant,
            stages.nebula,
            stages.dwarf
        ];

        $('stellarDestiny').textContent = 'Enana blanca';

    } else if (mass < 20) {

        currentStages = [
            stages.proto,
            stages.massive,
            stages.supergiant,
            stages.supernova,
            stages.neutron
        ];

        $('stellarDestiny').textContent = 'Estrella de neutrones';

    } else {

        currentStages = [
            stages.proto,
            stages.massive,
            stages.supergiant,
            stages.supernova,
            stages.blackhole
        ];

        $('stellarDestiny').textContent = 'Agujero negro';

    }

    // Aproximación educativa de la duración
    // de la secuencia principal.

    const lifetime = 10 * Math.pow(mass, -2.5);

    $('stellarLifetime').textContent = lifetime >= 1
        ? `${format(lifetime)} mil millones de años`
        : `${format(lifetime * 1000)} millones de años`;

    $('evolutionTimeline').innerHTML = '';

    currentStages.forEach((stage, index) => {

        const button = document.createElement('button');

        button.className = 'evolution-stage';

        button.innerHTML = `
            <span>ETAPA 0${index + 1}</span>
            ${stage.title}
        `;

        button.addEventListener('click', () => {

            stopEvolution();
            showEvolutionStage(index);

        });

        $('evolutionTimeline').appendChild(button);

    });

    showEvolutionStage(0);

}

function showEvolutionStage(index) {

    currentStage = index;

    const stage = currentStages[index];

    $('evolutionImage').src = `img/${stage.image}`;
    $('evolutionImage').alt = stage.title;
    $('evolutionTitle').textContent = stage.title;
    $('evolutionDescription').textContent = stage.description;

    $('evolutionStep').textContent =
        `ETAPA ${index + 1} / ${currentStages.length}`;

    document.querySelectorAll('.evolution-stage')
        .forEach((button, i) => {

            button.classList.toggle('active', i === index);

        });

}

$('initialMass').addEventListener('input', configureEvolution);

$('playEvolution').addEventListener('click', () => {

    if (evolutionTimer) {

        stopEvolution();
        return;

    }

    showEvolutionStage(0);

    $('playEvolution').innerHTML = `
        <i data-lucide="pause"></i>
        Detener evolución
    `;

    refreshIcons();

    evolutionTimer = setInterval(() => {

        if (currentStage >= currentStages.length - 1) {

            stopEvolution();
            return;

        }

        showEvolutionStage(currentStage + 1);

    }, 3500);

});

configureEvolution();

// ========================================
// DIAGRAMA HERTZSPRUNG-RUSSELL
// ========================================

const hrCanvas = $('hrCanvas');
const hrContext = hrCanvas.getContext('2d');

let selectedHRStar = 0;
let plottedStars = [];

stellarDatabase.forEach((star, index) => {

    $('hrStarSelect').add(new Option(star.name, index));

});

function drawHR() {

    const width = hrCanvas.clientWidth;
    const height = hrCanvas.clientHeight;

    if (!width || !height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    hrCanvas.width = width * dpr;
    hrCanvas.height = height * dpr;

    hrContext.setTransform(dpr, 0, 0, dpr, 0, 0);

    const ctx = hrContext;

    const margin = {
        left: 65,
        right: 20,
        top: 25,
        bottom: 65
    };

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const minTemp = Math.log10(2500);
    const maxTemp = Math.log10(50000);

    const minLum = -4;
    const maxLum = 6;

    function getX(temperature) {

        return margin.left +
            (maxTemp - Math.log10(temperature)) /
            (maxTemp - minTemp) * chartWidth;

    }

    function getY(luminosity) {

        return margin.top +
            (maxLum - Math.log10(luminosity)) /
            (maxLum - minLum) * chartHeight;

    }

    ctx.fillStyle = '#040812';
    ctx.fillRect(0, 0, width, height);

    // Fondo espectral

    const gradient = ctx.createLinearGradient(
        margin.left, 0,
        width - margin.right, 0
    );

    gradient.addColorStop(0, '#456cff18');
    gradient.addColorStop(0.4, '#c0d4ff0a');
    gradient.addColorStop(0.7, '#ffdf8a10');
    gradient.addColorStop(1, '#ff573318');

    ctx.fillStyle = gradient;

    ctx.fillRect(
        margin.left,
        margin.top,
        chartWidth,
        chartHeight
    );

    // Líneas horizontales

    ctx.font = '10px Space Grotesk, sans-serif';

    for (let exponent = -4; exponent <= 6; exponent++) {

        const luminosity = Math.pow(10, exponent);
        const y = getY(luminosity);

        ctx.strokeStyle = '#ffffff15';

        ctx.beginPath();
        ctx.moveTo(margin.left, y);
        ctx.lineTo(width - margin.right, y);
        ctx.stroke();

        ctx.fillStyle = '#99a9c5';
        ctx.textAlign = 'right';

        ctx.fillText(
            exponent === 0 ? '1' : `10^${exponent}`,
            margin.left - 9,
            y + 3
        );

    }

    // Líneas verticales

    const temperatures = [
        50000, 30000, 10000,
        6000, 4000, 2500
    ];

    temperatures.forEach(temperature => {

        const x = getX(temperature);

        ctx.strokeStyle = '#ffffff15';

        ctx.beginPath();
        ctx.moveTo(x, margin.top);
        ctx.lineTo(x, height - margin.bottom);
        ctx.stroke();

        ctx.fillStyle = '#99a9c5';
        ctx.textAlign = 'center';

        ctx.fillText(
            `${temperature}`,
            x,
            height - margin.bottom + 20
        );

    });

    // Región aproximada de secuencia principal

    ctx.save();

    ctx.beginPath();

    ctx.moveTo(getX(40000), getY(500000));
    ctx.bezierCurveTo(
        getX(15000), getY(500),
        getX(7000), getY(10),
        getX(2800), getY(0.001)
    );

    ctx.strokeStyle = '#91b8ff20';
    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.restore();

    // Etiquetas de regiones

    ctx.fillStyle = '#99a9c5';
    ctx.font = '10px Space Grotesk, sans-serif';
    ctx.textAlign = 'center';

    ctx.fillText(
        'SUPERGIGANTES',
        getX(6500),
        getY(500000)
    );

    ctx.fillText(
        'GIGANTES',
        getX(4200),
        getY(3000)
    );

    ctx.fillText(
        'ENANAS BLANCAS',
        getX(24000),
        getY(0.0005)
    );

    // Ejes

    ctx.fillStyle = '#edf4ff';
    ctx.font = '12px Space Grotesk, sans-serif';

    ctx.fillText(
        'Temperatura superficial (K)',
        margin.left + chartWidth / 2,
        height - 12
    );

    ctx.save();

    ctx.translate(15, margin.top + chartHeight / 2);
    ctx.rotate(-Math.PI / 2);

    ctx.fillText('Luminosidad (L☉)', 0, 0);

    ctx.restore();

    // Estrellas

    plottedStars = [];

    stellarDatabase.forEach((star, index) => {

        const x = getX(star.temperature);
        const y = getY(star.luminosity);

        const selected = index === selectedHRStar;

        plottedStars.push({ x, y, index });

        ctx.save();

        ctx.shadowColor = star.color;
        ctx.shadowBlur = selected ? 18 : 8;

        ctx.fillStyle = star.color;

        ctx.beginPath();
        ctx.arc(x, y, selected ? 7 : 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        if (selected) {

            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;

            ctx.beginPath();
            ctx.arc(x, y, 12, 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = '#ffffff';
            ctx.font = '12px Space Grotesk, sans-serif';

            ctx.textAlign = x > width - 130
                ? 'right'
                : 'left';

            ctx.fillText(
                star.name,
                x > width - 130 ? x - 15 : x + 15,
                y - 12
            );

        }

    });

}

function selectHRStar(index) {

    selectedHRStar = index;

    const star = stellarDatabase[index];

    $('hrStarSelect').value = index;
    $('hrStarName').textContent = star.name;
    $('hrTemperature').textContent =
        `${format(star.temperature)} K`;

    $('hrLuminosity').textContent =
        `${format(star.luminosity)} L☉`;

    $('hrClassification').textContent =
        star.classification;

    paintStar($('hrStarPreview'), star.color);

    drawHR();

}

$('hrStarSelect').addEventListener('change', event => {

    selectHRStar(Number(event.target.value));

});

hrCanvas.addEventListener('click', event => {

    const rect = hrCanvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    let nearest = null;
    let nearestDistance = 20;

    plottedStars.forEach(star => {

        const distance = Math.hypot(star.x - x, star.y - y);

        if (distance < nearestDistance) {

            nearestDistance = distance;
            nearest = star;

        }

    });

    if (nearest) {
        selectHRStar(nearest.index);
    }

});

new ResizeObserver(drawHR).observe(hrCanvas);

selectHRStar(0);

// ========================================
// COMPARADOR ESTELAR
// ========================================

stellarDatabase.forEach((star, index) => {

    $('compareStarA').add(new Option(star.name, index));
    $('compareStarB').add(new Option(star.name, index));

});

$('compareStarA').value = 0;
$('compareStarB').value = 6;

function updateStarComparison() {

    const a = stellarDatabase[Number($('compareStarA').value)];
    const b = stellarDatabase[Number($('compareStarB').value)];

    const maxRadius = Math.max(a.radius, b.radius);

    const maxSize = Math.max(20, Math.min(
        200,
        $('compareSphereA').parentElement.clientWidth - 15
    ));

    function updateSphere(star, suffix) {

        const size = Math.max(
            14,
            maxSize / (
                1 + Math.abs(Math.log10(star.radius / maxRadius))
            )
        );

        const sphere = $(`compareSphere${suffix}`);

        sphere.style.width = `${size}px`;
        sphere.style.height = `${size}px`;

        paintStar(sphere, star.color);

        $(`compareName${suffix}`).textContent = star.name;

    }

    updateSphere(a, 'A');
    updateSphere(b, 'B');

    const metrics = [
        { name: 'Temperatura', key: 'temperature', unit: 'K' },
        { name: 'Masa', key: 'mass', unit: 'M☉' },
        { name: 'Radio', key: 'radius', unit: 'R☉' },
        { name: 'Luminosidad', key: 'luminosity', unit: 'L☉' }
    ];

    $('compareMetrics').innerHTML = metrics.map(metric => {

        const valueA = a[metric.key];
        const valueB = b[metric.key];

        const maximum = Math.max(valueA, valueB);

        const percentA = 100 /
            (1 + Math.abs(Math.log10(valueA / maximum)));

        const percentB = 100 /
            (1 + Math.abs(Math.log10(valueB / maximum)));

        return `
            <div class="compare-metric">

                <h4>${metric.name}</h4>

                <div class="metric-values">

                    <div>
                        <strong>
                            ${format(valueA)} ${metric.unit}
                        </strong>

                        <div class="metric-track">
                            <div class="metric-fill"
                                style="width:${percentA}%;
                                background:${a.color}">
                            </div>
                        </div>
                    </div>

                    <div>
                        <strong>
                            ${format(valueB)} ${metric.unit}
                        </strong>

                        <div class="metric-track">
                            <div class="metric-fill"
                                style="width:${percentB}%;
                                background:${b.color}">
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        `;

    }).join('');

}

$('compareStarA').addEventListener('change', updateStarComparison);
$('compareStarB').addEventListener('change', updateStarComparison);

window.addEventListener('resize', updateStarComparison);

updateStarComparison();

refreshIcons();

})();
