/**
 * Searching Algorithms with step recording
 */

const SearchingAlgorithms = {
    metadata: {
        'linear-search': {
            name: 'Linear Search',
            desc: 'Linear Search sequentially checks each element of the list until a match is found or the whole list has been searched. It works on both sorted and unsorted arrays.',
            timeBest: 'O(1)',
            timeAvg: 'O(n)',
            timeWorst: 'O(n)',
            space: 'O(1)',
            pseudocode: `for i from 0 to n-1
  if arr[i] == target
    return i
return -1`,
            needsTarget: true
        },
        'binary-search': {
            name: 'Binary Search',
            desc: 'Binary Search finds the position of a target value within a sorted array. It compares the target to the middle element and eliminates half of the array on each iteration.',
            timeBest: 'O(1)',
            timeAvg: 'O(log n)',
            timeWorst: 'O(log n)',
            space: 'O(1)',
            pseudocode: `left = 0, right = n-1
while left <= right
  mid = (left + right) / 2
  if arr[mid] == target
    return mid
  if arr[mid] < target
    left = mid + 1
  else
    right = mid - 1
return -1`,
            needsTarget: true
        }
    },

    async linearSearch(viz, target) {
        const arr = viz.getArray();
        const n = arr.length;
        let found = false;

        for (let i = 0; i < n; i++) {
            viz.setHighlight(i, 'active');
            viz.draw();
            viz.stats.comparisons++;
            viz._notifyStats();
            await Utils.sleep(viz.speedDelay);

            if (arr[i] === target) {
                viz.setHighlight(i, 'found');
                viz.draw();
                found = true;
                break;
            }

            viz.setHighlight(i, 'range');
            viz.draw();
            await Utils.sleep(viz.speedDelay / 2);
        }

        if (!found) {
            // Not found - flash all as checked
            for (let i = 0; i < n; i++) {
                viz.setHighlight(i, 'range');
            }
            viz.draw();
        }
    },

    async binarySearch(viz, target) {
        // Ensure array is sorted for binary search
        const arr = viz.getArray().sort((a, b) => a - b);
        viz.setArray(arr);
        await Utils.sleep(viz.speedDelay);

        const n = arr.length;
        let left = 0;
        let right = n - 1;
        let found = false;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);

            // Highlight current search range
            viz.clearHighlights();
            for (let i = left; i <= right; i++) {
                viz.setHighlight(i, 'active');
            }
            viz.setHighlight(mid, 'pivot');
            viz.draw();
            viz.stats.comparisons++;
            viz._notifyStats();
            await Utils.sleep(viz.speedDelay * 1.5);

            if (arr[mid] === target) {
                viz.clearHighlights();
                viz.setHighlight(mid, 'found');
                viz.draw();
                found = true;
                break;
            }

            // Mark eliminated half
            if (arr[mid] < target) {
                for (let i = left; i <= mid; i++) {
                    viz.setHighlight(i, 'range');
                }
                left = mid + 1;
            } else {
                for (let i = mid; i <= right; i++) {
                    viz.setHighlight(i, 'range');
                }
                right = mid - 1;
            }
            viz.draw();
            await Utils.sleep(viz.speedDelay);
        }

        if (!found) {
            viz.clearHighlights();
            for (let i = 0; i < n; i++) {
                viz.setHighlight(i, 'range');
            }
            viz.draw();
        }
    }
};
