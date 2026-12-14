const quizData = [
    {
        question: "Question 1: You receive an SMS claiming your university account will be suspended unless you verify your details via a link. What type of scam is this?",
        options: {
            A: "Phishing scam",
            B: "Investment scam",
            C: "Love scam",
            D: "Online shopping scam"
        },
        answer: "A"
    },
    {
        question: "Question 2: Someone offers you RM1,500 to temporarily receive business payments through your bank account. Why is this dangerous?",
        options: {
            A: "Your bank will automatically freeze your account for tax reasons",
            B: "Your account could be used as a mule account to move illegal or scam money",
            C: "You cannot receive money from overseas accounts",
            D: "It only applies to savings accounts opened this year"
        },
        answer: "B"
    },
    {
        question: "Question 3: A WhatsApp recruiter promises RM300 daily for liking videos, then asks you to deposit RM100 to unlock a higher-paying task. What red flag is this?",
        options: {
            A: "A legitimate part-time job with a training fee refund",
            B: "A standard remote internship onboarding step",
            C: "A part-time job scam asking for upfront money to earn easy payouts",
            D: "A normal bank verification deposit"
        },
        answer: "C"
    },
    {
        question: "Question 4: You see an online seller advertising an iPhone at an unusually low price and asking for an immediate bank transfer. What should you do first?",
        options: {
            A: "Transfer the money right away before stock runs out",
            B: "Send your IC photo to prove you are a serious buyer",
            C: "Share your banking OTP to speed up payment",
            D: "Verify the seller's legitimacy before paying, as unusually cheap deals can be online shopping scams"
        },
        answer: "D"
    },
    {
        question: "Question 5: An online investment group promises guaranteed 30% returns in seven days, then asks for extra fees to withdraw profits. What is this?",
        options: {
            A: "A normal brokerage service charge",
            B: "An investment scam using unrealistic returns and withdrawal fees",
            C: "A standard bank transfer fee",
            D: "A phishing email"
        },
        answer: "B"
    },
    {
        question: "Question 6: Someone you met online builds a close relationship while claiming to work overseas, then suddenly asks for money due to an emergency. What scam is this?",
        options: {
            A: "Love scam",
            B: "Mule account scam",
            C: "Part-time job scam",
            D: "Online shopping scam"
        },
        answer: "A"
    },
    {
        question: "Question 7: Which of the following should you NEVER share, even if someone claims to represent your bank?",
        options: {
            A: "Your preferred language for SMS alerts",
            B: "The public customer service phone number",
            C: "Your OTP, PIN, password, or banking credentials",
            D: "The name of your university"
        },
        answer: "C"
    },
    {
        question: "Question 8: If you accidentally clicked a phishing link and entered your login details, what should you do right away?",
        options: {
            A: "Reply to the message asking if it was real",
            B: "Stop interacting with the site, change your password immediately, and enable Multi-Factor Authentication (MFA)",
            C: "Wait a week to see if anything happens",
            D: "Post your IC number publicly to warn others"
        },
        answer: "B"
    },
    {
        question: "Question 9: If you transferred money to a scammer, which hotline in Malaysia can you call alongside contacting your bank and lodging a police report?",
        options: {
            A: "The National Scam Response Centre (NSRC) at 997",
            B: "Directory assistance at 103",
            C: "Weather forecast line at 133",
            D: "A random social media seller"
        },
        answer: "A"
    },
    {
        question: "Question 10: Which list can you check to verify suspicious investment operators in Malaysia?",
        options: {
            A: "The Securities Commission Malaysia's Investor Alert List",
            B: "A public comment thread on a promotional post",
            C: "The sender's display name on messaging apps",
            D: "An unverified group chat link"
        },
        answer: "A"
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
