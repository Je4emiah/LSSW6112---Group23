(function () {
    "use strict";

    var CYBERSAFE_IG_POSTS = [
        {
            images: [
                "assets/images/banner-left.jpg",
                "assets/images/banner-mid.jpg",
                "assets/images/banner-right.jpg"
            ],
            alt: "🛡️ Welcome to CYBERSAFE! Stay Smart. Stay Secure. 🔒",
            url: "https://www.instagram.com/p/DheZgQkK7_h/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
            cta: "View Banner ↗",
            spanRow: true
        },
        {
            image: "assets/images/post1.jpg",
            alt: "🔐 How to Create Strong Passwords — Small Steps, Big Protection! 🛡️",
            url: "https://www.instagram.com/p/Dhpnr4MFc6-/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
            cta: "View Post ↗"
        },
        {
            image: "assets/images/post2.jpg",
            alt: "🚨 Watch Out for These Red Flags! 5 Signs of a Scam Message 🚨",
            url: "https://www.instagram.com/p/DhpmigmFsSo/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
            cta: "View Post ↗"
        }
    ];

    var grid = document.querySelector("#social-updates .threat-grid");
    if (!grid) return;

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    grid.innerHTML = CYBERSAFE_IG_POSTS.slice(0, 3).map(function (post) {
        var hasTrio = Array.isArray(post.images) && post.images.length > 0;
        var cardClass = "cs-social-card" +
            (hasTrio ? " is-banner-trio" : "") +
            (hasTrio && post.spanRow ? " is-banner-card" : "");

        var mediaHtml = hasTrio
            ? '<div class="cs-social-media-trio">' +
            post.images.slice(0, 3).map(function (src, idx) {
                return '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(post.alt || "Instagram banner") + ' part ' + (idx + 1) + '">';
            }).join("") +
            '</div>'
            : '<img src="' + escapeHtml(post.image) + '" alt="' + escapeHtml(post.alt || "Instagram post") + '">';

        return (
            '<a href="' + escapeHtml(post.url || "https://www.instagram.com/cybersafe_fc23/") + '" ' +
            'target="_blank" rel="noopener noreferrer" class="' + cardClass + '">' +
            mediaHtml +
            '<div class="cs-social-overlay">' +
            '<span class="cs-social-cta">' + escapeHtml(post.cta || "View Post ↗") + '</span>' +
            '</div>' +
            '</a>'
        );
    }).join("");

    var hasBannerRow = CYBERSAFE_IG_POSTS.some(function (p) {
        return Array.isArray(p.images) && p.images.length > 0 && p.spanRow;
    });
    grid.classList.toggle("has-two-singles", hasBannerRow && CYBERSAFE_IG_POSTS.length === 3);
})();