/**
 * Core Visualization Engine
 * Handles canvas rendering, animation loop, and step-based playback
 */

class VisualizerCore {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.animationId = null;
        this.isPlaying = false;
        this.steps = [];
        this.currentStep = -1;
        this.speedDelay = 50;
        this.abortController = null;

        // Array state
        this.array = [];
        this.highlights = new Map(); // index -> color type
        this.stats = { comparisons: 0, swaps: 0 };

        // Callbacks
        this.onStep = null;
        this.onComplete = null;
        this.onStatsUpdate = null;

        this.resize();
        window.addEventListener('resize', Utils.debounce(() => this.resize(), 100));
    }

    resize() {
        const parent = this.canvas.parentElement;
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = parent.clientWidth * dpr;
        this.canvas.height = parent.clientHeight * dpr;
        this.canvas.style.width = parent.clientWidth + 'px';
        this.canvas.style.height = parent.clientHeight + 'px';
        this.ctx.scale(dpr, dpr);
        this.width = parent.clientWidth;
        this.height = parent.clientHeight;
        this.draw();
    }

    // ==================== Array Management ====================

    setArray(arr) {
        this.array = [...arr];
        this.highlights.clear();
        this.stats = { comparisons: 0, swaps: 0 };
        this.steps = [];
        this.currentStep = -1;
        this.draw();
        this._notifyStats();
    }

    getArray() {
        return [...this.array];
    }

    // ==================== Highlighting ====================

    setHighlight(index, type) {
        if (type === null || type === undefined) {
            this.highlights.delete(index);
        } else {
            this.highlights.set(index, type);
        }
    }

    clearHighlights() {
        this.highlights.clear();
    }

    setRangeHighlight(start, end, type) {
        for (let i = start; i <= end; i++) {
            this.highlights.set(i, type);
        }
    }

    // ==================== Drawing ====================

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        if (this.array.length === 0) return;

        const n = this.array.length;
        const maxVal = Math.max(...this.array, 1);
        const padding = Math.max(2, Math.min(8, 200 / n));
        const barWidth = (this.width - (n + 1) * padding) / n;
        const maxBarHeight = this.height - 60;

        for (let i = 0; i < n; i++) {
            const val = this.array[i];
            const barHeight = (val / maxVal) * maxBarHeight;
            const x = padding + i * (barWidth + padding);
            const y = this.height - barHeight - 20;

            const highlight = this.highlights.get(i);
            const color = highlight ? Utils.getBarColor(highlight) : Utils.getBarColor('default');

            // Bar
            this.ctx.fillStyle = color;
            this.roundRect(x, y, barWidth, barHeight, 3);
            this.ctx.fill();

            // Value label (only if bars are wide enough)
            if (barWidth > 14) {
                this.ctx.fillStyle = highlight ? '#fff' : '#8b949e';
                this.ctx.font = `${Math.min(12, barWidth * 0.5)}px "JetBrains Mono", monospace`;
                this.ctx.textAlign = 'center';
                this.ctx.fillText(val.toString(), x + barWidth / 2, y - 6);
            }
        }
    }

    roundRect(x, y, w, h, r) {
        const radius = Math.min(r, w / 2, h / 2);
        this.ctx.beginPath();
        this.ctx.moveTo(x + radius, y);
        this.ctx.lineTo(x + w - radius, y);
        this.ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
        this.ctx.lineTo(x + w, y + h);
        this.ctx.lineTo(x, y + h);
        this.ctx.lineTo(x, y + radius);
        this.ctx.quadraticCurveTo(x, y, x + radius, y);
        this.ctx.closePath();
    }

    // ==================== Step Recording & Playback ====================

    recordStep(action) {
        // Clone current state for this step
        this.steps.push({
            ...action,
            arraySnapshot: [...this.array],
            highlightsSnapshot: new Map(this.highlights),
            statsSnapshot: { ...this.stats }
        });
    }

    clearSteps() {
        this.steps = [];
        this.currentStep = -1;
    }

    async play() {
        if (this.isPlaying) return;
        if (this.currentStep >= this.steps.length - 1) {
            this.currentStep = -1;
        }
        this.isPlaying = true;
        this.abortController = new AbortController();

        while (this.isPlaying && this.currentStep < this.steps.length - 1) {
            if (this.abortController.signal.aborted) break;
            this.stepForward();
            await Utils.sleep(this.speedDelay);
        }

        this.isPlaying = false;
        if (this.currentStep >= this.steps.length - 1 && this.onComplete) {
            this.onComplete();
        }
    }

    pause() {
        this.isPlaying = false;
        if (this.abortController) {
            this.abortController.abort();
        }
    }

    stepForward() {
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            this._applyStep(this.currentStep);
        }
    }

    stepBackward() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this._applyStep(this.currentStep);
        } else if (this.currentStep === 0) {
            this.currentStep = -1;
            this._resetToInitial();
        }
    }

    _applyStep(index) {
        const step = this.steps[index];
        this.array = [...step.arraySnapshot];
        this.highlights = new Map(step.highlightsSnapshot);
        this.stats = { ...step.statsSnapshot };
        this.draw();
        this._notifyStats();
        if (this.onStep) this.onStep(step, index);
    }

    _resetToInitial() {
        if (this.steps.length > 0) {
            // Reset to before first step
            const firstStep = this.steps[0];
            // We need the initial array - store it
        }
        this.highlights.clear();
        this.draw();
        this._notifyStats();
    }

    _notifyStats() {
        if (this.onStatsUpdate) {
            this.onStatsUpdate({ ...this.stats, size: this.array.length });
        }
    }

    // ==================== Direct Animation (for simple ops) ====================

    async animateCompare(i, j, delay = null) {
        this.setHighlight(i, 'compare');
        this.setHighlight(j, 'compare');
        this.stats.comparisons++;
        this.draw();
        this._notifyStats();
        await Utils.sleep(delay || this.speedDelay);
    }

    async animateSwap(i, j, delay = null) {
        this.setHighlight(i, 'swap');
        this.setHighlight(j, 'swap');
        [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
        this.stats.swaps++;
        this.draw();
        this._notifyStats();
        await Utils.sleep(delay || this.speedDelay);
        this.setHighlight(i, null);
        this.setHighlight(j, null);
    }

    async animateOverwrite(index, value, delay = null) {
        this.setHighlight(index, 'swap');
        this.array[index] = value;
        this.stats.swaps++;
        this.draw();
        this._notifyStats();
        await Utils.sleep(delay || this.speedDelay);
        this.setHighlight(index, null);
    }

    async animateSorted(index, delay = null) {
        this.setHighlight(index, 'sorted');
        this.draw();
        await Utils.sleep(delay || this.speedDelay);
    }

    async animateSortedRange(start, end, delay = null) {
        for (let i = start; i <= end; i++) {
            this.setHighlight(i, 'sorted');
        }
        this.draw();
        await Utils.sleep(delay || this.speedDelay);
    }

    setSpeed(sliderValue) {
        this.speedDelay = Utils.getDelay(sliderValue);
    }
}
