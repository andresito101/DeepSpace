
(() => {
    "use strict";

    const $ = id => document.getElementById(id);
    const number = id => Number($(id).value);
    const write = (id, value) => $(id).textContent = value;

    const C = 299792458;
    const MU = 398600.4418;
    const EARTH_RADIUS = 6371;

    const planets = [
        { name: "Mercurio", g: 3.70, escape: 4.25, color: "#aaa39b", texture: "mercurio.jpg" },
        { name: "Venus", g: 8.87, escape: 10.36, color: "#d6ad69", texture: "venus.jpg" },
        { name: "Tierra", g: 9.81, escape: 11.19, color: "#398be0", texture: "tierra.jpg" },
        { name: "Luna", g: 1.62, escape: 2.38, color: "#b7b7b7", texture: null },
        { name: "Marte", g: 3.71, escape: 5.03, color: "#cb6942", texture: "marte.jpg" },
        { name: "Júpiter", g: 24.79, escape: 59.5, color: "#d5ac87", texture: "jupiter.jpg" },
        { name: "Saturno", g: 10.44, escape: 35.5, color: "#e4ca91", texture: "saturno.jpg" },
        { name: "Urano", g: 8.69, escape: 21.3, color: "#8ad6dc", texture: "urano.jpg" },
        { name: "Neptuno", g: 11.15, escape: 23.5, color: "#416cda", texture: "neptuno.jpg" }
    ];

    const format = (value, decimals = 2) =>
        value.toLocaleString("es-CR", {
            maximumFractionDigits: decimals
        });

    const clamp = (value, min, max) =>
        Math.min(max, Math.max(min, value));

    function populatePlanets(id) {
        $(id).innerHTML = planets.map((planet, index) => `
            <option value="${index}" ${planet.name === "Tierra" ? "selected" : ""}>
                ${planet.name}
            </option>
        `).join("");
    }

    populatePlanets("gravityPlanet");
    populatePlanets("escapePlanet");

    const stars = Array.from({ length: 160 }, () => ({
        x: Math.random(),
        y: Math.random(),
        radius: Math.random() * 1.5 + .2,
        alpha: Math.random() * .7 + .2
    }));

    function background(ctx, w, h, grid = false) {
        ctx.fillStyle = "#030a13";
        ctx.fillRect(0, 0, w, h);

        if (grid) {
            ctx.strokeStyle = "rgba(56,232,213,.07)";
            ctx.lineWidth = 1;

            for (let x = 0; x < w; x += 40) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, h);
                ctx.stroke();
            }

            for (let y = 0; y < h; y += 40) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }
        } else {
            stars.forEach(star => {
                ctx.fillStyle = `rgba(210,235,255,${star.alpha})`;
                ctx.beginPath();
                ctx.arc(
                    star.x * w,
                    star.y * h,
                    star.radius,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            });
        }
    }

    function drawPlanet(ctx, x, y, radius, color) {
        ctx.save();

        const glow = ctx.createRadialGradient(
            x, y, radius * .7,
            x, y, radius * 1.4
        );

        glow.addColorStop(0, color + "40");
        glow.addColorStop(1, "transparent");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, radius * 1.4, 0, Math.PI * 2);
        ctx.fill();

        const gradient = ctx.createRadialGradient(
            x - radius * .35,
            y - radius * .35,
            radius * .05,
            x,
            y,
            radius
        );

        gradient.addColorStop(0, "#d8efff");
        gradient.addColorStop(.35, color);
        gradient.addColorStop(.8, color);
        gradient.addColorStop(1, "#07101d");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function canvasText(ctx, text, x, y, color = "#8ba5b8", size = 13) {
        ctx.fillStyle = color;
        ctx.font = `${size}px Space Grotesk, sans-serif`;
        ctx.fillText(text, x, y);
    }

    // ==========================================
    // EXPERIMENTO 01 — GRAVEDAD
    // ==========================================

    const gravityCanvas = $("gravityCanvas");
    const gravityCtx = gravityCanvas.getContext("2d");

    let gravityRunning = false;
    let gravityElapsed = 0;
    let gravityConfig;
    let gravityTrail = [];

    function getGravityConfig() {
        const planet = planets[number("gravityPlanet")];
        const angle = number("gravityAngle") * Math.PI / 180;
        const speed = number("gravityInitialVelocity");

        return {
            planet,
            height: number("gravityHeight"),
            vx: speed * Math.cos(angle),
            vy: speed * Math.sin(angle)
        };
    }

    function gravityPosition(t) {
        const config = gravityConfig;

        return {
            x: config.vx * t,
            y: config.height + config.vy * t -
                .5 * config.planet.g * t * t
        };
    }

    function updateGravityControls() {
        write("heightValue", `${number("gravityHeight")} m`);
        write("velocityValue", `${number("gravityInitialVelocity")} m/s`);
        write("angleValue", `${number("gravityAngle")}°`);

        const planet = planets[number("gravityPlanet")];

        write("gravityAcceleration", `${planet.g.toFixed(2)} m/s²`);
    }

    function resetGravity() {
        gravityRunning = false;
        gravityElapsed = 0;
        gravityTrail = [];
        gravityConfig = getGravityConfig();

        updateGravityControls();

        write("gravityAltitude", `${gravityConfig.height} m`);
        write("gravityVelocity",
            `${number("gravityInitialVelocity")} m/s`);
        write("gravityTime", "0.00 s");

        drawGravity();
    }

    function drawGravity() {
        const ctx = gravityCtx;
        const w = gravityCanvas.width;
        const h = gravityCanvas.height;
        const ground = h - 55;

        background(ctx, w, h, true);

        const config = gravityConfig;
        const g = config.planet.g;

        const flightTime =
            (config.vy + Math.sqrt(
                config.vy ** 2 + 2 * g * config.height
            )) / g;

        const maxHeight =
            config.height + config.vy ** 2 / (2 * g);

        const range = config.vx * flightTime;

        const scale = Math.min(
            (h - 110) / Math.max(maxHeight, 20),
            (w - 150) / Math.max(range, 20)
        );

        const originX = 65;

        ctx.fillStyle = config.planet.color + "35";
        ctx.fillRect(0, ground, w, 55);

        ctx.strokeStyle = config.planet.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, ground);
        ctx.lineTo(w, ground);
        ctx.stroke();

        canvasText(ctx, config.planet.name.toUpperCase(), 20, 28, "#38e8d5", 16);
        canvasText(ctx, "SUPERFICIE DE REFERENCIA", 20, h - 20);

        // Trayectoria teórica
        ctx.save();
        ctx.setLineDash([5, 7]);
        ctx.strokeStyle = "rgba(56,232,213,.25)";
        ctx.beginPath();

        for (let i = 0; i <= 100; i++) {
            const p = gravityPosition(flightTime * i / 100);
            const x = originX + p.x * scale;
            const y = ground - p.y * scale;

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }

        ctx.stroke();
        ctx.restore();

        // Trayectoria recorrida
        ctx.strokeStyle = "#38e8d5";
        ctx.lineWidth = 2;
        ctx.beginPath();

        gravityTrail.forEach((p, i) => {
            const x = originX + p.x * scale;
            const y = ground - p.y * scale;

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });

        ctx.stroke();

        const position = gravityPosition(
            Math.min(gravityElapsed, flightTime)
        );

        const x = originX + position.x * scale;
        const y = ground - Math.max(0, position.y) * scale;

        ctx.save();
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#38e8d5";
        ctx.fillStyle = "#38e8d5";

        ctx.beginPath();
        ctx.arc(x, y - 8, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        canvasText(ctx, `${Math.max(0, position.y).toFixed(1)} m`, x + 14, y - 15, "#e6ffff");
    }

    function updateGravity(dt) {
        if (!gravityRunning) return;

        const config = gravityConfig;
        const g = config.planet.g;

        const endTime =
            (config.vy + Math.sqrt(
                config.vy ** 2 + 2 * g * config.height
            )) / g;

        gravityElapsed = Math.min(gravityElapsed + dt, endTime);

        const p = gravityPosition(gravityElapsed);
        const vy = config.vy - g * gravityElapsed;
        const speed = Math.hypot(config.vx, vy);

        gravityTrail.push({
            x: p.x,
            y: Math.max(0, p.y)
        });

        write("gravityAltitude", `${Math.max(0, p.y).toFixed(2)} m`);
        write("gravityVelocity", `${speed.toFixed(2)} m/s`);
        write("gravityTime", `${gravityElapsed.toFixed(2)} s`);

        if (gravityElapsed >= endTime) {
            gravityRunning = false;
        }

        drawGravity();
    }

    $("launchObject").addEventListener("click", () => {
        resetGravity();
        gravityRunning = true;
    });

    $("resetGravity").addEventListener("click", resetGravity);

    [
        "gravityPlanet",
        "gravityHeight",
        "gravityInitialVelocity",
        "gravityAngle"
    ].forEach(id => {
        $(id).addEventListener("input", resetGravity);
    });

    resetGravity();

    // ==========================================
    // EXPERIMENTO 02 — PESO PLANETARIO
    // ==========================================

    function updateWeights() {
        const mass = clamp(number("earthMass") || 0, 0, 1000);

        $("weightGrid").innerHTML = planets.map(planet => {
            const weight = mass * planet.g;
            const equivalent = weight / 9.81;
            const percent = planet.g / 9.81 * 100;

            const planetBackground = planet.texture
                ? `background-image: url('texturas/${planet.texture}')`
                : `background: radial-gradient(circle at 30% 25%, #dedede, #777, #252525)`;

            return `
                <article class="weight-card">
                    <div class="weight-planet"
                        style="${planetBackground}">
                    </div>

                    <h3>${planet.name}</h3>

                    <strong>${format(equivalent)} kg</strong>

                    <p>Lectura equivalente de báscula</p>
                    <p>Peso real: ${format(weight)} N</p>
                    <p>Gravedad: ${planet.g} m/s²</p>
                    <p>${format(percent, 1)}% de la gravedad terrestre</p>

                    <div class="weight-bar">
                        <span style="width:${planet.g / 24.79 * 100}%"></span>
                    </div>
                </article>
            `;
        }).join("");
    }

    $("earthMass").addEventListener("input", updateWeights);
    updateWeights();

    // ==========================================
    // EXPERIMENTO 03 — MECÁNICA ORBITAL
    // ==========================================

    const orbitCanvas = $("orbitCanvas");
    const orbitCtx = orbitCanvas.getContext("2d");

    let orbitRunning = false;
    let orbitPaused = false;
    let orbitPosition;
    let orbitVelocity;
    let orbitHistory = [];
    let orbitStatus = "Preparado";

    function updateOrbitControls() {
        const altitude = number("orbitHeight");
        const speed = number("orbitSpeed");
        const radius = EARTH_RADIUS + altitude;

        write("orbitHeightValue", `${format(altitude)} km`);
        write("orbitSpeedValue", `${speed}%`);
        write("orbitTimeValue", `${number("orbitTimeScale")}×`);

        write("circularVelocity",
            `${Math.sqrt(MU / radius).toFixed(2)} km/s`);
    }

    function resetOrbit() {
        orbitRunning = false;
        orbitPaused = false;
        orbitHistory = [];

        const radius = EARTH_RADIUS + number("orbitHeight");
        const circularSpeed = Math.sqrt(MU / radius);

        orbitPosition = { x: radius, y: 0 };

        orbitVelocity = {
            x: 0,
            y: circularSpeed * number("orbitSpeed") / 100
        };

        orbitStatus = "Preparado";

        updateOrbitControls();
        updateOrbitTelemetry();
        drawOrbit();
    }

    function updateOrbitTelemetry() {
        const radius = Math.hypot(
            orbitPosition.x,
            orbitPosition.y
        );

        const speed = Math.hypot(
            orbitVelocity.x,
            orbitVelocity.y
        );

        write("orbitAltitude",
            `${format(Math.max(0, radius - EARTH_RADIUS), 0)} km`);

        write("orbitVelocity", `${speed.toFixed(2)} km/s`);
        write("orbitState", orbitStatus);
    }

    function drawOrbit() {
        const ctx = orbitCtx;
        const w = orbitCanvas.width;
        const h = orbitCanvas.height;

        background(ctx, w, h);

        const cx = w / 2;
        const cy = h / 2;

        const radius = Math.hypot(
            orbitPosition.x,
            orbitPosition.y
        );

        const initialRadius = EARTH_RADIUS + number("orbitHeight");

        const scale = Math.min(w, h) * .38 /
            Math.max(initialRadius, radius, EARTH_RADIUS * 1.2);

        const earthRadius = EARTH_RADIUS * scale;

        // Anillos de referencia
        ctx.save();
        ctx.setLineDash([4, 7]);
        ctx.strokeStyle = "rgba(100,170,255,.15)";

        [1.25, 1.75, 2.5].forEach(multiplier => {
            ctx.beginPath();
            ctx.arc(cx, cy, earthRadius * multiplier, 0, Math.PI * 2);
            ctx.stroke();
        });

        ctx.restore();

        drawPlanet(ctx, cx, cy, earthRadius, "#2679ca");

        if ($("orbitTrail").checked && orbitHistory.length) {
            ctx.strokeStyle = "#38e8d5";
            ctx.lineWidth = 1.6;
            ctx.beginPath();

            orbitHistory.forEach((point, i) => {
                const x = cx + point.x * scale;
                const y = cy - point.y * scale;

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });

            ctx.stroke();
        }

        const sx = cx + orbitPosition.x * scale;
        const sy = cy - orbitPosition.y * scale;

        // Satélite
        ctx.save();
        ctx.translate(sx, sy);

        ctx.fillStyle = "#69caff";
        ctx.fillRect(-19, -5, 13, 10);
        ctx.fillRect(6, -5, 13, 10);

        ctx.fillStyle = "#f0fbff";
        ctx.fillRect(-6, -8, 12, 16);

        ctx.strokeStyle = "#38e8d5";
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();

        // Vector de velocidad
        ctx.strokeStyle = "#ffb45c";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(
            sx + orbitVelocity.x * 5,
            sy - orbitVelocity.y * 5
        );
        ctx.stroke();

        canvasText(ctx, "EARTH ORBIT SIMULATOR", 20, 28, "#38e8d5");
        canvasText(ctx, "Vector naranja: velocidad", 20, h - 20, "#ffb45c");
    }

    function acceleration(position) {
        const radius = Math.hypot(position.x, position.y);
        const factor = -MU / radius ** 3;

        return {
            x: position.x * factor,
            y: position.y * factor
        };
    }

    function updateOrbit(dt) {
        if (!orbitRunning || orbitPaused) return;

        const simulationTime = dt * number("orbitTimeScale");
        const steps = Math.max(1, Math.ceil(simulationTime / 2));
        const step = simulationTime / steps;

        // Integración Velocity Verlet
        for (let i = 0; i < steps; i++) {
            const a1 = acceleration(orbitPosition);

            orbitPosition.x += orbitVelocity.x * step +
                .5 * a1.x * step * step;

            orbitPosition.y += orbitVelocity.y * step +
                .5 * a1.y * step * step;

            const a2 = acceleration(orbitPosition);

            orbitVelocity.x += .5 * (a1.x + a2.x) * step;
            orbitVelocity.y += .5 * (a1.y + a2.y) * step;

            const radius = Math.hypot(
                orbitPosition.x,
                orbitPosition.y
            );

            if (radius <= EARTH_RADIUS) {
                const ratio = EARTH_RADIUS / radius;

                orbitPosition.x *= ratio;
                orbitPosition.y *= ratio;

                orbitStatus = "Impacto";
                orbitRunning = false;
                break;
            }

            if (radius > 300000) {
                orbitStatus = "Fuera de alcance";
                orbitRunning = false;
                break;
            }
        }

        orbitHistory.push({ ...orbitPosition });

        if (orbitHistory.length > 2200) {
            orbitHistory.shift();
        }

        if (orbitRunning) {
            const radius = Math.hypot(
                orbitPosition.x,
                orbitPosition.y
            );

            const speed = Math.hypot(
                orbitVelocity.x,
                orbitVelocity.y
            );

            const energy = speed ** 2 / 2 - MU / radius;

            orbitStatus = energy >= 0 ? "Escape" : "En órbita";
        }

        updateOrbitTelemetry();
        drawOrbit();
    }

    $("startOrbit").addEventListener("click", () => {
        resetOrbit();
        orbitRunning = true;
        orbitStatus = "En movimiento";
        updateOrbitTelemetry();
    });

    $("pauseOrbit").addEventListener("click", () => {
        if (!orbitRunning) return;

        orbitPaused = !orbitPaused;
        orbitStatus = orbitPaused ? "Pausado" : "En movimiento";
        updateOrbitTelemetry();
    });

    $("resetOrbit").addEventListener("click", resetOrbit);

    ["orbitHeight", "orbitSpeed"].forEach(id => {
        $(id).addEventListener("input", resetOrbit);
    });

    $("orbitTimeScale").addEventListener("input", updateOrbitControls);
    $("orbitTrail").addEventListener("change", drawOrbit);

    resetOrbit();

    // ==========================================
    // EXPERIMENTO 04 — VELOCIDAD DE ESCAPE
    // ==========================================

    const escapeCanvas = $("escapeCanvas");
    const escapeCtx = escapeCanvas.getContext("2d");

    let escapeRunning = false;
    let escapeProgress = 0;
    let escapeSuccessful = false;
    let escapeConfig;

    function updateEscapeControls() {
        const planet = planets[number("escapePlanet")];

        write("escapeSpeedValue",
            `${number("escapeSpeed").toFixed(1)} km/s`);

        write("escapeRequired",
            `${planet.escape.toFixed(2)} km/s`);
    }

    function resetEscape() {
        escapeRunning = false;
        escapeProgress = 0;

        escapeConfig = {
            planet: planets[number("escapePlanet")],
            speed: number("escapeSpeed")
        };

        escapeSuccessful =
            escapeConfig.speed >= escapeConfig.planet.escape;

        updateEscapeControls();

        write("escapeMessage",
            "Configura la velocidad de lanzamiento.");

        drawEscape();
    }

    function drawEscape() {
        const ctx = escapeCtx;
        const w = escapeCanvas.width;
        const h = escapeCanvas.height;

        background(ctx, w, h);

        const cx = w / 2;
        const cy = h + 35;
        const radius = 175;

        drawPlanet(
            ctx,
            cx,
            cy,
            radius,
            escapeConfig.planet.color
        );

        const surface = cy - radius;
        const progress = escapeProgress;

        let distance;

        if (escapeSuccessful) {
            distance = 420 * progress;
        } else {
            const ratio = escapeConfig.speed /
                escapeConfig.planet.escape;

            distance = Math.sin(progress * Math.PI) *
                Math.min(260, 260 * ratio ** 2);
        }

        const rocketY = surface - 22 - distance;

        ctx.save();
        ctx.translate(cx, rocketY);

        // Cuerpo del cohete
        ctx.fillStyle = "#eefaff";
        ctx.beginPath();
        ctx.moveTo(0, -24);
        ctx.lineTo(10, -6);
        ctx.lineTo(10, 20);
        ctx.lineTo(-10, 20);
        ctx.lineTo(-10, -6);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#38e8d5";
        ctx.beginPath();
        ctx.arc(0, -3, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#4c82c7";
        ctx.fillRect(-15, 9, 5, 15);
        ctx.fillRect(10, 9, 5, 15);

        if (escapeRunning && progress < .25) {
            ctx.fillStyle = "#ff9b54";
            ctx.beginPath();
            ctx.moveTo(-7, 20);
            ctx.lineTo(0, 45 + Math.random() * 15);
            ctx.lineTo(7, 20);
            ctx.fill();
        }

        ctx.restore();

        canvasText(ctx, escapeConfig.planet.name.toUpperCase(), 20, 30, "#38e8d5", 16);

        canvasText(
            ctx,
            `Velocidad inicial: ${escapeConfig.speed.toFixed(1)} km/s`,
            20, 55
        );

        canvasText(
            ctx,
            `Velocidad de escape: ${escapeConfig.planet.escape} km/s`,
            20, 75
        );
    }

    function updateEscape(dt) {
        if (!escapeRunning) return;

        escapeProgress = Math.min(1, escapeProgress + dt / 5);

        if (escapeProgress >= 1) {
            escapeRunning = false;

            write("escapeMessage",
                escapeSuccessful
                    ? "ESCAPE EXITOSO — El objeto puede escapar del campo gravitacional."
                    : "VELOCIDAD INSUFICIENTE — El objeto permanece ligado gravitacionalmente."
            );
        }

        drawEscape();
    }

    $("startEscape").addEventListener("click", () => {
        resetEscape();
        escapeRunning = true;
        write("escapeMessage", "Lanzamiento en progreso...");
    });

    $("resetEscape").addEventListener("click", resetEscape);

    ["escapePlanet", "escapeSpeed"].forEach(id => {
        $(id).addEventListener("input", resetEscape);
    });

    resetEscape();

    // ==========================================
    // EXPERIMENTO 05 — ASTEROIDES
    // ==========================================

    const impactCanvas = $("impactCanvas");
    const impactCtx = impactCanvas.getContext("2d");

    let impactRunning = false;
    let impactProgress = 0;
    let impactParticles = [];

    function getImpactData() {
        const diameter = number("impactSize");
        const speed = number("impactSpeed") * 1000;
        const density = number("impactDensity");

        const volume = 4 / 3 * Math.PI *
            (diameter / 2) ** 3;

        const mass = volume * density;
        const energy = .5 * mass * speed ** 2;

        return { diameter, speed, density, mass, energy };
    }

    function updateImpactControls() {
        const data = getImpactData();

        write("impactSizeValue", `${data.diameter} m`);
        write("impactSpeedValue", `${data.speed / 1000} km/s`);
        write("impactMass", `${data.mass.toExponential(2)} kg`);
        write("impactEnergy", `${data.energy.toExponential(2)} J`);
        write("impactDiameterResult", `${data.diameter} m`);
        write("impactResult", `${data.energy.toExponential(3)} J`);
    }

    function resetImpact() {
        impactRunning = false;
        impactProgress = 0;
        impactParticles = [];

        updateImpactControls();
        drawImpact();
    }

    function createImpactParticles(x, y) {
        impactParticles = Array.from({ length: 130 }, () => {
            const angle = Math.PI + Math.random() * Math.PI;
            const speed = 40 + Math.random() * 180;

            return {
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: .6 + Math.random() * 1.6,
                radius: 1 + Math.random() * 4
            };
        });
    }

    function drawImpact() {
        const ctx = impactCtx;
        const w = impactCanvas.width;
        const h = impactCanvas.height;

        background(ctx, w, h);

        const data = getImpactData();
        const ground = h - 70;

        const terrain = ctx.createLinearGradient(0, ground, 0, h);
        terrain.addColorStop(0, "#254c62");
        terrain.addColorStop(1, "#081421");

        ctx.fillStyle = terrain;
        ctx.fillRect(0, ground, w, 70);

        ctx.strokeStyle = "#4c839b";
        ctx.beginPath();
        ctx.moveTo(0, ground);
        ctx.lineTo(w, ground);
        ctx.stroke();

        const radius = 10 + Math.sqrt(data.diameter) * .6;
        const approach = Math.min(1, impactProgress / .6);

        const x = 120 + (w / 2 - 120) * approach;
        const y = 50 + (ground - radius - 50) * approach;

        if (impactProgress < .6) {
            ctx.save();

            ctx.shadowBlur = impactRunning ? 25 : 0;
            ctx.shadowColor = "#ff8c42";

            if (impactRunning) {
                const tail = ctx.createLinearGradient(
                    x, y, x - 110, y - 90
                );

                tail.addColorStop(0, "#ffbd62");
                tail.addColorStop(1, "transparent");

                ctx.strokeStyle = tail;
                ctx.lineWidth = radius;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x - 110, y - 90);
                ctx.stroke();
            }

            ctx.fillStyle = "#a48b73";
            ctx.beginPath();

            for (let i = 0; i < 12; i++) {
                const angle = i / 12 * Math.PI * 2;
                const r = radius * (.85 + .15 * Math.sin(i * 7));

                const px = x + Math.cos(angle) * r;
                const py = y + Math.sin(angle) * r;

                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }

            ctx.closePath();
            ctx.fill();
            ctx.restore();
        } else {
            const elapsed = (impactProgress - .6) / .4;
            const flashRadius = 20 + elapsed * 160;

            const glow = ctx.createRadialGradient(
                w / 2, ground, 0,
                w / 2, ground, flashRadius
            );

            glow.addColorStop(0, `rgba(255,225,160,${1 - elapsed})`);
            glow.addColorStop(.4, `rgba(255,110,30,${.5 * (1 - elapsed)})`);
            glow.addColorStop(1, "transparent");

            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, w, h);
        }

        impactParticles.forEach(particle => {
            ctx.fillStyle = `rgba(255,160,75,${clamp(particle.life, 0, 1)})`;

            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );
            ctx.fill();
        });

        canvasText(ctx, "KINETIC ENERGY EXPERIMENT", 20, 28, "#38e8d5");
        canvasText(ctx, "Representación ilustrativa · No está a escala", 20, h - 20);
    }

    function updateImpact(dt) {
        if (!impactRunning) return;

        const previous = impactProgress;

        impactProgress = Math.min(1, impactProgress + dt / 5);

        if (previous < .6 && impactProgress >= .6) {
            createImpactParticles(
                impactCanvas.width / 2,
                impactCanvas.height - 70
            );
        }

        impactParticles.forEach(particle => {
            particle.x += particle.vx * dt;
            particle.y += particle.vy * dt;
            particle.vy += 90 * dt;
            particle.life -= dt;
        });

        impactParticles = impactParticles.filter(
            particle => particle.life > 0
        );

        if (impactProgress >= 1) {
            impactRunning = false;
        }

        drawImpact();
    }

    $("startImpact").addEventListener("click", () => {
        resetImpact();
        impactRunning = true;
    });

    $("resetImpact").addEventListener("click", resetImpact);

    ["impactSize", "impactSpeed", "impactDensity"].forEach(id => {
        $(id).addEventListener("input", resetImpact);
    });

    resetImpact();

    // ==========================================
    // EXPERIMENTO 06 — RELATIVIDAD ESPECIAL
    // ==========================================

    function updateRelativity() {
        const percentage = number("relativitySpeed");
        const beta = percentage / 100;
        const years = number("relativityYears");

        const factor = 1 / Math.sqrt(1 - beta ** 2);
        const travelerYears = years / factor;
        const difference = years - travelerYears;

        write("relativitySpeedValue", `${percentage.toFixed(2)}% de c`);
        write("relativityYearsValue", `${years} años`);

        write("earthClock", years.toFixed(2));
        write("travelerClock", travelerYears.toFixed(2));

        write("relativityKm",
            `${format(beta * C / 1000, 0)} km/s`);

        write("lorentzFactor", `${factor.toFixed(4)}×`);

        write("timeDifference",
            `${difference.toFixed(2)} años`);
    }

    $("relativitySpeed").addEventListener("input", updateRelativity);
    $("relativityYears").addEventListener("input", updateRelativity);

    updateRelativity();

    // ==========================================
    // EXPERIMENTO 07 — VIAJES ESPACIALES
    // ==========================================

    function formatTravelTime(hours) {
        if (hours < 1 / 60) {
            return `${format(hours * 3600)} segundos`;
        }

        if (hours < 1) {
            return `${format(hours * 60)} minutos`;
        }

        if (hours < 24) {
            return `${format(hours)} horas`;
        }

        if (hours < 24 * 365.25) {
            return `${format(hours / 24)} días`;
        }

        const years = hours / (24 * 365.25);

        if (years >= 1e12) {
            return `${format(years / 1e12)} billones de años`;
        }

        if (years >= 1e9) {
            return `${format(years / 1e9)} mil millones de años`;
        }

        if (years >= 1e6) {
            return `${format(years / 1e6)} millones de años`;
        }

        return `${format(years)} años`;
    }

    function updateTravel() {
        const distance = number("travelDestination");
        const speed = number("travelVehicle");

        const hours = distance / speed;
        const lightYears = distance / 9.4607304725808e12;

        write("travelTime", formatTravelTime(hours));

        const distanceText = distance >= 1e12
            ? `${format(lightYears, 3)} años luz`
            : `${format(distance, 0)} km`;

        write("travelDistance",
            `Distancia aproximada: ${distanceText} · Velocidad: ${format(speed, 0)} km/h`
        );
    }

    $("travelDestination").addEventListener("change", updateTravel);
    $("travelVehicle").addEventListener("change", updateTravel);

    updateTravel();

    // ==========================================
    // EXPERIMENTO 08 — ESPECTRO ELECTROMAGNÉTICO
    // ==========================================

    const waveCanvas = $("waveCanvas");
    const waveCtx = waveCanvas.getContext("2d");

    let wavePaused = false;
    let wavePhase = 0;
    let waveColor = "#38e8d5";

    function wavelengthColor(nm) {
        let hue;

        if (nm >= 620) {
            hue = 0;
        } else if (nm >= 590) {
            hue = 30 + (620 - nm);
        } else if (nm >= 570) {
            hue = 60 + (590 - nm) * 1.5;
        } else if (nm >= 495) {
            hue = 90 + (570 - nm) * 1.2;
        } else if (nm >= 450) {
            hue = 180 + (495 - nm) * 1.33;
        } else {
            hue = 240 + (450 - nm) * .6;
        }

        return `hsl(${hue}, 95%, 60%)`;
    }

    function radiationType(wavelength) {
        if (wavelength > 1) {
            return { name: "Ondas de radio", color: "#6fa8ff" };
        }

        if (wavelength > .001) {
            return { name: "Microondas", color: "#a58aff" };
        }

        if (wavelength > 700e-9) {
            return { name: "Infrarrojo", color: "#ff675f" };
        }

        if (wavelength >= 380e-9) {
            return {
                name: "Luz visible",
                color: wavelengthColor(wavelength * 1e9)
            };
        }

        if (wavelength > 10e-9) {
            return { name: "Ultravioleta", color: "#b374ff" };
        }

        if (wavelength > .01e-9) {
            return { name: "Rayos X", color: "#62c7ff" };
        }

        return { name: "Rayos gamma", color: "#e4f7ff" };
    }

    function formatWavelength(meters) {
        if (meters >= 1000) {
            return `${format(meters / 1000)} km`;
        }

        if (meters >= 1) {
            return `${format(meters)} m`;
        }

        if (meters >= .001) {
            return `${format(meters * 1000)} mm`;
        }

        if (meters >= 1e-6) {
            return `${format(meters * 1e6)} μm`;
        }

        if (meters >= 1e-9) {
            return `${format(meters * 1e9)} nm`;
        }

        if (meters >= 1e-12) {
            return `${format(meters * 1e12)} pm`;
        }

        return `${meters.toExponential(3)} m`;
    }

    function updateWaveControls() {
        const frequency = 10 ** number("waveFrequency");
        const wavelength = C / frequency;
        const energy = 4.135667696e-15 * frequency;

        const radiation = radiationType(wavelength);
        waveColor = radiation.color;

        write("waveType", radiation.name);
        write("waveHz", `${frequency.toExponential(3)} Hz`);
        write("waveLength", formatWavelength(wavelength));
        write("waveEnergy", `${energy.toExponential(3)} eV`);

        $("waveType").style.color = waveColor;

        drawWave();
    }

    function drawWave() {
        const ctx = waveCtx;
        const w = waveCanvas.width;
        const h = waveCanvas.height;

        background(ctx, w, h, true);

        const center = h / 2;
        const frequency = number("waveFrequency");
        const cycles = 1 + (frequency - 3) * .65;

        ctx.strokeStyle = "#47616f";
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(0, center);
        ctx.lineTo(w, center);
        ctx.stroke();
        ctx.setLineDash([]);

        // Campo eléctrico
        ctx.save();
        ctx.strokeStyle = waveColor;
        ctx.shadowBlur = 15;
        ctx.shadowColor = waveColor;
        ctx.lineWidth = 3;
        ctx.beginPath();

        for (let x = 0; x <= w; x++) {
            const angle = x / w * Math.PI * 2 * cycles - wavePhase;
            const y = center + Math.sin(angle) * 95;

            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }

        ctx.stroke();
        ctx.restore();

        // Campo magnético, representación proyectada
        ctx.strokeStyle = "rgba(80,170,255,.5)";
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x <= w; x++) {
            const angle = x / w * Math.PI * 2 * cycles - wavePhase;
            const y = center + Math.sin(angle) * 38;

            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }

        ctx.stroke();

        canvasText(ctx, "ELECTROMAGNETIC FIELD", 20, 28, "#38e8d5");
        canvasText(ctx, "Campo eléctrico", 20, h - 42, waveColor);
        canvasText(ctx, "Campo magnético (proyección)", 20, h - 20, "#50aaff");
    }

    $("waveFrequency").addEventListener("input", updateWaveControls);

    $("pauseWave").addEventListener("click", () => {
        wavePaused = !wavePaused;
        $("pauseWave").textContent = wavePaused
            ? "Continuar animación"
            : "Pausar animación";
    });

    updateWaveControls();

    // ==========================================
    // MOTOR PRINCIPAL DE ANIMACIONES
    // ==========================================

    let previousTime = performance.now();

    let waveVisible = true;

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                waveVisible = entry.isIntersecting;
            });
        });

        observer.observe(waveCanvas);
    }

    function animate(currentTime) {
        const dt = Math.min(
            (currentTime - previousTime) / 1000,
            .05
        );

        previousTime = currentTime;

        updateGravity(dt);
        updateOrbit(dt);
        updateEscape(dt);
        updateImpact(dt);

        if (!wavePaused && waveVisible) {
            wavePhase += dt * 2.5;
            drawWave();
        }

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

    // ==========================================
    // INICIALIZACIÓN
    // ==========================================

    if (window.lucide) {
        window.lucide.createIcons();
    }

    console.log("DEEPSPACE | Laboratorio espacial operativo");

})();

/* ==========================================
   DEEPSPACE — CONTENIDO EDUCATIVO
========================================== */

(() => {

    const lessons = [

        // ==================================
        // 01 — GRAVEDAD
        // ==================================

        {
            id: "gravedad",

            title: "¿Por qué caen los objetos?",

            introduction: `
                La gravedad es la atracción que existe entre los
                objetos que tienen masa. Es la responsable de que
                permanezcamos sobre la Tierra, de que la Luna
                orbite nuestro planeta y de que los planetas
                permanezcan alrededor del Sol.

                Sin la gravedad, los objetos no caerían hacia
                el suelo como estamos acostumbrados.
            `,

            explanation: `
                Cuando sueltas una pelota, la gravedad hace que
                aumente su velocidad hacia el suelo.

                En la Tierra, esta aceleración es aproximadamente
                de 9.81 metros por segundo al cuadrado.

                En la Luna, la gravedad es mucho menor.
                Por eso, un objeto tarda más tiempo en caer.

                Si lanzas una pelota hacia adelante y hacia arriba,
                su movimiento forma una trayectoria curva
                conocida como parábola.
            `,

            example: `
                Imagina que dejas caer una pelota desde una altura
                de 50 metros.

                En la Tierra tardaría aproximadamente 3.19 segundos
                en llegar al suelo.

                En la Luna tardaría aproximadamente 7.86 segundos,
                suponiendo que no existe resistencia del aire.

                La pelota es la misma. Lo que cambia es la gravedad.
            `,

            formula: "h = h₀ + v₀ᵧt − ½gt²",

            formulaDescription: `
                h es la altura del objeto, h₀ es su altura inicial,
                v₀ᵧ es su velocidad vertical inicial, g es la
                aceleración gravitacional y t es el tiempo.
            `,

            experiment: `
                Selecciona la Tierra, establece una altura de
                50 metros y una velocidad inicial de 0 m/s.
                Lanza el objeto y observa el tiempo de caída.

                Después selecciona la Luna y repite el experimento
                sin modificar las demás variables.
                Compara ambos resultados.
            `,

            fact: `
                Durante la misión Apolo 15, el astronauta David
                Scott dejó caer un martillo y una pluma al mismo
                tiempo sobre la Luna. Ambos llegaron prácticamente
                juntos al suelo debido a la ausencia de una
                atmósfera significativa.
            `
        },

        // ==================================
        // 02 — PESO PLANETARIO
        // ==================================

        {
            id: "peso",

            title: "¿Por qué pesamos diferente en otros planetas?",

            introduction: `
                Aunque normalmente utilizamos las palabras masa
                y peso como si fueran iguales, en física representan
                conceptos diferentes.

                La masa indica cuánta materia contiene un objeto.
                El peso es la fuerza con la que la gravedad
                atrae ese objeto.
            `,

            explanation: `
                Tu masa no cambia cuando viajas a otro planeta.

                Si tienes una masa de 70 kilogramos en la Tierra,
                seguirás teniendo 70 kilogramos en Marte,
                en la Luna o en cualquier otro lugar.

                Sin embargo, tu peso será diferente porque
                cada cuerpo celeste posee una gravedad distinta.

                El peso se mide en newtons (N), aunque las básculas
                terrestres suelen mostrar una lectura en kilogramos.
            `,

            example: `
                Una persona de 70 kg tendría una lectura equivalente
                de aproximadamente 11.56 kg en una báscula terrestre
                ideal utilizada sobre la Luna.

                En Marte sería aproximadamente 26.47 kg.

                En Júpiter sería aproximadamente 176.89 kg,
                utilizando su gravedad de referencia.

                Esto no significa que la persona haya perdido
                o ganado materia.
            `,

            formula: "P = m × g",

            formulaDescription: `
                P representa el peso en newtons, m representa
                la masa en kilogramos y g representa la
                aceleración gravitacional.
            `,

            experiment: `
                Introduce tu masa en la calculadora.

                Identifica el cuerpo celeste donde tendrías
                el menor peso y aquel donde tendrías el mayor.

                Observa que los resultados cambian según
                la gravedad, no según tu masa.
            `,

            fact: `
                Júpiter, Saturno, Urano y Neptuno no poseen una
                superficie sólida convencional donde puedas
                colocar una báscula. Sus resultados utilizan
                valores gravitacionales de referencia.
            `
        },

        // ==================================
        // 03 — MECÁNICA ORBITAL
        // ==================================

        {
            id: "orbitas",

            title: "¿Por qué los satélites no caen a la Tierra?",

            introduction: `
                Aunque parezca extraño, los satélites que orbitan
                la Tierra están cayendo constantemente hacia ella.

                La diferencia es que se desplazan hacia adelante
                con suficiente velocidad para seguir una
                trayectoria alrededor del planeta.
            `,

            explanation: `
                Imagina que lanzas una pelota horizontalmente.

                Si la lanzas lentamente, caerá cerca de ti.
                Si la lanzas más rápido, recorrerá una distancia mayor.

                En condiciones ideales, si alcanzara suficiente
                velocidad horizontal desde una altura adecuada,
                la curvatura de la Tierra haría que la superficie
                se alejara a medida que la pelota cae.

                Así podría mantenerse en órbita.

                Una velocidad demasiado baja puede provocar
                una colisión con el planeta. Una velocidad mayor
                puede producir una órbita elíptica o permitir
                que el objeto escape.
            `,

            example: `
                La Estación Espacial Internacional se desplaza
                aproximadamente a 28 000 kilómetros por hora.

                Gracias a esa velocidad, completa una vuelta
                alrededor de la Tierra en aproximadamente
                90 minutos.

                Los astronautas flotan porque tanto ellos como
                la estación se encuentran en caída libre.
            `,

            formula: "v = √(GM / r)",

            formulaDescription: `
                Esta ecuación calcula la velocidad necesaria
                para una órbita circular.

                G es la constante gravitacional, M es la masa
                del planeta y r es la distancia desde su centro
                hasta el satélite.
            `,

            experiment: `
                Configura una altitud de 400 km y una velocidad
                relativa del 100%. Inicia la simulación y observa
                la trayectoria aproximadamente circular.

                Después prueba con un 70% y observa qué sucede.

                Finalmente, utiliza un 150% para comprobar
                cómo el satélite puede escapar.
            `,

            fact: `
                La gravedad a la altura de la Estación Espacial
                Internacional sigue siendo cercana al 90%
                de la gravedad existente sobre la superficie
                terrestre. Flotar no significa que no exista gravedad.
            `
        },

        // ==================================
        // 04 — VELOCIDAD DE ESCAPE
        // ==================================

        {
            id: "escape",

            title: "¿Cómo podemos escapar de la gravedad?",

            introduction: `
                Cuando lanzas una pelota hacia arriba, esta pierde
                velocidad hasta que comienza a caer nuevamente.

                Pero si un objeto tuviera suficiente velocidad
                inicial, podría alejarse indefinidamente sin
                regresar al planeta, en condiciones ideales.

                A esa velocidad mínima se le conoce como
                velocidad de escape.
            `,

            explanation: `
                La gravedad atrae los objetos hacia los cuerpos
                celestes y reduce su velocidad cuando se alejan.

                La velocidad de escape depende de la masa
                del cuerpo celeste y de la distancia desde
                su centro.

                Los planetas más masivos o compactos pueden
                requerir velocidades de escape mucho mayores.

                Un cohete real no necesita alcanzar toda esa
                velocidad instantáneamente desde el suelo,
                porque sus motores pueden proporcionar
                aceleración durante el viaje.
            `,

            example: `
                Desde la superficie de la Tierra, la velocidad
                de escape ideal es de aproximadamente 11.19 km/s.

                Esto equivale a más de 40 000 kilómetros por hora.

                En la Luna solamente se necesitan unos 2.38 km/s,
                mientras que en Júpiter el valor de referencia
                es cercano a 59.5 km/s.
            `,

            formula: "vₑ = √(2GM / r)",

            formulaDescription: `
                vₑ es la velocidad de escape, G es la constante
                gravitacional, M es la masa del cuerpo celeste
                y r es la distancia desde su centro.
            `,

            experiment: `
                Selecciona la Tierra y realiza un lanzamiento
                a 8 km/s. Observa cómo el objeto regresa.

                Después aumenta la velocidad a 12 km/s
                y realiza otro lanzamiento.

                Repite el experimento en la Luna y compara
                las velocidades necesarias.
            `,

            fact: `
                El horizonte de sucesos de un agujero negro
                representa una frontera desde la cual ni siquiera
                la luz puede escapar hacia el exterior.

                Para describir correctamente este fenómeno
                necesitamos la relatividad general.
            `
        },

        // ==================================
        // 05 — ASTEROIDES
        // ==================================

        {
            id: "asteroides",

            title: "¿Por qué los asteroides liberan tanta energía?",

            introduction: `
                Los asteroides son cuerpos principalmente rocosos
                o metálicos que orbitan el Sol.

                Algunos pueden cruzar la trayectoria de la Tierra
                y entrar en su atmósfera.

                Su energía depende principalmente de su masa
                y de la velocidad con la que se desplazan.
            `,

            explanation: `
                Todo objeto en movimiento posee energía cinética.

                Cuanto mayor sea su masa, mayor será su energía.

                Sin embargo, la velocidad tiene un efecto todavía
                más importante, porque aparece elevada al cuadrado
                en la ecuación.

                Si duplicamos la velocidad de un asteroide sin
                cambiar su masa, su energía cinética se multiplica
                por cuatro.

                La atmósfera puede frenar, fragmentar o destruir
                parcialmente estos objetos antes de que alcancen
                la superficie.
            `,

            example: `
                Imagina dos pelotas idénticas.

                Una se desplaza a 10 km/h y la otra a 20 km/h.

                Aunque ambas poseen la misma masa, la segunda
                tiene cuatro veces más energía cinética.

                El mismo principio se aplica a los asteroides,
                pero a velocidades muchísimo mayores.
            `,

            formula: "E = ½mv²",

            formulaDescription: `
                E es la energía cinética medida en julios,
                m es la masa en kilogramos y v es la velocidad
                en metros por segundo.
            `,

            experiment: `
                Configura un diámetro de 100 metros y una velocidad
                de 20 km/s.

                Observa la energía calculada y después aumenta
                la velocidad a 40 km/s.

                Comprueba cómo la energía se multiplica por cuatro.

                Finalmente, cambia la composición del asteroide
                para observar el efecto de la densidad.
            `,

            fact: `
                En 2022, la misión DART de la NASA logró modificar
                la órbita del pequeño asteroide Dimorphos mediante
                el impacto de una nave espacial.

                Fue una demostración de tecnología de defensa
                planetaria.
            `
        },

        // ==================================
        // 06 — RELATIVIDAD
        // ==================================

        {
            id: "relatividad",

            title: "¿Por qué el tiempo no transcurre igual para todos?",

            introduction: `
                Durante siglos se pensó que el tiempo era universal,
                es decir, que transcurría exactamente igual
                para todas las personas.

                En 1905, Albert Einstein presentó la teoría de
                la relatividad especial, que cambió nuestra
                comprensión del espacio y del tiempo.
            `,

            explanation: `
                La velocidad de la luz en el vacío es la misma
                para todos los observadores inerciales.

                Para que esto sea posible, las mediciones del
                espacio y del tiempo dependen del movimiento
                relativo entre los observadores.

                Cuanto más rápido se mueve una nave respecto
                a la Tierra, menos tiempo propio transcurre
                a bordo durante un intervalo de tiempo terrestre.

                Los astronautas no sienten que su tiempo vaya
                más lento. Sus relojes, pensamientos y procesos
                biológicos funcionan normalmente desde su perspectiva.

                La diferencia se descubre al comparar los relojes.
            `,

            example: `
                Imagina dos hermanos gemelos.

                Uno permanece en la Tierra y el otro realiza
                un viaje espacial de ida y vuelta a una velocidad
                cercana al 99% de la velocidad de la luz.

                Si para la Tierra transcurren 10 años, para
                el viajero transcurrirían aproximadamente
                1.41 años, idealizando el cambio de dirección.

                Cuando se reúnan, el hermano astronauta habrá
                envejecido menos.

                Este fenómeno se conoce como la paradoja
                de los gemelos.
            `,

            formula: "Δτ = Δt × √(1 − v²/c²)",

            formulaDescription: `
                Δτ representa el tiempo experimentado por
                el viajero, Δt representa el tiempo medido
                desde la Tierra, v es la velocidad de la nave
                y c es la velocidad de la luz.
            `,

            experiment: `
                Establece un tiempo terrestre de 10 años.

                Primero selecciona una velocidad del 0%.
                Ambos relojes mostrarán el mismo resultado.

                Después prueba con 50%, 90%, 99% y 99.99%.

                Observa cómo la diferencia temporal aumenta
                considerablemente al acercarse a la velocidad
                de la luz.
            `,

            fact: `
                La dilatación temporal ha sido comprobada
                experimentalmente mediante relojes atómicos.

                Los satélites GPS necesitan correcciones tanto
                de la relatividad especial como de la relatividad
                general para proporcionar ubicaciones precisas.
            `
        },

        // ==================================
        // 07 — VIAJES ESPACIALES
        // ==================================

        {
            id: "distancias",

            title: "¿Por qué es tan difícil viajar a otras estrellas?",

            introduction: `
                El universo es tan grande que utilizar kilómetros
                para expresar todas sus distancias resulta
                poco práctico.

                Por eso, los astrónomos utilizan unidades como
                el año luz para medir distancias enormes.
            `,

            explanation: `
                Un año luz no es una medida de tiempo.

                Es la distancia que recorre la luz durante
                un año en el vacío.

                La luz viaja aproximadamente a 299 792 kilómetros
                por segundo, por lo que un año luz equivale
                a unos 9.46 billones de kilómetros.

                Incluso nuestras naves espaciales más rápidas
                son extremadamente lentas en comparación
                con la velocidad de la luz.
            `,

            example: `
                Próxima Centauri es la estrella más cercana
                al Sol y se encuentra aproximadamente
                a 4.24 años luz.

                La luz tarda más de cuatro años en llegar
                desde esa estrella hasta nosotros.

                Una nave que mantuviera la velocidad aproximada
                de Voyager 1 tardaría alrededor de 75 000 años
                en recorrer esa distancia.

                Por eso, los viajes interestelares representan
                un desafío tecnológico enorme.
            `,

            formula: "t = d / v",

            formulaDescription: `
                t es el tiempo de viaje, d es la distancia
                que se desea recorrer y v es la velocidad
                constante del objeto.
            `,

            experiment: `
                Selecciona la Luna como destino y compara
                el tiempo de viaje de un automóvil, un avión
                y una nave espacial.

                Después selecciona Próxima Centauri y realiza
                la misma comparación.

                Finalmente, selecciona la velocidad de la luz
                para comprender el significado de un año luz.
            `,

            fact: `
                Cuando observamos una galaxia situada a millones
                de años luz, la vemos como era hace millones
                de años, porque su luz ha tardado todo ese
                tiempo en llegar hasta nosotros.

                Observar el universo también significa
                observar su pasado.
            `
        },

        // ==================================
        // 08 — ESPECTRO ELECTROMAGNÉTICO
        // ==================================

        {
            id: "luz",

            title: "¿Existe luz que nuestros ojos no pueden ver?",

            introduction: `
                La luz visible es solamente una pequeña parte
                de un conjunto mucho más grande conocido como
                espectro electromagnético.

                Las ondas de radio, las microondas, los rayos X
                y la luz visible son formas de radiación
                electromagnética.
            `,

            explanation: `
                Las ondas electromagnéticas transportan energía
                y pueden propagarse incluso a través del vacío.

                Se diferencian principalmente por su frecuencia
                y longitud de onda.

                La frecuencia indica cuántas oscilaciones
                ocurren cada segundo.

                La longitud de onda indica la distancia
                entre dos puntos equivalentes de la onda,
                como dos crestas consecutivas.

                Una frecuencia mayor corresponde a una longitud
                de onda menor y a una mayor energía por fotón.
            `,

            example: `
                Las ondas de radio se utilizan para transmitir
                información y comunicaciones.

                Las microondas se utilizan en sistemas de
                comunicación y para calentar alimentos.

                El infrarrojo se utiliza en cámaras térmicas.

                La luz visible es la que detectan nuestros ojos.

                Los rayos X permiten obtener imágenes de
                estructuras internas del cuerpo.

                Los rayos gamma se producen en diversos
                fenómenos de alta energía del universo.
            `,

            formula: "c = λ × f     |     E = hf",

            formulaDescription: `
                c es la velocidad de la luz, λ es la longitud
                de onda, f es la frecuencia, E es la energía
                del fotón y h es la constante de Planck.
            `,

            experiment: `
                Mueve el control de frecuencia hacia la izquierda
                para observar ondas de menor frecuencia.

                Después desplázalo lentamente hacia la derecha.

                Identifica la región de luz visible y observa
                cómo cambia su color.

                Comprueba cómo disminuye la longitud de onda
                mientras aumenta la energía del fotón.
            `,

            fact: `
                El telescopio espacial James Webb observa
                principalmente en el infrarrojo.

                Esto le permite estudiar objetos muy distantes
                y regiones del universo que serían difíciles
                de observar utilizando solamente luz visible.
            `
        }

    ];

    // Generar los paneles automáticamente

    lessons.forEach(lesson => {

        const section = document.getElementById(lesson.id);

        if (!section) return;

        const panel = document.createElement("article");

        panel.className = "education-panel";

        panel.innerHTML = `
            <div class="education-header">
                <i data-lucide="book-open"></i>
                COMPRENDE LA CIENCIA
            </div>

            <h3>${lesson.title}</h3>

            <p>${lesson.introduction}</p>

            <div class="education-grid">

                <div class="education-card">
                    <h4>
                        <i data-lucide="brain"></i>
                        ¿Cómo funciona?
                    </h4>

                    <p>${lesson.explanation}</p>
                </div>

                <div class="education-card">
                    <h4>
                        <i data-lucide="flask-conical"></i>
                        Pruébalo tú mismo
                    </h4>

                    <p>${lesson.experiment}</p>
                </div>

            </div>

            <div class="education-example">
                <h4>Un ejemplo sencillo</h4>
                <p>${lesson.example}</p>
            </div>

            <div class="education-formula">
                <span>LA CIENCIA DETRÁS DEL EXPERIMENTO</span>
                <strong>${lesson.formula}</strong>
                <p>${lesson.formulaDescription}</p>
            </div>

            <div class="education-fact">

                <i data-lucide="lightbulb"></i>

                <div>
                    <h4>¿Sabías que...?</h4>
                    <p>${lesson.fact}</p>
                </div>

            </div>
        `;

        section.appendChild(panel);

    });

    if (window.lucide) {
        window.lucide.createIcons();
    }

    console.log("DEEPSPACE | Contenido educativo cargado");

})();
