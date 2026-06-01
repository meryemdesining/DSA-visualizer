/**
 * Utility functions for DSA Visualizer
 */

const Utils = {
    /**
     * Generate random array of given size
     */
    randomArray(size, min = 5, max = 100) {
        return Array.from({ length: size }, () =>
            Math.floor(Math.random() * (max - min + 1)) + min
        );
    },

    /**
     * Generate sorted array of given size
     */
    sortedArray(size, min = 5, max = 100) {
        const arr = this.randomArray(size, min, max);
        return arr.sort((a, b) => a - b);
    },

    /**
     * Shuffle array in-place (Fisher-Yates)
     */
    shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    },

    /**
     * Sleep for given milliseconds
     */
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    /**
     * Clamp value between min and max
     */
    clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    },

    /**
     * Map value from one range to another
     */
    map(value, inMin, inMax, outMin, outMax) {
        return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
    },

    /**
     * Debounce function calls
     */
    debounce(fn, delay) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), delay);
        };
    },

    /**
     * Format number with commas
     */
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },

    /**
     * Get speed delay from slider value (1-100)
     * Returns delay in ms - lower is faster
     */
    getDelay(sliderValue) {
        // Map 1-100 to 500ms - 5ms (inverted: higher slider = lower delay = faster)
        return Math.max(5, Math.floor(500 - (sliderValue - 1) * (495 / 99)));
    },

    /**
     * Create a deep copy of an array
     */
    cloneArray(arr) {
        return [...arr];
    },

    /**
     * Generate colors for array visualization
     */
    getBarColor(type) {
        const colors = {
            default: '#30363d',
            compare: '#d29922',    // yellow/warning
            swap: '#f85149',       // red/danger
            sorted: '#3fb950',     // green/success
            pivot: '#a371f7',      // purple
            active: '#58a6ff',     // blue
            target: '#f85149',     // red
            found: '#3fb950',      // green
            range: '#21262d'       // dark
        };
        return colors[type] || colors.default;
    }
};

/**
 * Simple EventEmitter for component communication
 */
class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, callback) {
        if (!this.events[event]) this.events[event] = [];
        this.events[event].push(callback);
        return () => this.off(event, callback);
    }

    off(event, callback) {
        if (!this.events[event]) return;
        this.events[event] = this.events[event].filter(cb => cb !== callback);
    }

    emit(event, ...args) {
        if (!this.events[event]) return;
        this.events[event].forEach(cb => cb(...args));
    }
}

// Global event bus
const Events = new EventEmitter();
