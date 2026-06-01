# 🎨 DSA Visualizer

An interactive, web-based visualizer for Data Structures and Algorithms. Built with vanilla JavaScript and HTML5 Canvas to help students and developers understand how algorithms work step-by-step.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

- **🔢 Sorting Algorithms** — Visualize comparisons and swaps in real-time
- **🔍 Searching Algorithms** — See how targets are found (or not) step-by-step
- **🌐 Graph Algorithms** — Interactive grid with draw-able walls for pathfinding
- **📦 Data Structures** — Animated Linked List, Stack, and Queue operations
- **⏯️ Playback Controls** — Play, pause, step forward, step backward
- **⚡ Speed Control** — Adjust animation speed from slow to instant
- **📊 Live Statistics** — Track comparisons, swaps, and array size
- **📝 Pseudocode Panel** — See the algorithm logic alongside the animation
- **📈 Complexity Info** — Best, average, worst time and space complexity at a glance

---

## 🚀 Algorithms Included

### Sorting
| Algorithm | Time (Best) | Time (Avg) | Time (Worst) | Space |
|-----------|-------------|------------|--------------|-------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |

### Searching
| Algorithm | Time (Best) | Time (Avg) | Time (Worst) | Space |
|-----------|-------------|------------|--------------|-------|
| Linear Search | O(1) | O(n) | O(n) | O(1) |
| Binary Search | O(1) | O(log n) | O(log n) | O(1) |

### Graph
| Algorithm | Time | Space | Description |
|-----------|------|-------|-------------|
| Breadth-First Search (BFS) | O(V + E) | O(V) | Shortest path in unweighted graphs |
| Depth-First Search (DFS) | O(V + E) | O(V) | Explores as far as possible along each branch |
| Dijkstra's Algorithm | O((V + E) log V) | O(V) | Shortest path in weighted graphs |

### Data Structures
- **Linked List** — Append, prepend, insert, delete, and search operations
- **Stack** — Push, pop, and peek with LIFO visualization
- **Queue** — Enqueue, dequeue, and front with FIFO visualization

---

## 🖥️ Demo

Open `index.html` in any modern web browser — no build step or server required!

Or serve it locally:

```bash
# Using Python
python3 -m http.server 3000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:3000
```

Then navigate to `http://localhost:3000`.

---

## 🎮 How to Use

1. **Select an algorithm** from the sidebar
2. **Generate data** — click "New Array" or draw walls on the graph grid
3. **Adjust settings** — change array size or animation speed
4. **Hit Play** — watch the algorithm run step-by-step
5. **Step through** — use forward/back buttons to move manually
6. **Read the pseudocode** and **complexity info** on the right panel

### Graph Mode Tips
- Click and drag on the grid to draw walls
- The algorithm will find the shortest path around your walls
- Perfect for understanding how BFS, DFS, and Dijkstra behave differently

---

## 📂 Project Structure

```
dsa-visualizer/
├── index.html                 # Main application entry point
├── css/
│   └── styles.css             # App styling
├── js/
│   ├── main.js                # Application controller & UI logic
│   ├── visualizer-core.js     # Canvas rendering engine
│   ├── utils.js               # Helper utilities
│   ├── algorithms/
│   │   ├── sorting.js         # Bubble, Selection, Insertion, Merge, Quick Sort
│   │   ├── searching.js       # Linear & Binary Search
│   │   └── graph.js           # BFS, DFS, Dijkstra
│   └── data-structures/
│       └── linked-list.js     # Linked List, Stack, Queue visualizer
└── README.md                  # This file
```

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Modern styling with CSS variables and responsive layout
- **Vanilla JavaScript (ES6+)** — Classes, Canvas API, async animation loops
- **No frameworks or build tools** — Runs directly in the browser

---

## 🎯 Use Cases

- 🎓 **Students** learning DSA for the first time
- 🧑‍🏫 **Teachers** demonstrating algorithms in class
- 🧑‍💻 **Interview prep** — quickly refresh how an algorithm works
- 🎨 **Curious developers** who want to see the magic behind the code

---

## 📝 License

MIT License — free to use, modify, and share.

---

**Happy Learning!** 🚀
