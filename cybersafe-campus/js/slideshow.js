// 1. News slide data (5 items matching the 5 pagination dots in your design)
const newsData = [
    {
        image: "mmu-alert.png", // Save your MMU advisory poster with this filename
        meta: "CAMPUS ALERT • 15 DEC 2026",
        title: 'Fake MMU Website Alert:\nBeware of "mmustudenthub.my"',
        desc: "MMU issued an official warning against an unauthorised website (mmustudenthub.my) posting fake 2027 academic calendars and student tools. Never enter your student ID, password, or personal details on unverified sites—always rely only on www.mmu.edu.my.",
        link: "https://mmu.edu.my"
    },
    {
        image: "phishing-alert.png",
        meta: "SECURITY NOTICE • 08 DEC 2026",
        title: "Phishing Email Campaign Targeting Student Portals",
        desc: "Attackers are sending fake IT support emails claiming your student email storage is full. Do not click suspicious links or enter your CLiC credentials outside the official university login page.",
        link: "#"
    },
    {
        image: "wifi-safety.png",
        meta: "CAMPUS ADVISORY • 29 NOV 2026",
        title: "Stay Safe on Public & Hostel Wi-Fi Networks",
        desc: "Always verify the official campus SSID before connecting. Avoid accessing online banking or sensitive accounts over unencrypted public hotspots without a trusted VPN.",
        link: "#"
    },
    {
        image: "ransomware-tip.png",
        meta: "THREAT BRIEF • 18 NOV 2026",
        title: "Protect Assignment Files Against Ransomware",
        desc: "Keep regular offline or cloud backups of your coursework and project files. Never download cracked software or unverified executables from unknown forums.",
        link: "#"
    },
    {
        image: "2fa-reminder.png",
        meta: "ACCOUNT PROTECTION • 05 NOV 2026",
        title: "Enable Two-Factor Authentication (2FA) Today",
        desc: "Adding an authenticator app to your university and personal accounts blocks over 99% of automated password attacks. Review your security settings now.",
        link: "#"
    }
];

let currentSlide = 0;

const newsImg = document.getElementById('newsImg');
const newsMeta = document.getElementById('newsMeta');
const newsTitle = document.getElementById('newsTitle');
const newsDesc = document.getElementById('newsDesc');
const learnMoreBtn = document.getElementById('learnMoreBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('carouselDots');

// 2. Generate pagination dots dynamically
newsData.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.addEventListener('click', () => {
        currentSlide = index;
        renderSlide();
    });
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

// 3. Render active slide content
function renderSlide() {
    const item = newsData[currentSlide];

    newsImg.src = item.image;
    newsMeta.textContent = item.meta;
    newsTitle.innerHTML = item.title.replace('\n', '<br>');
    newsDesc.textContent = item.desc;
    learnMoreBtn.href = item.link;

    // Update active dot
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
    });
}

// 4. Button click events
prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + newsData.length) % newsData.length;
    renderSlide();
});

nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % newsData.length;
    renderSlide();
});

// Initialize first slide
renderSlide();
