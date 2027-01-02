/**
 * takeaway-interactions.js
 * ---------------------------------------------------------------------------
 * Web Audio API sound effects + peel toggle logic for habit cards
 * on takeaway.html. Extracted from inline <script> in takeaway.html.
 *
 * Public API: none (self-initializing on DOMContentLoaded)
 */
(function () {
    "use strict";

    var audioCtx = null;

    function getAudioContext() {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) {
            audioCtx = new Ctx();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume().catch(function () { });
        }
        return audioCtx;
    }

    function playPeelSfx(isRevealing) {
        var ctx = getAudioContext();
        if (!ctx) return;

        var duration = isRevealing ? 0.16 : 0.12;
        var sampleCount = Math.floor(ctx.sampleRate * duration);
        var buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
        var data = buffer.getChannelData(0);

        for (var i = 0; i < sampleCount; i++) {
            var progress = i / sampleCount;
            var envelope = Math.sin(Math.PI * progress);
            data[i] = (Math.random() * 2 - 1) * envelope;
        }

        var noise = ctx.createBufferSource();
        noise.buffer = buffer;

        var filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.Q.value = 1.8;

        var now = ctx.currentTime;
        if (isRevealing) {
            filter.frequency.setValueAtTime(550, now);
            filter.frequency.exponentialRampToValueAtTime(2200, now + duration);
        } else {
            filter.frequency.setValueAtTime(1900, now);
            filter.frequency.exponentialRampToValueAtTime(600, now + duration);
        }

        var gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + duration * 0.35);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start(now);
        noise.stop(now + duration);
    }

    var cards = document.querySelectorAll(".habit-card");
    cards.forEach(function (card) {
        card.addEventListener("click", function () {
            var isRevealed = card.classList.toggle("is-peeled");
            card.setAttribute("aria-expanded", isRevealed ? "true" : "false");
            playPeelSfx(isRevealed);
        });
    });
})();
