/**
 * Graph Algorithms - Grid-based visualization
 * BFS, DFS, Dijkstra on a 2D grid
 */

const GraphAlgorithms = {
    metadata: {
        'bfs': {
            name: 'Breadth-First Search',
            desc: 'BFS explores all nodes at the present depth level before moving on to nodes at the next depth level. It uses a queue and guarantees the shortest path in unweighted graphs.',
            timeBest: 'O(V + E)',
            timeAvg: 'O(V + E)',
            timeWorst: 'O(V + E)',
            space: 'O(V)',
            pseudocode: `queue = [start]
visited = {start}
while queue not empty
  node = queue.dequeue()
  if node == target
    return path
  for neighbor in neighbors(node)
    if neighbor not in visited
      visited.add(neighbor)
      queue.enqueue(neighbor)`,
            isGrid: true
        },
        'dfs': {
            name: 'Depth-First Search',
            desc: 'DFS explores as far as possible along each branch before backtracking. It uses a stack (or recursion) and is useful for maze solving and topological sorting.',
            timeBest: 'O(V + E)',
            timeAvg: 'O(V + E)',
            timeWorst: 'O(V + E)',
            space: 'O(V)',
            pseudocode: `stack = [start]
visited = {start}
while stack not empty
  node = stack.pop()
  if node == target
    return path
  for neighbor in neighbors(node)
    if neighbor not in visited
      visited.add(neighbor)
      stack.push(neighbor)`,
            isGrid: true
        },
        'dijkstra': {
            name: "Dijkstra's Algorithm",
            desc: "Dijkstra's algorithm finds the shortest path between nodes in a weighted graph. It uses a priority queue to always expand the least costly path first.",
            timeBest: 'O((V + E) log V)',
            timeAvg: 'O((V + E) log V)',
            timeWorst: 'O((V + E) log V)',
            space: 'O(V)',
            pseudocode: `dist[start] = 0
pq = [(0, start)]
while pq not empty
  d, node = pq.popMin()
  if node == target
    return dist
  for neighbor in neighbors(node)
    newDist = dist[node] + weight
    if newDist < dist[neighbor]
      dist[neighbor] = newDist
      pq.push((newDist, neighbor))`,
            isGrid: true
        }
    },

    // Grid configuration
    ROWS: 20,
    COLS: 30,
    CELL_SIZE: 24,

    createGrid(rows, cols) {
        return Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => ({
                r, c,
                isWall: false,
                isStart: r === 10 && c === 5,
                isEnd: r === 10 && c === 24,
                visited: false,
                distance: Infinity,
                parent: null
            }))
        );
    },

    getNeighbors(grid, r, c) {
        const directions = [[-1,0],[1,0],[0,-1],[0,1]];
        const neighbors = [];
        for (const [dr, dc] of directions) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length && !grid[nr][nc].isWall) {
                neighbors.push(grid[nr][nc]);
            }
        }
        return neighbors;
    },

    renderGrid(container, grid, onCellClick) {
        container.innerHTML = '';
        const rows = grid.length;
        const cols = grid[0].length;

        const gridEl = document.createElement('div');
        gridEl.className = 'graph-grid';
        gridEl.style.gridTemplateColumns = `repeat(${cols}, ${this.CELL_SIZE}px)`;
        gridEl.style.gridTemplateRows = `repeat(${rows}, ${this.CELL_SIZE}px)`;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = document.createElement('div');
                cell.className = 'graph-cell';
                cell.dataset.r = r;
                cell.dataset.c = c;
                cell.style.width = this.CELL_SIZE + 'px';
                cell.style.height = this.CELL_SIZE + 'px';

                const node = grid[r][c];
                if (node.isStart) cell.classList.add('start');
                if (node.isEnd) cell.classList.add('end');
                if (node.isWall) cell.classList.add('wall');
                if (node.visited) cell.classList.add('visited');
                if (node.isPath) cell.classList.add('path');

                cell.addEventListener('mousedown', (e) => onCellClick?.(r, c, e));
                cell.addEventListener('mouseenter', (e) => {
                    if (e.buttons === 1) onCellClick?.(r, c, e);
                });

                gridEl.appendChild(cell);
            }
        }

        container.appendChild(gridEl);
        return gridEl;
    },

    async bfs(grid, start, end, onVisit, delay) {
        const queue = [start];
        const visited = new Set();
        visited.add(`${start.r},${start.c}`);
        start.visited = true;
        onVisit();
        await Utils.sleep(delay);

        while (queue.length > 0) {
            const node = queue.shift();

            if (node === end) {
                await this.reconstructPath(end, onVisit, delay);
                return true;
            }

            for (const neighbor of this.getNeighbors(grid, node.r, node.c)) {
                const key = `${neighbor.r},${neighbor.c}`;
                if (!visited.has(key)) {
                    visited.add(key);
                    neighbor.visited = true;
                    neighbor.parent = node;
                    queue.push(neighbor);
                    onVisit();
                    await Utils.sleep(delay);
                }
            }
        }
        return false;
    },

    async dfs(grid, start, end, onVisit, delay) {
        const stack = [start];
        const visited = new Set();
        visited.add(`${start.r},${start.c}`);
        start.visited = true;
        onVisit();
        await Utils.sleep(delay);

        while (stack.length > 0) {
            const node = stack.pop();

            if (node === end) {
                await this.reconstructPath(end, onVisit, delay);
                return true;
            }

            for (const neighbor of this.getNeighbors(grid, node.r, node.c)) {
                const key = `${neighbor.r},${neighbor.c}`;
                if (!visited.has(key)) {
                    visited.add(key);
                    neighbor.visited = true;
                    neighbor.parent = node;
                    stack.push(neighbor);
                    onVisit();
                    await Utils.sleep(delay);
                }
            }
        }
        return false;
    },

    async dijkstra(grid, start, end, onVisit, delay) {
        const rows = grid.length;
        const cols = grid[0].length;
        const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
        dist[start.r][start.c] = 0;

        const pq = [{ node: start, d: 0 }];
        const visited = new Set();

        start.visited = true;
        onVisit();
        await Utils.sleep(delay);

        while (pq.length > 0) {
            pq.sort((a, b) => a.d - b.d);
            const { node } = pq.shift();
            const key = `${node.r},${node.c}`;

            if (visited.has(key)) continue;
            visited.add(key);

            if (node === end) {
                await this.reconstructPath(end, onVisit, delay);
                return true;
            }

            for (const neighbor of this.getNeighbors(grid, node.r, node.c)) {
                const nKey = `${neighbor.r},${neighbor.c}`;
                if (visited.has(nKey)) continue;

                const newDist = dist[node.r][node.c] + 1;
                if (newDist < dist[neighbor.r][neighbor.c]) {
                    dist[neighbor.r][neighbor.c] = newDist;
                    neighbor.parent = node;
                    neighbor.visited = true;
                    pq.push({ node: neighbor, d: newDist });
                    onVisit();
                    await Utils.sleep(delay);
                }
            }
        }
        return false;
    },

    async reconstructPath(end, onVisit, delay) {
        let node = end.parent;
        while (node) {
            node.isPath = true;
            onVisit();
            await Utils.sleep(delay);
            node = node.parent;
        }
    },

    clearGrid(grid) {
        for (const row of grid) {
            for (const cell of row) {
                cell.visited = false;
                cell.isPath = false;
                cell.parent = null;
                cell.distance = Infinity;
            }
        }
    },

    randomWalls(grid, density = 0.25) {
        for (const row of grid) {
            for (const cell of row) {
                if (!cell.isStart && !cell.isEnd) {
                    cell.isWall = Math.random() < density;
                }
            }
        }
    }
};
