// ==UserScript==
// @name        Decoy Timer
// @namespace   Isleward.Addon
// @match       https://play.isleward.com/*
// @match       https://ptr.isleward.com/*
// @grant       none
// @version     1.1
// @author      Siege
// @description Decoy Timer Queue
// ==/UserScript==

/*
Addon metadata:
- Name: Decoy Timer
- Purpose: Show active decoy durations in a draggable queue overlay.
- Assumptions: Inventory includes Nyxaliss' Nock with castSpell duration roll.
- Customization points: queue appearance, ticks conversion, and refresh interval.
*/

const TICKS_PER_SECOND = 17 / 7;
const TIMER_UPDATE_MS = 50;
const STORAGE_KEY = 'decoyTimerPosition';

let ticks;
let decoyTimers = {};
let timerUpdateInterval;
let hasNock = false;

function defer(method) {
    if (window.jQuery) method();
    else setTimeout(() => defer(method), 50);
}

defer(() => {
    addons.register({
        init: function (events) {
            events.on('onGetItems', this.onGetItems.bind(this));
            events.on('onGetObject', this.onGetObject.bind(this));
            this.createQueueDisplay();
        },

        onGetItems: function (inv) {
            if (!inv) return;

            hasNock = false;
            ticks = undefined;

            for (const itemKey in inv) {
                const item = inv[itemKey];
                if (item?.name !== "Nyxaliss' Nock") continue;

                ticks = item.effects?.[0]?.rolls?.castSpell?.duration;
                hasNock = Number.isFinite(ticks);
            }

            this.toggleQueueDisplay();
        },

        onGetObject: function (obj) {
            if (!obj || obj.name !== 'Decoy' || !hasNock) return;
            this.startDecoyTimer(obj);
        },

        startDecoyTimer: function (decoyObj) {
            const seconds = ticks ? ticks / TICKS_PER_SECOND : 0;
            if (seconds <= 0) return;

            const decoyEndTime = Date.now() + seconds * 1000;
            const decoyId = decoyObj.id || `decoy-${Date.now() + Math.random()}`;

            if (!decoyTimers[decoyId]) {
                decoyTimers[decoyId] = {
                    name: `Decoy (${decoyId})`,
                    endTime: decoyEndTime,
                    seconds
                };
            }

            this.updateQueueDisplay();

            if (!timerUpdateInterval) {
                timerUpdateInterval = setInterval(() => this.updateTimers(), TIMER_UPDATE_MS);
            }
        },

        updateTimers: function () {
            const currentTime = Date.now();

            for (const [decoyId, timer] of Object.entries(decoyTimers)) {
                if (timer.endTime <= currentTime) delete decoyTimers[decoyId];
            }

            this.updateQueueDisplay();

            if (Object.keys(decoyTimers).length === 0) {
                clearInterval(timerUpdateInterval);
                timerUpdateInterval = null;
            }
        },

        createQueueDisplay: function () {
            this.queueContainer = document.createElement('div');
            this.queueContainer.id = 'decoy-timer-queue';
            const savedPosition = JSON.parse(localStorage.getItem(STORAGE_KEY));

            Object.assign(this.queueContainer.style, {
                position: 'fixed',
                top: savedPosition?.top || '15px',
                left: savedPosition?.left || '15px',
                minWidth: '150px',
                backgroundColor: 'rgb(58, 59, 74)',
                color: 'rgb(141, 167, 167)',
                fontSize: '15px',
                border: '2px solid #404040',
                zIndex: '10000',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
                cursor: 'move',
                display: 'none'
            });

            const header = document.createElement('div');
            header.innerHTML = '<strong>Decoy Timer</strong>';
            Object.assign(header.style, {
                backgroundColor: '#2c2f3a',
                color: 'rgb(180, 180, 180)',
                fontSize: '16px',
                fontWeight: 'bold',
                textAlign: 'center',
                borderBottom: '1px solid #404040',
                padding: '5px 0'
            });
            this.queueContainer.appendChild(header);

            this.contentArea = document.createElement('div');
            this.contentArea.style.padding = '10px';
            this.queueContainer.appendChild(this.contentArea);

            document.body.appendChild(this.queueContainer);
            this.makeDraggable(this.queueContainer);
        },

        makeDraggable: function (element) {
            let isDragging = false;
            let offsetX = 0;
            let offsetY = 0;

            const onMouseDown = (e) => {
                isDragging = true;
                offsetX = e.clientX - element.getBoundingClientRect().left;
                offsetY = e.clientY - element.getBoundingClientRect().top;
                element.style.cursor = 'grabbing';

                document.addEventListener('mousemove', onMouseMove);
                document.addEventListener('mouseup', onMouseUp);
            };

            const onMouseMove = (e) => {
                if (!isDragging) return;

                const left = e.clientX - offsetX;
                const top = e.clientY - offsetY;
                element.style.left = `${left}px`;
                element.style.top = `${top}px`;
                localStorage.setItem(STORAGE_KEY, JSON.stringify({ top: `${top}px`, left: `${left}px` }));
            };

            const onMouseUp = () => {
                if (!isDragging) return;

                isDragging = false;
                element.style.cursor = 'move';
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            };

            element.addEventListener('mousedown', onMouseDown);
        },

        toggleQueueDisplay: function () {
            this.queueContainer.style.display = hasNock ? 'block' : 'none';
        },

        updateQueueDisplay: function () {
            this.contentArea.innerHTML = '';

            Object.entries(decoyTimers).forEach(([decoyId, timer]) => {
                const remainingTime = Math.max(0, timer.endTime - Date.now());
                const remainingSeconds = remainingTime / 1000;
                const timerElement = document.createElement('div');
                timerElement.innerText = `${timer.name || decoyId}: ${this.formatTime(remainingSeconds)}`;
                timerElement.style.marginBottom = '5px';
                this.contentArea.appendChild(timerElement);
            });
        },

        formatTime: function (seconds) {
            const wholeSeconds = Math.floor(seconds);
            const milliseconds = Math.floor((seconds - wholeSeconds) * 1000);
            return `${wholeSeconds}:${milliseconds.toString().padStart(3, '0')}`;
        }
    });
});
