**Simple Comparison-Based Sorts**

- **Bubble Sort**: Repeatedly swaps adjacent elements if they are in the wrong order.
    - Time Complexity: O(n^2)
    - Easy to implement but inefficient for large datasets.
    
    **Sorting in DSA refers to arranging data in a specific order (ascending or descending). Common sorting algorithms include Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, Heap Sort, Counting Sort, Radix Sort, and Bucket Sort.**
    
    ---
    
    ## 🔑 Categories of Sorting Algorithms in DSA
    
    ### 1. **Simple Comparison-Based Sorts**
    
    - **Bubble Sort**: Repeatedly swaps adjacent elements if they are in the wrong order.
        - Time Complexity: (O(n^2))
        - Easy to implement but inefficient for large datasets.
    - **Selection Sort**: Selects the smallest element and places it at the beginning.
        - Time Complexity: (O(n^2))
        - Performs fewer swaps than Bubble Sort.
    - **Insertion Sort**: Builds the sorted array one item at a time.
        - Time Complexity: (O(n^2)), but efficient for small or nearly sorted arrays.

        
    
    ### 2. **Efficient Divide-and-Conquer Sorts**
    
    - **Merge Sort**: Splits the array into halves, sorts them recursively, and merges.
        - Time Complexity: (O(n \log n))
        - Stable and works well for linked lists.
    - **Quick Sort**: Picks a pivot, partitions the array, and sorts recursively.
        - Average Time Complexity: (O(n \log n))
        - Fast in practice but worst case is (O(n^2)).
    
    ### 3. **Heap-Based Sort**
    
    - **Heap Sort**: Builds a heap and repeatedly extracts the maximum/minimum.
        - Time Complexity: (O(n \log n))
        - Not stable but memory efficient.
    
    ### 4. **Linear Time Sorts (Non-Comparison)**
    
    - **Counting Sort**: Counts occurrences of each element and reconstructs the array.
        - Time Complexity: (O(n + k)) (where (k) is range of input values).
        - Works only for integers in a limited range.
    - **Radix Sort**: Sorts numbers digit by digit using Counting Sort as a subroutine.
        - Time Complexity: (O(nk))
        - Efficient for integers and strings.
    - **Bucket Sort**: Distributes elements into buckets, sorts each bucket, and merges.
        - Time Complexity: (O(n + k)) depending on distribution.
        - Useful for uniformly distributed data.