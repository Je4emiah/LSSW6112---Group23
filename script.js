const quizData = [
    {
        question: "Question 1: Which type of attack tricks users into revealing passwords via fake emails?",
        options: {
            A: "DDoS Attack",
            B: "Phishing",
            C: "SQL Injection",
            D: "Brute Force"
        },
        answer: "B"
    },
    {
        question: "Question 2: What is the strongest way to protect an online account besides a password?",
        options: {
            A: "Using your birthday as a PIN",
            B: "Clearing browser cookies daily",
            C: "Two-Factor Authentication (2FA)",
            D: "Saving passwords in a text file"
        },
        answer: "C"
    },
    {
        question: "Question 3: What type of malware locks your files and demands payment to unlock them?",
        options: {
            A: "Ransomware",
            B: "Spyware",
            C: "Adware",
            D: "Rootkit"
        },
        answer: "A"
    },
    {
        question: "Question 4: What does the 'S' in HTTPS stand for?",
        options: {
            A: "Server",
            B: "System",
            C: "Standard",
            D: "Secure"
        },
        answer: "D"
    },
    {
        question: "Question 5: Which practice helps prevent attackers from reading data sent over public Wi-Fi?",
        options: {
            A: "Turning up screen brightness",
            B: "Using a VPN (Virtual Private Network)",
            C: "Disabling Bluetooth",
            D: "Using Incognito Mode"
        },
        answer: "B"
    },
    {
        question: "Question 6: What is the primary purpose of a firewall in a computer network?",
        options: {
            A: "To speed up internet download speeds",
            B: "To monitor and block unauthorized network traffic",
            C: "To automatically back up local files",
            D: "To cool down the CPU"
        },
        answer: "B"
    },
    {
        question: "Question 7: Which type of malware disguises itself as legitimate or useful software?",
        options: {
            A: "Trojan Horse",
            B: "Worm",
            C: "Adware",
            D: "Botnet"
        },
        answer: "A"
    },
    {
        question: "Question 8: Manipulating people into giving up confidential information is known as what?",
        options: {
            A: "Packet Sniffing",
            B: "Port Scanning",
            C: "Social Engineering",
            D: "Data Mining"
        },
        answer: "C"
    },
    {
        question: "Question 9: Why is it important to install software updates and security patches promptly?",
        options: {
            A: "To increase device battery capacity",
            B: "To clear browser cookies automatically",
            C: "To free up hard drive space",
            D: "To fix known security vulnerabilities"
        },
        answer: "D"
    },
    {
        question: "Question 10: Which of the following is considered the safest password practice?",
        options: {
            A: "Using the same strong password for every account",
            B: "Using a unique, complex passphrase for each account",
            C: "Writing passwords on a sticky note on your monitor",
            D: "Changing only one number at the end of an old password"
        },
        answer: "B"
    }
];

const totalQuestions = quizData.length;
let currentStep = 1;
const userAnswers = new Array(totalQuestions).fill(null);

const questionTitle = document.getElementById('questionTitle');
const optionsGroup = document.getElementById('optionsGroup');
const scoreDisplay = document.getElementById('scoreDisplay');
const progressBar = document.getElementById('progressBar');
const stepText = document.getElementById('stepText');
const backBtn = document.getElementById('backBtn');
const nextBtn = document.getElementById('nextBtn');
const resetBtn = document.getElementById('resetBtn');

// Generate progress bar segment nodes based on total questions (10 segments)
for (let i = 0; i < totalQuestions; i++) {
    const seg = document.createElement('div');
    seg.className = 'step-item';
    progressBar.appendChild(seg);
}
const segments = document.querySelectorAll('.step-item');

// Render the current question and quiz state
function renderQuiz() {
    const index = currentStep - 1;
    const currentQ = quizData[index];
    const picked = userAnswers[index];

    questionTitle.textContent = currentQ.question;

    // Render option cards
    optionsGroup.innerHTML = '';
    Object.entries(currentQ.options).forEach(([key, text]) => {
        const card = document.createElement('div');
        card.className = 'option-card';
        card.dataset.option = key;
        card.textContent = `${key}. ${text}`;

        if (picked !== null) {
            card.classList.add('disabled');
            if (key === currentQ.answer) {
                card.classList.add('correct');
            } else if (key === picked) {
                card.classList.add('wrong');
            }
        } else {
            card.addEventListener('click', () => handleSelect(key));
        }

        optionsGroup.appendChild(card);
    });

    // Update segmented progress bar colors
    segments.forEach((seg, idx) => {
        const stepNum = idx + 1;
        seg.classList.toggle('active', stepNum <= currentStep);
        seg.classList.toggle('done', stepNum < currentStep);
        seg.classList.toggle('current', stepNum === currentStep);

        seg.classList.remove('correct', 'wrong');
        if (userAnswers[idx] !== null) {
            const isCorrect = userAnswers[idx] === quizData[idx].answer;
            seg.classList.add(isCorrect ? 'correct' : 'wrong');
        }
    });

    // Check if all 10 questions are answered, then calculate and display total score
    const allAnswered = userAnswers.every(ans => ans !== null);
    if (allAnswered) {
        const score = userAnswers.filter((ans, idx) => ans === quizData[idx].answer).length;
        scoreDisplay.style.display = 'block';
        scoreDisplay.textContent = `Total Score: ${score} / ${totalQuestions} Correct!`;
    } else {
        scoreDisplay.style.display = 'none';
    }

    // Update bottom button states
    stepText.textContent = `${currentStep} / ${totalQuestions}`;
    backBtn.disabled = currentStep === 1;
    
    // Disable the Next button on the final question (Question 10)
    nextBtn.disabled = (picked === null) || (currentStep === totalQuestions);

    // Unlock the Reset button only after all 10 questions are answered
    resetBtn.disabled = !allAnswered;
}

// Record selected option and refresh the UI immediately
function handleSelect(selectedOption) {
    userAnswers[currentStep - 1] = selectedOption;
    renderQuiz();
}

// Next question
nextBtn.addEventListener('click', () => {
    if (currentStep < totalQuestions) {
        currentStep++;
        renderQuiz();
    }
});

// Previous question
backBtn.addEventListener('click', () => {
    if (currentStep > 1) {
        currentStep--;
        renderQuiz();
    }
});

// Reset quiz
resetBtn.addEventListener('click', () => {
    currentStep = 1;
    userAnswers.fill(null);
    renderQuiz();
});

// Initialize
renderQuiz();
