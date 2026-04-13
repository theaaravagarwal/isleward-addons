// ==UserScript==
// @name        RGB Pathing
// @namespace   Isleward.Addon
// @match       https://play.isleward.com/*
// @match       https://ptr.isleward.com/*
// @grant       none
// @version     1.1.0
// @author      Siege
// @description Walk on a rainbow.
// ==/UserScript==

/*
Addon metadata:
- Name: RGB Pathing
- Purpose: Animate path color for better movement visibility and style.
- Assumptions: player object exposes mutable pather.pathColor and pathAlpha.
- Customization points: frequency, amplitude, alpha, and animation interval.
*/

const PATH_CONFIG = {
    frequency: 0.001,
    amplitude: 128,
    delayMs: 7.5,
    alpha: 0.5
};

let pathInterval;

function defer(method) {
    if (window.jQuery) method();
    else setTimeout(() => defer(method), 50);
}

defer(() => {
    addons.register({
        init: function (events) {
            events.on('onGetPlayer', this.onGetPlayer.bind(this));
        },

        onGetPlayer: function (player) {
            this.main(player);
        },

        main: function (player) {
            if (!player?.pather) return;

            if (pathInterval) clearInterval(pathInterval);
            const startTime = Date.now();

            pathInterval = setInterval(() => {
                const elapsedTime = Date.now() - startTime;
                const r = Math.floor(PATH_CONFIG.amplitude * (Math.sin(PATH_CONFIG.frequency * elapsedTime + 0) + 1));
                const g = Math.floor(PATH_CONFIG.amplitude * (Math.sin(PATH_CONFIG.frequency * elapsedTime + 2) + 1));
                const b = Math.floor(PATH_CONFIG.amplitude * (Math.sin(PATH_CONFIG.frequency * elapsedTime + 4) + 1));

                player.pather.pathColor = `0x${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
                player.pather.pathAlpha = PATH_CONFIG.alpha;
            }, PATH_CONFIG.delayMs);
        }
    });
});
