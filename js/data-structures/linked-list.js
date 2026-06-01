/**
 * Data Structure Visualizations
 * Linked List, Stack, Queue
 */

class LinkedListVisualizer {
    constructor(container) {
        this.container = container;
        this.list = [];
        this.highlightedIndex = -1;
    }

    render() {
        this.container.innerHTML = '';

        const wrapper = document.createElement('div');
        wrapper.className = 'ds-container';

        if (this.list.length === 0) {
            wrapper.innerHTML = '<div style="color:var(--text-muted);font-family:var(--font-mono);">Empty List</div>';
            this.container.appendChild(wrapper);
            return;
        }

        for (let i = 0; i < this.list.length; i++) {
            const node = document.createElement('div');
            node.className = 'node';

            const box = document.createElement('div');
            box.className = 'node-box';
            if (i === this.highlightedIndex) box.classList.add('highlight');
            box.textContent = this.list[i];

            node.appendChild(box);

            if (i < this.list.length - 1) {
                const pointer = document.createElement('div');
                pointer.className = 'node-pointer';
                if (i === this.highlightedIndex) pointer.classList.add('highlight');
                node.appendChild(pointer);
            } else {
                const nullNode = document.createElement('span');
                nullNode.className = 'null-node';
                nullNode.textContent = 'null';
                node.appendChild(nullNode);
            }

            wrapper.appendChild(node);
        }

        this.container.appendChild(wrapper);
    }

    setData(data) {
        this.list = [...data];
        this.highlightedIndex = -1;
        this.render();
    }

    append(value) {
        this.list.push(value);
        this.highlightedIndex = this.list.length - 1;
        this.render();
    }

    prepend(value) {
        this.list.unshift(value);
        this.highlightedIndex = 0;
        this.render();
    }

    removeAt(index) {
        if (index >= 0 && index < this.list.length) {
            this.highlightedIndex = index;
            this.render();
            setTimeout(() => {
                this.list.splice(index, 1);
                this.highlightedIndex = -1;
                this.render();
            }, 300);
        }
    }

    removeValue(value) {
        const index = this.list.indexOf(value);
        if (index !== -1) {
            this.removeAt(index);
        }
    }

    search(value) {
        for (let i = 0; i < this.list.length; i++) {
            this.highlightedIndex = i;
            this.render();
            if (this.list[i] === value) {
                return i;
            }
        }
        this.highlightedIndex = -1;
        this.render();
        return -1;
    }
}

class StackVisualizer {
    constructor(container) {
        this.container = container;
        this.stack = [];
    }

    render() {
        this.container.innerHTML = '';

        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'display:flex;flex-direction:column-reverse;align-items:center;gap:4px;padding:40px;';

        if (this.stack.length === 0) {
            wrapper.innerHTML = '<div style="color:var(--text-muted);font-family:var(--font-mono);">Empty Stack</div>';
            this.container.appendChild(wrapper);
            return;
        }

        // Base line
        const base = document.createElement('div');
        base.style.cssText = 'width:80px;height:4px;background:var(--border-color);border-radius:2px;';
        wrapper.appendChild(base);

        for (let i = 0; i < this.stack.length; i++) {
            const item = document.createElement('div');
            item.className = 'node-box';
            item.style.cssText = 'width:72px;height:36px;margin:0;';
            if (i === this.stack.length - 1) {
                item.style.borderColor = 'var(--accent-primary)';
                item.style.background = 'rgba(88,166,255,0.1)';
            }
            item.textContent = this.stack[i];
            wrapper.appendChild(item);
        }

        // Top label
        if (this.stack.length > 0) {
            const label = document.createElement('div');
            label.style.cssText = 'font-size:11px;color:var(--accent-primary);font-weight:600;margin-bottom:4px;';
            label.textContent = 'TOP';
            wrapper.appendChild(label);
        }

        this.container.appendChild(wrapper);
    }

    push(value) {
        this.stack.push(value);
        this.render();
    }

    pop() {
        if (this.stack.length > 0) {
            this.stack.pop();
            this.render();
        }
    }

    peek() {
        return this.stack.length > 0 ? this.stack[this.stack.length - 1] : null;
    }

    clear() {
        this.stack = [];
        this.render();
    }

    setData(data) {
        this.stack = [...data];
        this.render();
    }
}

class QueueVisualizer {
    constructor(container) {
        this.container = container;
        this.queue = [];
    }

    render() {
        this.container.innerHTML = '';

        const wrapper = document.createElement('div');
        wrapper.className = 'ds-container';

        if (this.queue.length === 0) {
            wrapper.innerHTML = '<div style="color:var(--text-muted);font-family:var(--font-mono);">Empty Queue</div>';
            this.container.appendChild(wrapper);
            return;
        }

        for (let i = 0; i < this.queue.length; i++) {
            const node = document.createElement('div');
            node.className = 'node';

            const box = document.createElement('div');
            box.className = 'node-box';
            box.style.width = '60px';
            box.style.height = '40px';

            if (i === 0) {
                box.style.borderColor = 'var(--accent-secondary)';
                box.style.background = 'rgba(63,185,80,0.1)';
            }
            if (i === this.queue.length - 1) {
                box.style.borderColor = 'var(--accent-primary)';
                box.style.background = 'rgba(88,166,255,0.1)';
            }

            box.textContent = this.queue[i];
            node.appendChild(box);

            if (i < this.queue.length - 1) {
                const arrow = document.createElement('div');
                arrow.className = 'node-pointer';
                arrow.style.width = '20px';
                node.appendChild(arrow);
            }

            wrapper.appendChild(node);
        }

        // Labels
        const labels = document.createElement('div');
        labels.style.cssText = 'display:flex;justify-content:space-between;width:100%;max-width:400px;margin-top:8px;';
        labels.innerHTML = `
            <span style="font-size:11px;color:var(--accent-secondary);font-weight:600;">FRONT</span>
            <span style="font-size:11px;color:var(--accent-primary);font-weight:600;">REAR</span>
        `;
        wrapper.appendChild(labels);

        this.container.appendChild(wrapper);
    }

    enqueue(value) {
        this.queue.push(value);
        this.render();
    }

    dequeue() {
        if (this.queue.length > 0) {
            this.queue.shift();
            this.render();
        }
    }

    clear() {
        this.queue = [];
        this.render();
    }

    setData(data) {
        this.queue = [...data];
        this.render();
    }
}

const DataStructureVisualizers = {
    LinkedList: LinkedListVisualizer,
    Stack: StackVisualizer,
    Queue: QueueVisualizer
};
