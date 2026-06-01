/**
 * Sorting Algorithms with step recording
 * Each algorithm modifies the array and records visualization steps
 */

const SortingAlgorithms = {
    // Algorithm metadata
    metadata: {
        'bubble-sort': {
            name: 'Bubble Sort',
            desc: 'Bubble Sort repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
            timeBest: 'O(n)',
            timeAvg: 'O(n²)',
            timeWorst: 'O(n²)',
            space: 'O(1)',
            pseudocode: `for i from 0 to n-1
  swapped = false
  for j from 0 to n-i-2
    if arr[j] > arr[j+1]
      swap arr[j], arr[j+1]
      swapped = true
  if not swapped
    break`
        },
        'selection-sort': {
            name: 'Selection Sort',
            desc: 'Selection Sort divides the input list into two parts: a sorted sublist built up from left to right, and a sublist of remaining unsorted items. It repeatedly finds the minimum element from the unsorted part and puts it at the end of the sorted part.',
            timeBest: 'O(n²)',
            timeAvg: 'O(n²)',
            timeWorst: 'O(n²)',
            space: 'O(1)',
            pseudocode: `for i from 0 to n-1
  minIdx = i
  for j from i+1 to n
    if arr[j] < arr[minIdx]
      minIdx = j
  if minIdx != i
    swap arr[i], arr[minIdx]`
        },
        'insertion-sort': {
            name: 'Insertion Sort',
            desc: 'Insertion Sort builds the final sorted array one item at a time. It takes each element from the input and finds the location it belongs within the sorted list, shifting elements as needed.',
            timeBest: 'O(n)',
            timeAvg: 'O(n²)',
            timeWorst: 'O(n²)',
            space: 'O(1)',
            pseudocode: `for i from 1 to n-1
  key = arr[i]
  j = i - 1
  while j >= 0 and arr[j] > key
    arr[j+1] = arr[j]
    j = j - 1
  arr[j+1] = key`
        },
        'merge-sort': {
            name: 'Merge Sort',
            desc: 'Merge Sort is a divide-and-conquer algorithm that divides the input array into two halves, recursively sorts them, and then merges the two sorted halves.',
            timeBest: 'O(n log n)',
            timeAvg: 'O(n log n)',
            timeWorst: 'O(n log n)',
            space: 'O(n)',
            pseudocode: `mergeSort(arr, left, right)
  if left < right
    mid = (left + right) / 2
    mergeSort(arr, left, mid)
    mergeSort(arr, mid+1, right)
    merge(arr, left, mid, right)

merge(arr, left, mid, right)
  copy left and right subarrays
  i = 0, j = 0, k = left
  while i < leftSize and j < rightSize
    if leftArr[i] <= rightArr[j]
      arr[k] = leftArr[i]
      i++
    else
      arr[k] = rightArr[j]
      j++
    k++`
        },
        'quick-sort': {
            name: 'Quick Sort',
            desc: 'Quick Sort picks an element as pivot and partitions the array around the pivot. It recursively sorts the sub-arrays on either side of the pivot.',
            timeBest: 'O(n log n)',
            timeAvg: 'O(n log n)',
            timeWorst: 'O(n²)',
            space: 'O(log n)',
            pseudocode: `quickSort(arr, low, high)
  if low < high
    pi = partition(arr, low, high)
    quickSort(arr, low, pi-1)
    quickSort(arr, pi+1, high)

partition(arr, low, high)
  pivot = arr[high]
  i = low - 1
  for j from low to high-1
    if arr[j] <= pivot
      i++
      swap arr[i], arr[j]
  swap arr[i+1], arr[high]
  return i+1`
        }
    },

    async bubbleSort(viz) {
        const arr = viz.getArray();
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            let swapped = false;
            for (let j = 0; j < n - i - 1; j++) {
                await viz.animateCompare(j, j + 1);

                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    viz.array = [...arr];
                    await viz.animateSwap(j, j + 1);
                    swapped = true;
                }
            }
            viz.setHighlight(n - i - 1, 'sorted');
            viz.draw();
            if (!swapped) break;
        }
        // Mark all as sorted
        for (let i = 0; i < n; i++) {
            viz.setHighlight(i, 'sorted');
        }
        viz.draw();
    },

    async selectionSort(viz) {
        const arr = viz.getArray();
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            viz.setHighlight(i, 'pivot');
            viz.draw();
            await Utils.sleep(viz.speedDelay);

            for (let j = i + 1; j < n; j++) {
                await viz.animateCompare(minIdx, j);
                if (arr[j] < arr[minIdx]) {
                    if (minIdx !== i) viz.setHighlight(minIdx, null);
                    minIdx = j;
                    viz.setHighlight(minIdx, 'pivot');
                    viz.draw();
                    await Utils.sleep(viz.speedDelay);
                }
            }

            if (minIdx !== i) {
                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                viz.array = [...arr];
                await viz.animateSwap(i, minIdx);
            }

            viz.setHighlight(minIdx, null);
            viz.setHighlight(i, 'sorted');
            viz.draw();
            await Utils.sleep(viz.speedDelay);
        }
        viz.setHighlight(n - 1, 'sorted');
        viz.draw();
    },

    async insertionSort(viz) {
        const arr = viz.getArray();
        const n = arr.length;

        viz.setHighlight(0, 'sorted');
        viz.draw();
        await Utils.sleep(viz.speedDelay);

        for (let i = 1; i < n; i++) {
            const key = arr[i];
            viz.setHighlight(i, 'pivot');
            viz.draw();
            await Utils.sleep(viz.speedDelay);

            let j = i - 1;
            while (j >= 0 && arr[j] > key) {
                await viz.animateCompare(j, j + 1);
                arr[j + 1] = arr[j];
                viz.array = [...arr];
                viz.setHighlight(j + 1, 'swap');
                viz.draw();
                viz.stats.swaps++;
                viz._notifyStats();
                await Utils.sleep(viz.speedDelay);
                viz.setHighlight(j + 1, 'sorted');
                j--;
            }
            arr[j + 1] = key;
            viz.array = [...arr];
            viz.setHighlight(j + 1, 'sorted');
            viz.draw();
            await Utils.sleep(viz.speedDelay);
        }
    },

    async mergeSort(viz) {
        const arr = viz.getArray();
        const n = arr.length;
        const temp = [...arr];

        async function merge(left, mid, right) {
            let i = left, j = mid + 1, k = left;

            // Visualize the two subarrays being merged
            viz.setRangeHighlight(left, mid, 'active');
            viz.setRangeHighlight(mid + 1, right, 'compare');
            viz.draw();
            await Utils.sleep(viz.speedDelay);

            while (i <= mid && j <= right) {
                viz.setHighlight(i, 'compare');
                viz.setHighlight(j, 'compare');
                viz.draw();
                viz.stats.comparisons++;
                viz._notifyStats();
                await Utils.sleep(viz.speedDelay);

                if (temp[i] <= temp[j]) {
                    arr[k] = temp[i];
                    viz.setHighlight(k, 'swap');
                    i++;
                } else {
                    arr[k] = temp[j];
                    viz.setHighlight(k, 'swap');
                    j++;
                }
                viz.array = [...arr];
                viz.draw();
                viz.stats.swaps++;
                viz._notifyStats();
                await Utils.sleep(viz.speedDelay);
                k++;
            }

            while (i <= mid) {
                arr[k] = temp[i];
                viz.setHighlight(k, 'swap');
                viz.array = [...arr];
                viz.draw();
                viz.stats.swaps++;
                viz._notifyStats();
                await Utils.sleep(viz.speedDelay);
                i++;
                k++;
            }

            while (j <= right) {
                arr[k] = temp[j];
                viz.setHighlight(k, 'swap');
                viz.array = [...arr];
                viz.draw();
                viz.stats.swaps++;
                viz._notifyStats();
                await Utils.sleep(viz.speedDelay);
                j++;
                k++;
            }

            // Copy back to temp
            for (let p = left; p <= right; p++) {
                temp[p] = arr[p];
            }

            viz.clearHighlights();
            viz.draw();
            await Utils.sleep(viz.speedDelay);
        }

        async function sort(left, right) {
            if (left < right) {
                const mid = Math.floor((left + right) / 2);
                await sort(left, mid);
                await sort(mid + 1, right);
                await merge(left, mid, right);
            }
        }

        await sort(0, n - 1);

        // Final sorted state
        for (let i = 0; i < n; i++) {
            viz.setHighlight(i, 'sorted');
        }
        viz.draw();
    },

    async quickSort(viz) {
        const arr = viz.getArray();
        const n = arr.length;

        async function partition(low, high) {
            const pivot = arr[high];
            viz.setHighlight(high, 'pivot');
            viz.draw();
            await Utils.sleep(viz.speedDelay);

            let i = low - 1;

            for (let j = low; j < high; j++) {
                await viz.animateCompare(j, high);

                if (arr[j] <= pivot) {
                    i++;
                    if (i !== j) {
                        [arr[i], arr[j]] = [arr[j], arr[i]];
                        viz.array = [...arr];
                        await viz.animateSwap(i, j);
                    }
                }
            }

            [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
            viz.array = [...arr];
            viz.setHighlight(high, null);
            await viz.animateSwap(i + 1, high);
            viz.setHighlight(i + 1, 'sorted');
            viz.draw();
            await Utils.sleep(viz.speedDelay);

            return i + 1;
        }

        async function sort(low, high) {
            if (low < high) {
                const pi = await partition(low, high);
                await sort(low, pi - 1);
                await sort(pi + 1, high);
            } else if (low === high) {
                viz.setHighlight(low, 'sorted');
                viz.draw();
            }
        }

        await sort(0, n - 1);

        // Mark all sorted
        for (let i = 0; i < n; i++) {
            viz.setHighlight(i, 'sorted');
        }
        viz.draw();
    }
};
