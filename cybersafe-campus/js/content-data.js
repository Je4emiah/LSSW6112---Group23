/**
 * content-data.js
 * ---------------------------------------------------------------------------
 * Shared campaign content for CyberSafe Campus.
 *
 * The HTML pages currently render their content statically. These arrays are
 * the single source of truth for teammates who later want to render sections
 * dynamically (or reuse the content in the quiz, a dashboard, etc.).
 *
 * Schemas
 *   THREAT_ITEMS[]       { id, title, pattern, quote, action, image, alt }
 *   SAFETY_TIPS[]        { id, title, detail }
 *   ACTION_GUIDES[]      { id, tag, title, steps[] }
 *   OFFICIAL_RESOURCES[] { id, label, url }
 *   QUIZ_DATA[]          { id, topic, question, options: { A..D }, answer, explanation }
 *
 * This file also contains the quiz engine. It is guarded so it does nothing on
 * pages that do not have the quiz markup (every page loads this file).
 */

/* ---------------------------------------------------------------------------
 * Threats (mirrors threats.html)
 * ------------------------------------------------------------------------ */
const THREAT_ITEMS = [
    {
        id: "phishing",
        title: "Phishing Scams",
        pattern: "Scammers impersonate universities or banks using urgent threats to steal login credentials.",
        quote: "\"URGENT: Your student portal expires today. Verify your password immediately at mmu-login-check.com.\"",
        action: "Never tap suspicious links; verify alerts directly through official websites or apps.",
        image: "assets/images/whatsapp-phishing.jpg",
        alt: "WhatsApp phishing scam message impersonating university support with a fake student portal verification link"
    },
    {
        id: "mule-accounts",
        title: "Mule Account Scams",
        pattern: "Criminals pay students to rent bank accounts for moving stolen scam funds.",
        quote: "\"Earn RM1,500 fast! Just lend your bank account three days for business payments.\"",
        action: "Never lend or rent your bank account, ATM card, or banking access.",
        image: "assets/images/whatsapp-mule-account.jpg",
        alt: "WhatsApp mule account scam message offering RM1,500 to borrow a student bank account"
    },
    {
        id: "part-time-jobs",
        title: "Part-Time Job Scams",
        pattern: "Fake recruiters promise easy daily payouts, then demand upfront deposits to unlock tasks.",
        quote: "\"Get RM300 daily liking TikTok videos! Deposit RM100 now to unlock VIP tasks.\"",
        action: "Reject any job asking you to pay first; verify employers officially.",
        image: "assets/images/whatsapp-job-scam.jpg",
        alt: "WhatsApp part-time job scam message promising RM300 daily and asking for a RM100 deposit"
    },
    {
        id: "online-shopping",
        title: "Online Shopping Scams",
        pattern: "Bogus social media sellers advertise steep discounts and push instant direct bank transfers.",
        quote: "\"Brand-new iPhone RM1,200 today only! Transfer via DuitNow now to reserve—no COD.\"",
        action: "Check sellers on Semak Mule and pay only through protected marketplace checkouts.",
        image: "assets/images/whatsapp-shopping-scam.jpg",
        alt: "WhatsApp online shopping scam chat pushing an urgent DuitNow transfer for a discounted iPhone"
    },
    {
        id: "investment",
        title: "Investment Scams",
        pattern: "Fraudulent chat groups promise guaranteed high returns, then charge fake fees before withdrawals.",
        quote: "\"Guaranteed 30% profit in seven days! Pay RM200 clearance fee now to withdraw.\"",
        action: "Check operators on Securities Commission's Investor Alert List before investing any money.",
        image: "assets/images/whatsapp-investment-scam.jpg",
        alt: "WhatsApp investment group scam message promising 30 percent weekly profit and demanding a withdrawal fee"
    },
    {
        id: "love",
        title: "Love Scams",
        pattern: "Scammers build fast online romance using fake profiles, then invent urgent cash emergencies.",
        quote: "\"I'm stuck overseas and my card failed—please transfer RM800 urgently for hospital bills.\"",
        action: "Never transfer money to someone you have never met in person.",
        image: "assets/images/whatsapp-love-scam.jpg",
        alt: "WhatsApp love scam message claiming an overseas emergency and requesting an urgent RM800 transfer"
    }
];

/* ---------------------------------------------------------------------------
 * Safety tips (mirrors tips.html)
 * ------------------------------------------------------------------------ */
const SAFETY_TIPS = [
    {
        id: "think-before-click",
        title: "Think Before You Click",
        detail: "Avoid clicking suspicious links or opening unexpected attachments. Verify the sender before interacting with messages."
    },
    {
        id: "never-share-otp",
        title: "Never Share Your OTP",
        detail: "Never share your OTP, PIN, password or banking credentials, even to someone claiming to represent your bank."
    },
    {
        id: "protect-bank-account",
        title: "Protect Your Bank Account",
        detail: "Never lend, rent or allow anyone to use your bank account to receive or transfer money."
    },
    {
        id: "verify-before-paying",
        title: "Verify Before Paying",
        detail: "Check the legitimacy of online sellers, investment opportunities and job offers before transferring money."
    },
    {
        id: "strong-passwords",
        title: "Use Strong Passwords",
        detail: "Create unique passwords for different accounts and enable Multi-Factor Authentication (MFA)."
    },
    {
        id: "protect-personal-info",
        title: "Protect Your Personal Information",
        detail: "Avoid sharing sensitive information such as your IC number, student ID, address and banking details publicly."
    }
];

/* ---------------------------------------------------------------------------
 * Action guides (mirrors what2do.html)
 * ------------------------------------------------------------------------ */
const ACTION_GUIDES = [
    {
        id: "clicked-phishing-link",
        tag: "Action Guide",
        title: "Clicked a Phishing Link?",
        steps: [
            "Stop interacting with the suspicious website.",
            "Do not enter additional personal or banking information.",
            "Change your password immediately if you entered your login credentials.",
            "Enable Multi-Factor Authentication (MFA).",
            "Contact your bank immediately if banking information was exposed.",
            "Report the suspicious message to the relevant organisation."
        ]
    },
    {
        id: "transferred-money",
        tag: "Action Guide",
        title: "Transferred Money to a Scammer?",
        steps: [
            "Contact your bank immediately.",
            "Call the National Scam Response Centre (NSRC) at 997.",
            "Provide details of the fraudulent transaction.",
            "Keep screenshots, receipts and conversations as evidence.",
            "Lodge a police report."
        ]
    },
    {
        id: "bank-account-misused",
        tag: "Action Guide",
        title: "Someone Is Using My Bank Account?",
        steps: [
            "Stop all transactions involving the suspicious individual.",
            "Contact your bank immediately.",
            "Inform the bank that your account may have been compromised or misused.",
            "Preserve relevant conversations and transaction records.",
            "Cooperate with the authorities if an investigation is initiated."
        ]
    },
    {
        id: "suspicious-investment-job",
        tag: "Action Guide",
        title: "Encounter a Suspicious Investment or Job Offer?",
        steps: [
            "Stop communicating with the suspicious recruiter or investment promoter.",
            "Do not transfer money or provide banking credentials.",
            "Verify the company through official sources.",
            "Check the Securities Commission Malaysia's Investor Alert List for suspicious investment operators.",
            "Report suspected scams to the relevant authorities."
        ]
    }
];

/* ---------------------------------------------------------------------------
 * Official resources (mirrors the Resources banner in what2do.html)
 * ------------------------------------------------------------------------ */
const OFFICIAL_RESOURCES = [
    {
        id: "rmp",
        label: "Royal Malaysia Police (RMP) FAQ",
        url: "https://www.rmp.gov.my/faq"
    },
    {
        id: "kwsp",
        label: "Common Scams in Malaysia (KWSP)",
        url: "https://www.kwsp.gov.my/en/w/article/common-scams-in-malaysia"
    },
    {
        id: "bnm",
        label: "Bank Negara Malaysia - Scams and Fraud",
        url: "https://www.bnm.gov.my/financial-consumers/scams-and-fraud/"
    },
    {
        id: "cisa",
        label: "CISA Cybersecurity Awareness Month",
        url: "https://www.cisa.gov/cybersecurity-awareness-month"
    },
    {
        id: "nsrc",
        label: "National Scam Response Centre (NSRC) 997 Hotline",
        url: "https://www.malaysia.gov.my/en/categories/safety-community-and-law--order/cybersecurity/nsrc-997-hotline"
    },
    {
        id: "sc",
        label: "Securities Commission Malaysia - Scam Information",
        url: "https://www.sc.com.my/investor-empowerment/scam"
    }
];

/* ---------------------------------------------------------------------------
 * Quiz data (10 scam-awareness questions)
 * ------------------------------------------------------------------------ */
const QUIZ_DATA = [
    {
        id: 1,
        topic: "phishing",
        question: "You receive an SMS claiming your university account will be suspended unless you verify your details via a link. What type of scam is this?",
        options: {
            A: "Phishing scam",
            B: "Investment scam",
            C: "Love scam",
            D: "Online shopping scam"
        },
        answer: "A",
        explanation: "Legitimate organisations do not threaten account suspension and demand details through an SMS link. Verify through the official app or website instead."
    },
    {
        id: 2,
        topic: "mule-accounts",
        question: "Someone offers you RM1,500 to temporarily receive business payments through your bank account. Why is this dangerous?",
        options: {
            A: "Your bank will automatically freeze your account for tax reasons",
            B: "Your account could be used as a mule account to move illegal or scam money",
            C: "You cannot receive money from overseas accounts",
            D: "It only applies to savings accounts opened this year"
        },
        answer: "B",
        explanation: "Letting someone move money through your account can make you a mule. You risk account freezing and legal consequences."
    },
    {
        id: 3,
        topic: "part-time-jobs",
        question: "A WhatsApp recruiter promises RM300 daily for liking videos, then asks you to deposit RM100 to unlock a higher-paying task. What red flag is this?",
        options: {
            A: "A legitimate part-time job with a training fee refund",
            B: "A standard remote internship onboarding step",
            C: "A part-time job scam asking for upfront money to earn easy payouts",
            D: "A normal bank verification deposit"
        },
        answer: "C",
        explanation: "Real jobs pay you; they do not ask you to pay first. Upfront deposits to unlock tasks are a classic task-scam red flag."
    },
    {
        id: 4,
        topic: "online-shopping",
        question: "You see an online seller advertising an iPhone at an unusually low price and asking for an immediate bank transfer. What should you do first?",
        options: {
            A: "Transfer the money right away before stock runs out",
            B: "Send your IC photo to prove you are a serious buyer",
            C: "Share your banking OTP to speed up payment",
            D: "Verify the seller's legitimacy before paying, as unusually cheap deals can be online shopping scams"
        },
        answer: "D",
        explanation: "Unusually cheap prices plus pressure to transfer immediately are common shopping-scam signals. Verify the seller first."
    },
    {
        id: 5,
        topic: "investment",
        question: "An online investment group promises guaranteed 30% returns in seven days, then asks for extra fees to withdraw profits. What is this?",
        options: {
            A: "A normal brokerage service charge",
            B: "An investment scam using unrealistic returns and withdrawal fees",
            C: "A standard bank transfer fee",
            D: "A phishing email"
        },
        answer: "B",
        explanation: "Guaranteed high returns are a major red flag. Withdrawal fees are often used to squeeze even more money from victims."
    },
    {
        id: 6,
        topic: "love",
        question: "Someone you met online builds a close relationship while claiming to work overseas, then suddenly asks for money due to an emergency. What scam is this?",
        options: {
            A: "Love scam",
            B: "Mule account scam",
            C: "Part-time job scam",
            D: "Online shopping scam"
        },
        answer: "A",
        explanation: "Romance plus a sudden emergency request for money is the classic love-scam pattern. Never send money to someone you have not met."
    },
    {
        id: 7,
        topic: "otp-mfa",
        question: "Which of the following should you NEVER share, even if someone claims to represent your bank?",
        options: {
            A: "Your preferred language for SMS alerts",
            B: "The public customer service phone number",
            C: "Your OTP, PIN, password, or banking credentials",
            D: "The name of your university"
        },
        answer: "C",
        explanation: "Banks never ask for your OTP, PIN, password or banking credentials. Sharing them gives scammers full account access."
    },
    {
        id: 8,
        topic: "otp-mfa",
        question: "If you accidentally clicked a phishing link and entered your login details, what should you do right away?",
        options: {
            A: "Reply to the message asking if it was real",
            B: "Stop interacting with the site, change your password immediately, and enable Multi-Factor Authentication (MFA)",
            C: "Wait a week to see if anything happens",
            D: "Post your IC number publicly to warn others"
        },
        answer: "B",
        explanation: "Act fast: stop interacting, change the password, enable MFA, and contact your bank if financial details were exposed."
    },
    {
        id: 9,
        topic: "nsrc-997",
        question: "If you transferred money to a scammer, which hotline in Malaysia can you call alongside contacting your bank and lodging a police report?",
        options: {
            A: "The National Scam Response Centre (NSRC) at 997",
            B: "Directory assistance at 103",
            C: "Weather forecast line at 133",
            D: "A random social media seller"
        },
        answer: "A",
        explanation: "The National Scam Response Centre (NSRC) at 997 helps coordinate a fast response together with your bank and the police."
    },
    {
        id: 10,
        topic: "sc-investor-alert",
        question: "Which list can you check to verify suspicious investment operators in Malaysia?",
        options: {
            A: "The Securities Commission Malaysia's Investor Alert List",
            B: "A public comment thread on a promotional post",
            C: "The sender's display name on messaging apps",
            D: "An unverified group chat link"
        },
        answer: "A",
        explanation: "The Securities Commission Malaysia's Investor Alert List flags unauthorised or suspicious investment operators."
    }
];

/* ---------------------------------------------------------------------------
 * Quiz engine
 * Only runs on quiz.html, where the quiz DOM elements exist.
 * ------------------------------------------------------------------------ */
function initQuiz() {
    const questionTitle = document.getElementById("questionTitle");
    const optionsGroup = document.getElementById("optionsGroup");
    const progressBar = document.getElementById("progressBar");
    const stepText = document.getElementById("stepText");
    const backBtn = document.getElementById("backBtn");
    const nextBtn = document.getElementById("nextBtn");
    const resetBtn = document.getElementById("resetBtn");
    const scoreDisplay = document.getElementById("scoreDisplay");

    // Guard: this file loads on every page, but only quiz.html has this markup.
    if (!questionTitle || !optionsGroup || !progressBar || !stepText || !backBtn || !nextBtn || !resetBtn) {
        return;
    }

    const totalQuestions = QUIZ_DATA.length;
    const userAnswers = new Array(totalQuestions).fill(null);
    let currentStep = 1;
    let completionTracked = false;

    // Build the segmented progress bar once.
    for (let i = 0; i < totalQuestions; i++) {
        const segment = document.createElement("div");
        segment.className = "step-item";
        progressBar.appendChild(segment);
    }
    const segments = progressBar.querySelectorAll(".step-item");

    // Optional tracking hook: does nothing if tracking.js is not loaded.
    function track(name, payload) {
        if (window.CyberSafeTrack) {
            window.CyberSafeTrack.track(name, payload);
        }
    }

    // Render the current question and quiz state.
    function renderQuiz() {
        const index = currentStep - 1;
        const currentQuestion = QUIZ_DATA[index];
        const picked = userAnswers[index];

        questionTitle.textContent = currentQuestion.question;

        // Render option cards.
        optionsGroup.innerHTML = "";
        Object.entries(currentQuestion.options).forEach(([key, text]) => {
            const card = document.createElement("div");
            card.className = "option-card";
            card.dataset.option = key;
            card.textContent = key + ". " + text;

            if (picked !== null) {
                card.classList.add("disabled");
                if (key === currentQuestion.answer) {
                    card.classList.add("correct");
                } else if (key === picked) {
                    card.classList.add("wrong");
                }
            } else {
                card.addEventListener("click", () => handleSelect(key));
            }

            optionsGroup.appendChild(card);
        });

        // Update segmented progress bar colours.
        segments.forEach((segment, idx) => {
            const stepNumber = idx + 1;
            segment.classList.toggle("active", stepNumber <= currentStep);
            segment.classList.toggle("done", stepNumber < currentStep);
            segment.classList.toggle("current", stepNumber === currentStep);

            segment.classList.remove("correct", "wrong");
            if (userAnswers[idx] !== null) {
                const isCorrect = userAnswers[idx] === QUIZ_DATA[idx].answer;
                segment.classList.add(isCorrect ? "correct" : "wrong");
            }
        });

        // Show the total score once every question is answered.
        const allAnswered = userAnswers.every((answer) => answer !== null);
        if (allAnswered) {
            const score = userAnswers.filter((answer, idx) => answer === QUIZ_DATA[idx].answer).length;
            if (scoreDisplay) {
                scoreDisplay.style.display = "block";
                scoreDisplay.textContent = "Total Score: " + score + " / " + totalQuestions + " Correct!";
            }
            if (!completionTracked) {
                completionTracked = true;
                track("quiz_complete", {
                    score: score,
                    total: totalQuestions,
                    percent: Math.round((score / totalQuestions) * 100)
                });
            }
        } else {
            if (scoreDisplay) {
                scoreDisplay.style.display = "none";
            }
            completionTracked = false;
        }

        // Update the bottom controls.
        stepText.textContent = currentStep + " / " + totalQuestions;
        backBtn.disabled = currentStep === 1;
        nextBtn.disabled = picked === null || currentStep === totalQuestions;
        resetBtn.disabled = userAnswers.every((answer) => answer === null);
    }

    // Record the selected option and refresh the UI immediately.
    function handleSelect(selectedOption) {
        const index = currentStep - 1;
        if (userAnswers[index] !== null) {
            return;
        }

        userAnswers[index] = selectedOption;
        const question = QUIZ_DATA[index];
        track("quiz_answer", {
            questionId: question.id,
            topic: question.topic,
            selected: selectedOption,
            correct: selectedOption === question.answer
        });
        renderQuiz();
    }

    nextBtn.addEventListener("click", () => {
        if (currentStep < totalQuestions) {
            currentStep++;
            renderQuiz();
        }
    });

    backBtn.addEventListener("click", () => {
        if (currentStep > 1) {
            currentStep--;
            renderQuiz();
        }
    });

    resetBtn.addEventListener("click", () => {
        currentStep = 1;
        userAnswers.fill(null);
        completionTracked = false;
        track("quiz_reset", {});
        renderQuiz();
    });

    renderQuiz();
}

initQuiz();

/* Expose the content for other scripts (e.g. future dynamic renderers). */
window.CyberSafeContent = {
    QUIZ_DATA: QUIZ_DATA,
    THREAT_ITEMS: THREAT_ITEMS,
    SAFETY_TIPS: SAFETY_TIPS,
    ACTION_GUIDES: ACTION_GUIDES,
    OFFICIAL_RESOURCES: OFFICIAL_RESOURCES
};
