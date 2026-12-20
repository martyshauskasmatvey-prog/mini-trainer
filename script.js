// ============================================================================
// Тренажёр: Python, цифровая гигиена, сети и терминал
// Чистый JS, без зависимостей. Работает локально и на GitHub Pages.
// ============================================================================

// URL для отправки отчётов через GitHub Issues
// Замените <твой-логин> на свой GitHub username
const GITHUB_ISSUES_URL = "https://github.com/martyshauskasmatvey-prog/mini-trainer/issues/new";

// ============ База вопросов (36 штук) ============
const QUESTION_BANK = [
    // ---------- PYTHON (12) ----------
    {
        id: 'py-01',
        topic: 'python',
        question: 'Как создать переменную в Python?',
        answers: ['variable = 10', 'var variable = 10', 'v := 10', 'let variable = 10'],
        correct: 0,
        explanation: 'В Python переменные создаются простым присваиванием: <code>variable = 10</code>. Ключевые слова var/let не используются — подвох в том, что новички часто пишут их из других языков.'
    },
    {
        id: 'py-02',
        topic: 'python',
        question: 'Какой тип данных у значения 3.14 в Python?',
        answers: ['int', 'float', 'double', 'decimal'],
        correct: 1,
        explanation: 'Числа с плавающей точкой в Python — <code>float</code>. Целые — <code>int</code>. Подвох: в C-like языках было бы <code>double</code>, но в Python всё проще.'
    },
    {
        id: 'py-03',
        topic: 'python',
        question: 'Как написать однострочный комментарий в Python?',
        answers: ['// комментарий', '/* комментарий */', '# комментарий', '-- комментарий'],
        correct: 2,
        explanation: 'Однострочные комментарии в Python начинаются с <code>#</code>. Многострочные — в тройных кавычках <code>""" """</code>. Подвох: <code>//</code> — это Java/C++, не Python.'
    },
    {
        id: 'py-04',
        topic: 'python',
        question: 'Какая команда выведет текст в консоль Python 3?',
        answers: ['echo("Привет")', 'print("Привет")', 'console.log("Привет")', 'system("Привет")'],
        correct: 1,
        explanation: 'Для вывода в консоль Python 3 используется <code>print()</code>. Подвох: <code>echo</code> — это bash, <code>console.log</code> — JavaScript.'
    },
    {
        id: 'py-05',
        topic: 'python',
        question: 'Что возвращает функция len() в Python?',
        answers: [
            'Возводит число в степень',
            'Длину объекта (строки, списка и т.д.)',
            'Очищает консоль',
            'Создаёт новый список'
        ],
        correct: 1,
        explanation: '<code>len()</code> возвращает количество элементов: <code>len("hello")</code> → 5. Подвох: не путать с математической функцией длины в других контекстах.'
    },
    {
        id: 'py-06',
        topic: 'python',
        question: 'Что делает ключевое слово if в Python?',
        answers: [
            'Создаёт функцию',
            'Условие: выполнит блок кода, если выражение True',
            'Импортирует модуль',
            'Комментирует строку'
        ],
        correct: 1,
        explanation: '<code>if</code> — условный оператор. Код внутри выполняется только если условие истинно: <code>if x > 0:</code>. Подвох: после <code>if</code> обязана быть <code>:</code>.'
    },
    {
        id: 'py-07',
        topic: 'python',
        question: 'Что такое список (list) в Python?',
        answers: [
            'Тип данных для хранения нескольких значений',
            'Функция печати',
            'Тип файла',
            'Ошибка синтаксиса'
        ],
        correct: 0,
        explanation: 'Список <code>list</code> — упорядоченная изменяемая коллекция: <code>my_list = [1, 2, 3]</code>. Элементы по индексу: <code>my_list[0]</code> → 1.'
    },
    {
        id: 'py-08',
        topic: 'python',
        question: 'Как правильно объявить функцию в Python?',
        answers: ['function myFunc() { }', 'def myFunc():', 'func myFunc()', 'void myFunc()'],
        correct: 1,
        explanation: 'Функции в Python объявляются через <code>def</code>: <code>def my_func():</code>. Подвох: <code>function</code> — JavaScript, <code>void</code> — C/C++.'
    },
    {
        id: 'py-09',
        topic: 'python',
        question: 'Как получить доступ к первому элементу списка my_list?',
        answers: ['my_list[1]', 'my_list.first()', 'my_list[0]', 'my_list→0'],
        correct: 2,
        explanation: 'Индексация в Python начинается с <code>0</code>: <code>my_list[0]</code> — первый элемент. Подвох: в некоторых языках (Lua, MATLAB) индексация с 1.'
    },
    {
        id: 'py-10',
        topic: 'python',
        question: 'Какой метод добавит элемент в конец списка?',
        answers: ['list.add()', 'list.append()', 'list.push()', 'list.insert()'],
        correct: 1,
        explanation: '<code>list.append(x)</code> добавляет элемент в конец. <code>push</code> — JavaScript, <code>add</code> —Set в Python. Подвох: <code>insert</code> требует индекс.'
    },
    {
        id: 'py-11',
        topic: 'python',
        question: 'Как импортировать модуль math в Python?',
        answers: ['include math', 'import math', 'using math;', '#import math'],
        correct: 1,
        explanation: '<code>import math</code> — стандартный способ. <code>include</code> — C, <code>using</code> — C#. Подвох: <code>#import</code> — Objective-C.'
    },
    {
        id: 'py-12',
        topic: 'python',
        question: 'Что выведет код: print(type(42))?',
        answers: ['<class \'int\'>', '<class \'float\'>', '<class \'str\'>', 'Ошибка'],
        correct: 0,
        explanation: '<code>type(42)</code> возвращает <code>&lt;class \'int\'&gt;</code>, потому что 42 — целое число. Подвох: 42.0 был бы <code>float</code>.'
    },

    // ---------- Цифровая гигиена (12) ----------
    {
        id: 'hg-01',
        topic: 'hygiene',
        question: 'Какой пароль надёжнее?',
        answers: ['123456', 'password', 'qwerty123', 'Tr0ub4dour&3!'],
        correct: 3,
        explanation: '<code>Tr0ub4dour&3!</code> — длинный, с разным регистром, цифрами и спецсимволами. Остальные есть в топ-списках взломанных паролей.'
    },
    {
        id: 'hg-02',
        topic: 'hygiene',
        question: 'Что такое EXIF-данные в фото?',
        answers: [
            'Вирус в изображении',
            'Метаданные: модель камеры, GPS, дата съёмки',
            'Формат сжатия фото',
            'Водяной знак фотографа'
        ],
        correct: 1,
        explanation: 'EXIF — метаданные фото. Могут содержать GPS-координаты! Перед публикацией удаляйте их offline-утилитой.'
    },
    {
        id: 'hg-03',
        topic: 'hygiene',
        question: 'Как безопасно хранить пароли на сайте?',
        answers: [
            'В базе данных в открытом виде',
            'В localStorage браузера',
            'Хешировать с солью (bcrypt, Argon2)',
            'Прислать пользователю на email'
        ],
        correct: 2,
        explanation: 'Пароли всегда хешируются с солью (bcrypt, Argon2). Никогда не храните в открытом виде или в localStorage!'
    },
    {
        id: 'hg-04',
        topic: 'hygiene',
        question: 'Что НЕ следует делать при цифровой гигиене?',
        answers: [
            'Использовать уникальные пароли для каждого сайта',
            'Включать двухфакторную аутентификацию',
            'Публиковать фото с геотегами',
            'Регулярно обновлять ПО'
        ],
        correct: 2,
        explanation: 'Публикация фото с EXIF/GPS раскрывает местоположение. Удаляйте метаданные перед загрузкой!'
    },
    {
        id: 'hg-05',
        topic: 'hygiene',
        question: 'Что такое фишинг?',
        answers: [
            'Вид рыбалки в интернете',
            'Мошенничество через поддельные сайты/письма для кражи данных',
            'Быстрый интернет',
            'Тип антивируса'
        ],
        correct: 1,
        explanation: 'Фишинг — подделка сайтов или писем под доверенные источники, чтобы украсть пароли и данные. Проверяйте адрес сайта!'
    },
    {
        id: 'hg-06',
        topic: 'hygiene',
        question: 'Зачем нужна двухфакторная аутентификация (2FA)?',
        answers: [
            'Для красоты интерфейса',
            'Дополнительный слой безопасности: пароль + код из приложения/SMS',
            'Для ускорения входа',
            'Замена пароля'
        ],
        correct: 1,
        explanation: '2FA добавляет второй фактор: даже если пароль украли, без кода из приложения/SMS войти не смогут.'
    },
    {
        id: 'hg-07',
        topic: 'hygiene',
        question: 'Что делать, если вы заметили утечку своих данных?',
        answers: [
            'Ничего, это нормально',
            'Сменить все пароли, включить 2FA, проверить аккаунты',
            'Удалить все соцсети',
            'Подождать, сами восстановятся'
        ],
        correct: 1,
        explanation: 'При утечке: срочно смените пароли (особенно где использовали тот же), включите 2FA, проверьте активные сессии.'
    },
    {
        id: 'hg-08',
        topic: 'hygiene',
        question: 'Что такое VPN и зачем он нужен?',
        answers: [
            'Виртуальный частный сервер для игр',
            'Шифрованное соединение через удалённый сервер для приватности',
            'Блокировщик рекламы',
            'Антивирус'
        ],
        correct: 1,
        explanation: 'VPN создаёт шифрованный туннель через удалённый сервер. Скрывает ваш IP и шифрует трафик, особенно на公共 Wi-Fi.'
    },
    {
        id: 'hg-09',
        topic: 'hygiene',
        question: 'Как проверить надёжность пароля offline?',
        answers: [
            'Отправить на онлайн-сервис проверки',
            'Локально посчитать длину и разнообразие символов',
            'Спросить у бота в Telegram',
            'Загуглить "проверка пароля"'
        ],
        correct: 1,
        explanation: 'Надёжные пароли проверяются локально: длина ≥ 12, mix регистров/цifr/символов. Никогда не отправляйте пароли на сторонние сайты!'
    },
    {
        id: 'hg-10',
        topic: 'hygiene',
        question: 'Что такое куки (cookies) и почему их нужно очищать?',
        answers: [
            'Файлы с печеньем на диске',
            'Маленькие данные о сессии на сайте, могут хранить токены авторизации',
            'Вредоносный код',
            'Настройки браузера'
        ],
        correct: 1,
        explanation: 'Куки хранят данные сессии. Если украдут токен из cookies — могут угнать вашу сессию. Очищайте их периодически.'
    },
    {
        id: 'hg-11',
        topic: 'hygiene',
        question: 'Что такое бэкап и зачем он нужен?',
        answers: [
            'Копия важных данных на другом носителе для восстановления',
            'Резервная копия сайта',
            'Архив фотографий',
            'Название антивируса'
        ],
        correct: 0,
        explanation: 'Бэкап — копия данных на другом носителе. При потере или шифровальщике восстановите данные из бэкапа.'
    },
    {
        id: 'hg-12',
        topic: 'hygiene',
        question: 'Почему не стоит использовать один пароль для всех сайтов?',
        answers: [
            'Неудобно запоминать',
            'Если взломают один сайт — будут скомпрометированы все аккаунты',
            'Браузер не поддерживает',
            'Это требование законов'
        ],
        correct: 1,
        explanation: 'Credential stuffing: взломанные пары логин/пароль автоматически проверяют на других сайтах. Уникальные пароли — обязательны!'
    },

    // ---------- Сети и терминал (12) ----------
    {
        id: 'net-01',
        topic: 'network',
        question: 'Какая команда покажет IP-адрес в Linux/macOS?',
        answers: ['ipconfig', 'ifconfig', 'ip addr', 'hostname -i'],
        correct: 2,
        explanation: '<code>ip addr</code> (или сокращённо <code>ip a</code>) — современная команда в Linux. <code>ifconfig</code> — устарела. Подвох: <code>ipconfig</code> — Windows.'
    },
    {
        id: 'net-02',
        topic: 'network',
        question: 'Что делает команда ping?',
        answers: [
            'Скачивает файл',
            'Проверяет доступность узла и измеряет задержку',
            'Открывает порт',
            'Перезагружает роутер'
        ],
        correct: 1,
        explanation: '<code>ping</code> отправляет ICMP-пакеты и измеряет время отклика (delay) до узла. Основной диагностический инструмент сети.'
    },
    {
        id: 'net-03',
        topic: 'network',
        question: 'Какая команда покажет таблицу маршрутизации в Linux?',
        answers: ['route print', 'netstat -r', 'ip route', 'tracert'],
        correct: 2,
        explanation: '<code>ip route</code> показает таблицу маршрутов в Linux. <code>route print</code> — Windows, <code>tracert</code> — трассировка пути.'
    },
    {
        id: 'net-04',
        topic: 'network',
        question: 'Что такое порт (port) в сетях?',
        answers: [
            'Физический разъём кабеля',
            'Числовой идентификатор процесса/сервиса на устройстве (0–65535)',
            'Название Wi-Fi сети',
            'Тип шифрования'
        ],
        correct: 1,
        explanation: 'Порт — число 0–65535, идентифицирующее конкретный сервис: 80 — HTTP, 443 — HTTPS, 22 — SSH. Подвох: не путать с физическим портом.'
    },
    {
        id: 'net-05',
        topic: 'network',
        question: 'Какая команда покажет открытые порты и подключения в Linux?',
        answers: ['netstat -tuln', 'ss -tuln', 'lsof -i', 'Все перечисленные'],
        correct: 3,
        explanation: 'Все три команды показывают сети: <code>netstat</code> (устаревшая), <code>ss</code> (современная), <code>lsof</code> (по процессам). Подвох: в современных системах <code>ss</code> предпочитают.'
    },
    {
        id: 'net-06',
        topic: 'network',
        question: 'Что делает команда curl?',
        answers: [
            'Копирует файлы по SSH',
            'Отправляет HTTP-запросы и получает ответы из терминала',
            'Настраивает роутер',
            'Сканирует порты'
        ],
        correct: 1,
        explanation: '<code>curl</code> — клиент для передачи данных по URL. Умеет GET, POST, загрузку файлов, работу с API прямо из терминала.'
    },
    {
        id: 'net-07',
        topic: 'network',
        question: 'Какой протокол использует HTTPS по умолчанию?',
        answers: ['Port 80', 'Port 443', 'Port 22', 'Port 21'],
        correct: 1,
        explanation: 'HTTPS Uses порт 443 (HTTP — 80). Подвох: 22 — SSH, 21 — FTP.'
    },
    {
        id: 'net-08',
        topic: 'network',
        question: 'Что такое DNS?',
        answers: [
            'Протокол передачи файлов',
            'Система доменных имён: переводит домены в IP-адреса',
            'Тип сетевого кабеля',
            'Брандмауэр'
        ],
        correct: 1,
        explanation: 'DNS (Domain Name System) — как телефонная книга интернета: переводит <code>google.com</code> в IP-адрес сервера.'
    },
    {
        id: 'net-09',
        topic: 'network',
        question: 'Какая команда покажет маршрут до узла в Linux?',
        answers: ['tracert', 'traceroute', 'tracepath', 'Все перечисленные'],
        correct: 3,
        explanation: 'Все три команды трассируют путь пакетов: <code>traceroute</code> (Linux), <code>tracepath</code> (Linux), <code>tracert</code> (Windows).'
    },
    {
        id: 'net-10',
        topic: 'network',
        question: 'Что такое SSH?',
        answers: [
            'Протокол для веб-страниц',
            'Зашифрованный протокол удалённого доступа к серверу',
            'Файловая система',
            'Сетевой кабель'
        ],
        correct: 1,
        explanation: 'SSH (Secure Shell) — зашифрованное удалённое управление сервером. Порт 22 по умолчанию. <code>ssh user@server</code>'
    },
    {
        id: 'net-11',
        topic: 'network',
        question: 'Какая команда покажет процессы, слушающие порты в Linux?',
        answers: ['ps aux', 'top', 'ss -tulnp', 'netstat -an'],
        correct: 2,
        explanation: '<code>ss -tulnp</code> покажет порты и процессы (<code>-p</code>). <code>ps aux</code> — все процессы, <code>top</code> — monitoring в реальном времени.'
    },
    {
        id: 'net-12',
        topic: 'network',
        question: 'Что делает команда wget?',
        answers: [
            'Загружает файлы по HTTP/HTTPS/FTP из терминала',
            'Отправляет email',
            'Настраивает DNS',
            'Перезагружает систему'
        ],
        correct: 0,
        explanation: '<code>wget</code> — утилита для загрузки файлов по URL прямо из терминала. Аналог <code>curl -O</code>.'
    }
];

// ============ Конфигурация ============
const CONFIG = {
    EXAM_DURATION: 180, // 3 минуты в секундах
    EXAM_QUESTIONS: 12,
    STORAGE_KEYS: {
        state: 'miniTrainer_state',
        prefs: 'miniTrainer_prefs',
        favorites: 'miniTrainer_favorites',
        errors: 'miniTrainer_errors',
        custom: 'miniTrainer_custom',
        bestStreak: 'miniTrainer_bestStreak',
        feedback: 'miniTrainer_feedback'
    }
};

const TOPIC_NAMES = {
    python: 'Python',
    hygiene: 'Цифровая гигиена',
    network: 'Сети и терминал'
};

// ============ Состояние ============
let state = {
    mode: 'learning',           // learning | exam | errors
    topic: 'all',               // all | python | hygiene | network | favorites
    questions: [],              // активный набор вопросов
    currentIndex: 0,
    answers: [],                // historia ответов: { questionId, selected, correct }
    score: 0,
    streak: 0,
    bestStreak: 0,
    answered: false,
    selectedAnswer: null,
    hintUsed: false,
    hiddenAnswers: [],
    startTime: null,
    endTime: null,
    timerInterval: null,
    timeLeft: CONFIG.EXAM_DURATION,
    theme: 'light',
    sound: false,
    favorites: [],
    errors: [],
    customQuestions: [],
    // Feedback
    feedbackType: 'error',
    feedbackRecords: [],
    feedbackContextExpanded: false
};

// ============ DOM элементы ============
const $ = (id) => document.getElementById(id);
const els = {
    // Header
    soundToggle: $('sound-toggle'),
    themeToggle: $('theme-toggle'),
    helpBtn: $('help-btn'),
    resetBtn: $('reset-btn'),
    // Progress
    progressBar: $('progress-bar'),
    progressFill: $('progress-fill'),
    progressText: $('progress-text'),
    // Mode & topic
    modeSelector: $('mode-selector'),
    topicFilter: $('topic-filter'),
    errorsBadge: $('errors-badge'),
    // Stats
    stats: $('stats'),
    currentQuestion: $('current-question'),
    streak: $('streak'),
    score: $('score'),
    timerItem: $('timer-item'),
    timer: $('timer'),
    // Quiz
    quizContainer: $('quiz-container'),
    questionCard: document.querySelector('.question-card'),
    favoriteBtn: $('favorite-btn'),
    questionNumber: $('question-number'),
    questionTopic: $('question-topic'),
    questionText: $('question-text'),
    answers: $('answers'),
    explanation: $('explanation'),
    hintBtn: $('hint-btn'),
    nextBtn: $('next-btn'),
    // Exam
    examOverlay: $('exam-overlay'),
    // Result
    resultScreen: $('result-screen'),
    resultTitle: $('result-title'),
    resultPercent: $('result-percent'),
    resultSubtitle: $('result-subtitle'),
    resultTime: $('result-time'),
    resultStreak: $('result-streak'),
    topicAccuracy: $('topic-accuracy'),
    reviewErrorsBtn: $('review-errors-btn'),
    restartBtn: $('restart-btn'),
    shareBtn: $('share-btn'),
    shareStatus: $('share-status'),
    // Modals
    helpModal: $('help-modal'),
    closeHelp: $('close-help'),
    exportBtn: $('export-btn'),
    importBtn: $('import-btn'),
    importFile: $('import-file'),
    addQuestionBtn: $('add-question-btn'),
    editorModal: $('editor-modal'),
    questionForm: $('question-form'),
    editTopic: $('edit-topic'),
    editQuestion: $('edit-question'),
    editAnswer0: $('edit-answer-0'),
    editAnswer1: $('edit-answer-1'),
    editAnswer2: $('edit-answer-2'),
    editAnswer3: $('edit-answer-3'),
    editExplanation: $('edit-explanation'),
    cancelEdit: $('cancel-edit'),
    // Feedback
    feedbackBtn: $('feedback-btn'),
    openFeedbackFromHelp: $('open-feedback-from-help'),
    feedbackModal: $('feedback-modal'),
    feedbackTabs: document.querySelectorAll('.feedback-tab'),
    feedbackContext: $('feedback-context'),
    contextPreview: $('context-preview'),
    contextToggle: $('context-toggle'),
    contextFull: $('context-full'),
    feedbackText: $('feedback-text'),
    charCount: $('char-count'),
    feedbackHint: $('feedback-hint'),
    copyReportBtn: $('copy-report-btn'),
    sendGithubBtn: $('send-github-btn'),
    closeFeedback: $('close-feedback'),
    copyStatus: $('copy-status'),
    recordsToggle: $('records-toggle'),
    recordsCount: $('records-count'),
    recordsList: $('records-list'),
    recordsActions: $('records-actions'),
    downloadFeedbackBtn: $('download-feedback-btn'),
    clearFeedbackBtn: $('clear-feedback-btn')
};

// ============================================================================
// localStorage
// ============================================================================

function loadPrefs() {
    const saved = localStorage.getItem(CONFIG.STORAGE_KEYS.prefs);
    if (saved) {
        try {
            const p = JSON.parse(saved);
            state.theme = p.theme || 'light';
            state.sound = p.sound || false;
        } catch (e) { console.error('prefs load error:', e); }
    }
    const fav = localStorage.getItem(CONFIG.STORAGE_KEYS.favorites);
    if (fav) {
        try { state.favorites = JSON.parse(fav); } catch (e) { state.favorites = []; }
    }
    const err = localStorage.getItem(CONFIG.STORAGE_KEYS.errors);
    if (err) {
        try { state.errors = JSON.parse(err); } catch (e) { state.errors = []; }
    }
    const custom = localStorage.getItem(CONFIG.STORAGE_KEYS.custom);
    if (custom) {
        try { state.customQuestions = JSON.parse(custom); } catch (e) { state.customQuestions = []; }
    }
    const best = localStorage.getItem(CONFIG.STORAGE_KEYS.bestStreak);
    if (best) {
        state.bestStreak = parseInt(best) || 0;
    }
    const feedback = localStorage.getItem(CONFIG.STORAGE_KEYS.feedback);
    if (feedback) {
        try { state.feedbackRecords = JSON.parse(feedback); } catch (e) { state.feedbackRecords = []; }
    }
}

function savePrefs() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.prefs, JSON.stringify({
        theme: state.theme,
        sound: state.sound
    }));
}

function saveFavorites() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
}

function saveErrors() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.errors, JSON.stringify(state.errors));
    updateErrorsBadge();
}

function saveCustomQuestions() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.custom, JSON.stringify(state.customQuestions));
}

function saveBestStreak() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.bestStreak, String(state.bestStreak));
}

function saveFeedbackRecords() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.feedback, JSON.stringify(state.feedbackRecords));
    updateRecordsCount();
}

function saveSession() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.state, JSON.stringify({
        mode: state.mode,
        topic: state.topic,
        currentIndex: state.currentIndex,
        answers: state.answers,
        score: state.score,
        streak: state.streak,
        startTime: state.startTime,
        timeLeft: state.timeLeft
    }));
}

// ============================================================================
// Web Audio API — тихие звуки
// ============================================================================

let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio не поддерживается');
        }
    }
}

function playSound(type) {
    if (!state.sound || !audioCtx) return;
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'correct') {
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.2);
    } else if (type === 'wrong') {
        osc.frequency.setValueAtTime(220, audioCtx.currentTime); // A3
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.3);
    } else if (type === 'click') {
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.1);
    }
}

// Первая инициализация аудио после клика (автополитика браузеров)
document.addEventListener('click', function once() {
    initAudio();
    document.removeEventListener('click', once);
}, { once: true });

// ============================================================================
// Тема
// ============================================================================

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    els.themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    state.theme = theme;
    savePrefs();
}

function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    playSound('click');
}

// ============================================================================
// Звук
// ============================================================================

function toggleSound() {
    state.sound = !state.sound;
    els.soundToggle.textContent = state.sound ? '🔊' : '🔇';
    els.soundToggle.classList.toggle('active', state.sound);
    savePrefs();
    if (state.sound) playSound('click');
}

// ============================================================================
// Получение всех вопросов (база + кастомные)
// ============================================================================

function getAllQuestions() {
    return [...QUESTION_BANK, ...state.customQuestions];
}

function getFilteredQuestions() {
    const all = getAllQuestions();
    if (state.topic === 'all') return all;
    if (state.topic === 'favorites') {
        return all.filter(q => state.favorites.includes(q.id));
    }
    return all.filter(q => q.topic === state.topic);
}

function getErrorsQuestions() {
    const all = getAllQuestions();
    return all.filter(q => state.errors.includes(q.id));
}

// ============================================================================
// Перемешивание
// ============================================================================

function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function shuffleQuestions(questions) {
    return shuffleArray(questions).map(q => {
        // Перемешиваем варианты ответов, сохраняя правильный индекс
        const correctAnswer = q.answers[q.correct];
        const shuffledAnswers = shuffleArray(q.answers);
        const newCorrect = shuffledAnswers.indexOf(correctAnswer);
        return { ...q, answers: shuffledAnswers, correct: newCorrect };
    });
}

// ============================================================================
// Запуск сессии
// ============================================================================

function startSession(mode, topic) {
    state.mode = mode;
    // В режиме ошибок всегда используем все темы
    state.topic = mode === 'errors' ? 'all' : topic;
    state.currentIndex = 0;
    state.answers = [];
    state.score = 0;
    state.streak = 0;
    state.answered = false;
    state.selectedAnswer = null;
    state.hintUsed = false;
    state.hiddenAnswers = [];
    state.startTime = Date.now();
    state.endTime = null;

    // Очистка таймера
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }

    // Формирование набора вопросов
    let questions;
    if (mode === 'errors') {
        questions = getErrorsQuestions();
        if (questions.length === 0) {
            alert('Нет вопросов с ошибками! Сначала ответьте неправильно на несколько вопросов.');
            return;
        }
    } else if (mode === 'exam') {
        const filtered = getFilteredQuestions();
        questions = shuffleArray(filtered).slice(0, CONFIG.EXAM_QUESTIONS);
        state.timeLeft = CONFIG.EXAM_DURATION;
    } else {
        questions = getFilteredQuestions();
        if (state.topic !== 'all' && state.topic !== 'favorites') {
            questions = shuffleQuestions(questions);
        } else {
            questions = shuffleQuestions(questions);
        }
    }

    state.questions = questions;

    // Обновление UI
    updateModeButtons();
    updateTopicButtons();
    updateStatsVisibility();
    updateProgress();
    updateErrorsBadge();

    els.resultScreen.style.display = 'none';
    els.quizContainer.style.display = 'block';
    els.examOverlay.style.display = mode === 'exam' ? 'block' : 'none';

    if (mode === 'exam') {
        els.timerItem.style.display = 'flex';
        startExamTimer();
    } else {
        els.timerItem.style.display = 'none';
    }

    renderQuestion();
    updateStats();
    saveSession();
}

function updateModeButtons() {
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
}

function updateTopicButtons() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.topic === state.topic);
    });
}

function updateStatsVisibility() {
    // В экзамене скрываем подсказки и разборы до финала
    const isExam = state.mode === 'exam';
    els.hintBtn.style.display = isExam ? 'none' : 'flex';
}

// ============================================================================
// Таймер экзамена
// ============================================================================

function startExamTimer() {
    state.timerInterval = setInterval(() => {
        state.timeLeft--;
        updateTimerDisplay();
        if (state.timeLeft <= 0) {
            clearInterval(state.timerInterval);
            state.timerInterval = null;
            finishExam();
        }
    }, 1000);
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const mins = Math.floor(state.timeLeft / 60);
    const secs = state.timeLeft % 60;
    els.timer.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    els.timerItem.classList.toggle('warning', state.timeLeft <= 30);
}

function finishExam() {
    state.endTime = Date.now();
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }
    showResult();
}

// ============================================================================
// Рендеринг вопроса
// ============================================================================

function renderQuestion() {
    if (state.currentIndex >= state.questions.length) {
        showResult();
        return;
    }

    const q = state.questions[state.currentIndex];
    state.answered = false;
    state.selectedAnswer = null;
    state.hiddenAnswers = [];

    // Обновление заголовка карточки
    els.questionNumber.textContent = `Вопрос ${state.currentIndex + 1} / ${state.questions.length}`;
    els.questionTopic.textContent = TOPIC_NAMES[q.topic] || q.topic;
    els.questionText.textContent = q.question;

    // Избранное
    updateFavoriteButton(q.id);

    // Кнопки
    els.hintBtn.disabled = state.hintUsed || state.mode === 'exam';
    els.hintBtn.style.display = state.mode === 'exam' ? 'none' : 'flex';
    els.nextBtn.style.display = 'none';
    els.explanation.style.display = 'none';

    // Ответы
    els.answers.innerHTML = '';
    q.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.dataset.index = index;
        btn.innerHTML = `<span class="answer-key">${index + 1}</span><span>${answer}</span>`;
        btn.addEventListener('click', () => selectAnswer(index));
        els.answers.appendChild(btn);
    });

    updateProgress();
    updateStats();
}

function updateFavoriteButton(questionId) {
    const isFavorite = state.favorites.includes(questionId);
    els.favoriteBtn.classList.toggle('active', isFavorite);
    els.favoriteBtn.textContent = isFavorite ? '★' : '☆';
}

function toggleFavorite() {
    if (state.currentIndex >= state.questions.length) return;
    const q = state.questions[state.currentIndex];
    const idx = state.favorites.indexOf(q.id);
    if (idx >= 0) {
        state.favorites.splice(idx, 1);
    } else {
        state.favorites.push(q.id);
    }
    saveFavorites();
    updateFavoriteButton(q.id);
    playSound('click');
}

// ============================================================================
// Выбор ответа
// ============================================================================

function selectAnswer(index) {
    if (state.answered) return;
    if (state.hiddenAnswers.includes(index)) return;

    state.answered = true;
    state.selectedAnswer = index;

    const q = state.questions[state.currentIndex];
    const isCorrect = index === q.correct;
    const buttons = els.answers.querySelectorAll('.answer-btn');

    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (state.hiddenAnswers.includes(i)) {
            btn.classList.add('hidden');
        } else if (i === q.correct) {
            btn.classList.add('correct');
        } else if (i === index) {
            btn.classList.add('wrong');
        } else {
            btn.classList.add('dimmed');
        }
    });

    // Обновление статистики
    if (isCorrect) {
        state.score++;
        state.streak++;
        if (state.streak > state.bestStreak) {
            state.bestStreak = state.streak;
            saveBestStreak();
        }
        // В режиме ошибок убираем вопрос из списка ошибок
        if (state.mode === 'errors') {
            const errIdx = state.errors.indexOf(q.id);
            if (errIdx >= 0) {
                state.errors.splice(errIdx, 1);
                saveErrors();
            }
        }
        playSound('correct');
    } else {
        state.streak = 0;
        // Добавляем в ошибки
        if (!state.errors.includes(q.id)) {
            state.errors.push(q.id);
            saveErrors();
        }
        playSound('wrong');
    }

    // Запись ответа
    state.answers.push({
        questionId: q.id,
        question: q.question,
        topic: q.topic,
        selected: index,
        correct: q.correct,
        isCorrect
    });

    // Разбор (в экзамен не показываем)
    if (state.mode !== 'exam') {
        els.explanation.innerHTML = `<strong>${isCorrect ? '✅ Верно!' : '❌ Неверно.'}</strong> ${q.explanation}`;
        els.explanation.style.display = 'block';
    }

    els.nextBtn.style.display = 'block';
    els.nextBtn.textContent = state.currentIndex >= state.questions.length - 1 ? 'Завершить →' : 'Следующий →';

    updateStats();
    updateProgress();
    saveSession();
}

function useHint() {
    if (state.hintUsed || state.mode === 'exam' || state.answered) return;
    if (state.currentIndex >= state.questions.length) return;

    const q = state.questions[state.currentIndex];
    const wrongIndices = q.answers
        .map((_, i) => i)
        .filter(i => i !== q.correct && !state.hiddenAnswers.includes(i));

    // Скрываем два случайных неверных
    const toHide = shuffleArray(wrongIndices).slice(0, 2);
    state.hiddenAnswers = [...state.hiddenAnswers, ...toHide];
    state.hintUsed = true;
    els.hintBtn.disabled = true;

    const buttons = els.answers.querySelectorAll('.answer-btn');
    toHide.forEach(i => {
        if (buttons[i]) buttons[i].classList.add('hidden');
    });

    playSound('click');
}

function nextQuestion() {
    if (!state.answered) return;
    state.currentIndex++;
    state.answered = false;
    state.selectedAnswer = null;
    state.hiddenAnswers = [];
    saveSession();

    if (state.currentIndex >= state.questions.length) {
        if (state.mode === 'exam') {
            finishExam();
        } else {
            showResult();
        }
    } else {
        renderQuestion();
    }
}

// ============================================================================
// Прогресс и статистика
// ============================================================================

function updateProgress() {
    const total = state.questions.length;
    const current = Math.min(state.currentIndex + (state.answered ? 1 : 0), total);
    const percent = total > 0 ? (current / total) * 100 : 0;
    els.progressFill.style.width = `${percent}%`;
    els.progressText.textContent = `${current} / ${total}`;
    els.currentQuestion.textContent = `${Math.min(state.currentIndex + 1, total)} / ${total}`;
}

function updateStats() {
    els.streak.textContent = `${state.streak} 🔥`;
    els.score.textContent = state.score;
}

function updateErrorsBadge() {
    els.errorsBadge.textContent = state.errors.length;
    els.errorsBadge.style.display = state.errors.length > 0 ? 'inline-block' : 'none';
}

// ============================================================================
// Экран результата
// ============================================================================

function showResult() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }
    state.endTime = Date.now();

    els.quizContainer.style.display = 'none';
    els.examOverlay.style.display = 'none';
    els.resultScreen.style.display = 'block';
    els.timerItem.style.display = 'none';

    const total = state.answers.length;
    const correct = state.answers.filter(a => a.isCorrect).length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    els.resultTitle.textContent = state.mode === 'exam' ? '⏱ Экзамен завершён!' : '🎉 Тренажёр пройден!';
    els.resultPercent.textContent = `${percent}%`;
    els.resultSubtitle.textContent = `${correct} из ${total} правильных`;

    // Время
    if (state.mode === 'exam' && state.startTime) {
        const elapsed = Math.round((state.endTime - state.startTime) / 1000);
        const mins = Math.floor(elapsed / 60);
        const secs = elapsed % 60;
        els.resultTime.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    } else {
        els.resultTime.textContent = '—';
    }

    els.resultStreak.textContent = state.bestStreak;

    // Точность по темам
    renderTopicAccuracy();

    // Кнопка "Разобрать ошибки"
    const hasErrors = state.answers.some(a => !a.isCorrect);
    els.reviewErrorsBtn.style.display = hasErrors ? 'block' : 'none';

    // Сброс статуса.share
    els.shareStatus.style.display = 'none';

    playSound('correct');
}

function renderTopicAccuracy() {
    const topics = ['python', 'hygiene', 'network'];
    const stats = {};

    topics.forEach(t => { stats[t] = { correct: 0, total: 0 }; });

    state.answers.forEach(a => {
        if (stats[a.topic]) {
            stats[a.topic].total++;
            if (a.isCorrect) stats[a.topic].correct++;
        }
    });

    els.topicAccuracy.innerHTML = '';
    topics.forEach(t => {
        if (stats[t].total === 0) return;
        const percent = Math.round((stats[t].correct / stats[t].total) * 100);
        const bar = document.createElement('div');
        bar.className = 'topic-bar';
        bar.innerHTML = `
            <div class="topic-bar-header">
                <span class="topic-bar-label">${TOPIC_NAMES[t]}</span>
                <span class="topic-bar-value">${stats[t].correct}/${stats[t].total} (${percent}%)</span>
            </div>
            <div class="topic-bar-track">
                <div class="topic-bar-fill ${t}" style="width: ${percent}%"></div>
            </div>
        `;
        els.topicAccuracy.appendChild(bar);
    });
}

function reviewErrors() {
    // Переходим в режим работы над ошибками с вопросами текущей сессии
    const errorIds = state.answers.filter(a => !a.isCorrect).map(a => a.questionId);
    state.errors = [...new Set([...state.errors, ...errorIds])];
    saveErrors();
    startSession('errors', 'all');
}

function restartSession() {
    startSession(state.mode, state.topic);
}

// ============================================================================
// Поделиться результатом
// ============================================================================

function shareResult() {
    const total = state.answers.length;
    const correct = state.answers.filter(a => a.isCorrect).length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Эмодзи-квадратики
    const squares = state.answers.map(a => a.isCorrect ? '🟩' : '🟥').join('');

    const text = `🧠 Тренажёр: ${percent}% (${correct}/${total}) ${squares} 🔥 серия: ${state.bestStreak}`;

    copyToClipboard(text).then(() => {
        els.shareStatus.style.display = 'block';
        setTimeout(() => {
            els.shareStatus.style.display = 'none';
        }, 2000);
    });
}

function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
    }
    // Fallback для старых браузеров
    return new Promise((resolve, reject) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            resolve();
        } catch (e) {
            reject(e);
        }
        document.body.removeChild(textarea);
    });
}

// ============================================================================
// Модальное окно отзыва / ошибки / идеи
// ============================================================================

const FEEDBACK_TYPE_LABELS = {
    error: 'Ошибка / баг',
    idea: 'Пожелание / идея',
    review: 'Отзыв'
};

function getFeedbackContext() {
    const modeNames = { learning: 'Обучение', exam: 'Экзамен', errors: 'Ошибки' };
    const topicName = state.topic === 'all' ? 'Все темы' :
        state.topic === 'favorites' ? 'Избранное' :
        TOPIC_NAMES[state.topic] || state.topic;
    const themeName = state.theme === 'dark' ? 'тёмная' : 'светлая';

    let questionInfo = '—';
    if (state.questions.length > 0 && state.currentIndex < state.questions.length) {
        const q = state.questions[state.currentIndex];
        questionInfo = `Вопрос ${state.currentIndex + 1}/${state.questions.length}: ${q.question.substring(0, 60)}${q.question.length > 60 ? '...' : ''}`;
    }

    return {
        mode: modeNames[state.mode] || state.mode,
        topic: topicName,
        question: questionInfo,
        theme: themeName,
        short: `${modeNames[state.mode] || state.mode} · ${topicName} · ${themeName}`,
        full: `Режим: ${modeNames[state.mode] || state.mode}\nТема: ${topicName}\nВопрос: ${questionInfo}\nОформление: ${themeName}`
    };
}

function updateFeedbackContext() {
    const ctx = getFeedbackContext();
    els.contextPreview.textContent = ctx.short;
    els.contextFull.innerHTML = ctx.full.split('\n').map(line => {
        const [label, ...rest] = line.split(': ');
        return `<p><strong>${label}:</strong> ${rest.join(': ')}</p>`;
    }).join('');
}

function openFeedback() {
    els.helpModal.style.display = 'none';
    els.editorModal.style.display = 'none';
    els.feedbackModal.style.display = 'flex';
    updateFeedbackContext();
    updateCharCount();
    renderRecords();
    // Сброс состояния формы
    els.feedbackText.value = '';
    els.feedbackText.classList.remove('empty-error');
    els.feedbackHint.style.display = 'none';
    els.copyStatus.style.display = 'none';
    state.feedbackContextExpanded = false;
    els.contextFull.style.display = 'none';
    els.contextToggle.textContent = 'Подробнее';
    playSound('click');
}

function closeFeedbackModal() {
    els.feedbackModal.style.display = 'none';
}

function switchFeedbackTab(type) {
    state.feedbackType = type;
    els.feedbackTabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.type === type);
    });
    playSound('click');
}

function updateCharCount() {
    const len = els.feedbackText.value.length;
    els.charCount.textContent = len;
    if (len > 0) {
        els.feedbackText.classList.remove('empty-error');
        els.feedbackHint.style.display = 'none';
    }
}

function toggleContext() {
    state.feedbackContextExpanded = !state.feedbackContextExpanded;
    els.contextFull.style.display = state.feedbackContextExpanded ? 'block' : 'none';
    els.contextToggle.textContent = state.feedbackContextExpanded ? 'Скрыть' : 'Подробнее';
}

function buildFeedbackReport() {
    const text = els.feedbackText.value.trim();
    const ctx = getFeedbackContext();
    const typeLabel = FEEDBACK_TYPE_LABELS[state.feedbackType];
    const date = new Date().toLocaleString('ru-RU');

    return `[${typeLabel}] ${date}\n\n${text}\n\n---\nКонтекст:\n${ctx.full}`;
}

function copyFeedbackReport() {
    const text = els.feedbackText.value.trim();

    if (!text) {
        els.feedbackText.classList.add('empty-error');
        els.feedbackHint.style.display = 'block';
        setTimeout(() => {
            els.feedbackText.classList.remove('empty-error');
        }, 1500);
        return;
    }

    const report = buildFeedbackReport();

    copyToClipboard(report).then(() => {
        // Сохраняем запись
        const record = {
            id: Date.now(),
            type: state.feedbackType,
            typeLabel: FEEDBACK_TYPE_LABELS[state.feedbackType],
            text: text,
            context: getFeedbackContext().full,
            date: new Date().toISOString(),
            dateLabel: new Date().toLocaleString('ru-RU')
        };
        state.feedbackRecords.unshift(record);
        // Храним последние 30
        if (state.feedbackRecords.length > 30) {
            state.feedbackRecords = state.feedbackRecords.slice(0, 30);
        }
        saveFeedbackRecords();
        renderRecords();

        // Показываем статус
        els.copyStatus.style.display = 'block';
        setTimeout(() => {
            els.copyStatus.style.display = 'none';
        }, 2000);
        playSound('correct');
    }).catch(() => {
        alert('Не удалось скопировать. Попробуйте вручную.');
    });
}

function sendToGitHubIssues() {
    const text = els.feedbackText.value.trim();

    if (!text) {
        els.feedbackText.classList.add('empty-error');
        els.feedbackHint.style.display = 'block';
        setTimeout(() => {
            els.feedbackText.classList.remove('empty-error');
        }, 1500);
        return;
    }

    const report = buildFeedbackReport();

    // Формируем заголовок: [Тип] первые слова текста
    const typePrefixes = { error: '[Ошибка]', idea: '[Идея]', review: '[Отзыв]' };
    const prefix = typePrefixes[state.feedbackType] || '[Отзыв]';
    const firstWords = text.split(' ').slice(0, 5).join(' ');
    const title = `${prefix} ${firstWords}${text.length > 50 ? '...' : ''}`;

    // Копируем отчёт и сохраняем запись (как в copyFeedbackReport)
    copyToClipboard(report).then(() => {
        const record = {
            id: Date.now(),
            type: state.feedbackType,
            typeLabel: FEEDBACK_TYPE_LABELS[state.feedbackType],
            text: text,
            context: getFeedbackContext().full,
            date: new Date().toISOString(),
            dateLabel: new Date().toLocaleString('ru-RU')
        };
        state.feedbackRecords.unshift(record);
        if (state.feedbackRecords.length > 30) {
            state.feedbackRecords = state.feedbackRecords.slice(0, 30);
        }
        saveFeedbackRecords();
        renderRecords();

        els.copyStatus.style.display = 'block';
        setTimeout(() => {
            els.copyStatus.style.display = 'none';
        }, 2000);

        // Открываем GitHub Issues в новой вкладке
        const url = `${GITHUB_ISSUES_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(report)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        playSound('correct');
    }).catch(() => {
        // Даже если копирование не удалось — всё равно открываем Issues
        const url = `${GITHUB_ISSUES_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(report)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}

function updateRecordsCount() {
    els.recordsCount.textContent = state.feedbackRecords.length;
}

function renderRecords() {
    updateRecordsCount();
    els.recordsList.innerHTML = '';

    if (state.feedbackRecords.length === 0) {
        els.recordsList.innerHTML = '<div class="records-empty">Пока нет сохранённых записей</div>';
        els.recordsActions.style.display = 'none';
        return;
    }

    els.recordsActions.style.display = 'flex';

    state.feedbackRecords.forEach(record => {
        const item = document.createElement('div');
        item.className = 'record-item';
        item.innerHTML = `
            <div class="record-item-header">
                <span class="record-item-type">${record.typeLabel}</span>
                <span class="record-item-date">${record.dateLabel}</span>
            </div>
            <div class="record-item-text">${record.text}</div>
        `;
        els.recordsList.appendChild(item);
    });
}

function toggleRecords() {
    const isVisible = els.recordsList.style.display !== 'none';
    els.recordsList.style.display = isVisible ? 'none' : 'block';
    els.recordsActions.style.display = isVisible ? 'none' : (state.feedbackRecords.length > 0 ? 'flex' : 'none');
    if (!isVisible) renderRecords();
}

function downloadFeedback() {
    if (state.feedbackRecords.length === 0) {
        alert('Нет сохранённых записей для скачивания.');
        return;
    }

    const data = {
        version: 1,
        exportedAt: new Date().toISOString(),
        records: state.feedbackRecords
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'feedback.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    playSound('click');
}

function clearFeedback() {
    if (!confirm('Очистить все сохранённые записи отзывов?')) return;
    state.feedbackRecords = [];
    saveFeedbackRecords();
    renderRecords();
    playSound('click');
}

// ============================================================================
// Экспорт / импорт JSON
// ============================================================================

function exportQuestions() {
    const data = {
        version: 1,
        exportedAt: new Date().toISOString(),
        questions: getAllQuestions().map(q => ({
            id: q.id,
            topic: q.topic,
            question: q.question,
            answers: q.answers,
            correct: q.correct,
            explanation: q.explanation
        }))
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'questions.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    playSound('click');
}

function importQuestions(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            if (!data.questions || !Array.isArray(data.questions)) {
                throw new Error('Некорректный формат: отсутствует массив questions');
            }

            const imported = data.questions.map((q, idx) => ({
                id: q.id || `custom-${Date.now()}-${idx}`,
                topic: ['python', 'hygiene', 'network'].includes(q.topic) ? q.topic : 'python',
                question: q.question,
                answers: q.answers,
                correct: q.correct,
                explanation: q.explanation || 'Разбор не указан'
            })).filter(q =>
                q.question && q.answers && q.answers.length === 4 &&
                typeof q.correct === 'number' && q.correct >= 0 && q.correct < 4
            );

            if (imported.length === 0) {
                alert('Не найдено корректных вопросов в файле.');
                return;
            }

            // Добавляем только новые (по id)
            const existingIds = getAllQuestions().map(q => q.id);
            const newOnes = imported.filter(q => !existingIds.includes(q.id));
            state.customQuestions = [...state.customQuestions, ...newOnes];
            saveCustomQuestions();

            alert(`Импортировано вопросов: ${newOnes.length}`);
            updateTopicCounts();
            playSound('correct');
        } catch (err) {
            alert(`Ошибка импорта: ${err.message}`);
        }
    };
    reader.readAsText(file);
}

function updateTopicCounts() {
    const all = getAllQuestions();
    const counts = {
        all: all.length,
        python: all.filter(q => q.topic === 'python').length,
        hygiene: all.filter(q => q.topic === 'hygiene').length,
        network: all.filter(q => q.topic === 'network').length
    };
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const topic = btn.dataset.topic;
        if (counts[topic] !== undefined) {
            const label = btn.textContent.replace(/\s*\(\d+\)/, '');
            btn.textContent = `${label} (${counts[topic]})`;
        }
    });
}

// ============================================================================
// Редактор вопросов
// ============================================================================

function openEditor() {
    els.helpModal.style.display = 'none';
    els.editorModal.style.display = 'flex';
    els.questionForm.reset();
}

function closeEditor() {
    els.editorModal.style.display = 'none';
}

function saveNewQuestion(e) {
    e.preventDefault();

    const correctRadio = document.querySelector('input[name="correct"]:checked');
    if (!correctRadio) {
        alert('Выберите правильный ответ');
        return;
    }

    const newQuestion = {
        id: `custom-${Date.now()}`,
        topic: els.editTopic.value,
        question: els.editQuestion.value.trim(),
        answers: [
            els.editAnswer0.value.trim(),
            els.editAnswer1.value.trim(),
            els.editAnswer2.value.trim(),
            els.editAnswer3.value.trim()
        ],
        correct: parseInt(correctRadio.value),
        explanation: els.editExplanation.value.trim()
    };

    if (newQuestion.answers.some(a => !a)) {
        alert('Заполните все варианты ответа');
        return;
    }

    state.customQuestions.push(newQuestion);
    saveCustomQuestions();
    updateTopicCounts();
    closeEditor();
    alert('Вопрос добавлен!');
    playSound('correct');
}

// ============================================================================
// Модальные окна
// ============================================================================

function openHelp() {
    els.helpModal.style.display = 'flex';
}

function closeHelp() {
    els.helpModal.style.display = 'none';
}

// ============================================================================
// Сброс
// ============================================================================

function resetAll() {
    if (!confirm('Сбросить весь прогресс, избранное и ошибки? custom-вопросы останутся.')) return;

    localStorage.removeItem(CONFIG.STORAGE_KEYS.state);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.favorites);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.errors);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.bestStreak);

    state.favorites = [];
    state.errors = [];
    state.bestStreak = 0;
    state.currentIndex = 0;
    state.answers = [];
    state.score = 0;
    state.streak = 0;

    startSession('learning', 'all');
    updateErrorsBadge();
}

// ============================================================================
// Клавиатура
// ============================================================================

document.addEventListener('keydown', (e) => {
    // Esc — закрыть модальные окна
    if (e.key === 'Escape') {
        if (els.feedbackModal.style.display === 'flex') {
            closeFeedbackModal();
        } else if (els.editorModal.style.display === 'flex') {
            closeEditor();
        } else {
            closeHelp();
        }
        return;
    }

    // Если открыто модальное окно — игнорируем остальные клавиши
    if (els.helpModal.style.display === 'flex' || 
        els.editorModal.style.display === 'flex' ||
        els.feedbackModal.style.display === 'flex') return;
    if (els.resultScreen.style.display === 'block') return;

    // Цифры 1-4 — выбор ответа
    if (['1', '2', '3', '4'].includes(e.key)) {
        const index = parseInt(e.key) - 1;
        const buttons = els.answers.querySelectorAll('.answer-btn');
        if (buttons[index] && !state.answered && !state.hiddenAnswers.includes(index)) {
            selectAnswer(index);
        }
    }

    // Enter — следующий вопрос
    if (e.key === 'Enter' && state.answered) {
        nextQuestion();
    }
});

// ============================================================================
// Инициализация
// ============================================================================

function init() {
    loadPrefs();

    // Применение настроек
    applyTheme(state.theme);
    els.soundToggle.textContent = state.sound ? '🔊' : '🔇';
    els.soundToggle.classList.toggle('active', state.sound);

    // Event listeners
    els.themeToggle.addEventListener('click', toggleTheme);
    els.soundToggle.addEventListener('click', toggleSound);
    els.helpBtn.addEventListener('click', openHelp);
    els.closeHelp.addEventListener('click', closeHelp);
    els.resetBtn.addEventListener('click', resetAll);
    els.favoriteBtn.addEventListener('click', toggleFavorite);
    els.hintBtn.addEventListener('click', useHint);
    els.nextBtn.addEventListener('click', nextQuestion);
    els.restartBtn.addEventListener('click', restartSession);
    els.reviewErrorsBtn.addEventListener('click', reviewErrors);
    els.shareBtn.addEventListener('click', shareResult);
    els.exportBtn.addEventListener('click', exportQuestions);
    els.importBtn.addEventListener('click', () => els.importFile.click());
    els.importFile.addEventListener('change', (e) => {
        if (e.target.files[0]) importQuestions(e.target.files[0]);
    });
    els.addQuestionBtn.addEventListener('click', openEditor);
    els.cancelEdit.addEventListener('click', closeEditor);
    els.questionForm.addEventListener('submit', saveNewQuestion);

    // Feedback event listeners
    els.feedbackBtn.addEventListener('click', openFeedback);
    els.openFeedbackFromHelp.addEventListener('click', openFeedback);
    els.closeFeedback.addEventListener('click', closeFeedbackModal);
    els.feedbackTabs.forEach(tab => {
        tab.addEventListener('click', () => switchFeedbackTab(tab.dataset.type));
    });
    els.feedbackText.addEventListener('input', updateCharCount);
    els.contextToggle.addEventListener('click', toggleContext);
    els.copyReportBtn.addEventListener('click', copyFeedbackReport);
    els.sendGithubBtn.addEventListener('click', sendToGitHubIssues);
    els.recordsToggle.addEventListener('click', toggleRecords);
    els.downloadFeedbackBtn.addEventListener('click', downloadFeedback);
    els.clearFeedbackBtn.addEventListener('click', clearFeedback);

    // Mode buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startSession(btn.dataset.mode, state.topic);
        });
    });

    // Topic filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startSession(state.mode, btn.dataset.topic);
        });
    });

    // Закрытие модальных окон по клику на фон
    [els.helpModal, els.editorModal, els.feedbackModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Обновление счётчиков тем
    updateTopicCounts();
    updateErrorsBadge();

    // Стартовый режим
    startSession('learning', 'all');
}

init();
