// Interactive Background (Particles)
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = {
    x: null,
    y: null,
    radius: (canvas.height / 80) * (canvas.width / 80)
}

window.addEventListener('mousemove',
    function (event) {
        mouse.x = event.x;
        mouse.y = event.y;
    }
);

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    update() {
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }

        // Mouse interaction
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius + this.size) {
            if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                this.x += 10;
            }
            if (mouse.x > this.x && this.x > this.size * 10) {
                this.x -= 10;
            }
            if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                this.y += 10;
            }
            if (mouse.y > this.y && this.y > this.size * 10) {
                this.y -= 10;
            }
        }
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 9000;
    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 5) + 1;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 2) - 1; // -1 to 1
        let directionY = (Math.random() * 2) - 1; // -1 to 1
        let color = '#ffffff';

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));

            if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                opacityValue = 1 - (distance / 20000);
                ctx.strokeStyle = 'rgba(255, 255, 255,' + opacityValue + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
}

window.addEventListener('resize',
    function () {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        mouse.radius = ((canvas.height / 80) * (canvas.height / 80));
        init();
    }
);

window.addEventListener('mouseout',
    function () {
        mouse.x = undefined;
        mouse.y = undefined;
    }
);

init();
animate();

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// Check local storage
if (localStorage.getItem('theme') === 'dark') {
    body.setAttribute('data-theme', 'dark');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}

themeToggle.addEventListener('click', () => {
    if (body.hasAttribute('data-theme')) {
        body.removeAttribute('data-theme');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

// Navigation Helpers
const introView = document.getElementById('intro-view');
const loginView = document.getElementById('login-view');
const dashboardView = document.getElementById('dashboard-view');
const coursesView = document.getElementById('courses-view');
const courseContentView = document.getElementById('course-content-view');
const currentCourseName = document.getElementById('currentCourseName');
const welcomeMsg = document.getElementById('welcomeMsg');

const registerView = document.getElementById('register-view');

function scrollToLogin() {
    loginView.classList.remove('hidden');
    loginView.scrollIntoView({ behavior: 'smooth' });
}

// Login Logic
// Static User List (Hardcoded)
// Add new users here in the format: 'username': 'password'
const validUsers = {
    'admin': 'admin',
    'عبدالرحمن حسن': '2004',
    'عبدالرحمن سمير': '2005',
    'علي منتصر': '2006',
    'عمر محمد': '2007',
    'محمد حسن': '123'
};

const loginForm = document.getElementById('loginForm');

// --- Persistent Login Logic (Init) ---
document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('abdo_basha_user');
    if (savedUser) {
        // Auto-Login
        const userObj = JSON.parse(savedUser);
        console.log(`Auto-logging in user: ${userObj.username}`);

        // Skip straight to dashboard
        introView.style.display = 'none';
        loginView.style.display = 'none';
        dashboardView.classList.remove('hidden');
        dashboardView.style.display = 'block';

        const displayName = userObj.displayName || userObj.username;
        welcomeMsg.innerText = `منور يا ${displayName} يا باشا`;
    }
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Normalize username to lowercase
    const usernameInput = document.getElementById('username').value.trim().toLowerCase();
    const passwordInput = document.getElementById('password').value.trim();
    const rememberMe = document.getElementById('rememberMe').checked;

    if (!usernameInput || !passwordInput) return;

    // Simulate Delay
    const btn = loginForm.querySelector('.btn-main');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحقق...';
    btn.disabled = true;

    setTimeout(() => {
        console.log(`Checking Login: User=${usernameInput}`);

        // Validation Logic
        if (validUsers.hasOwnProperty(usernameInput) && validUsers[usernameInput] === passwordInput) {
            // Success
            introView.style.display = 'none';
            loginView.style.display = 'none';
            dashboardView.classList.remove('hidden');
            dashboardView.style.display = 'block';

            // Capitalize first letter for display
            const displayName = usernameInput.charAt(0).toUpperCase() + usernameInput.slice(1);
            welcomeMsg.innerText = `منور يا ${displayName} يا باشا`;
            showAlert(`تم تسجيل الدخول بنجاح`, 'success');

            // Save for "Remember Me"
            if (rememberMe) {
                const userObj = {
                    username: usernameInput,
                    displayName: displayName
                };
                localStorage.setItem('abdo_basha_user', JSON.stringify(userObj));
            }

            // Re-enable button
            btn.innerHTML = originalText;
            btn.disabled = false;
        } else {
            // Failure
            showAlert('بيانات الدخول غلط.. اتأكد من الاسم والباسورد', 'error');
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }, 1000);
});


function completeLogin(username, displayName) {
    introView.style.display = 'none';
    loginView.style.display = 'none';

    // Check if registerView exists before accessing style
    if (registerView) registerView.style.display = 'none';

    dashboardView.classList.remove('hidden');
    dashboardView.style.display = 'block';

    welcomeMsg.innerText = `منور يا ${displayName}`;
    showAlert(`تم تسجيل الدخول بنجاح`, 'success');
}

// Function to Logout (Modified to clear storage)
function logout() {
    localStorage.removeItem('abdo_basha_user');
    location.reload();
}


// Course Navigation
let selectedCourse = '';

function openCourse(courseName) {
    selectedCourse = courseName;
    coursesView.classList.add('hidden');
    courseContentView.classList.remove('hidden');
    currentCourseName.innerText = courseName;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToCourses() {
    courseContentView.classList.add('hidden');
    coursesView.classList.remove('hidden');
}

// Scroll to Top
const scrollTopBtn = document.getElementById('scrollTop');

window.onscroll = function () {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        scrollTopBtn.style.display = "flex";
    } else {
        scrollTopBtn.style.display = "none";
    }
};

scrollTopBtn.onclick = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Custom Alert System
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalIcon = document.getElementById('modalIcon');

function showAlert(text, type = 'info') {
    modalText.innerText = text;
    modalOverlay.style.display = 'flex';

    if (type === 'success') {
        modalTitle.innerText = "عملية ناجحة";
        modalIcon.className = "fas fa-check-circle";
        modalIcon.style.color = "#22c55e";
    } else if (type === 'error') {
        modalTitle.innerText = "في مشكلة";
        modalIcon.className = "fas fa-times-circle";
        modalIcon.style.color = "#ef4444";
    } else if (type === 'warning') {
        modalTitle.innerText = "تنبيه";
        modalIcon.className = "fas fa-exclamation-triangle";
        modalIcon.style.color = "#f59e0b";
    } else {
        modalTitle.innerText = "معلومة";
        modalIcon.className = "fas fa-info-circle";
        modalIcon.style.color = "#3b82f6";
    }
}

function closeModal() {
    modalOverlay.style.display = 'none';
}

// Exams Navigation
function openExams() {
    document.getElementById('course-content-view').classList.add('hidden');
    document.getElementById('exams-view').classList.remove('hidden');
}

function backToCourseContent() {
    document.getElementById('exams-view').classList.add('hidden');
    document.getElementById('course-content-view').classList.remove('hidden');
    // Show welcome header again when going back
    const header = document.getElementById('dashboard-header');
    if (header) header.classList.remove('hidden');
}

// --- Exam System ---
let currentExamQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {}; // Map: questionIndex -> selectedOptionIndex
let examScore = 0;

async function loadQuestions(level) {
    // Platform-specific logic:
    // If course is 'Electronic Spreadsheets' (جداول الكترونية), discard beginner/intermediate questions
    if (selectedCourse === 'جداول الكترونية') {
        if (level === 'beginner' || level === 'intermediate' || level === 'hard') {
            return [];
        }
    }

    if (level === 'beginner') {
        if (typeof questionsBeginner !== 'undefined') return questionsBeginner;
    } else if (level === 'intermediate') {
        if (typeof questionsIntermediate !== 'undefined') return questionsIntermediate;
    } else if (level === 'hard') {
        if (typeof questionsHard !== 'undefined') return questionsHard;
    }

    // Fallback or explicit error
    console.warn("Questions data not found for level: " + level);
    return [];
}

async function startExam(level) {
    if (level) {
        // Load Questions
        const questions = await loadQuestions(level);
        if (questions.length === 0) {
            showAlert('أنت اخترت مادة "جداول الكترونية". الأسئلة متاحة فقط لمادة "اللوحات التعليمية" دلوقتي.', 'info');
            return;
        }

        currentExamQuestions = questions;
        currentQuestionIndex = 0;
        userAnswers = {};
        examScore = 0;

        // Switch Views
        document.getElementById('exams-view').classList.add('hidden');
        document.getElementById('exam-interface-view').classList.remove('hidden');

        // Hide welcome header ONLY inside the exam
        const header = document.getElementById('dashboard-header');
        if (header) header.classList.add('hidden');

        renderQuestion();
    }
}

function renderQuestion() {
    const questionObj = currentExamQuestions[currentQuestionIndex];
    const totalQuestions = currentExamQuestions.length;

    // Update Progress Bar
    const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
        progressBar.style.width = `${progressPercent}%`;
    }

    // Optional: Update text indicator if needed, but user asked for pointer/bar. 
    // We can show current vs total in the title text if valid.
    const progressText = document.getElementById('progress-text');
    if (progressText) {
        progressText.innerText = `${currentQuestionIndex + 1} / ${totalQuestions}`;
    }

    // Update Question Text
    document.getElementById('question-text').innerText = questionObj.question;

    // Hide Explanation Box initially
    document.getElementById('explanation-box').classList.add('hidden');

    // Render Options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = ''; // Clear previous

    questionObj.options.forEach((optText, idx) => {
        const btn = document.createElement('div');
        btn.className = 'card option-card';
        btn.style.padding = '1.2rem'; // Larger touch area
        btn.style.cursor = 'pointer';
        btn.style.textAlign = 'right';
        btn.style.marginBottom = '0';
        btn.style.transition = 'all 0.3s ease'; // Smooth transition
        btn.innerText = optText;

        // Check if already answered
        if (userAnswers[currentQuestionIndex] !== undefined) {
            const selected = userAnswers[currentQuestionIndex];
            const correct = questionObj.correct;

            // Visual Feedback Persistence
            if (idx === correct) {
                btn.style.border = '2px solid #22c55e'; // Green
                btn.style.backgroundColor = 'rgba(34, 197, 94, 0.15)';
                // Removed icon
            } else if (idx === selected && selected !== correct) {
                btn.style.border = '2px solid #ef4444'; // Red
                btn.style.backgroundColor = 'rgba(239, 68, 68, 0.15)';
                // Removed icon
            } else if (idx !== selected && idx !== correct) {
                btn.style.opacity = '0.5';
            }

            // Disable clicks if answered
            btn.onclick = null;

            // Re-show explanation if this question was already answered
            if (idx === selected || idx === correct) {
                // We only need to trigger this logic once really, but doing it here ensures it shows on navigation
                showExplanation(questionObj, selected, correct);
            }

        } else {
            btn.onclick = () => selectOption(idx);

            // Hover effect for unanswered
            btn.onmouseenter = () => { btn.style.transform = 'translateX(-5px)'; btn.style.borderColor = 'var(--primary-color)'; };
            btn.onmouseleave = () => { btn.style.transform = 'translate(0)'; btn.style.borderColor = 'transparent'; };
        }

        optionsContainer.appendChild(btn);
    });

    // Update Buttons
    const prevBtn = document.getElementById('prev-q-btn');
    const nextBtn = document.getElementById('next-q-btn');

    if (currentQuestionIndex === 0) {
        prevBtn.style.opacity = '0.5';
        prevBtn.style.pointerEvents = 'none';
    } else {
        prevBtn.style.opacity = '1';
        prevBtn.style.pointerEvents = 'auto';
    }

    if (currentQuestionIndex === currentExamQuestions.length - 1) {
        nextBtn.innerHTML = 'إنهاء الامتحان <i class="fas fa-flag-checkered"></i>';
    } else {
        nextBtn.innerHTML = 'التالي <i class="fas fa-arrow-left"></i>';
    }

    // Disable Next Button if not answered
    if (userAnswers[currentQuestionIndex] === undefined) {
        nextBtn.disabled = true;
        nextBtn.style.opacity = '0.5';
        nextBtn.style.pointerEvents = 'none';
    } else {
        nextBtn.disabled = false;
        nextBtn.style.opacity = '1';
        nextBtn.style.pointerEvents = 'auto';
    }
}

function showExplanation(questionObj, selected, correct) {
    const explanationBox = document.getElementById('explanation-box');
    const explanationText = document.getElementById('explanation-text');

    explanationBox.classList.remove('hidden');

    // Construct Explanation
    const correctOptionText = questionObj.options[correct];
    const reasonText = questionObj.explanation ? `<br><br><strong>السبب:</strong> ${questionObj.explanation}` : '';

    if (selected === correct) {
        explanationBox.style.borderRightColor = '#22c55e'; // Green
        explanationText.innerHTML = `<strong>ممتاز!</strong> إجابة صحيحة.<br> ${correctOptionText} هو الاختيار الصائب.${reasonText}`;
    } else {
        explanationBox.style.borderRightColor = '#ef4444'; // Red
        explanationText.innerHTML = `<strong>للأسف الإجابة خاطئة.</strong><br> الإجابة الصحيحة هي: <strong>${correctOptionText}</strong>.${reasonText}`;
    }
}

function selectOption(selectedIndex) {
    if (userAnswers[currentQuestionIndex] !== undefined) return; // Already answered

    userAnswers[currentQuestionIndex] = selectedIndex;
    const correctIndex = currentExamQuestions[currentQuestionIndex].correct;

    // Logic for Sound and Score
    const bahgatSound = document.getElementById('bahgat-sound');
    const ramadanSound = document.getElementById('ramadan-sound');

    if (selectedIndex === correctIndex) {
        // Correct
        examScore++;
        if (bahgatSound) {
            bahgatSound.currentTime = 0;
            bahgatSound.play().catch(e => console.log('Audio play failed', e));
        }
    } else {
        // Wrong
        if (ramadanSound) {
            ramadanSound.currentTime = 0;
            ramadanSound.play().catch(e => console.log('Audio play failed', e));
        }
    }

    renderQuestion(); // Re-render to show colors and explanation
}

function nextQuestion() {
    if (currentQuestionIndex < currentExamQuestions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        finishExam();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

// --- New Exit Logic with Custom Modal ---

// 1. Function to Trigger Exit Request (Opens Modal)
function requestExitExam() {
    const overlay = document.getElementById('confirmExitOverlay');
    if (overlay) {
        overlay.style.display = 'flex'; // Show modal
    }
}

// 2. Function to Confirm Exit (Effective Exit)
function confirmExit() {
    // Hide Modal first
    document.getElementById('confirmExitOverlay').style.display = 'none';

    // Perform Exit Actions
    document.getElementById('exam-interface-view').classList.add('hidden');
    document.getElementById('exams-view').classList.remove('hidden');

    // Show Header
    const header = document.getElementById('dashboard-header');
    if (header) header.classList.remove('hidden');

    // Reset Exam State (Optional)
    currentQuestionIndex = 0;
    examScore = 0;
    // userAnswers = {}; // Optional: reset answers or keep them
}

// 3. Function to Cancel Exit (Close Modal)
function cancelExit() {
    document.getElementById('confirmExitOverlay').style.display = 'none';
}

function finishExam() {
    // Show Score
    document.getElementById('exam-interface-view').classList.add('hidden');
    document.getElementById('exams-view').classList.remove('hidden');
    // Show header again
    const header = document.getElementById('dashboard-header');
    if (header) header.classList.remove('hidden');

    const total = currentExamQuestions.length;
    let msg = `نتيجتك النهائية: ${examScore} من ${total}`;
    let type = 'info';

    if (examScore >= total * 0.8) {
        msg += "\n ممتاز يا بطل! 🌟";
        type = 'success';
    } else if (examScore >= total * 0.5) {
        msg += "\n جيد، شد حيلك المرة الجاية 👍";
        type = 'warning';
    } else {
        msg += "\n محتاج تذاكر أكتر يا ريس 😅";
        type = 'error';
    }

    showAlert(msg, type);
}

// --- Event Listeners and Wiring ---

document.addEventListener('DOMContentLoaded', () => {

    // Wire up Modal Buttons
    const btnConfirm = document.getElementById('btn-confirm-exit');
    const btnCancel = document.getElementById('btn-cancel-exit');

    if (btnConfirm) btnConfirm.addEventListener('click', confirmExit);
    if (btnCancel) btnCancel.addEventListener('click', cancelExit);

    // Global click delegate for safety
    document.body.addEventListener('click', (e) => {
        // Exit Button
        if (e.target.closest('#exit-exam-btn')) {
            e.preventDefault();
            requestExitExam();
        }
    });

    // Enter Key for Login
    const loginForm = document.getElementById('loginForm');
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            const loginView = document.getElementById('login-view');
            if (loginView && !loginView.classList.contains('hidden') && loginForm) {
                loginForm.dispatchEvent(new Event('submit'));
            }
        }
    });
});

// Expose legacy functions if needed
window.requestExitExam = requestExitExam;
window.confirmExit = confirmExit;
window.cancelExit = cancelExit;
