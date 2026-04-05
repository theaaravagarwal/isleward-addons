// ==UserScript==
// @name        Highlighter
// @namespace   Isleward.Addon
// @match       https://play.isleward.com/*
// @match       https://ptr.isleward.com/*
// @grant       none
// @version     1.1
// @author      Siege
// @description Highlights certain inventory items based on tier and damage thresholds.
// ==/UserScript==

/*
Addon metadata:
- Name: TierHighlighter
- Purpose: Highlight high-value items in inventory at a glance.
- Assumptions: Inventory items expose jQuery data('item') with stat and spell roll payloads.
- Customization points: threshold constants, tint/border style, and RGB animation settings.
*/

// Preference config
const DECIMAL_PLACES = 2;
const TARGET = 2;
const TARGET_DAMAGE = 1000;
const FILL_COLOR = 'rgba(255, 215, 0, 0.5)';
const BORDER_COLOR = 'rgba(255, 215, 0, 1)';

// RGB config
const RGB_ENABLED = true;
const RGB_OPACITY = 0.6;
const RGB_DELAY = 5;
const WAVE_SPEED = 0.75;
const INVENTORY_POLL_MS = 16;

// Stat config
const STAT_CONFIG = {
    str: { weight: 1, types: ['bear'], maxStat: 10 },
    dex: { weight: 1, types: ['lynx'], maxStat: 10 },
    int: { weight: 1, types: ['owl'], maxStat: 10 },
    allAttributes: { weight: 1, types: ['bear', 'owl', 'lynx'], maxStat: 10 },
    addCritChance: { weight: 1, types: ['bear', 'owl', 'lynx'], maxStat: 78 },
    addAttackCritChance: { weight: 1, types: ['bear', 'lynx'], maxStat: 78 },
    addSpellCritChance: { weight: 1, types: ['owl'], maxStat: 78 },
    addCritMultiplier: { weight: 1, types: ['bear', 'owl', 'lynx'], maxStat: 28 },
    addAttackCritMultiplier: { weight: 1, types: ['bear', 'lynx'], maxStat: 28 },
    addSpellCritMultiplier: { weight: 1, types: ['owl'], maxStat: 28 },
    elementPoisonPercent: { weight: 1 / 2, types: ['lynx'], maxStat: 3 },
    physicalPercent: { weight: 1 / 2, types: ['lynx', 'bear'], maxStat: 3 },
    vit: { weight: 1 / 2, types: ['lynx', 'bear', 'owl'], maxStat: 7 },
    regenMana: { weight: 1 / 2, types: ['lynx'], maxStat: 5 },
    itemQuantity: { weight: 1 / 2, types: ['lynx', 'owl', 'bear'], maxStat: 27 },
    magicFind: { weight: 1 / 2, types: ['lynx', 'owl', 'bear'], maxStat: 15 },
    elementAllResist: { weight: 1 / 2, types: ['lynx', 'owl', 'bear'], maxStat: 10 },
    manaMax: { weight: 1 / 2, types: ['lynx'], maxStat: 8 },
    elementPercent: { weight: 1 / 2, types: ['lynx', 'owl'], maxStat: 3 }
};

function mergeItemStats(itemData) {
    const combinedStats = itemData?.stats ? { ...itemData.stats } : {};

    if (!itemData?.implicitStats) return combinedStats;

    for (const implicitStat of itemData.implicitStats) {
        if (!implicitStat?.stat) continue;
        combinedStats[implicitStat.stat] = (combinedStats[implicitStat.stat] || 0) + (implicitStat.value || 0);
    }

    return combinedStats;
}

function calculateTier(stats) {
    const tiers = { bear: 0, lynx: 0, owl: 0 };

    for (const stat in STAT_CONFIG) {
        const statValue = stats[stat] || 0;
        const { weight, maxStat, types } = STAT_CONFIG[stat];

        for (const type of types) {
            if (
                (type === 'owl' && (stat === 'addAttackCritMultiplier' || stat === 'addAttackCritChance')) ||
                (type === 'lynx' && (stat === 'addSpellCritMultiplier' || stat === 'addSpellCritChance')) ||
                (type === 'bear' && (stat === 'addSpellCritMultiplier' || stat === 'addSpellCritChance'))
            ) {
                continue;
            }

            tiers[type] += (statValue / maxStat) * weight;
        }
    }

    const maxTierType = Object.keys(tiers).reduce((max, type) => (tiers[type] > tiers[max] ? type : max), 'bear');
    const maxValue = tiers[maxTierType];

    return { maxTier: maxTierType, maxValue: maxValue.toFixed(DECIMAL_PLACES) };
}

function applyRGBWaveAnimation(element) {
    let offset = 0;
    setInterval(() => {
        const colors = [];
        for (let i = 0; i < 5; i += 1) {
            const dynamicHue = (offset + i * (360 / 5)) % 360;
            colors.push(`hsl(${dynamicHue}, 100%, 50%)`);
        }

        element.style.backgroundImage = `linear-gradient(45deg, ${colors.join(', ')})`;
        element.style.opacity = RGB_OPACITY;
        offset = (offset - WAVE_SPEED + 360) % 360;
    }, RGB_DELAY);
}

function createStaticHighlight() {
    return $('<div class="highlight-tint"></div>').css({
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: FILL_COLOR,
        pointerEvents: 'none'
    });
}

function createBorderHighlight() {
    const highlight = $('<div class="highlight-tint-border"></div>').css({
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        borderRadius: '5px',
        border: `2px solid ${BORDER_COLOR}`
    });

    if (!RGB_ENABLED) return highlight;

    let offset = 0;
    setInterval(() => {
        const colors = [];
        for (let i = 0; i < 5; i += 1) {
            const dynamicHue = (offset + i * (360 / 5)) % 360;
            colors.push(`hsl(${dynamicHue}, 100%, 50%)`);
        }

        highlight.css('border', `2px solid ${colors[0]}`);
        offset = (offset - WAVE_SPEED + 360) % 360;
    }, RGB_DELAY);

    return highlight;
}

function injectCSS() {
    const style = document.createElement('style');
    style.innerHTML = `
        .highlight-tint, .highlight-tint-border {
            transition: background-color 0.1s linear, border-color 0.1s linear;
        }
    `;
    document.head.appendChild(style);
}

function main() {
    if (!$('.ui-container .uiInventory').is(':visible')) return;

    $('.uiInventory .grid .item').each(function () {
        const itemData = $(this).data('item');
        if (!itemData) return;

        const combinedStats = mergeItemStats(itemData);
        let { maxValue } = calculateTier(combinedStats);
        if (itemData.slot === 'twoHanded') maxValue /= 2;

        let highlight = false;
        if (itemData.spell?.rolls?.damage) {
            const damage = itemData.spell.rolls.damage * 100;
            if (damage >= TARGET_DAMAGE) highlight = true;
        }

        if (parseFloat(maxValue) >= TARGET || highlight) {
            if ($(this).find('.highlight-tint').length === 0) {
                const highlightElement = createStaticHighlight();
                const borderHighlight = createBorderHighlight();
                $(this).append(highlightElement);
                $(this).append(borderHighlight);

                if (RGB_ENABLED) {
                    applyRGBWaveAnimation($(this).find('.highlight-tint')[0]);
                }
            }
            return;
        }

        $(this).find('.highlight-tint').remove();
        $(this).find('.highlight-tint-border').remove();
    });
}

function check() {
    setInterval(() => {
        if ($('.ui-container .uiInventory').is(':visible')) main();
    }, INVENTORY_POLL_MS);
}

function defer(method) {
    if (window.jQuery) method();
    else setTimeout(() => defer(method), 10);
}

defer(() => {
    injectCSS();
    check();
});
