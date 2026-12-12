
/* ==========================================
   DEEPSPACE — ACADEMIA
   PARTE 1: SISTEMA CENTRAL
========================================== */

window.DeepAcademy = (() => {

    "use strict";

    const $ = id => document.getElementById(id);

    const STORAGE_KEY = "deepspace_academy_v1";

    // ======================================
    // NIVELES
    // ======================================

    const ranks = [

        {
            name: "Cadete espacial",
            xp: 0,
            icon: "user-round"
        },

        {
            name: "Explorador lunar",
            xp: 200,
            icon: "moon"
        },

        {
            name: "Astronauta",
            xp: 500,
            icon: "rocket"
        },

        {
            name: "Comandante orbital",
            xp: 1000,
            icon: "orbit"
        },

        {
            name: "Explorador interestelar",
            xp: 2000,
            icon: "sparkles"
        },

        {
            name: "Maestro del universo",
            xp: 3500,
            icon: "crown"
        }

    ];

    // ======================================
    // CATEGORÍAS
    // ======================================

    const categories = {

        solar: "Sistema solar",
        deep: "Espacio profundo",
        stellar: "Archivo estelar",
        missions: "Misiones espaciales",
        physics: "Física y laboratorio"

    };

    const gameNames = {

        order: "Ordena el sistema solar",
        identify: "Identifica el planeta",
        memory: "Memoria cósmica",
        truefalse: "Verdadero o falso",
        pilot: "Piloto espacial",
        constellations: "Constelaciones"

    };

    // ======================================
    // FECHA LOCAL
    // ======================================

    function today() {

        const date = new Date();

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            date.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }

    // ======================================
    // PERFIL INICIAL
    // ======================================

    function defaultProfile() {

        return {

            name: "Explorador",

            xp: 0,

            correct: 0,

            quizzes: 0,

            games: 0,

            streak: 0,

            bestStreak: 0,

            perfectQuizzes: 0,

            quizRecords: {},

            gameRecords: {},

            completedGames: [],

            completedCategories: [],

            achievements: [],

            activity: [],

            daily: {

                date: today(),

                progress: 0,

                completed: false

            }

        };

    }

    // ======================================
    // CARGAR PROGRESO
    // ======================================

    function loadProfile() {

        try {

            const saved = localStorage.getItem(
                STORAGE_KEY
            );

            if (!saved) {

                return defaultProfile();

            }

            const data = JSON.parse(saved);

            if (!data || typeof data !== "object") {

                return defaultProfile();

            }

            return {

                ...defaultProfile(),

                ...data,

                daily: {

                    ...defaultProfile().daily,

                    ...data.daily

                }

            };

        } catch (error) {

            console.warn(
                "No se pudo cargar el progreso.",
                error
            );

            return defaultProfile();

        }

    }

    let profile = loadProfile();

    // ======================================
    // GUARDAR PROGRESO
    // ======================================

    function saveProfile() {

        try {

            localStorage.setItem(

                STORAGE_KEY,

                JSON.stringify(profile)

            );

        } catch (error) {

            console.warn(
                "No se pudo guardar el progreso.",
                error
            );

        }

    }

    // ======================================
    // UTILIDADES
    // ======================================

    function write(id, value) {

        const element = $(id);

        if (element) {

            element.textContent = value;

        }

    }

    function progress(id, percentage) {

        const element = $(id);

        if (element) {

            element.style.width =

                `${Math.max(
                    0,
                    Math.min(100, percentage)
                )}%`;

        }

    }

    function icons() {

        if (window.lucide) {

            window.lucide.createIcons();

        }

    }

    function shuffle(array) {

        const result = [...array];

        for (

            let i = result.length - 1;

            i > 0;

            i--

        ) {

            const j = Math.floor(

                Math.random() * (i + 1)

            );

            [result[i], result[j]] =

                [result[j], result[i]];

        }

        return result;

    }

    function formatNumber(value) {

        return Number(value).toLocaleString("es-CR");

    }

    // ======================================
    // NOTIFICACIONES
    // ======================================

    let toastTimer;

    function toast(title, message) {

        write("toastTitle", title);

        write("toastMessage", message);

        $("academyToast").classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            $("academyToast").classList.remove("show");

        }, 4500);

    }

    // ======================================
    // SISTEMA DE NIVELES
    // ======================================

    function getLevel() {

        let level = 0;

        ranks.forEach((rank, index) => {

            if (profile.xp >= rank.xp) {

                level = index;

            }

        });

        return level;

    }

    function addXP(amount) {

        const previousLevel = getLevel();

        profile.xp += Math.max(

            0,

            Math.floor(amount)

        );

        const newLevel = getLevel();

        if (newLevel > previousLevel) {

            toast(

                "¡Nuevo nivel alcanzado!",

                `Ahora eres ${ranks[newLevel].name}.`

            );

        }

        saveProfile();

    }

    // ======================================
    // HISTORIAL DE ACTIVIDAD
    // ======================================

    function addActivity(title, xp, icon) {

        profile.activity.unshift({

            title,

            xp,

            icon,

            date: new Date().toISOString()

        });

        profile.activity =

            profile.activity.slice(0, 15);

    }

    // ======================================
    // LOGROS
    // ======================================

    const achievements = [

        {

            id: "first-contact",

            name: "Primer contacto",

            description: "Completa tu primera actividad.",

            icon: "rocket",

            condition: p => p.games + p.quizzes >= 1

        },

        {

            id: "bright-mind",

            name: "Mente brillante",

            description: "Obtén un 100% en un examen.",

            icon: "brain",

            condition: p => p.perfectQuizzes >= 1

        },

        {

            id: "no-errors",

            name: "Sin errores",

            description: "Consigue 10 aciertos consecutivos en exámenes.",

            icon: "target",

            condition: p => p.bestStreak >= 10

        },

        {

            id: "solar-explorer",

            name: "Explorador planetario",

            description: "Completa el juego de ordenar planetas.",

            icon: "orbit",

            condition: p => p.completedGames.includes("order")

        },

        {

            id: "cosmic-memory",

            name: "Memoria fotográfica",

            description: "Completa Memoria cósmica.",

            icon: "brain-circuit",

            condition: p => p.completedGames.includes("memory")

        },

        {

            id: "expert-pilot",

            name: "Piloto experto",

            description: "Completa el desafío de vuelo espacial.",

            icon: "plane",

            condition: p => p.completedGames.includes("pilot")

        },

        {

            id: "star-mapper",

            name: "Cartógrafo estelar",

            description: "Completa el juego de constelaciones.",

            icon: "stars",

            condition: p => p.completedGames.includes("constellations")

        },

        {

            id: "scientist",

            name: "Científico espacial",

            description: "Obtén un 100% en Física y laboratorio.",

            icon: "flask-conical",

            condition: p =>

                (p.quizRecords.physics?.best || 0) === 100

        },

        {

            id: "scholar",

            name: "Mente universal",

            description: "Completa los cinco exámenes.",

            icon: "graduation-cap",

            condition: p => p.completedCategories.length >= 5

        },

        {

            id: "conqueror",

            name: "Conquistador",

            description: "Completa los seis juegos.",

            icon: "flag",

            condition: p => p.completedGames.length >= 6

        },

        {

            id: "daily-hero",

            name: "Misión cumplida",

            description: "Completa una misión diaria.",

            icon: "crosshair",

            condition: p => p.daily.completed

        },

        {

            id: "cosmic-legend",

            name: "Leyenda cósmica",

            description: "Alcanza el nivel máximo de la Academia.",

            icon: "crown",

            condition: p => p.xp >= 3500

        }

    ];

    function checkAchievements() {

        const unlocked = [];

        achievements.forEach(achievement => {

            if (

                !profile.achievements.includes(achievement.id)

                && achievement.condition(profile)

            ) {

                profile.achievements.push(

                    achievement.id

                );

                unlocked.push(achievement.name);

            }

        });

        if (unlocked.length > 0) {

            toast(

                unlocked.length === 1

                    ? "¡Logro desbloqueado!"

                    : `¡${unlocked.length} logros desbloqueados!`,

                unlocked.join(" · ")

            );

        }

        saveProfile();

    }

    // ======================================
    // MISIONES DIARIAS
    // ======================================

    const dailyMissions = [

        {

            title: "Entrenamiento cósmico",

            description: "Completa un juego de la Academia.",

            type: "game",

            target: 1,

            reward: 100

        },

        {

            title: "Mente astronómica",

            description: "Completa un examen de conocimiento.",

            type: "quiz",

            target: 1,

            reward: 100

        },

        {

            title: "Precisión espacial",

            description: "Consigue cinco respuestas correctas en exámenes.",

            type: "correct",

            target: 5,

            reward: 150

        },

        {

            title: "Explorador activo",

            description: "Completa dos actividades de la Academia.",

            type: "activity",

            target: 2,

            reward: 150

        }

    ];

    function checkDailyDate() {

        if (profile.daily.date !== today()) {

            profile.daily = {

                date: today(),

                progress: 0,

                completed: false

            };

            saveProfile();

        }

    }

    function getDailyMission() {

        const date = today();

        const seed = date

            .split("-")

            .map(Number)

            .reduce((a, b) => a + b, 0);

        return dailyMissions[

            seed % dailyMissions.length

        ];

    }

    function updateDaily(type, amount = 1) {

        checkDailyDate();

        if (profile.daily.completed) return;

        const mission = getDailyMission();

        if (mission.type !== type) return;

        profile.daily.progress = Math.min(

            mission.target,

            profile.daily.progress + amount

        );

        if (

            profile.daily.progress >= mission.target

        ) {

            profile.daily.completed = true;

            addXP(mission.reward);

            addActivity(

                "Misión diaria completada",

                mission.reward,

                "crosshair"

            );

            toast(

                "¡Misión diaria completada!",

                `Has conseguido ${mission.reward} XP adicionales.`

            );

        }

        saveProfile();

    }

    // ======================================
    // REGISTRAR RESPUESTAS
    // ======================================

    function registerAnswer(isCorrect) {

        if (isCorrect) {

            profile.correct++;

            profile.streak++;

            profile.bestStreak = Math.max(

                profile.bestStreak,

                profile.streak

            );

            updateDaily("correct", 1);

        } else {

            profile.streak = 0;

        }

        checkAchievements();

        saveProfile();

        render();

    }

    // ======================================
    // REGISTRAR EXÁMENES
    // ======================================

    function completeQuiz(category, correct, total) {

        if (!categories[category] || total <= 0) {

            return 0;

        }

        const percentage = Math.round(

            correct / total * 100

        );

        const earnedXP = correct * 50;

        profile.quizzes++;

        if (percentage === 100) {

            profile.perfectQuizzes++;

        }

        if (!profile.completedCategories.includes(category)) {

            profile.completedCategories.push(category);

        }

        const previous = profile.quizRecords[category] || {

            best: 0,

            attempts: 0,

            last: 0

        };

        profile.quizRecords[category] = {

            best: Math.max(

                previous.best,

                percentage

            ),

            attempts: previous.attempts + 1,

            last: percentage

        };

        addXP(earnedXP);

        addActivity(

            `Examen: ${categories[category]}`,

            earnedXP,

            "clipboard-check"

        );

        updateDaily("quiz", 1);

        updateDaily("activity", 1);

        checkAchievements();

        saveProfile();

        render();

        return earnedXP;

    }

    // ======================================
    // REGISTRAR JUEGOS
    // ======================================

    function completeGame(game, xp, score = 0) {

        if (!gameNames[game]) return 0;

        const earnedXP = Math.max(

            0,

            Math.floor(xp)

        );

        profile.games++;

        if (!profile.completedGames.includes(game)) {

            profile.completedGames.push(game);

        }

        const previous = profile.gameRecords[game] || {

            best: 0,

            attempts: 0

        };

        profile.gameRecords[game] = {

            best: Math.max(previous.best, score),

            attempts: previous.attempts + 1

        };

        addXP(earnedXP);

        addActivity(

            gameNames[game],

            earnedXP,

            "gamepad-2"

        );

        updateDaily("game", 1);

        updateDaily("activity", 1);

        checkAchievements();

        saveProfile();

        render();

        return earnedXP;

    }

    // ======================================
    // MOSTRAR PERFIL
    // ======================================

    function renderProfile() {

        const level = getLevel();

        const rank = ranks[level];

        const nextRank = ranks[level + 1];

        write("profileName", profile.name);

        write("profileRank", rank.name);

        write("profileLevel", `NIVEL ${level + 1}`);

        write(

            "profileXP",

            `${formatNumber(profile.xp)} XP`

        );

        write("profileCorrect", profile.correct);

        write("profileGames", profile.games);

        write("profileQuizzes", profile.quizzes);

        write(

            "profileAchievements",

            profile.achievements.length

        );

        $("profileAvatar").innerHTML =

            `<i data-lucide="${rank.icon}"></i>`;

        if (nextRank) {

            const percentage =

                (profile.xp - rank.xp)

                / (nextRank.xp - rank.xp)

                * 100;

            progress("xpProgress", percentage);

            write(

                "nextLevel",

                `${formatNumber(nextRank.xp - profile.xp)} XP para el siguiente nivel`

            );

        } else {

            progress("xpProgress", 100);

            write(

                "nextLevel",

                "¡Has alcanzado el nivel máximo!"

            );

        }

    }

    // ======================================
    // MOSTRAR RANGOS
    // ======================================

    function renderRanks() {

        const currentLevel = getLevel();

        $("ranksGrid").innerHTML = ranks.map(

            (rank, index) => `

                <article class="rank-card

                    ${index <= currentLevel ? "unlocked" : ""}

                    ${index === currentLevel ? "current" : ""}">

                    <i data-lucide="${rank.icon}"></i>

                    <h4>${rank.name}</h4>

                    <p>${formatNumber(rank.xp)} XP</p>

                </article>

            `

        ).join("");

    }

    // ======================================
    // MOSTRAR MISIÓN DIARIA
    // ======================================

    function renderDaily() {

        checkDailyDate();

        const mission = getDailyMission();

        write("dailyTitle", mission.title);

        write("dailyDescription", mission.description);

        write("dailyReward", `+${mission.reward} XP`);

        progress(

            "dailyProgress",

            profile.daily.progress / mission.target * 100

        );

        write(

            "dailyStatus",

            profile.daily.completed

                ? "¡Misión completada!"

                : `${profile.daily.progress} de ${mission.target} completados`

        );

        const button = $("dailyButton");

        button.disabled = profile.daily.completed;

        button.textContent = profile.daily.completed

            ? "Recompensa obtenida"

            : "Ir a la misión";

        button.onclick = () => {

            const destination =

                mission.type === "quiz"

                || mission.type === "correct"

                    ? "examenes"

                    : "juegos";

            $(destination).scrollIntoView({

                behavior: "smooth"

            });

        };

    }

    // ======================================
    // MOSTRAR LOGROS
    // ======================================

    function renderAchievements() {

        $("achievementsGrid").innerHTML =

            achievements.map(achievement => {

                const unlocked =

                    profile.achievements.includes(

                        achievement.id

                    );

                return `

                    <article class="achievement-card

                        ${unlocked ? "unlocked" : ""}">

                        <div class="achievement-icon">

                            <i data-lucide="${achievement.icon}"></i>

                        </div>

                        <h4>${achievement.name}</h4>

                        <p>${achievement.description}</p>

                        <span class="achievement-status">

                            ${unlocked ? "Desbloqueado" : "Bloqueado"}

                        </span>

                    </article>

                `;

            }).join("");

        write(

            "achievementCount",

            `${profile.achievements.length} / ${achievements.length}`

        );

        progress(

            "achievementProgress",

            profile.achievements.length

            / achievements.length * 100

        );

    }

    // ======================================
    // MOSTRAR ESTADÍSTICAS
    // ======================================

    function renderPerformance() {

        $("categoryPerformance").innerHTML =

            Object.entries(categories).map(

                ([key, title]) => {

                    const record = profile.quizRecords[key];

                    const best = record?.best || 0;

                    return `

                        <div class="performance-item">

                            <div class="performance-label">

                                <span>${title}</span>

                                <strong>

                                    ${record ? `${best}%` : "Sin intentos"}

                                </strong>

                            </div>

                            <div class="xp-track">

                                <div style="width:${best}%"></div>

                            </div>

                        </div>

                    `;

                }

            ).join("");

        document.querySelectorAll("[data-record]")

            .forEach(element => {

                const record =

                    profile.quizRecords[element.dataset.record];

                element.textContent = record

                    ? `Mejor resultado: ${record.best}%`

                    : "Sin intentos";

            });

    }

    // ======================================
    // MOSTRAR ACTIVIDAD RECIENTE
    // ======================================

    function renderActivity() {

        if (profile.activity.length === 0) {

            $("activityList").innerHTML = `

                <p class="empty-state">

                    Todavía no has completado actividades.

                </p>

            `;

            return;

        }

        $("activityList").innerHTML =

            profile.activity.slice(0, 6).map(item => {

                const date = new Date(item.date)

                    .toLocaleDateString("es-CR", {

                        day: "numeric",

                        month: "short",

                        year: "numeric"

                    });

                return `

                    <div class="activity-item">

                        <div class="activity-icon">

                            <i data-lucide="${item.icon}"></i>

                        </div>

                        <div class="activity-details">

                            <strong>${item.title}</strong>

                            <p>${date}</p>

                        </div>

                        <span class="activity-xp">

                            +${item.xp} XP

                        </span>

                    </div>

                `;

            }).join("");

    }

    // ======================================
    // ACTUALIZAR TODA LA INTERFAZ
    // ======================================

    function render() {

        renderProfile();

        renderRanks();

        renderDaily();

        renderAchievements();

        renderPerformance();

        renderActivity();

        icons();

    }

    // ======================================
    // EDITAR PERFIL
    // ======================================

    $("editProfile").addEventListener("click", () => {

        $("explorerName").value = profile.name;

        $("profileModal").showModal();

    });

    $("closeProfile").addEventListener("click", () => {

        $("profileModal").close();

    });

    $("profileForm").addEventListener("submit", event => {

        event.preventDefault();

        const name = $("explorerName").value

            .trim()

            .slice(0, 25);

        if (!name) return;

        profile.name = name;

        saveProfile();

        render();

        $("profileModal").close();

        toast(

            "Perfil actualizado",

            `Bienvenido, ${profile.name}.`

        );

    });

    // ======================================
    // REINICIAR PROGRESO
    // ======================================

    $("resetProgress").addEventListener("click", () => {

        const confirmed = confirm(

            "¿Deseas eliminar todo tu progreso de la Academia? Esta acción no se puede deshacer."

        );

        if (!confirmed) return;

        profile = defaultProfile();

        saveProfile();

        render();

        toast(

            "Progreso reiniciado",

            "Tu aventura espacial comienza nuevamente."

        );

    });

    // ======================================
    // INICIALIZACIÓN
    // ======================================

    checkDailyDate();

    checkAchievements();

    render();

    console.log(

        "DEEPSPACE | Sistema central de Academia operativo"

    );

    // ======================================
    // FUNCIONES PARA EXÁMENES Y JUEGOS
    // ======================================

    return {

        $,

        write,

        progress,

        icons,

        shuffle,

        toast,

        addXP,

        registerAnswer,

        completeQuiz,

        completeGame,

        render,

        categories,

        gameNames

    };

})();


/* ==========================================
   DEEPSPACE — ACADEMIA
   PARTE 2: SISTEMA DE EXÁMENES
========================================== */

(() => {

    "use strict";

    const Academy = window.DeepAcademy;

    const bank = window.DEEPSPACE_QUESTIONS;

    const { $, write, progress, shuffle, icons } = Academy;

    // ======================================
    // ESTADO DEL EXAMEN
    // ======================================

    let currentCategory = null;

    let questions = [];

    let currentIndex = 0;

    let correctAnswers = 0;

    let answered = false;

    let finished = false;

    const modal = $("quizModal");

    // ======================================
    // PREPARAR PREGUNTAS ALEATORIAS
    // ======================================

    function prepareQuestions(category) {

        return shuffle(bank[category].questions)

            .map(question => {

                const options = question.options.map(

                    (text, index) => ({

                        text,

                        correct: index === question.correct

                    })

                );

                return {

                    question: question.question,

                    explanation: question.explanation,

                    options: shuffle(options)

                };

            });

    }

    // ======================================
    // INICIAR EXAMEN
    // ======================================

    function startQuiz(category) {

        if (!bank[category]) return;

        currentCategory = category;

        questions = prepareQuestions(category);

        currentIndex = 0;

        correctAnswers = 0;

        answered = false;

        finished = false;

        write("quizTitle", bank[category].title);

        write("quizXP", "0 XP");

        $("quizBody").hidden = false;

        $("quizResults").hidden = true;

        progress("quizProgress", 0);

        renderQuestion();

        if (!modal.open) {

            modal.showModal();

        }

        modal.scrollTop = 0;

        icons();

    }

    // ======================================
    // MOSTRAR PREGUNTA
    // ======================================

    function renderQuestion() {

        const question = questions[currentIndex];

        if (!question) return;

        answered = false;

        write(

            "questionCounter",

            `Pregunta ${currentIndex + 1} de ${questions.length}`

        );

        write("questionText", question.question);

        write("quizXP", `${correctAnswers * 50} XP`);

        progress(

            "quizProgress",

            currentIndex / questions.length * 100

        );

        const feedback = $("quizFeedback");

        feedback.hidden = true;

        feedback.className = "quiz-feedback";

        feedback.innerHTML = "";

        $("nextQuestion").hidden = true;

        const container = $("quizOptions");

        container.innerHTML = "";

        question.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "quiz-option";

            const letter = document.createElement("span");

            letter.className = "option-letter";

            letter.textContent =

                String.fromCharCode(65 + index);

            const text = document.createElement("span");

            text.textContent = option.text;

            button.append(letter, text);

            button.addEventListener("click", () => {

                selectAnswer(index);

            });

            container.appendChild(button);

        });

        modal.scrollTop = 0;

        icons();

    }

    // ======================================
    // SELECCIONAR RESPUESTA
    // ======================================

    function selectAnswer(selectedIndex) {

        if (answered || finished) return;

        answered = true;

        const question = questions[currentIndex];

        const selected = question.options[selectedIndex];

        const isCorrect = selected.correct;

        const buttons = document.querySelectorAll(

            "#quizOptions .quiz-option"

        );

        buttons.forEach((button, index) => {

            button.disabled = true;

            if (question.options[index].correct) {

                button.classList.add("correct");

            }

            if (

                index === selectedIndex

                && !isCorrect

            ) {

                button.classList.add("incorrect");

            }

        });

        if (isCorrect) {

            correctAnswers++;

        }

        Academy.registerAnswer(isCorrect);

        write(

            "quizXP",

            `${correctAnswers * 50} XP`

        );

        progress(

            "quizProgress",

            (currentIndex + 1) / questions.length * 100

        );

        showFeedback(isCorrect, question);

        const nextButton = $("nextQuestion");

        nextButton.hidden = false;

        nextButton.innerHTML =

            currentIndex === questions.length - 1

                ? `Ver resultados
                   <i data-lucide="trophy"></i>`

                : `Siguiente pregunta
                   <i data-lucide="arrow-right"></i>`;

        icons();

    }

    // ======================================
    // EXPLICACIÓN CIENTÍFICA
    // ======================================

    function showFeedback(isCorrect, question) {

        const feedback = $("quizFeedback");

        const correctOption = question.options.find(

            option => option.correct

        );

        feedback.className =

            `quiz-feedback ${isCorrect ? "correct" : "incorrect"}`;

        feedback.innerHTML = "";

        const title = document.createElement("h4");

        title.textContent = isCorrect

            ? "¡Respuesta correcta! +50 XP"

            : "Respuesta incorrecta";

        feedback.appendChild(title);

        if (!isCorrect) {

            const answer = document.createElement("p");

            answer.textContent =

                `Respuesta correcta: ${correctOption.text}`;

            answer.style.fontWeight = "700";

            answer.style.marginBottom = "10px";

            feedback.appendChild(answer);

        }

        const explanation = document.createElement("p");

        explanation.textContent = question.explanation;

        feedback.appendChild(explanation);

        feedback.hidden = false;

    }

    // ======================================
    // SIGUIENTE PREGUNTA
    // ======================================

    function nextQuestion() {

        if (!answered || finished) return;

        if (currentIndex < questions.length - 1) {

            currentIndex++;

            renderQuestion();

        } else {

            finishQuiz();

        }

    }

    // ======================================
    // MENSAJE SEGÚN RESULTADO
    // ======================================

    function getResultMessage(percentage) {

        if (percentage === 100) {

            return "¡Dominio excepcional! Has demostrado un excelente conocimiento de esta categoría.";

        }

        if (percentage >= 80) {

            return "¡Excelente trabajo! Estás muy cerca de dominar completamente esta área del universo.";

        }

        if (percentage >= 60) {

            return "Buen desempeño. Continúa explorando y reforzando tus conocimientos.";

        }

        if (percentage >= 40) {

            return "Vas por buen camino. Repasa el contenido de esta categoría y vuelve a intentarlo.";

        }

        if (percentage >= 20) {

            return "Todavía hay mucho por descubrir. Regresa a las secciones educativas y continúa aprendiendo.";

        }

        return "Cada error es una oportunidad para aprender. Explora nuevamente esta categoría e inténtalo otra vez.";

    }

    // ======================================
    // FINALIZAR EXAMEN
    // ======================================

    function finishQuiz() {

        if (finished) return;

        finished = true;

        const total = questions.length;

        const percentage = Math.round(

            correctAnswers / total * 100

        );

        const earnedXP = Academy.completeQuiz(

            currentCategory,

            correctAnswers,

            total

        );

        $("quizBody").hidden = true;

        $("quizResults").hidden = false;

        write("resultPercentage", `${percentage}%`);

        write(

            "resultScore",

            `${correctAnswers} de ${total} respuestas correctas`

        );

        write("resultXP", `+${earnedXP} XP`);

        write(

            "resultMessage",

            getResultMessage(percentage)

        );

        const resultIcon = document.querySelector(

            "#quizResults .result-icon"

        );

        let icon = "book-open";

        if (percentage === 100) {

            icon = "trophy";

        } else if (percentage >= 80) {

            icon = "medal";

        } else if (percentage >= 60) {

            icon = "star";

        }

        resultIcon.innerHTML =

            `<i data-lucide="${icon}"></i>`;

        const percentageElement = $("resultPercentage");

        if (percentage === 100) {

            percentageElement.style.color = "#fbbf24";

        } else if (percentage >= 80) {

            percentageElement.style.color = "#54e6a2";

        } else if (percentage >= 60) {

            percentageElement.style.color = "#70b7ff";

        } else if (percentage >= 40) {

            percentageElement.style.color = "#a78bfa";

        } else {

            percentageElement.style.color = "#fb923c";

        }

        modal.scrollTop = 0;

        icons();

    }

    // ======================================
    // CERRAR EXAMEN
    // ======================================

    function closeQuiz() {

        if (!finished && currentCategory !== null) {

            const confirmed = confirm(

                "¿Deseas abandonar el examen? No recibirás la experiencia de este examen incompleto."

            );

            if (!confirmed) return;

        }

        modal.close();

        currentCategory = null;

    }

    // ======================================
    // EVENTOS
    // ======================================

    document.querySelectorAll("[data-quiz]")

        .forEach(button => {

            button.addEventListener("click", () => {

                startQuiz(button.dataset.quiz);

            });

        });

    $("nextQuestion").addEventListener(

        "click",

        nextQuestion

    );

    $("closeQuiz").addEventListener(

        "click",

        closeQuiz

    );

    $("finishQuiz").addEventListener("click", () => {

        modal.close();

        currentCategory = null;

    });

    $("retryQuiz").addEventListener("click", () => {

        if (currentCategory) {

            startQuiz(currentCategory);

        }

    });

    modal.addEventListener("cancel", event => {

        event.preventDefault();

        closeQuiz();

    });

    // ======================================
    // INICIALIZACIÓN
    // ======================================

    console.log(

        "DEEPSPACE | Sistema de exámenes operativo"

    );

})();


/* ==========================================
   DEEPSPACE — ACADEMIA
   PARTE 3: JUEGOS INTERACTIVOS
========================================== */

(() => {

    "use strict";

    const Academy = window.DeepAcademy;

    const { $, write, shuffle, icons } = Academy;

    const modal = $("gameModal");
    const area = $("gameArea");

    let activeGame = null;
    let cleanup = () => {};
    let session = 0;
    let finished = false;

    const planets = [

        { name: "Mercurio", image: "mercurio.jpg",
          hint: "Soy el planeta más cercano al Sol." },

        { name: "Venus", image: "venus.jpg",
          hint: "Tengo la temperatura superficial media más alta." },

        { name: "Tierra", image: "tierra.jpg",
          hint: "Soy el único planeta donde se conoce la existencia de vida." },

        { name: "Marte", image: "marte.jpg",
          hint: "Mi superficie contiene óxido de hierro y tengo dos pequeñas lunas." },

        { name: "Júpiter", image: "jupiter.jpg",
          hint: "Soy el planeta más grande y poseo la Gran Mancha Roja." },

        { name: "Saturno", image: "saturno.jpg",
          hint: "Poseo un espectacular sistema de anillos." },

        { name: "Urano", image: "urano.jpg",
          hint: "Mi eje de rotación está inclinado aproximadamente 98 grados." },

        { name: "Neptuno", image: "neptuno.jpg",
          hint: "Soy el planeta más alejado del Sol." }

    ];

    // ======================================
    // FUNCIONES GENERALES
    // ======================================

    function status(text, score = 0) {

        write("gameStatus", text);
        write("gameScore", `${score} XP`);

    }

    function startGame(game) {

        cleanup();

        cleanup = () => {};

        session++;
        finished = false;
        activeGame = game;

        area.innerHTML = "";

        write("gameTitle", Academy.gameNames[game]);

        status("Preparando desafío...");

        if (!modal.open) {

            modal.showModal();

        }

        const games = {

            order: orderGame,
            identify: identifyGame,
            memory: memoryGame,
            truefalse: trueFalseGame,
            pilot: pilotGame,
            constellations: constellationGame

        };

        games[game]?.();

        modal.scrollTop = 0;

        icons();

    }

    function endGame(xp, message, score = xp) {

        if (finished) return;

        finished = true;

        cleanup();

        const game = activeGame;

        const earned = Academy.completeGame(

            game,
            xp,
            score

        );

        status("Desafío completado", earned);

        area.innerHTML = `

            <div class="game-results">

                <div class="result-icon">

                    <i data-lucide="trophy"></i>

                </div>

                <h2>¡Desafío completado!</h2>

                <p>${message}</p>

                <div class="result-xp">

                    +${earned} XP

                </div>

                <div class="result-actions">

                    <button class="academy-btn" id="playAgain">

                        <i data-lucide="refresh-cw"></i>

                        Volver a jugar

                    </button>

                    <button class="academy-btn-outline" id="exitGame">

                        Finalizar

                    </button>

                </div>

            </div>

        `;

        $("playAgain").onclick = () => startGame(game);

        $("exitGame").onclick = closeGame;

        icons();

    }

    function closeGame() {

        cleanup();

        cleanup = () => {};

        session++;

        activeGame = null;

        modal.close();

        area.innerHTML = "";

    }

    // ======================================
    // JUEGO 1 — ORDENA EL SISTEMA SOLAR
    // ======================================

    function orderGame() {

        let available = shuffle(planets);
        let selected = [];
        let mistakes = 0;

        function render() {

            status(

                `${selected.length} de 8 planetas colocados`,

                0

            );

            area.innerHTML = `

                <p class="game-instructions">

                    Selecciona los planetas desde el más cercano
                    al Sol hasta el más lejano. Puedes tocar un
                    planeta colocado para retirarlo.

                </p>

                <h3>Planetas disponibles</h3>

                <div class="planet-bank">

                    ${available.map(planet => `

                        <button class="planet-tile"
                                data-planet="${planet.name}">

                            <img src="texturas/${planet.image}"
                                 alt="${planet.name}">

                            <span>${planet.name}</span>

                        </button>

                    `).join("")}

                </div>

                <h3>Tu sistema solar</h3>

                <div class="planet-order">

                    ${Array.from({ length: 8 }, (_, i) => {

                        const planet = selected[i];

                        return `

                            <button class="order-slot
                                ${planet ? "filled" : ""}"
                                data-slot="${i}">

                                <span class="slot-number">

                                    ÓRBITA ${i + 1}

                                </span>

                                ${planet ? `

                                    <img src="texturas/${planet.image}"
                                         alt="${planet.name}">

                                    <span>${planet.name}</span>

                                ` : `

                                    <i data-lucide="plus"></i>

                                `}

                            </button>

                        `;

                    }).join("")}

                </div>

                <div class="game-actions">

                    <button class="academy-btn"
                            id="checkOrder"
                            ${selected.length !== 8 ? "disabled" : ""}>

                        Comprobar orden

                    </button>

                    <button class="academy-btn-outline"
                            id="resetOrder">

                        Reiniciar

                    </button>

                </div>

                <div class="quiz-feedback"
                     id="orderFeedback"
                     hidden></div>

            `;

            area.querySelectorAll("[data-planet]")

                .forEach(button => {

                    button.onclick = () => {

                        const index = available.findIndex(

                            p => p.name === button.dataset.planet

                        );

                        selected.push(

                            available.splice(index, 1)[0]

                        );

                        render();

                    };

                });

            area.querySelectorAll("[data-slot]")

                .forEach(button => {

                    button.onclick = () => {

                        const index = Number(button.dataset.slot);

                        if (!selected[index]) return;

                        available.push(

                            selected.splice(index, 1)[0]

                        );

                        render();

                    };

                });

            $("resetOrder").onclick = () => {

                available = shuffle(planets);

                selected = [];

                render();

            };

            $("checkOrder").onclick = () => {

                const correct = selected.every(

                    (planet, i) => planet.name === planets[i].name

                );

                if (correct) {

                    const xp = Math.max(50, 150 - mistakes * 25);

                    endGame(

                        xp,

                        "Has organizado correctamente los ocho planetas del sistema solar.",

                        8

                    );

                    return;

                }

                mistakes++;

                area.querySelectorAll("[data-slot]")

                    .forEach((button, i) => {

                        button.classList.add(

                            selected[i].name === planets[i].name

                                ? "correct"

                                : "incorrect"

                        );

                    });

                $("orderFeedback").hidden = false;

                $("orderFeedback").textContent =

                    "Algunos planetas están en posiciones incorrectas. Revisa las órbitas marcadas en rojo.";

            };

            icons();

        }

        render();

    }

    // ======================================
    // JUEGO 2 — IDENTIFICA EL PLANETA
    // ======================================

    function identifyGame() {

        const rounds = shuffle(planets);

        let index = 0;
        let score = 0;

        function render() {

            const planet = rounds[index];

            const alternatives = shuffle(

                planets.filter(p => p.name !== planet.name)

            ).slice(0, 3);

            const options = shuffle([planet, ...alternatives]);

            status(`Planeta ${index + 1} de 8`, score * 25);

            area.innerHTML = `

                <p class="game-instructions">

                    Observa la superficie del planeta y utiliza
                    la pista para identificarlo.

                </p>

                <div class="identify-display">

                    <div class="identify-planet"
                         style="background-image:
                         url('texturas/${planet.image}')">

                    </div>

                    <p class="identify-hint">

                        ${planet.hint}

                    </p>

                </div>

                <div class="quiz-options">

                    ${options.map(option => `

                        <button class="quiz-option"
                                data-answer="${option.name}">

                            ${option.name}

                        </button>

                    `).join("")}

                </div>

                <div id="identifyFeedback"
                     class="quiz-feedback"
                     hidden></div>

                <button class="academy-btn"
                        id="identifyNext"
                        style="margin-top:20px;width:100%"
                        hidden>

                    Continuar

                </button>

            `;

            area.querySelectorAll("[data-answer]")

                .forEach(button => {

                    button.onclick = () => {

                        const correct =

                            button.dataset.answer === planet.name;

                        if (correct) score++;

                        area.querySelectorAll("[data-answer]")

                            .forEach(option => {

                                option.disabled = true;

                                if (option.dataset.answer === planet.name) {

                                    option.classList.add("correct");

                                }

                            });

                        if (!correct) {

                            button.classList.add("incorrect");

                        }

                        const feedback = $("identifyFeedback");

                        feedback.hidden = false;

                        feedback.classList.add(

                            correct ? "correct" : "incorrect"

                        );

                        feedback.textContent = correct

                            ? `¡Correcto! Es ${planet.name}. +25 XP`

                            : `La respuesta correcta es ${planet.name}.`;

                        status(

                            `Planeta ${index + 1} de 8`,

                            score * 25

                        );

                        $("identifyNext").hidden = false;

                    };

                });

            $("identifyNext").onclick = () => {

                index++;

                if (index === rounds.length) {

                    endGame(

                        score * 25,

                        `Identificaste correctamente ${score} de 8 planetas.`,

                        score

                    );

                } else {

                    render();

                }

            };

        }

        render();

    }

    // ======================================
    // JUEGO 3 — MEMORIA CÓSMICA
    // ======================================

    function memoryGame() {

        const objects = [

            { name: "Andrómeda", image: "img/andromeda.png" },

            { name: "Nebulosa de Orión", image: "img/orion.png" },

            { name: "Pilares de la creación", image: "img/pilares.png" },

            { name: "Agujero negro", image: "img/m87.png" },

            { name: "Betelgeuse", image: "img/betelgeuse.png" },

            { name: "Supernova", image: "img/supernova.png" },

            { name: "Marte", image: "texturas/marte.jpg" },

            { name: "Júpiter", image: "texturas/jupiter.jpg" }

        ];

        const cards = shuffle(

            objects.flatMap((object, index) => [

                { ...object, pair: index },

                { ...object, pair: index }

            ])

        );

        let first = null;
        let locked = false;
        let matches = 0;
        let moves = 0;
        let timer;

        cleanup = () => clearTimeout(timer);

        status("0 de 8 parejas", 0);

        area.innerHTML = `

            <p class="game-instructions">

                Encuentra las ocho parejas de objetos astronómicos.
                Intenta hacerlo con la menor cantidad de movimientos.

            </p>

            <div class="memory-grid">

                ${cards.map((card, index) => `

                    <button class="memory-card"
                            data-card="${index}"
                            aria-label="Carta ${index + 1}">

                        <div class="memory-front">

                            <i data-lucide="sparkles"></i>

                        </div>

                        <div class="memory-back">

                            <img src="${card.image}" alt="">

                            <span>${card.name}</span>

                        </div>

                    </button>

                `).join("")}

            </div>

            <p class="game-instructions"
               style="margin-top:20px;text-align:center"
               id="memoryMoves">

                Movimientos: 0

            </p>

        `;

        const buttons = [

            ...area.querySelectorAll(".memory-card")

        ];

        buttons.forEach((button, index) => {

            button.onclick = () => {

                if (

                    locked ||

                    button.classList.contains("matched") ||

                    first === index

                ) return;

                button.classList.add("flipped");

                button.setAttribute(

                    "aria-label",

                    cards[index].name

                );

                if (first === null) {

                    first = index;

                    return;

                }

                moves++;

                write("memoryMoves", `Movimientos: ${moves}`);

                const previous = first;

                first = null;

                if (cards[previous].pair === cards[index].pair) {

                    buttons[previous].classList.add("matched");

                    button.classList.add("matched");

                    buttons[previous].disabled = true;

                    button.disabled = true;

                    matches++;

                    status(`${matches} de 8 parejas`, matches * 25);

                    if (matches === 8) {

                        const xp = Math.max(

                            80,

                            200 - Math.max(0, moves - 12) * 5

                        );

                        timer = setTimeout(() => {

                            endGame(

                                xp,

                                `Encontraste las ocho parejas en ${moves} movimientos.`,

                                8

                            );

                        }, 500);

                    }

                } else {

                    locked = true;

                    timer = setTimeout(() => {

                        buttons[previous].classList.remove("flipped");

                        button.classList.remove("flipped");

                        buttons[previous].setAttribute(

                            "aria-label",

                            `Carta ${previous + 1}`

                        );

                        button.setAttribute(

                            "aria-label",

                            `Carta ${index + 1}`

                        );

                        locked = false;

                    }, 850);

                }

            };

        });

        icons();

    }

    // ======================================
    // JUEGO 4 — VERDADERO O FALSO
    // ======================================

    function trueFalseGame() {

        const statements = shuffle([

            {
                text: "El Sol es una estrella.",
                answer: true,
                explanation: "El Sol es una estrella de secuencia principal de tipo espectral G."
            },

            {
                text: "En el vacío, el sonido puede propagarse normalmente.",
                answer: false,
                explanation: "El sonido necesita un medio material para propagarse."
            },

            {
                text: "La Luna produce su propia luz visible.",
                answer: false,
                explanation: "La Luna refleja principalmente la luz del Sol."
            },

            {
                text: "Júpiter posee más masa que la Tierra.",
                answer: true,
                explanation: "Júpiter tiene aproximadamente 318 veces la masa terrestre."
            },

            {
                text: "Un año luz es una unidad de tiempo.",
                answer: false,
                explanation: "Un año luz mide distancia, no tiempo."
            },

            {
                text: "Marte posee dos lunas naturales.",
                answer: true,
                explanation: "Sus dos lunas son Fobos y Deimos."
            },

            {
                text: "La gravedad desaparece completamente en la Estación Espacial Internacional.",
                answer: false,
                explanation: "La estación y sus astronautas se encuentran en caída libre orbital."
            },

            {
                text: "Las estrellas azules suelen ser más calientes que las rojas.",
                answer: true,
                explanation: "El color de una estrella está relacionado con su temperatura superficial."
            },

            {
                text: "Franklin Chang Díaz participó en siete misiones espaciales.",
                answer: true,
                explanation: "El astronauta costarricense realizó siete vuelos del transbordador espacial."
            },

            {
                text: "El Sol terminará su vida como un agujero negro.",
                answer: false,
                explanation: "El Sol terminará su evolución como una enana blanca."
            }

        ]);

        let index = 0;
        let correct = 0;

        function render() {

            const item = statements[index];

            status(`Afirmación ${index + 1} de 10`, correct * 25);

            area.innerHTML = `

                <p class="game-instructions">

                    Determina si la siguiente afirmación científica
                    es verdadera o falsa.

                </p>

                <div class="truefalse-question">

                    <h3>${item.text}</h3>

                </div>

                <div class="truefalse-options">

                    <button class="true-button" id="trueAnswer">

                        <i data-lucide="check-circle"></i>

                        Verdadero

                    </button>

                    <button class="false-button" id="falseAnswer">

                        <i data-lucide="x-circle"></i>

                        Falso

                    </button>

                </div>

                <div class="quiz-feedback"
                     id="tfFeedback"
                     hidden></div>

                <button class="academy-btn"
                        id="tfNext"
                        style="margin-top:20px;width:100%"
                        hidden>

                    Continuar

                </button>

            `;

            function answer(value) {

                $("trueAnswer").disabled = true;

                $("falseAnswer").disabled = true;

                const success = value === item.answer;

                if (success) correct++;

                const feedback = $("tfFeedback");

                feedback.hidden = false;

                feedback.classList.add(

                    success ? "correct" : "incorrect"

                );

                feedback.innerHTML = `

                    <h4>${success ? "¡Correcto! +25 XP" : "Incorrecto"}</h4>

                    <p>${item.explanation}</p>

                `;

                status(

                    `Afirmación ${index + 1} de 10`,

                    correct * 25

                );

                $("tfNext").hidden = false;

            }

            $("trueAnswer").onclick = () => answer(true);

            $("falseAnswer").onclick = () => answer(false);

            $("tfNext").onclick = () => {

                index++;

                if (index === statements.length) {

                    endGame(

                        correct * 25,

                        `Acertaste ${correct} de las 10 afirmaciones científicas.`,

                        correct

                    );

                } else {

                    render();

                }

            };

            icons();

        }

        render();

    }

    // ======================================
    // JUEGO 5 — PILOTO ESPACIAL
    // ======================================

    function pilotGame() {

        status("Preparado para despegar", 0);

        area.innerHTML = `

            <p class="game-instructions">

                Pilota tu nave a través de un campo de asteroides.
                Sobrevive durante 30 segundos para completar
                la misión y obtener 300 XP.

                Utiliza las flechas del teclado, A y D,
                o los controles inferiores.

            </p>

            <div class="pilot-hud">

                <span>Tiempo: <strong id="pilotTime">0 s</strong></span>

                <span>Integridad: <strong id="pilotLives">100%</strong></span>

            </div>

            <div class="pilot-container">

                <canvas id="pilotCanvas"
                        width="800"
                        height="440"></canvas>

            </div>

            <div class="pilot-controls">

                <button class="pilot-control"
                        id="pilotLeft"
                        aria-label="Mover a la izquierda">

                    <i data-lucide="arrow-left"></i>

                </button>

                <button class="academy-btn"
                        id="pilotStart">

                    <i data-lucide="rocket"></i>

                    Despegar

                </button>

                <button class="pilot-control"
                        id="pilotRight"
                        aria-label="Mover a la derecha">

                    <i data-lucide="arrow-right"></i>

                </button>

            </div>

        `;

        const canvas = $("pilotCanvas");
        const ctx = canvas.getContext("2d");

        const W = canvas.width;
        const H = canvas.height;

        const keys = { left: false, right: false };

        const ship = {

            x: W / 2,
            y: H - 65,
            radius: 17

        };

        const stars = Array.from({ length: 120 }, () => ({

            x: Math.random() * W,

            y: Math.random() * H,

            size: Math.random() * 2 + .4,

            speed: Math.random() * 90 + 20

        }));

        let asteroids = [];
        let lives = 3;
        let elapsed = 0;
        let spawnTimer = 0;
        let invincible = 0;
        let running = false;
        let frame;
        let lastTime = 0;

        function drawShip() {

            ctx.save();

            ctx.translate(ship.x, ship.y);

            if (

                invincible > 0 &&

                Math.floor(invincible * 10) % 2 === 0

            ) {

                ctx.globalAlpha = .35;

            }

            // Propulsión

            const flame = 20 + Math.random() * 15;

            ctx.fillStyle = "#70d6ff";

            ctx.beginPath();

            ctx.moveTo(-8, 15);

            ctx.lineTo(0, 15 + flame);

            ctx.lineTo(8, 15);

            ctx.fill();

            // Cuerpo de la nave

            ctx.shadowColor = "#70d6ff";

            ctx.shadowBlur = 15;

            ctx.fillStyle = "#e4edff";

            ctx.beginPath();

            ctx.moveTo(0, -27);

            ctx.lineTo(22, 20);

            ctx.lineTo(0, 11);

            ctx.lineTo(-22, 20);

            ctx.closePath();

            ctx.fill();

            ctx.shadowBlur = 0;

            ctx.fillStyle = "#528bff";

            ctx.beginPath();

            ctx.ellipse(0, -3, 5, 10, 0, 0, Math.PI * 2);

            ctx.fill();

            ctx.restore();

        }

        function drawAsteroid(asteroid) {

            ctx.save();

            ctx.translate(asteroid.x, asteroid.y);

            ctx.rotate(asteroid.rotation);

            ctx.beginPath();

            asteroid.shape.forEach((radius, index) => {

                const angle = index / asteroid.shape.length

                    * Math.PI * 2;

                const x = Math.cos(angle) * radius;

                const y = Math.sin(angle) * radius;

                if (index === 0) ctx.moveTo(x, y);

                else ctx.lineTo(x, y);

            });

            ctx.closePath();

            const gradient = ctx.createRadialGradient(

                -asteroid.radius / 3,

                -asteroid.radius / 3,

                1,

                0, 0,

                asteroid.radius

            );

            gradient.addColorStop(0, "#a8a3a1");

            gradient.addColorStop(.6, "#625c60");

            gradient.addColorStop(1, "#302e36");

            ctx.fillStyle = gradient;

            ctx.fill();

            ctx.strokeStyle = "#858087";

            ctx.stroke();

            ctx.restore();

        }

        function spawnAsteroid() {

            const radius = 14 + Math.random() * 23;

            asteroids.push({

                x: radius + Math.random() * (W - radius * 2),

                y: -radius,

                radius,

                speed: 110 + Math.random() * 110 + elapsed * 3,

                rotation: Math.random() * Math.PI * 2,

                rotationSpeed: Math.random() * 2 - 1,

                shape: Array.from(

                    { length: 10 },

                    () => radius * (.75 + Math.random() * .25)

                )

            });

        }

        function draw(dt = 0) {

            ctx.fillStyle = "#020611";

            ctx.fillRect(0, 0, W, H);

            stars.forEach(star => {

                star.y += star.speed * dt;

                if (star.y > H) star.y = 0;

                ctx.fillStyle = "#b7c9ee";

                ctx.globalAlpha = .35 + star.size / 4;

                ctx.fillRect(

                    star.x, star.y,

                    star.size, star.size

                );

            });

            ctx.globalAlpha = 1;

            asteroids.forEach(drawAsteroid);

            drawShip();

            if (!running) {

                ctx.fillStyle = "rgba(2,6,17,.65)";

                ctx.fillRect(0, 0, W, H);

                ctx.textAlign = "center";

                ctx.fillStyle = "#e8e5ff";

                ctx.font = "bold 25px Arial";

                ctx.fillText("MISIÓN DE SUPERVIVENCIA", W / 2, H / 2);

                ctx.fillStyle = "#a78bfa";

                ctx.font = "16px Arial";

                ctx.fillText("Presiona Despegar para comenzar", W / 2, H / 2 + 35);

            }

        }

        function finishPilot(success) {

            running = false;

            cancelAnimationFrame(frame);

            if (success) {

                endGame(

                    300,

                    "Sobreviviste 30 segundos al campo de asteroides. ¡Excelente pilotaje!",

                    30

                );

            } else {

                status("Nave destruida", 0);

                area.innerHTML = `

                    <div class="game-results">

                        <div class="result-icon">

                            <i data-lucide="shield-alert"></i>

                        </div>

                        <h2>Misión interrumpida</h2>

                        <p>

                            Sobreviviste ${Math.floor(elapsed)} de 30 segundos.

                            Intenta nuevamente para completar el desafío.

                        </p>

                        <div class="result-actions">

                            <button class="academy-btn" id="pilotRetry">

                                Volver a intentar

                            </button>

                            <button class="academy-btn-outline"
                                    id="pilotExit">

                                Salir

                            </button>

                        </div>

                    </div>

                `;

                $("pilotRetry").onclick = () => startGame("pilot");

                $("pilotExit").onclick = closeGame;

                icons();

            }

        }

        function loop(time) {

            if (!running) return;

            const dt = Math.min(

                (time - lastTime) / 1000,

                .05

            );

            lastTime = time;

            elapsed += dt;

            invincible = Math.max(0, invincible - dt);

            if (keys.left) ship.x -= 330 * dt;

            if (keys.right) ship.x += 330 * dt;

            ship.x = Math.max(25, Math.min(W - 25, ship.x));

            spawnTimer += dt;

            if (spawnTimer >= Math.max(.22, .65 - elapsed * .012)) {

                spawnAsteroid();

                spawnTimer = 0;

            }

            for (const asteroid of asteroids) {

                asteroid.y += asteroid.speed * dt;

                asteroid.rotation += asteroid.rotationSpeed * dt;

                const distance = Math.hypot(

                    asteroid.x - ship.x,

                    asteroid.y - ship.y

                );

                if (

                    distance < asteroid.radius + ship.radius &&

                    invincible === 0

                ) {

                    lives--;

                    invincible = 1.4;

                    asteroid.y = H + 100;

                }

            }

            asteroids = asteroids.filter(

                asteroid => asteroid.y < H + 70

            );

            write("pilotTime", `${Math.floor(elapsed)} s`);

            write("pilotLives", `${Math.round(lives / 3 * 100)}%`);

            status(

                "Atravesando campo de asteroides",

                Math.min(300, Math.floor(elapsed) * 10)

            );

            if (lives <= 0) {

                finishPilot(false);

                return;

            }

            if (elapsed >= 30) {

                finishPilot(true);

                return;

            }

            draw(dt);

            frame = requestAnimationFrame(loop);

        }

        function keyDown(event) {

            if (!running) return;

            const key = event.key.toLowerCase();

            if (key === "arrowleft" || key === "a") {

                keys.left = true;

                event.preventDefault();

            }

            if (key === "arrowright" || key === "d") {

                keys.right = true;

                event.preventDefault();

            }

        }

        function keyUp(event) {

            const key = event.key.toLowerCase();

            if (key === "arrowleft" || key === "a") {

                keys.left = false;

            }

            if (key === "arrowright" || key === "d") {

                keys.right = false;

            }

        }

        function releaseKeys() {

            keys.left = false;

            keys.right = false;

        }

        document.addEventListener("keydown", keyDown);

        document.addEventListener("keyup", keyUp);

        window.addEventListener("blur", releaseKeys);

        function bindControl(id, direction) {

            const button = $(id);

            button.onpointerdown = event => {

                button.setPointerCapture(event.pointerId);

                keys[direction] = true;

            };

            button.onpointerup = () => {

                keys[direction] = false;

            };

            button.onpointercancel = () => {

                keys[direction] = false;

            };

            button.onlostpointercapture = () => {

                keys[direction] = false;

            };

        }

        bindControl("pilotLeft", "left");

        bindControl("pilotRight", "right");

        $("pilotStart").onclick = () => {

            if (running) return;

            running = true;

            $("pilotStart").disabled = true;

            $("pilotStart").textContent = "En vuelo";

            lastTime = performance.now();

            frame = requestAnimationFrame(loop);

        };

        cleanup = () => {

            running = false;

            cancelAnimationFrame(frame);

            document.removeEventListener("keydown", keyDown);

            document.removeEventListener("keyup", keyUp);

            window.removeEventListener("blur", releaseKeys);

        };

        draw();

        icons();

    }

    // ======================================
    // JUEGO 6 — CONSTELACIONES
    // ======================================

    function constellationGame() {

        const constellations = [

            {

                name: "Osa Mayor",

                hint: "Conecta las siete estrellas del conocido asterismo del Gran Carro.",

                stars: [

                    [120, 100], [205, 125], [285, 155],

                    [370, 175], [520, 140], [550, 280],

                    [390, 300]

                ],

                edges: [

                    [0,1], [1,2], [2,3],

                    [3,4], [4,5], [5,6], [6,3]

                ]

            },

            {

                name: "Casiopea",

                hint: "Sus cinco estrellas principales forman una figura parecida a una W.",

                stars: [

                    [100, 125], [235, 300], [370, 115],

                    [500, 270], [660, 100]

                ],

                edges: [

                    [0,1], [1,2], [2,3], [3,4]

                ]

            },

            {

                name: "Orión",

                hint: "Identifica las tres estrellas centrales del cinturón de Orión y completa su figura.",

                stars: [

                    [245, 70], [530, 95],

                    [310, 210], [380, 220], [450, 230],

                    [220, 350], [540, 365]

                ],

                edges: [

                    [0,1], [0,2], [1,4],

                    [2,3], [3,4], [2,5],

                    [4,6], [5,6]

                ]

            },

            {

                name: "Cruz del Sur",

                hint: "Forma una cruz conectando sus dos ejes principales.",

                stars: [

                    [370, 65], [405, 360],

                    [220, 185], [550, 200]

                ],

                edges: [

                    [0,1], [2,3]

                ]

            }

        ];

        let index = 0;

        let selected = null;

        let connected = [];

        let message = "";

        const backgroundStars = Array.from(

            { length: 150 },

            () => ({

                x: Math.random() * 760,

                y: Math.random() * 420,

                radius: Math.random() * 1.5 + .2

            })

        );

        function render() {

            const constellation = constellations[index];

            selected = null;

            connected = [];

            message = "";

            status(

                `Constelación ${index + 1} de 4`,

                index * 50

            );

            area.innerHTML = `

                <p class="game-instructions">

                    Selecciona dos estrellas para unirlas.
                    Completa todas las líneas de la figura.
                    Las líneas punteadas sirven como guía.

                </p>

                <div class="constellation-info">

                    <h3>${constellation.name}</h3>

                    <span id="constellationProgress">

                        0 / ${constellation.edges.length} conexiones

                    </span>

                </div>

                <div class="constellation-container">

                    <canvas id="constellationCanvas"
                            width="760"
                            height="420"></canvas>

                </div>

                <p class="constellation-hint">

                    ${constellation.hint}

                </p>

                <p id="constellationMessage"
                   class="constellation-hint"></p>

                <div class="game-actions">

                    <button class="academy-btn-outline"
                            id="resetConstellation">

                        Reiniciar figura

                    </button>

                    <button class="academy-btn"
                            id="nextConstellation"
                            disabled>

                        Continuar

                    </button>

                </div>

            `;

            const canvas = $("constellationCanvas");

            const ctx = canvas.getContext("2d");

            function draw() {

                ctx.fillStyle = "#030611";

                ctx.fillRect(0, 0, canvas.width, canvas.height);

                backgroundStars.forEach(star => {

                    ctx.beginPath();

                    ctx.arc(

                        star.x, star.y,

                        star.radius,

                        0, Math.PI * 2

                    );

                    ctx.fillStyle = "#64779b";

                    ctx.fill();

                });

                // Líneas de referencia

                ctx.setLineDash([5, 9]);

                ctx.strokeStyle = "rgba(167,139,250,.28)";

                ctx.lineWidth = 2;

                constellation.edges.forEach(([a, b]) => {

                    ctx.beginPath();

                    ctx.moveTo(...constellation.stars[a]);

                    ctx.lineTo(...constellation.stars[b]);

                    ctx.stroke();

                });

                ctx.setLineDash([]);

                // Conexiones correctas

                ctx.strokeStyle = "#70d6ff";

                ctx.lineWidth = 3;

                ctx.shadowColor = "#70d6ff";

                ctx.shadowBlur = 12;

                connected.forEach(([a, b]) => {

                    ctx.beginPath();

                    ctx.moveTo(...constellation.stars[a]);

                    ctx.lineTo(...constellation.stars[b]);

                    ctx.stroke();

                });

                ctx.shadowBlur = 0;

                // Estrellas principales

                constellation.stars.forEach(([x, y], i) => {

                    const glow = ctx.createRadialGradient(

                        x, y, 1, x, y, 23

                    );

                    glow.addColorStop(0, "rgba(160,190,255,.8)");

                    glow.addColorStop(1, "rgba(160,190,255,0)");

                    ctx.fillStyle = glow;

                    ctx.beginPath();

                    ctx.arc(x, y, 23, 0, Math.PI * 2);

                    ctx.fill();

                    ctx.fillStyle = i === selected

                        ? "#fbbf24"

                        : "#edf4ff";

                    ctx.beginPath();

                    ctx.arc(x, y, 6, 0, Math.PI * 2);

                    ctx.fill();

                    if (i === selected) {

                        ctx.strokeStyle = "#fbbf24";

                        ctx.lineWidth = 2;

                        ctx.beginPath();

                        ctx.arc(x, y, 13, 0, Math.PI * 2);

                        ctx.stroke();

                    }

                });

                write(

                    "constellationProgress",

                    `${connected.length} / ${constellation.edges.length} conexiones`

                );

                write("constellationMessage", message);

            }

            function sameEdge(edge, a, b) {

                return (

                    edge[0] === a && edge[1] === b

                ) || (

                    edge[0] === b && edge[1] === a

                );

            }

            canvas.onclick = event => {

                const rect = canvas.getBoundingClientRect();

                const x = (event.clientX - rect.left)

                    * canvas.width / rect.width;

                const y = (event.clientY - rect.top)

                    * canvas.height / rect.height;

                const hit = constellation.stars.findIndex(

                    ([sx, sy]) => Math.hypot(x - sx, y - sy) < 27

                );

                if (hit < 0) return;

                if (selected === null) {

                    selected = hit;

                    message = "Selecciona otra estrella.";

                } else if (selected === hit) {

                    selected = null;

                    message = "";

                } else {

                    const valid = constellation.edges.find(

                        edge => sameEdge(edge, selected, hit)

                    );

                    const exists = connected.some(

                        edge => sameEdge(edge, selected, hit)

                    );

                    if (valid && !exists) {

                        connected.push(valid);

                        message = "¡Conexión correcta!";

                    } else if (exists) {

                        message = "Esta conexión ya está completa.";

                    } else {

                        message = "Esa línea no pertenece a la figura.";

                    }

                    selected = null;

                }

                if (connected.length === constellation.edges.length) {

                    message = `¡Has completado ${constellation.name}!`;

                    $("nextConstellation").disabled = false;

                    status(

                        `Constelación ${index + 1} de 4 completada`,

                        (index + 1) * 50

                    );

                }

                draw();

            };

            $("resetConstellation").onclick = () => {

                connected = [];

                selected = null;

                message = "";

                $("nextConstellation").disabled = true;

                status(

                    `Constelación ${index + 1} de 4`,

                    index * 50

                );

                draw();

            };

            $("nextConstellation").onclick = () => {

                index++;

                if (index === constellations.length) {

                    endGame(

                        200,

                        "Has completado las cuatro figuras estelares. ¡Ya eres un cartógrafo del cielo!",

                        4

                    );

                } else {

                    render();

                }

            };

            draw();

        }

        render();

    }

    // ======================================
    // EVENTOS GENERALES
    // ======================================

    document.querySelectorAll("[data-game]")

        .forEach(button => {

            button.addEventListener("click", () => {

                startGame(button.dataset.game);

            });

        });

    $("closeGame").addEventListener("click", closeGame);

    modal.addEventListener("cancel", event => {

        event.preventDefault();

        closeGame();

    });

    console.log(

        "DEEPSPACE | Los seis juegos interactivos están operativos"

    );

})();
