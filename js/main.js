/**
 * Main Application Controller
 */

class App {
    constructor() {
        this.viz = new VisualizerCore('viz-canvas');
        this.currentAlgo = 'bubble-sort';
        this.currentCategory = 'sorting';
        this.isRunning = false;

        // Data structure visualizers
        this.dsVisualizer = null;

        // Graph state
        this.graphGrid = null;
        this.isDrawingWalls = false;

        // DOM refs
        this.els = {
            algoTitle: document.getElementById('algo-title'),
            algoDesc: document.getElementById('algo-desc'),
            timeBest: document.getElementById('time-best'),
            timeAvg: document.getElementById('time-avg'),
            timeWorst: document.getElementById('time-worst'),
            spaceComplexity: document.getElementById('space-complexity'),
            pseudocode: document.getElementById('pseudocode'),
            statComparisons: document.getElementById('stat-comparisons'),
            statSwaps: document.getElementById('stat-swaps'),
            statSize: document.getElementById('stat-size'),
            btnGenerate: document.getElementById('btn-generate'),
            btnPlay: document.getElementById('btn-play'),
            btnStepBack: document.getElementById('btn-step-back'),
            btnStepForward: document.getElementById('btn-step-forward'),
            iconPlay: document.getElementById('icon-play'),
            iconPause: document.getElementById('icon-pause'),
            sizeSlider: document.getElementById('size-slider'),
            sizeValue: document.getElementById('size-value'),
            speedSlider: document.getElementById('speed-slider'),
            speedValue: document.getElementById('speed-value'),
            targetControl: document.getElementById('target-control'),
            targetInput: document.getElementById('target-input'),
            vizStage: document.getElementById('viz-stage'),
            infoPanel: document.getElementById('info-panel'),
            pseudocodeSection: document.getElementById('pseudocode-section')
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.loadAlgorithm('bubble-sort');

        this.viz.onStatsUpdate = (stats) => {
            this.els.statComparisons.textContent = stats.comparisons;
            this.els.statSwaps.textContent = stats.swaps;
            this.els.statSize.textContent = stats.size;
        };
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.loadAlgorithm(btn.dataset.algo);
            });
        });

        // Controls
        this.els.btnGenerate.addEventListener('click', () => this.handleGenerate());
        this.els.btnPlay.addEventListener('click', () => this.togglePlay());
        this.els.btnStepForward.addEventListener('click', () => this.stepForward());
        this.els.btnStepBack.addEventListener('click', () => this.stepBackward());

        this.els.sizeSlider.addEventListener('input', (e) => {
            this.els.sizeValue.textContent = e.target.value;
            if (!this.isRunning) this.handleGenerate();
        });

        this.els.speedSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            this.viz.setSpeed(val);
            const speed = (val / 50).toFixed(1);
            this.els.speedValue.textContent = speed + 'x';
        });
    }

    handleGenerate() {
        const meta = this.getMetadata(this.currentAlgo);
        if (meta?.isGrid) {
            this.generateGraph();
        } else if (meta?.isDS) {
            this.generateDS();
        } else {
            this.generateArray();
        }
    }

    loadAlgorithm(algoKey) {
        this.currentAlgo = algoKey;
        this.viz.pause();
        this.isRunning = false;
        this.updatePlayButton();

        // Reset graph grid
        this.graphGrid = null;
        this.dsVisualizer = null;

        const meta = this.getMetadata(algoKey);
        if (!meta) return;

        // Update UI
        this.els.algoTitle.textContent = meta.name;
        this.els.algoDesc.textContent = meta.desc;
        this.els.timeBest.textContent = meta.timeBest;
        this.els.timeAvg.textContent = meta.timeAvg;
        this.els.timeWorst.textContent = meta.timeWorst;
        this.els.spaceComplexity.textContent = meta.space;
        this.els.pseudocode.innerHTML = `<code>${this.formatPseudocode(meta.pseudocode)}</code>`;

        // Show/hide target input
        this.els.targetControl.style.display = meta.needsTarget ? 'flex' : 'none';

        // Setup visualization based on type
        if (meta.isGrid) {
            this.setupGraphVisualization();
        } else if (['linked-list', 'stack', 'queue'].includes(algoKey)) {
            this.setupDSVisualization(algoKey);
        } else {
            this.setupArrayVisualization();
        }

        this.updateStatsVisibility(algoKey);
    }

    getMetadata(algoKey) {
        return SortingAlgorithms.metadata[algoKey]
            || SearchingAlgorithms.metadata[algoKey]
            || GraphAlgorithms.metadata[algoKey]
            || this.getDSMetadata(algoKey);
    }

    getDSMetadata(algoKey) {
        const dsMeta = {
            'linked-list': {
                name: 'Linked List',
                desc: 'A Linked List is a linear data structure where elements are stored in nodes, and each node points to the next node in the sequence.',
                timeBest: 'O(1)', timeAvg: 'O(n)', timeWorst: 'O(n)', space: 'O(n)',
                pseudocode: `// Append
newNode.next = tail
tail = newNode

// Prepend
newNode.next = head
head = newNode

// Search
current = head
while current != null
  if current.value == target
    return current
  current = current.next`,
                isDS: true
            },
            'stack': {
                name: 'Stack',
                desc: 'A Stack is a LIFO (Last In, First Out) data structure. Elements are added and removed from the same end, called the top.',
                timeBest: 'O(1)', timeAvg: 'O(1)', timeWorst: 'O(1)', space: 'O(n)',
                pseudocode: `push(value)
  stack[top] = value
  top++

pop()
  if top == 0: error
  top--
  return stack[top]

peek()
  return stack[top-1]`,
                isDS: true
            },
            'queue': {
                name: 'Queue',
                desc: 'A Queue is a FIFO (First In, First Out) data structure. Elements are added at the rear and removed from the front.',
                timeBest: 'O(1)', timeAvg: 'O(1)', timeWorst: 'O(1)', space: 'O(n)',
                pseudocode: `enqueue(value)
  rear = (rear + 1) % capacity
  queue[rear] = value

dequeue()
  if front == rear: error
  front = (front + 1) % capacity
  return queue[front]`,
                isDS: true
            }
        };
        return dsMeta[algoKey];
    }

    formatPseudocode(code) {
        return code.split('\n').map((line, i) =>
            `<span class="pseudocode-line" data-line="${i}">${this.escapeHtml(line) || '&nbsp;'}</span>`
        ).join('\n');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    setupArrayVisualization() {
        this.els.vizStage.innerHTML = '<canvas id="viz-canvas"></canvas>';
        this.viz.canvas = document.getElementById('viz-canvas');
        this.viz.ctx = this.viz.canvas.getContext('2d');
        this.viz.resize();
        this.generateArray();
    }

    setupGraphVisualization() {
        this.els.vizStage.innerHTML = '<div id="graph-container" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;overflow:auto;"></div>';
        const container = document.getElementById('graph-container');

        this.graphGrid = GraphAlgorithms.createGrid(GraphAlgorithms.ROWS, GraphAlgorithms.COLS);
        GraphAlgorithms.randomWalls(this.graphGrid, 0.2);

        this.renderGraphGrid();

        // Graph uses handleGenerate dispatch
    }

    setupDSVisualization(algoKey) {
        this.els.vizStage.innerHTML = `
            <div id="ds-container" style="width:100%;height:calc(100% - 80px);display:flex;align-items:center;justify-content:center;overflow:auto;"></div>
            <div class="ds-controls" id="ds-controls"></div>
        `;

        const container = document.getElementById('ds-container');
        const controls = document.getElementById('ds-controls');

        if (algoKey === 'linked-list') {
            this.dsVisualizer = new LinkedListVisualizer(container);
            this.dsVisualizer.setData([10, 25, 40, 55, 70]);

            controls.innerHTML = `
                <input type="number" id="ds-value" placeholder="Value" value="30">
                <button class="btn btn-primary" id="ds-append">Append</button>
                <button class="btn btn-primary" id="ds-prepend">Prepend</button>
                <button class="btn btn-primary" id="ds-remove">Remove</button>
                <button class="btn btn-primary" id="ds-search">Search</button>
                <button class="btn btn-secondary" id="ds-clear">Clear</button>
            `;

            document.getElementById('ds-append').onclick = () => {
                const val = parseInt(document.getElementById('ds-value').value);
                if (!isNaN(val)) this.dsVisualizer.append(val);
            };
            document.getElementById('ds-prepend').onclick = () => {
                const val = parseInt(document.getElementById('ds-value').value);
                if (!isNaN(val)) this.dsVisualizer.prepend(val);
            };
            document.getElementById('ds-remove').onclick = () => {
                const val = parseInt(document.getElementById('ds-value').value);
                if (!isNaN(val)) this.dsVisualizer.removeValue(val);
            };
            document.getElementById('ds-search').onclick = () => {
                const val = parseInt(document.getElementById('ds-value').value);
                if (!isNaN(val)) this.dsVisualizer.search(val);
            };
            document.getElementById('ds-clear').onclick = () => {
                this.dsVisualizer.setData([]);
            };
        } else if (algoKey === 'stack') {
            this.dsVisualizer = new StackVisualizer(container);
            this.dsVisualizer.setData([30, 20, 10]);

            controls.innerHTML = `
                <input type="number" id="ds-value" placeholder="Value" value="40">
                <button class="btn btn-primary" id="ds-push">Push</button>
                <button class="btn btn-primary" id="ds-pop">Pop</button>
                <button class="btn btn-secondary" id="ds-clear">Clear</button>
            `;

            document.getElementById('ds-push').onclick = () => {
                const val = parseInt(document.getElementById('ds-value').value);
                if (!isNaN(val)) this.dsVisualizer.push(val);
            };
            document.getElementById('ds-pop').onclick = () => this.dsVisualizer.pop();
            document.getElementById('ds-clear').onclick = () => this.dsVisualizer.clear();
        } else if (algoKey === 'queue') {
            this.dsVisualizer = new QueueVisualizer(container);
            this.dsVisualizer.setData([10, 20, 30]);

            controls.innerHTML = `
                <input type="number" id="ds-value" placeholder="Value" value="40">
                <button class="btn btn-primary" id="ds-enqueue">Enqueue</button>
                <button class="btn btn-primary" id="ds-dequeue">Dequeue</button>
                <button class="btn btn-secondary" id="ds-clear">Clear</button>
            `;

            document.getElementById('ds-enqueue').onclick = () => {
                const val = parseInt(document.getElementById('ds-value').value);
                if (!isNaN(val)) this.dsVisualizer.enqueue(val);
            };
            document.getElementById('ds-dequeue').onclick = () => this.dsVisualizer.dequeue();
            document.getElementById('ds-clear').onclick = () => this.dsVisualizer.clear();
        }

        // DS uses handleGenerate dispatch
    }

    generateArray() {
        const size = parseInt(this.els.sizeSlider.value);
        const arr = Utils.randomArray(size);
        this.viz.setArray(arr);
    }

    generateGraph() {
        if (!this.graphGrid) return;
        GraphAlgorithms.clearGrid(this.graphGrid);
        GraphAlgorithms.randomWalls(this.graphGrid, 0.2);
        this.renderGraphGrid();
    }

    renderGraphGrid() {
        const container = document.getElementById('graph-container');
        if (!container || !this.graphGrid) return;
        GraphAlgorithms.renderGrid(container, this.graphGrid, (r, c, e) => {
            if (this.isRunning) return;
            if (e.shiftKey) {
                this.graphGrid[r][c].isWall = false;
            } else {
                this.graphGrid[r][c].isWall = !this.graphGrid[r][c].isWall;
            }
            this.renderGraphGrid();
        });
    }

    generateDS() {
        if (!this.dsVisualizer) return;
        const randomData = Utils.randomArray(5, 5, 99);
        this.dsVisualizer.setData(randomData);
    }

    async togglePlay() {
        if (this.isRunning) {
            this.viz.pause();
            this.isRunning = false;
            this.updatePlayButton();
            return;
        }

        const meta = this.getMetadata(this.currentAlgo);

        if (meta?.isGrid) {
            await this.runGraphAlgorithm();
            return;
        }

        if (meta?.isDS) {
            // DS are interactive, no auto-play
            return;
        }

        this.isRunning = true;
        this.updatePlayButton();

        try {
            switch (this.currentAlgo) {
                case 'bubble-sort':
                    await SortingAlgorithms.bubbleSort(this.viz);
                    break;
                case 'selection-sort':
                    await SortingAlgorithms.selectionSort(this.viz);
                    break;
                case 'insertion-sort':
                    await SortingAlgorithms.insertionSort(this.viz);
                    break;
                case 'merge-sort':
                    await SortingAlgorithms.mergeSort(this.viz);
                    break;
                case 'quick-sort':
                    await SortingAlgorithms.quickSort(this.viz);
                    break;
                case 'linear-search':
                    await SearchingAlgorithms.linearSearch(this.viz, parseInt(this.els.targetInput.value));
                    break;
                case 'binary-search':
                    await SearchingAlgorithms.binarySearch(this.viz, parseInt(this.els.targetInput.value));
                    break;
            }
        } catch (e) {
            console.error('Algorithm error:', e);
        }

        this.isRunning = false;
        this.updatePlayButton();
    }

    async runGraphAlgorithm() {
        if (!this.graphGrid) return;

        this.isRunning = true;
        this.updatePlayButton();

        GraphAlgorithms.clearGrid(this.graphGrid);
        const container = document.getElementById('graph-container');

        let start, end;
        for (const row of this.graphGrid) {
            for (const cell of row) {
                if (cell.isStart) start = cell;
                if (cell.isEnd) end = cell;
            }
        }

        const delay = this.viz.speedDelay;

        try {
            switch (this.currentAlgo) {
                case 'bfs':
                    await GraphAlgorithms.bfs(this.graphGrid, start, end, () => this.renderGraphGrid(), delay);
                    break;
                case 'dfs':
                    await GraphAlgorithms.dfs(this.graphGrid, start, end, () => this.renderGraphGrid(), delay);
                    break;
                case 'dijkstra':
                    await GraphAlgorithms.dijkstra(this.graphGrid, start, end, () => this.renderGraphGrid(), delay);
                    break;
            }
        } catch (e) {
            console.error('Graph algorithm error:', e);
        }

        this.isRunning = false;
        this.updatePlayButton();
    }

    stepForward() {
        if (this.viz.steps.length > 0) {
            this.viz.stepForward();
        }
    }

    stepBackward() {
        if (this.viz.steps.length > 0) {
            this.viz.stepBackward();
        }
    }

    updatePlayButton() {
        if (this.isRunning) {
            this.els.iconPlay.style.display = 'none';
            this.els.iconPause.style.display = 'block';
        } else {
            this.els.iconPlay.style.display = 'block';
            this.els.iconPause.style.display = 'none';
        }
    }

    updateStatsVisibility(algoKey) {
        const meta = this.getMetadata(algoKey);
        const showStats = !meta?.isDS && !meta?.isGrid;
        document.querySelector('.stats-section').style.display = showStats ? 'block' : 'none';
        document.getElementById('pseudocode-section').style.display = 'block';
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
