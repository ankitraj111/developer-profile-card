window.STRIVER_SDE_PROBLEMS = [
  {
    "id": 1001,
    "slug": "day-01-arrays-dnf-sort-cpp",
    "title": "DNF Sort",
    "dayLabel": "Day 01 • Arrays",
    "difficulty": "Easy",
    "acceptance": 57.8,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 12228,
    "sourceUrl": "https://leetcode.com/problems/sort-colors/",
    "cppSolution": "/*\n    problem link: https://leetcode.com/problems/sort-colors/\n*/ \n\nclass Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        // use DNF sort\n        // region of 0s{0, low}, region of 1s{low, mid}, region of 2s{high, n - 1}\n        // uncertain region or unsorted region{mid, high}.\n        // we need to shrink this region{mid, high}.\n        int n = nums.size();\n        int low = 0, mid = 0, high = n - 1;\n        while(mid <= high) {\n            if(nums[mid] == 0) \n                swap(nums[mid++], nums[low++]);\n            else if(nums[mid] == 1)\n                mid++;\n            else\n                swap(nums[mid], nums[high--]);\n        }\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1002,
    "slug": "day-01-arrays-duplicate-number-cpp",
    "title": "Duplicate Number",
    "dayLabel": "Day 01 • Arrays",
    "difficulty": "Medium",
    "acceptance": 55.8,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 15088,
    "sourceUrl": "https://leetcode.com/problems/find-the-duplicate-number/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/find-the-duplicate-number/\n*/  \n\nclass Solution {\npublic:\n    // tortoise and hare approach to cycle detection\n    int findDuplicate(vector<int>& nums) {\n        int slow = nums[0], fast = nums[0];\n        do {\n            slow = nums[slow]; // 1 step\n            fast = nums[nums[fast]]; // 2 steps\n        }while(slow != fast);\n        // cycle is detected: move fast to the head\n        fast = nums[0];\n        // move 1 step each\n        while(slow != fast) {\n            slow = nums[slow];\n            fast = nums[fast];\n        }\n        // value where cycle occurs: duplicate element\n        return slow;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1003,
    "slug": "day-01-arrays-kadanes-algorithm-cpp",
    "title": "Kadanes Algorithm",
    "dayLabel": "Day 01 • Arrays",
    "difficulty": "Medium",
    "acceptance": 64.8,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 11938,
    "sourceUrl": "https://leetcode.com/problems/maximum-subarray/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/maximum-subarray/\n*/\n\nclass Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        // kadane's algo\n        int cur_sum = 0, max_sum = INT_MIN;\n        for(const int x : nums) {\n            cur_sum += x;\n            max_sum = max(max_sum, cur_sum);\n            if(cur_sum < 0)\n                cur_sum = 0;\n        }\n        return max_sum;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1004,
    "slug": "day-01-arrays-merge-intervals-cpp",
    "title": "Merge Intervals",
    "dayLabel": "Day 01 • Arrays",
    "difficulty": "Medium",
    "acceptance": 64.6,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 19136,
    "sourceUrl": "https://leetcode.com/problems/merge-intervals/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/merge-intervals/\n*/\n\nclass Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        vector<vector<int>> results;\n        // sort on the basis of the start value\n        sort(intervals.begin(), intervals.end());\n        \n        for(auto &interval : intervals) {\n            // no common point: add the interval without merging\n            if(results.empty() || interval[0] > results.back()[1])\n                results.push_back(interval);\n            else \n            // interval can be merged, update the ending value of the latest added interval\n                results.back()[1] = max(results.back()[1], interval[1]);\n        }\n        return results;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1005,
    "slug": "day-01-arrays-merge-sorted-arrays-cpp",
    "title": "Merge Sorted Arrays",
    "dayLabel": "Day 01 • Arrays",
    "difficulty": "Medium",
    "acceptance": 43.4,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 12804,
    "sourceUrl": "https://github.com/vineethm1627/SDE_Sheet_Striver/blob/main/Day-01_Arrays/merge_sorted_arrays.cpp",
    "cppSolution": "#include <bits/stdc++.h> \nusing namespace std; \n\nclass Solution{\n    public:\n        int nextStep(int n) {\n            // stop the process when cycle of gap 1 is completed.\n            if(n <= 1)\n                return 0;\n             \n            return ceil(n / 2.0);\n        }\n    \n        //Function to merge the arrays.\n        void merge(long long arr1[], long long arr2[], int n, int m) { \n            int gap_step = nextStep(n + m);\n            \n            while(gap_step > 0) {\n                int i, j;\n                // compare the elements in the first array\n                for(i = 0; i + gap_step < n; i++) {\n                    if(arr1[i] > arr1[i + gap_step])\n                        swap(arr1[i], arr1[i + gap_step]);\n                }\n                // compare the elements in both the arrays: cross arrays\n                j = gap_step > n ? gap_step - n : 0;\n                for(; i < n && j < m; i++, j++) {\n                    if(arr1[i] > arr2[j])\n                        swap(arr1[i], arr2[j]);\n                }\n                // compare the elements in the second array\n                if(j < m) {\n                    for(int j = 0; j + gap_step < m; j++) {\n                        if(arr2[j] > arr2[j + gap_step])\n                            swap(arr2[j], arr2[j + gap_step]);\n                    }\n                }\n                // get the gap step for next iteration\n                gap_step = nextStep(gap_step);\n            }\n        } \n};\n\nint main() \n{ \n\t\n\tint T;\n\tcin >> T;\n\t\n\twhile(T--){\n\t    int n, m;\n\t    cin >> n >> m;\n\t    \n\t    long long arr1[n], arr2[m];\n\t    \n\t    for(int i = 0;i<n;i++){\n\t        cin >> arr1[i];\n\t    }\n\t    \n\t    for(int i = 0;i<m;i++){\n\t        cin >> arr2[i];\n\t    }\n\t    Solution ob;\n\t    ob.merge(arr1, arr2, n, m); \n\n        for (int i = 0; i < n; i++) \n            cout<<arr1[i]<<\" \"; \n        \n       \n\t    for (int i = 0; i < m; i++) \n\t\t    cout<<arr2[i]<<\" \"; \n\t    \n\t    cout<<endl;\n\t}\n\n\treturn 0; \n}",
    "isSheetProblem": true
  },
  {
    "id": 1006,
    "slug": "day-01-arrays-missing-repeating-cpp",
    "title": "Missing Repeating",
    "dayLabel": "Day 01 • Arrays",
    "difficulty": "Medium",
    "acceptance": 50.1,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 4231,
    "sourceUrl": "https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqbTBURkpGb1l5X3lzMC1oS1dHUVBuRVlZRlp4d3xBQ3Jtc0tuYXV3YmQybmY0QWc2NkUyeHZNUUVNcUFVSEpHdVQtcVR4RDFtYUQ3eWJSendVMWhRUG8yamVJMWFMTWhZZ1hHSDNrUnFpZHhxa3dRcFB0VzNHaWJNeWNSVllQa0x5cDZtTjRSTGpXVk8ya1VuZy0zYw&q=https%3A%2F%2Fwww.geeksforgeeks.org%2Ffind-a-repeating-and-a-missing-number%2F",
    "cppSolution": "/*\n    problem link: https://www.youtube.com/redirect?event=video_description&redir_token=QUFFLUhqbTBURkpGb1l5X3lzMC1oS1dHUVBuRVlZRlp4d3xBQ3Jtc0tuYXV3YmQybmY0QWc2NkUyeHZNUUVNcUFVSEpHdVQtcVR4RDFtYUQ3eWJSendVMWhRUG8yamVJMWFMTWhZZ1hHSDNrUnFpZHhxa3dRcFB0VzNHaWJNeWNSVllQa0x5cDZtTjRSTGpXVk8ya1VuZy0zYw&q=https%3A%2F%2Fwww.geeksforgeeks.org%2Ffind-a-repeating-and-a-missing-number%2F\n*/\n\n#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution{\npublic:\n    int *findTwoElement(int *arr, int n) {\n        // code here\n        int result = 0;\n        for(int i = 0; i < n; i++)\n            result ^= arr[i];\n        \n        // take xor with 1,2,3...n\n        for(int i = 1; i <= n; i++)\n            result ^= i;\n        \n        // result = missing ^ repeating\n        \n        int rsb_mask = result & -result;\n        int missing = 0, repeating = 0;\n        // partition elements into 2 sets\n        for(int i = 0; i < n; i++) {\n            if(rsb_mask & arr[i])\n                repeating ^= arr[i];\n            else\n                missing ^= arr[i];\n        }\n        for(int i = 1; i <= n; i++) {\n            if(rsb_mask & i)\n                repeating ^= i;\n            else\n                missing ^= i;\n        }\n        \n        // find the exact values of missing and repeating\n        for(int i = 0; i < n; i++) {\n            if(arr[i] == missing) {\n                swap(missing, repeating);\n                break;\n            }\n        }\n        int *ans = new int[2];\n        ans[0] = repeating;\n        ans[1] = missing;\n        \n        return ans;\n        \n    }\n};\n\n\nint main() {\n    int t;\n    cin >> t;\n    while (t--) {\n        int n;\n        cin >> n;\n        int a[n];\n        for (int i = 0; i < n; i++) {\n            cin >> a[i];\n        }\n        Solution ob;\n        auto ans = ob.findTwoElement(a, n);\n        cout << ans[0] << \" \" << ans[1] << \"\\n\";\n    }\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1007,
    "slug": "day-02-arrays-buy-sell-stock-once-cpp",
    "title": "Buy Sell Stock Once",
    "dayLabel": "Day 02 • Arrays",
    "difficulty": "Easy",
    "acceptance": 36.8,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 13458,
    "sourceUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "cppSolution": "/* \n    Problem Link: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/\n*/\n\nclass Solution {\npublic:\n    // maintain the min value of stock so far and find max profit if sold today\n    int maxProfit(vector<int> &prices) {\n        int max_profit = 0, min_val = prices[0];\n        int n = prices.size(); // the number of days\n\n        for(int i = 1; i < n; i++) {\n            // buy the stock: available for lower price\n            if(prices[i] < min_val)\n                min_val = prices[i];\n            else\n            // sell the stock\n                max_profit = max(max_profit, prices[i] - min_val); \n        }\n        return max_profit;\n    };\n}",
    "isSheetProblem": true
  },
  {
    "id": 1008,
    "slug": "day-02-arrays-count-inversions-cpp",
    "title": "Count Inversions",
    "dayLabel": "Day 02 • Arrays",
    "difficulty": "Medium",
    "acceptance": 53.8,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 14348,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/inversion-of-array-1587115620/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/inversion-of-array-1587115620/1\n*/\n\nint merge(vector<int> &arr, int start, int mid, int end) {\n    int n1 = mid - start + 1; // mid is included\n    int n2 = end - mid;\n    // create 2 arrays for the left and right part\n    int left[n1], right[n2];\n    for(int i = 0; i < n1; i++)\n        left[i] = arr[start + i];\n    for(int i = 0; i < n2; i++)\n        right[i] = arr[mid + i + 1];\n    // 3 pointers\n    int i = 0, j = 0, k = start;\n    int count = 0;\n    while(i < n1 && j < n2) {\n        if(left[i] <= right[j])\n            arr[k++] = left[i++];\n        else {\n            // count inversions\n            count += (n1 - i);\n            arr[k++] = right[j++];\n        }\n    }\n    // add the remaining elements\n    while(i < n1)\n        arr[k++] = left[i++];\n    while(j < n2)\n        arr[k++] = right[j++];\n    \n    return count;\n}\n\nint inversion_helper(vector<int> &arr, int start, int end) {\n    // base case\n    if(start >= end)\n        return 0;\n    \n    // recursivec calls: merge sort\n    int result = 0, mid = start + (end - start) / 2;\n    result += inversion_helper(arr, start, mid);\n    result += inversion_helper(arr, mid + 1, end);\n    // cross-inversions\n    result += merge(arr, start, mid, end);\n    \n    return result;\n}\n\nint Solution::countInversions(vector<int> &A) {\n    return inversion_helper(A, 0, A.size() - 1);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1009,
    "slug": "day-02-arrays-merge-sort-cpp",
    "title": "Merge Sort",
    "dayLabel": "Day 02 • Arrays",
    "difficulty": "Medium",
    "acceptance": 57.5,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 11865,
    "sourceUrl": "https://github.com/vineethm1627/SDE_Sheet_Striver/blob/main/Day-02_Arrays/merge_sort.cpp",
    "cppSolution": "/*\n    Merge sort is a divide and conquer algorithm.\n    It divides the input array into 2 halves and then merges the 2 sorted halves.\n    Time complexity = O(nlogn)\n*/\n#include <iostream>\nusing namespace std;\n\n// helper function to merge 2 sorted arrays\nvoid merge(int *arr, int start, int mid, int end) {\n    int n1 = mid - start + 1; // mid is included\n    int n2 = end - mid;\n\n    // temp arrays\n    int left[n1], right[n2];\n    for(int i = 0; i < n1; i++)\n        left[i] = arr[start + i];\n    for(int i = 0; i < n1; i++)\n        right[i] = arr[mid + i + 1];\n    \n    int i = 0, j = 0, k = start;\n    while(i < n1 && j < n2) {\n        if(left[i] <= right[j]) \n            arr[k++] = left[i++];\n        else    \n            arr[k++] = right[j++];\n    }\n    // copy the remaining elements\n    while(i < n1)\n        arr[k++] = left[i++];\n    while(j < n2)\n        arr[k++] = right[j++];\n}\n\n// recursive function for merge sort\nvoid mergeSort(int *arr, int start, int end) {\n    // base case\n    if(start >= end)\n        return;\n    \n    int mid = start + (end - start) / 2;\n    // recursive calls\n    mergeSort(arr, start, mid);\n    mergeSort(arr, mid + 1, end);\n    // merge the 2 sorted halves\n    merge(arr, start, mid, end);\n}\n\n// helper function to print the array\nvoid printArray(int *arr, int n) {\n    for(int i = 0; i < n; i++)\n        cout << arr[i] << \" \";\n}\n\nint main() {\n\n    int n;\n    cin >> n;\n\n    int arr[n];\n    for(int i = 0; i < n; i++)\n        cin >> arr[i];\n    \n    mergeSort(arr, 0, n - 1);\n    printArray(arr, n);\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1010,
    "slug": "day-02-arrays-next-permutation-cpp",
    "title": "Next Permutation",
    "dayLabel": "Day 02 • Arrays",
    "difficulty": "Medium",
    "acceptance": 49.2,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 15742,
    "sourceUrl": "https://leetcode.com/problems/next-permutation/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/next-permutation/\n*/\n\nclass Solution {\npublic:\n    vector<int> nextPermutation(vector<int> &arr) {\n    int i, n = arr.size();\n    // from the back, find the first element: arr[i] < arr[i + 1]\n    for(i = n - 2; i >= 0; i--) {\n        if(arr[i] < arr[i + 1])\n            break;\n    }\n    // reverse the entire sequence: 5 4 3 2 1 --> 1 2 3 4 5\n    if(i < 0) {\n        reverse(arr.begin(), arr.end());\n        return arr;\n    }\n    // from the back, find the first element: arr[j] > arr[i]\n    for(int j = n - 1; j > i; j--) {\n        if(arr[j] > arr[i]) {\n            swap(arr[i], arr[j]);\n            break;\n        }\n    }\n    // reverse the part from i+1 till end\n    reverse(arr.begin() + i + 1, arr.end());\n    return arr;\n}\n\n};",
    "isSheetProblem": true
  },
  {
    "id": 1011,
    "slug": "day-02-arrays-pascal-triangle-cpp",
    "title": "Pascal Triangle",
    "dayLabel": "Day 02 • Arrays",
    "difficulty": "Easy",
    "acceptance": 52.5,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 7135,
    "sourceUrl": "https://leetcode.com/problems/pascals-triangle/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/pascals-triangle/\n*/\n\nclass Solution {\npublic:\n    vector<vector<int>> generate(int numRows) {\n        vector<vector<int>> pt(numRows);\n        \n        for(int i = 0; i < numRows; i++) {\n            pt[i].resize(i + 1);\n            pt[i][0] = pt[i][i] = 1; // first and last values are always 1\n            \n            for(int j = 1; j < i; j++)\n                pt[i][j] = pt[i - 1][j - 1] + pt[i - 1][j];\n        }\n        return pt;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1012,
    "slug": "day-02-arrays-rotate-matrix-cpp",
    "title": "Rotate Matrix",
    "dayLabel": "Day 02 • Arrays",
    "difficulty": "Medium",
    "acceptance": 47.7,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 15367,
    "sourceUrl": "https://leetcode.com/problems/rotate-image/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/rotate-image/\n*/ \n\nclass Solution {\npublic:\n    void rotate(vector<vector<int>>& matrix) {\n        // transpose\n        int n = matrix.size();\n        for(int i = 0; i < n; i++) {\n            for(int j = 0; j < i; j++) \n                swap(matrix[i][j], matrix[j][i]);\n        }\n        \n        // reverse every row\n        for(int i = 0; i < n; i++) \n            reverse(matrix[i].begin(), matrix[i].end());\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1013,
    "slug": "day-02-arrays-set-matrix-zeros-cpp",
    "title": "Set Matrix Zeros",
    "dayLabel": "Day 02 • Arrays",
    "difficulty": "Medium",
    "acceptance": 48.6,
    "tags": [
      "Striver SDE",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 7456,
    "sourceUrl": "https://leetcode.com/problems/set-matrix-zeroes/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/set-matrix-zeroes/\n*/\n\nclass Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        const int rows = matrix.size(), cols = matrix[0].size();\n        bool fillFirstCol = false;\n        // matrix[0][0] = 0, implies fill the first row with 0s\n        // we are considering aux arrays as the first row and first col\n        for(int i = 0; i < rows; i++) {\n            // first col should be set to 0\n            if(matrix[i][0] == 0)\n                fillFirstCol = true;\n            for(int j = 1; j < cols; j++) {\n                // mark 0 in the corresponding row and col\n                if(matrix[i][j] == 0)\n                    matrix[i][0] = matrix[0][j] = 0;\n            }\n        }\n        // set matrix elements to 0s\n        // traverse from bottom right to top; from right to left\n        for(int i = rows - 1; i >= 0; i--) {\n            // exclude the first col\n            for(int j = cols - 1; j >= 1; j--) {\n                // check for the marking in the aux first row / col array\n                if(matrix[i][0] == 0 || matrix[0][j] == 0)\n                    matrix[i][j] = 0;\n            }\n            // set the first col elements to 0 if required\n            if(fillFirstCol)\n                matrix[i][0] = 0;\n        }\n     }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1014,
    "slug": "day-03-arrays-maths-binary-expo-cpp",
    "title": "Binary Expo",
    "dayLabel": "Day 03 • Arrays Maths",
    "difficulty": "Medium",
    "acceptance": 62.1,
    "tags": [
      "Striver SDE",
      "Array",
      "Math"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 2911,
    "sourceUrl": "https://leetcode.com/problems/powx-n/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/powx-n/\n*/\n\n#define lli long long int\nlli M = 1e9 + 7;\n\nlong long int binary_expo(long long base, long long p) {\n    if(p == 0)\n        return 1;\n    \n    if(p < 0) \n        return 1 / binary_expo(base, -p);\n\n    long long int result = 1;\n    base %= M;\n    \n    while(p) {\n        if(p & 1) \n            result = result * base % M;\n        base = base * base % M;\n        p >>= 1;\n    }\n    return result;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1015,
    "slug": "day-03-arrays-maths-grid-unique-paths-cpp",
    "title": "Grid Unique Paths",
    "dayLabel": "Day 03 • Arrays Maths",
    "difficulty": "Medium",
    "acceptance": 55.4,
    "tags": [
      "Striver SDE",
      "Array",
      "Math"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 1764,
    "sourceUrl": "https://leetcode.com/problems/unique-paths/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/unique-paths/\n*/\n\n// Recursion with Memoization\n\nint countPaths(int sr, int sc, int dr, int dc, vector<vector<int>> &memo) {\n        // base case: the bottom right destination is reached\n        if(sr == dr && sc == dc)\n            return 1;\n        else if(sc > dc || sr > dr)\n            return 0;\n        \n        // check for precomputed values\n        if(memo[sr][sc] != -1)\n            return memo[sr][sc];\n        // recursive calls\n        int h = countPaths(sr, sc + 1, dr, dc, memo); // horizontal move\n        int v = countPaths(sr + 1, sc, dr, dc, memo); // vertical move\n        \n        return memo[sr][sc] = h + v;\n    }\n    \n    int uniquePaths(int m, int n) {\n        \n        vector<vector<int>> memo(m + 1, vector<int>(n + 1, -1));\n        return countPaths(1, 1, m, n, memo);\n    }\n\n// Dynamic Programming\n\nint uniquePaths(int m, int n) {\n        // DP Solution\n        // dp[i][j]: number of unique paths to arrive at the point (i, j)\n        vector<vector<int>> dp(m, vector<int>(n));\n        \n        for(int i = 0; i < m; i++) {\n            for(int j = 0; j < n; j++) {\n                if(i == 0 || j == 0)\n                    dp[i][j] = 1;\n                else \n                    dp[i][j] = dp[i - 1][j] + dp[i][j - 1];\n            }\n        }\n        return dp[m - 1][n - 1];\n    }",
    "isSheetProblem": true
  },
  {
    "id": 1016,
    "slug": "day-03-arrays-maths-majority-element-n2-cpp",
    "title": "Majority Element N/2",
    "dayLabel": "Day 03 • Arrays Maths",
    "difficulty": "Medium",
    "acceptance": 56.6,
    "tags": [
      "Striver SDE",
      "Array",
      "Math"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 18336,
    "sourceUrl": "https://leetcode.com/problems/majority-element/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/majority-element/\n*/\n\nclass Solution {\npublic:\n    // Moore Voting Algorithm\n    int majorityElement(vector<int>& nums) {\n        int result = 0, count = 0;\n        \n        for(const int &x : nums) {\n            // first occurrence of the number\n            if(count == 0) {\n                result = x;\n                // reset count value\n                count = 1;\n            }\n            else if(result == x)\n                count++;\n            else\n                count--;\n        }\n        return result;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1017,
    "slug": "day-03-arrays-maths-majority-element-n3-cpp",
    "title": "Majority Element N/3",
    "dayLabel": "Day 03 • Arrays Maths",
    "difficulty": "Medium",
    "acceptance": 44.5,
    "tags": [
      "Striver SDE",
      "Array",
      "Math"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 12815,
    "sourceUrl": "https://leetcode.com/problems/majority-element-ii/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/majority-element-ii/\n*/\n\nclass Solution {\npublic:\n    // Boyer Moore Voting Algorithm\n    vector<int> majorityElement(vector<int>& nums) {\n        vector<int> results;\n        int num1 = -1, num2 = -1, count1 = 0, count2 = 0;\n        for(int &x : nums) {\n            if(x == num1)\n                count1++;\n            else if(x == num2)\n                count2++;\n            else if(count1 == 0) {\n                // reset values\n                num1 = x;\n                count1 = 1;\n            }\n            else if(count2 == 0) {\n                // reset values\n                num2 = x;\n                count2 = 1;\n            }\n            else {\n                count1--;\n                count2--;\n            }\n        }\n        // process the results\n        count1 = count2 = 0;\n        int n = nums.size();\n        for(int &x : nums) {\n            if(x == num1)\n                count1++;\n            else if(x == num2)\n                count2++;\n        }\n        // condition checks\n        if(count1 > n / 3)\n            results.push_back(num1);\n        if(count2 > n / 3)\n            results.push_back(num2);\n        \n        return results;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1018,
    "slug": "day-03-arrays-maths-reverse-pairs-cpp",
    "title": "Reverse Pairs",
    "dayLabel": "Day 03 • Arrays Maths",
    "difficulty": "Hard",
    "acceptance": 68.7,
    "tags": [
      "Striver SDE",
      "Array",
      "Math"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 8737,
    "sourceUrl": "https://leetcode.com/problems/reverse-pairs/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/reverse-pairs/\n*/\n\nclass Solution {\npublic:\n    // similar to merge sort: count inversions\n    \n    // helper function to count inversions\n    int merge(vector<int> &nums, int start, int mid, int end) {\n        int count = 0;\n        int n1 = mid - start + 1; // mid is included\n        int n2 = end - mid;\n        // fill the values\n        int left[n1], right[n2];\n        \n        for(int i = 0; i < n1; i++)\n            left[i] = nums[start + i];\n        for(int i = 0; i < n2; i++)\n            right[i] = nums[mid + i + 1];\n        \n        // count the required pairs \n        // traverse the left part of the array\n        int j = 0;\n        for(int i = 0; i < n1; i++) {\n            while(j < n2 && left[i] > 2LL * right[j]) \n                j++;\n            count += j;\n        }\n        \n        // 3 pointers\n        int i = 0, k = start;\n        j = 0;\n        while(i < n1 && j < n2) {\n            if(left[i] <= right[j])\n                nums[k++] = left[i++];\n            else\n                nums[k++] = right[j++];\n        }\n        // add the remaining elements\n        while(i < n1)\n            nums[k++] = left[i++];\n        while(j < n2)\n            nums[k++] = right[j++];\n        \n        return count;\n    }\n    \n    // recursive mergeSort function\n    int mergeSort(vector<int> &nums, int start, int end) {\n        // base case\n        if(start >= end)\n            return 0;\n        \n        int mid = start + (end - start) / 2;\n        int count = mergeSort(nums, start, mid);\n        count += mergeSort(nums, mid + 1, end);\n        // cross inversions\n        count += merge(nums, start, mid, end);\n        \n        return count;\n    }\n    \n    int reversePairs(vector<int>& nums) {\n        return mergeSort(nums, 0, nums.size() - 1);\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1019,
    "slug": "day-03-arrays-maths-search-2d-rowcolsorted-cpp",
    "title": "Search 2D RowColSorted",
    "dayLabel": "Day 03 • Arrays Maths",
    "difficulty": "Medium",
    "acceptance": 56,
    "tags": [
      "Striver SDE",
      "Array",
      "Math"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 13650,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/search-in-a-matrix17201720/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/search-in-a-matrix17201720/1\n*/\n\n/*\n    search for a given element in row wise and column wise sorted array.\n    \n    Steps:\n        1) Start from top right element\n        2) for loop compare this element e with x\n            a) if they are equal then return its position\n            b) e < x then go down \n            c) e > x then go to left\n        3) return false if limits go out of bound.\n*/\n#include <iostream>\nusing namespace std;\n\n#define pii pair<int, int>\n\npii staircaseSearch(int *arr[], int m, int n, int key) {\n    int row = 0, col = n - 1;\n    pii p = make_pair(-1, -1);\n\n    while(row < m and col >= 0) {\n        if(arr[row][col] == key) {\n            p = make_pair(row, col);\n            return p;\n        }\n        else if(key < arr[row][col]) \n            col--;\n        else \n            row++;\n    }\n    return p;\n}\n\nint main() {\n\n    int r, c, key;\n    cin >> r >> c >> key;\n\n    int *arr[r];\n    for(int i = 0; i < r; i++)\n        arr[i] = new int[c];\n    for(int i = 0; i < r; i++) {\n        for(int j = 0; j < c; j++) \n            cin >> arr[i][j];\n    }\n\n    pii p = staircaseSearch(arr, r, c, key);\n    if(p.first == -1)\n        cout << \"element not found\";\n    else \n        cout << \"element found at index : \" << p.first << \" \" << p.second;\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1020,
    "slug": "day-03-arrays-maths-search-2d-snake-cpp",
    "title": "Search 2D Snake",
    "dayLabel": "Day 03 • Arrays Maths",
    "difficulty": "Medium",
    "acceptance": 64.3,
    "tags": [
      "Striver SDE",
      "Array",
      "Math"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 5453,
    "sourceUrl": "https://leetcode.com/problems/search-a-2d-matrix/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/search-a-2d-matrix/\n*/\n\nclass Solution {\npublic:\n    bool searchMatrix(vector<vector<int>> &matrix, int target) {\n        int rows = matrix.size(), cols = matrix[0].size();\n        // binary search\n        int start = 0, end = rows * cols - 1;\n        int mid, r, c;\n\n        while(start <= end) {\n            mid = start + (end - start) / 2;\n            // find the value of row and col of the mid element\n            r = mid / cols;\n            c = mid % cols;\n            if(matrix[r][c] == target)\n                return true;\n            // narrow down the search space\n            if(target < matrix[r][c])\n                end = mid - 1;\n            else\n                start = mid + 1;\n        }\n        return false;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1021,
    "slug": "day-04-hashing-four-sum-cpp",
    "title": "Four Sum",
    "dayLabel": "Day 04 • Hashing",
    "difficulty": "Medium",
    "acceptance": 63.4,
    "tags": [
      "Striver SDE",
      "Hash Table",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 10484,
    "sourceUrl": "https://leetcode.com/problems/4sum/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/4sum/\n*/\n\nvector<vector<int>> fourSum(vector<int> &nums, int target) {\n    vector<vector<int>> result;\n    int n = nums.size();\n    // base case: min 4 elements should be there\n    if(nums.size() < 4)\n        return {};\n    // sort the vector\n    sort(nums.begin(), nums.end());\n\n    for(int i = 0; i < n - 3; i++) {\n        // avoid duplicates\n        if(i > 0 && nums[i] == nums[i - 1])\n            continue;\n        for(int j = i + 1; j < n - 2; j++) {\n            // avoid duplicates\n            if(j > i + 1 && nums[j] == nums[j - 1])\n                continue;\n            // now apply pair sum\n            int left = j + 1, right = n - 1;\n            while(left < right) {\n                int sum = nums[i] + nums[j] + nums[left] + nums[right];\n                if(sum == target) {\n                    result.push_back({nums[i], nums[j], nums[left], nums[right]});\n                    left++;\n                    // avoid duplicates\n                    while(left < right && nums[left] == nums[left - 1])\n                        left++;\n                }\n                else if(sum < target)\n                    left++;\n                else\n                    right--;\n            }\n        }\n    }\n    return result;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1022,
    "slug": "day-04-hashing-longestconsecutivesequence-cpp",
    "title": "LongestConsecutiveSequence",
    "dayLabel": "Day 04 • Hashing",
    "difficulty": "Medium",
    "acceptance": 62.9,
    "tags": [
      "Striver SDE",
      "Hash Table",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 11919,
    "sourceUrl": "https://leetcode.com/problems/longest-consecutive-sequence/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/longest-consecutive-sequence/\n*/\n\nclass Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        int max_len = 0;\n        unordered_set<int> s(nums.begin(), nums.end());\n        \n        for(int x : s) {\n            // x will be the first number of the sequence\n            // if x - 1 exists then current x is already a part of the sequence.\n            if(s.find(x - 1) != s.end())\n                continue;\n            int cur_len = 1;\n            while(s.find(++x) != s.end())\n                cur_len++;\n            \n            max_len = max(max_len, cur_len);\n        }\n        return max_len;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1023,
    "slug": "day-04-hashing-two-sum-cpp",
    "title": "Two Sum",
    "dayLabel": "Day 04 • Hashing",
    "difficulty": "Easy",
    "acceptance": 60.4,
    "tags": [
      "Striver SDE",
      "Hash Table",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 11174,
    "sourceUrl": "https://leetcode.com/problems/two-sum/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/two-sum/\n*/\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> m {{nums[0], 0}}; // element, index of occurrence\n        int n = nums.size();\n        for(int i = 1; i < n; i++) {\n            int rem = target - nums[i];\n            if(m.find(rem) != m.end()) {\n                // required element exists in the array so far\n                return {m[rem], i};\n            }\n            // update the current element in the map\n            m.insert({nums[i], i});\n        }\n        return {};\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1024,
    "slug": "day-04-hashing-repeated-chars-cpp",
    "title": "Repeated Chars",
    "dayLabel": "Day 04 • Hashing",
    "difficulty": "Medium",
    "acceptance": 56.4,
    "tags": [
      "Striver SDE",
      "Hash Table",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 13654,
    "sourceUrl": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/longest-substring-without-repeating-characters/\n*/\n\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        // edge case\n        if(s.empty())\n            return 0;\n        \n        int max_len = 1;\n        // freq hashmap\n        int visited[256] = {0};\n        // apply sliding window\n        int left = 0, right = 0, n = s.size();\n        while(right < n) {\n            // window expansion: take the current element into consideration\n            visited[s[right]]++;\n            // window contraction: if current char is duplicated in the current window\n            while(visited[s[right]] > 1) {\n                // remove the left most char from the window\n                visited[s[left]]--;\n                left++;\n            }\n            max_len = max(max_len, right - left + 1);\n            right++;\n        }\n        return max_len;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1025,
    "slug": "day-04-hashing-subarray-zero-sum-cpp",
    "title": "Subarray Zero Sum",
    "dayLabel": "Day 04 • Hashing",
    "difficulty": "Medium",
    "acceptance": 47.2,
    "tags": [
      "Striver SDE",
      "Hash Table",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 5642,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1\n*/\n\nint maxLen(int arr[], int n) {\n    // hashmap of cumulative sum --> index\n    unordered_map<int, int> m;\n    int max_len = 0, cur_sum = 0;\n\n    for(int i = 0; i < n; i++) {\n        cur_sum += arr[i];\n        if(cur_sum == 0) {\n            max_len = i + 1;\n            continue;\n        }\n        // look for cur_sum in the hashmap\n        if(m.find(cur_sum) != m.end()) \n            max_len = max(max_len, i - m[cur_sum]);\n        else\n            m[cur_sum] = i;\n    }\n    return max_len;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1026,
    "slug": "day-04-hashing-subarrays-xor-cpp",
    "title": "Subarrays Xor",
    "dayLabel": "Day 04 • Hashing",
    "difficulty": "Medium",
    "acceptance": 54.6,
    "tags": [
      "Striver SDE",
      "Hash Table",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 12556,
    "sourceUrl": "https://www.geeksforgeeks.org/count-number-subarrays-given-xor/",
    "cppSolution": "/*\n    Problem Link: https://www.geeksforgeeks.org/count-number-subarrays-given-xor/\n*/\n/*\n    Given an array of integers arr[] and a number m, count the number of subarrays having XOR of their elements as m.\n    Examples: \n\n    Input : arr[] = {4, 2, 2, 6, 4}, m = 6\n    Output : 4\n    Explanation : The subarrays having XOR of \n                their elements as 6 are {4, 2}, \n                {4, 2, 2, 6, 4}, {2, 2, 6},\n                and {6}\n\n    Input : arr[] = {5, 6, 7, 8, 9}, m = 5\n    Output : 2\n    Explanation : The subarrays having XOR of\n                their elements as 5 are {5}\n              and {5, 6, 7, 8, 9}\n*/\n#include <iostream>\n#include <unordered_map>\nusing namespace std;\n\nint countXOR(int *arr, int n, int m) {\n    unordered_map<int, int> freq;\n    int count = 0, prefix_xor = 0;\n\n    for(int i = 0; i < n; i++) {\n        prefix_xor ^= arr[i];\n        if(prefix_xor == m)\n            count++;\n        \n        if(freq.find(prefix_xor ^ m) != freq.end())\n            count += freq[prefix_xor ^ m];\n        \n        // update value in the map\n        freq[prefix_xor]++;\n    }\n    return count;\n}\n\nint main() {\n    int n;\n    cin >> n;\n\n    int arr[n];\n    for(int i = 0; i < n; i++)\n        cin >> arr[i];\n    \n    int m;\n    cin >> m;\n\n    cout << countXOR(arr, n, m);\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1027,
    "slug": "day-05-linkedlist-add-2-numbers-cpp",
    "title": "Add 2 Numbers",
    "dayLabel": "Day 05 • LinkedList",
    "difficulty": "Medium",
    "acceptance": 61.7,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 11187,
    "sourceUrl": "https://leetcode.com/problems/add-two-numbers/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/add-two-numbers/\n*/\n\n/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\n\nListNode* addTwoNumbers(Listnode* l1, ListNode *l2) {\n    ListNode head;\n    ListNode *curr = &head;\n    int carry = 0;\n\n    while(l1 || l2 || carry) {\n        if(l1) {\n            carry += l1->val;\n            l1 = l1->next;\n        }\n        if(l2) {\n            carry += l2->val;\n            l2 = l2->next;\n        }\n        // create new node\n        curr->next = new ListNode(carry % 10);\n        carry /= 10;\n        // move curr to the last node (new node added)\n        curr = curr->next;\n    }\n    return head.next;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1028,
    "slug": "day-05-linkedlist-delete-without-head-cpp",
    "title": "Delete without Head",
    "dayLabel": "Day 05 • LinkedList",
    "difficulty": "Easy",
    "acceptance": 59.9,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 5769,
    "sourceUrl": "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/delete-node-in-a-linked-list/\n*/\n\n/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode(int x) : val(x), next(NULL) {}\n * };\n */\n\nvoid deleteNode(ListNode *node) {\n    // copy the value\n    node->val = node->next->val;\n    // delete the next node\n    node->next = node->next->next;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1029,
    "slug": "day-05-linkedlist-merge-sorted-list-cpp",
    "title": "Merge Sorted List",
    "dayLabel": "Day 05 • LinkedList",
    "difficulty": "Easy",
    "acceptance": 44.7,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 7417,
    "sourceUrl": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/merge-two-sorted-lists/\n*/\n\nstruct ListNode {\n    int val;\n    ListNode *next;\n\n    ListNode(): val(0), next(NULL) {}\n    ListNode(int x): val(x), next(NULL) {}\n    ListNode(int x, ListNode *next): val(x), next(next) {}\n};\n\nListNode* mergeTwoLists(ListNode *l1, ListNode *l2) {\n    // base cases\n    if(!l1)\n        return l2;\n    else if(!l2)\n        return l1;\n    \n    if(l1->val < l2->val) {\n        l1->next = mergeTwoLists(l1->next, l2);\n        return l1;\n    }\n    else {\n        l2->next = mergeTwoLists(l1, l2->next);\n        return l2;\n    }\n}",
    "isSheetProblem": true
  },
  {
    "id": 1030,
    "slug": "day-05-linkedlist-middle-list-cpp",
    "title": "Middle List",
    "dayLabel": "Day 05 • LinkedList",
    "difficulty": "Easy",
    "acceptance": 39.2,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 1242,
    "sourceUrl": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/middle-of-the-linked-list/\n*/\n\nstruct ListNode {\n    int val;\n    ListNode *next;\n\n    ListNode(): val(0), next(NULL) {}\n    ListNode(int x): val(x), next(NULL) {}\n    ListNode(int x, ListNode *next): val(x), next(next) {}\n};\n\nListNode *middleNode(ListNode *head) {\n    ListNode *slow = head;\n    ListNode *fast = head;\n    // edge case: empty / 1 node\n    if(head || head->next)\n        return head;\n    \n    while(fast && fast->next) {\n        slow = slow->next; // 1 step\n        fast = fast->next->next; // 2 steps\n    }\n    return slow;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1031,
    "slug": "day-05-linkedlist-remove-nth-node-cpp",
    "title": "Remove Nth Node",
    "dayLabel": "Day 05 • LinkedList",
    "difficulty": "Medium",
    "acceptance": 56.8,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 3578,
    "sourceUrl": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/remove-nth-node-from-end-of-list/\n*/\n\n/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\n\nListNode* removeNthFromEnd(ListNode *head, int n) {\n    ListNode *slow = head;\n    ListNode *fast = head;\n    // move fast pointer by n steps\n    for(int i = 0; i < n; i++)\n        fast = fast->next;\n    // edge cases: head node is to be deleted\n    if(!fast)\n        return head->next;\n    \n    // while fast reaches the last node\n    while(fast->next) {\n        slow = slow->next;\n        fast = fast->next;\n    }\n    // delete slow->next node\n    slow->next = slow->next->next;\n    return head;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1032,
    "slug": "day-05-linkedlist-reverse-list-iterative-cpp",
    "title": "Reverse List Iterative",
    "dayLabel": "Day 05 • LinkedList",
    "difficulty": "Easy",
    "acceptance": 48.1,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 18251,
    "sourceUrl": "https://leetcode.com/problems/reverse-linked-list/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/reverse-linked-list/\n*/\n\nstruct ListNode {\n    int val;\n    ListNode *next;\n\n    ListNode(): val(0), next(NULL) {}\n    ListNode(int x): val(x), next(NULL) {}\n    ListNode(int x, ListNode *next): val(x), next(next) {}\n};\n\nListNode *reverseList(ListNode *head) {\n    ListNode *P = NULL;\n    ListNode *C = head;\n    ListNode *N;\n\n    while(C) {\n        N = C->next;\n        C->next = P;\n        // update pointers\n        P = C;\n        C = N;\n    }\n    return P;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1033,
    "slug": "day-06-linkedlist-cycle-start-cpp",
    "title": "Cycle Start",
    "dayLabel": "Day 06 • LinkedList",
    "difficulty": "Medium",
    "acceptance": 58.4,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 5034,
    "sourceUrl": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/linked-list-cycle-ii/\n*/\n\n// return the node where the cycle begins\nListNode *detectCycle(ListNode *head) {\n    ListNode *slow = head;\n    ListNode *fast = head;\n\n    while(fast && fast->next) {\n        slow = slow->next; // 1 step\n        fast = fast->next->next; // 2 steps\n\n        // cycle detected\n        if(slow == fast) {\n            // move fast to the head\n            fast = head;\n            while(slow != fast) {\n                slow = slow->next;\n                fast = fast->next;\n            }\n            return slow;\n        }\n    }\n    return NULL;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1034,
    "slug": "day-06-linkedlist-detect-cycle-list-cpp",
    "title": "Detect Cycle List",
    "dayLabel": "Day 06 • LinkedList",
    "difficulty": "Easy",
    "acceptance": 50.8,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 11438,
    "sourceUrl": "https://leetcode.com/problems/linked-list-cycle/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/linked-list-cycle/\n*/\n\n/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode(int x) : val(x), next(NULL) {}\n * };\n */\n\nbool hasCycle(ListNode *head) {\n    ListNode *slow = head;\n    ListNode *fast = head;\n\n    while(fast && fast->next) {\n        slow = slow->next; // 1 step\n        fast = fast->next->next; // 2 steps\n\n        if(slow == fast)\n            return true;\n    }\n    return false;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1035,
    "slug": "day-06-linkedlist-flattening-list-cpp",
    "title": "Flattening List",
    "dayLabel": "Day 06 • LinkedList",
    "difficulty": "Medium",
    "acceptance": 44.2,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 15692,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/flattening-a-linked-list/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/flattening-a-linked-list/1\n*/\n\n// helper function to merge 2 sorted lists\nNode *mergeLists(Node *l1, Node *l2) {\n    // base cases\n    if(!l1)\n        return l2;\n    if(!l2)\n        return l1;\n    // recursive calls\n    if(l1->data <= l2->data) {\n        l1->bottom = mergeLists(l1->bottom, l2);\n        return l1;\n    }\n    else {\n        l2->bottom = mergeLists(l1, l2->bottom);\n        return l2;\n    }\n}\n\nNode *flatten(Node *root) {\n    // base case\n    if(!root || !root->next)\n        return root;\n    // recursive call\n    return mergeLists(root, flatten(root->next));\n}",
    "isSheetProblem": true
  },
  {
    "id": 1036,
    "slug": "day-06-linkedlist-intersection-y-cpp",
    "title": "Intersection Y",
    "dayLabel": "Day 06 • LinkedList",
    "difficulty": "Easy",
    "acceptance": 35.2,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 15602,
    "sourceUrl": "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/intersection-of-two-linked-lists/\n*/\n\nListNode *getIntersectionNode(ListNode *headA, Listnode *headB) {\n    ListNode *a = headA;\n    ListNode *b = headB;\n\n    while(a != b) {\n        a = (a == NULL) ? headB : a->next;\n        b = (b == NULL) ? headA : b->next;\n    }\n    return a;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1037,
    "slug": "day-06-linkedlist-palindrome-list-cpp",
    "title": "Palindrome List",
    "dayLabel": "Day 06 • LinkedList",
    "difficulty": "Easy",
    "acceptance": 46.9,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 1679,
    "sourceUrl": "https://leetcode.com/problems/palindrome-linked-list/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/palindrome-linked-list/\n*/\n\n/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\n\nListNode *reverse(Listnode *reverse) {\n    ListNode *P = NULL;\n    ListNode *C = head;\n    ListNode *N;\n\n    while(C) {\n        N = C->next;\n        C->next = P;\n        P = C;\n        C = N;\n    }\n    return P;\n}\n\nbool isPalindrome(ListNode *head) {\n    ListNode *slow = head;\n    ListNode *fast = head;\n\n    // find middle of the linked list\n    while(fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    // move fast to head\n    fast = head;\n    slow = reverse(slow);\n\n    while(slow) {\n        if(slow->val != fast->val)\n            return false;\n        // move 1 step each\n        slow = slow->next;\n        fast = fast->next;\n    }\n    return true;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1038,
    "slug": "day-06-linkedlist-reverse-groups-k-cpp",
    "title": "Reverse Groups K",
    "dayLabel": "Day 06 • LinkedList",
    "difficulty": "Hard",
    "acceptance": 70.8,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 5158,
    "sourceUrl": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/reverse-nodes-in-k-group/\n*/\n\n/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\n    // temp head and tail\n    ListNode *th = NULL, *tt = NULL;\npublic:\n    // helper function to calculate the size of the linked list\n    int length(ListNode *head) {\n        int size = 0;\n        while(head) {\n            size++;\n            head = head->next;\n        }\n        return size;\n    }\n    \n    // helper function to add node at the starting of the list\n    void addFirst(ListNode *node) {\n        if(th == NULL)\n            th = tt = node;\n        else {\n            node->next = th;\n            th = node;\n        }\n    }\n    \n    ListNode* reverseKGroup(ListNode* head, int k) {\n        // edge cases\n        if(!head || !head->next || k == 1)\n            return head;\n        // find the length of the list\n        int size = length(head);\n        ListNode *curr = head;\n        \n        // original head and tails for the final merged linked list\n        ListNode *oh = NULL, *ot = NULL;\n        \n        while(size >= k) {\n            int temp = k;\n            // reverse the links of K nodes\n            while(temp--) {\n                // take the left most node\n                ListNode *N = curr->next;\n                // break the link\n                curr->next = NULL;\n                addFirst(curr);\n                // update values for next iteration\n                curr = N;\n            }\n            // first set of k reversed nodes\n            if(!oh) {\n                oh = th;\n                ot = tt;\n            }\n            else {\n                ot->next = th;\n                ot = tt;\n            }\n            \n            // reset th and tt\n            th = tt = NULL;\n            // decrease size\n            size -= k;\n        }\n        // attach the remaining part: residual group of size < k \n        if(size)\n            ot->next = curr;\n        return oh;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1039,
    "slug": "day-06-linkedlist-rotate-list-cpp",
    "title": "Rotate List",
    "dayLabel": "Day 06 • LinkedList",
    "difficulty": "Medium",
    "acceptance": 46.1,
    "tags": [
      "Striver SDE",
      "Linked List"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 9951,
    "sourceUrl": "https://leetcode.com/problems/rotate-list/description/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/rotate-list/description/\n*/\n\n/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\n\nListNode *rotateRight(ListNode *head, int k) {\n    // edge cases\n    if(!head || !head->next || k == 0)\n        return head;\n\n    ListNode *curr = head;\n    int len = 1;\n    while(curr->next) {\n        len++;\n        curr = curr->next;\n    }\n    // curr is on the last node: connect it with the head to form a loop\n    curr->next = head;\n    k %= len;\n    k = len - k;\n\n    while(k--) \n        curr = curr->next;\n    \n    // update the head node\n    head = curr->next;\n    // break the link\n    curr->next = NULL;\n\n    return head;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1040,
    "slug": "day-07-two-pointers-three-sum-cpp",
    "title": "Three Sum",
    "dayLabel": "Day 07 • Two Pointers",
    "difficulty": "Medium",
    "acceptance": 64.4,
    "tags": [
      "Striver SDE",
      "Two Pointers",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 6534,
    "sourceUrl": "https://leetcode.com/problems/3sum/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/3sum/\n*/\n\nclass Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        // base case: min 3 elements should be there\n        if(nums.size() < 3)\n            return {};\n        \n        vector<vector<int>> result;\n        sort(nums.begin(), nums.end());\n        \n        for(int i = 0; i < nums.size() - 2; i++) {\n            // edge case\n            if(i > 0 and nums[i] == nums[i - 1])\n                continue;\n            int left = i + 1, right = nums.size() - 1;\n            while(left < right) {\n                int sum = nums[i] + nums[left] + nums[right];\n                // now there are 3 cases\n                if(sum == 0) {\n                    result.push_back({nums[i], nums[left], nums[right]});\n                    left++;\n                    \n                    // avoid duplicates\n                    while(left < right and nums[left] == nums[left - 1])\n                        left++;\n                    // this is a major blunder\n                    /*while(left < right and nums[right] == nums[right + 1])\n                        right--;\n                    */\n                }\n                else if(sum < 0)\n                    left++;\n                else \n                    right--;\n            } \n        }\n        return result;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1041,
    "slug": "day-07-two-pointers-clone-list-cpp",
    "title": "Clone List",
    "dayLabel": "Day 07 • Two Pointers",
    "difficulty": "Medium",
    "acceptance": 57,
    "tags": [
      "Striver SDE",
      "Two Pointers",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 6100,
    "sourceUrl": "https://leetcode.com/problems/copy-list-with-random-pointer/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/copy-list-with-random-pointer/\n*/\n\n/*\n// Definition for a Node.\nclass Node {\npublic:\n    int val;\n    Node* next;\n    Node* random;\n    \n    Node(int _val) {\n        val = _val;\n        next = NULL;\n        random = NULL;\n    }\n};\n*/\n\nclass Solution {\npublic:\n    // video solution link: https://youtu.be/_v8O9TZwKSU\n    Node* copyRandomList(Node* head) {\n        // create new nodes by inserting them in between the original nodes\n        if(!head)\n            return NULL;\n        Node *curr = head;\n        Node *temp;\n        \n        while(curr) {\n            // store the next pointer\n            temp = curr->next;\n            // add new node\n            curr->next = new Node(curr->val);\n            // make new node point to next node\n            curr->next->next = temp;\n            curr = temp;\n        }\n        // copy the random pointers to the new nodes\n        // for a node curr, curr->next is the newly created copy node\n        curr = head;\n        while(curr) {\n            // random pointer could be NULL too.\n            curr->next->random = curr->random ? curr->random->next : NULL;\n            // move to the next original node\n            curr = curr->next->next;\n        }\n        // separate the two lists and restore the links of the original linked list\n        Node *original = head;\n        Node *copy = head->next;\n        Node *result_ptr = copy;\n        \n        while(original && copy) {\n            // make original point to next original node\n            original->next = copy->next;\n            // make copy point to next copy node\n            copy->next = copy->next ? copy->next->next : NULL;\n            // move to the next nodes\n            original = original->next;\n            copy = copy->next;\n        }\n        return result_ptr;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1042,
    "slug": "day-07-two-pointers-max-consecutive-ones-cpp",
    "title": "Max Consecutive Ones",
    "dayLabel": "Day 07 • Two Pointers",
    "difficulty": "Easy",
    "acceptance": 51.1,
    "tags": [
      "Striver SDE",
      "Two Pointers",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 17561,
    "sourceUrl": "https://leetcode.com/problems/max-consecutive-ones/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/max-consecutive-ones/\n*/\n\nint findMaxConsecutiveOnes(vector<int> &nums) {\n    int max_count = 0, count = 0;\n\n    for(const int &x : nums) {\n        if(x == 1)\n            count++;\n        else    \n            count = 0;\n\n        max_count = max(max_count, count); \n    }\n    return max_count;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1043,
    "slug": "day-07-two-pointers-remove-duplicates-sorted-cpp",
    "title": "Remove Duplicates Sorted",
    "dayLabel": "Day 07 • Two Pointers",
    "difficulty": "Easy",
    "acceptance": 36.7,
    "tags": [
      "Striver SDE",
      "Two Pointers",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 3017,
    "sourceUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/remove-duplicates-from-sorted-array/\n*/\n\n// return length of the array: in-place array of unique elements\nint removeDuplicates(vector<int> &nums) {\n    int n = nums.size();\n\n    if(n <= 1)\n        return n;\n    \n    int i = 0; // pointer to track unique elements\n    for(int j = 1; j < n; j++) {\n        if(nums[j] != nums[i])\n           nums[++i] = nums[j]; \n    } \n    return i + 1;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1044,
    "slug": "day-07-two-pointers-trapping-rainwater-cpp",
    "title": "Trapping Rainwater",
    "dayLabel": "Day 07 • Two Pointers",
    "difficulty": "Hard",
    "acceptance": 42.5,
    "tags": [
      "Striver SDE",
      "Two Pointers",
      "Array"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 6675,
    "sourceUrl": "https://leetcode.com/problems/trapping-rain-water/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/trapping-rain-water/\n*/\n\n    \nint trappingWater(int arr[], int n){\n    // calculate the water stored on/ above each block\n    // using 2 pointer approach\n    int left = 0, right = n - 1;\n    int max_left = 0, max_right = 0;\n    int total = 0;\n    \n    while(left <= right) {\n        // left one is the min height\n        if(arr[left] < arr[right]) {\n            // maintain max height from left\n            if(arr[left] > max_left)\n                max_left = arr[left]; // no water can be stored on this block\n            else\n                total += (max_left - arr[left]); // max capacity - cur height\n            \n            left++;\n        }\n        // right one is the min height\n        else {\n            // maintain max height from right\n            if(arr[right] > max_right)\n                max_right = arr[right]; // no water can be stored on this block\n            else\n                total += (max_right - arr[right]); // max capacity - cur height\n\n            right--;\n        }\n    }\n    return total;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1045,
    "slug": "day-08-greedy-n-meeting-one-room-cpp",
    "title": "N Meeting One Room",
    "dayLabel": "Day 08 • Greedy",
    "difficulty": "Medium",
    "acceptance": 68.5,
    "tags": [
      "Striver SDE",
      "Greedy"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 18455,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1\n*/\n\n// helper function to sort array in ascending order of finishing time\n    static bool compare(pair<int, int> &a, pair<int, int> &b) {\n        return a.second < b.second;\n    }\n    \n    //Function to find the maximum number of meetings that can\n    //be performed in a meeting room.\n    int maxMeetings(int start[], int end[], int n) {\n        // create a pair of starting, finishing time\n        vector<pair<int, int>> arr(n);\n        for(int i = 0; i < n; i++)\n            arr[i] = make_pair(start[i], end[i]);\n        \n        // sort it in ascending order of finishing time: we want to complete activities which end at the earliest\n        sort(arr.begin(), arr.end(), compare);\n        \n        int count = 1; // pick the first activity\n        int ft = arr[0].second; // finishing time of first activity\n        \n        for(int i = 1; i < n; i++) {\n            // take current activity if its starting time > finishing time of earlier chosen activity\n            if(arr[i].first > ft) {\n                count++;\n                ft = arr[i].second;\n            }\n        }\n        return count;\n    }",
    "isSheetProblem": true
  },
  {
    "id": 1046,
    "slug": "day-08-greedy-activity-selection-cpp",
    "title": "Activity Selection",
    "dayLabel": "Day 08 • Greedy",
    "difficulty": "Medium",
    "acceptance": 48.2,
    "tags": [
      "Striver SDE",
      "Greedy"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 7452,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/activity-selection-1587115620/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/activity-selection-1587115620/1\n*/\n\n  // helper function to sort the array in ascending order of ending day\n    static bool compare(pair<int, int> &a, pair<int, int> &b) {\n        return a.second < b.second;\n    }\n    \n    //Function to find the maximum number of activities that can\n    //be performed by a single person.\n    int activitySelection(vector<int> start, vector<int> end, int n) {\n        // create a pair of starting, ending day\n        vector<pair<int,int>> arr(n);\n        for(int i = 0; i < n; i++)\n            arr[i] = make_pair(start[i], end[i]);\n        \n        // sort it in ascending order of ending day: we want to complete activity which end at the earliest\n        sort(arr.begin(), arr.end(), compare);\n        \n        int count = 1; // pick the first activity\n        int ft = arr[0].second; // finishing time of first activity\n        \n        for(int i = 1; i < n; i++) {\n            // take current activity if its starting time > finishing time of earlier chosen activity\n            if(arr[i].first > ft) {\n                ft = arr[i].second;\n                count++;\n            }\n        }\n        return count;\n    }",
    "isSheetProblem": true
  },
  {
    "id": 1047,
    "slug": "day-08-greedy-coin-change-cpp",
    "title": "Coin Change",
    "dayLabel": "Day 08 • Greedy",
    "difficulty": "Medium",
    "acceptance": 50.4,
    "tags": [
      "Striver SDE",
      "Greedy"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 7474,
    "sourceUrl": "https://leetcode.com/problems/coin-change/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/coin-change/\n*/\n\n// DP Solution\nint coinChange(vector<int> &coins, int amount) {\n    vector<int> dp(amount + 1, amount + 1);\n    int n = coins.size();\n    // dp[i] stores the min coins required to make amount \"i\"\n    // base case\n    dp[0] = 0;\n    // sort the coins vector\n    sort(coins.begin(), coins.end());\n    // traverse the dp array\n    for(int i = 1; i <= amount; i++) {\n        // go through the coins with value <= i\n        for(const int &c : coins) {\n            if(c <= i) {\n                int result = dp[i - c];\n                if(result != INT_MAX)\n                   dp[i] = min(dp[i], result + 1);  \n            }\n            else  // we are able to break since we sorted the coins vector\n                break;\n        }\n    }\n    return dp[amount] == INT_MAX ? -1 : dp[amount];\n}",
    "isSheetProblem": true
  },
  {
    "id": 1048,
    "slug": "day-08-greedy-fractional-knapsack-cpp",
    "title": "Fractional Knapsack",
    "dayLabel": "Day 08 • Greedy",
    "difficulty": "Medium",
    "acceptance": 66,
    "tags": [
      "Striver SDE",
      "Greedy"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 2590,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1\n*/\n\nstruct Item {\n    int value;\n    int weight;\n};\n\nclass Solution\n{\n    public:\n    // custom compare function based on higher ratio of value/weight.\n    static bool compare(Item &a, Item &b) {\n        return ((double)a.value / a.weight) > ((double)b.value / b.weight);\n    }\n    \n    //Function to get the maximum total value in the knapsack.\n    double fractionalKnapsack(int W, Item arr[], int n) {\n        // Your code here\n        sort(arr, arr + n, compare);\n        \n        int cur_w = 0;\n        double max_val = 0;\n        \n        for(int i = 0; i < n; i++) {\n            // current weight could be accomodated fully\n            if(cur_w + arr[i].weight <= W) {\n                cur_w += arr[i].weight;\n                max_val += arr[i].value;\n            }\n            else {\n                // add fraction of the weight value\n                int remaining_w = W - cur_w;\n                max_val += arr[i].value * ((double)remaining_w / arr[i].weight);\n                break;\n            }\n        }\n        return max_val;\n    }\n        \n};",
    "isSheetProblem": true
  },
  {
    "id": 1049,
    "slug": "day-08-greedy-job-sequencing-cpp",
    "title": "Job Sequencing",
    "dayLabel": "Day 08 • Greedy",
    "difficulty": "Medium",
    "acceptance": 63.4,
    "tags": [
      "Striver SDE",
      "Greedy"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 11564,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1#\n*/\n\n    // helper function to sort the array in descending order of profit\n    static bool compare(Job &a, Job &b) {\n        return a.profit > b.profit;\n    }\n    \n    \n    //Function to find the maximum profit and the number of jobs done.\n    vector<int> JobScheduling(Job arr[], int n) { \n        // your code here\n        // sort in descending order of profit\n        sort(arr, arr + n, compare);\n        int result[n]; // store the index of the job\n        int slot[n] = {0}; // deadline based free slots\n        // for a job with deadline 3, it can only be stored at index 0,1,2 ie. upto deadline - 1\n        \n        for(int i = 0; i < n; i++) {\n            // find a free slot to accomodate this job\n            for(int j = min(n, arr[i].dead) - 1; j >= 0; j--) {\n                // free slot is found\n                if(slot[j] == 0) {\n                    result[j] = i; // store the job index in the sorted array\n                    slot[j] = 1; // indicates slot is occupied\n                    break;\n                }\n            }\n        }\n        int jobs = 0, profit = 0;\n        for(int i = 0; i < n; i++) {\n            if(slot[i] == 1) {\n                // the job is taken into account ie. finished before deadline\n                jobs++; // increment number of jobs\n                profit += arr[result[i]].profit;\n            }\n        }\n        return {jobs, profit};\n    } \n};",
    "isSheetProblem": true
  },
  {
    "id": 1050,
    "slug": "day-08-greedy-min-platforms-railway-cpp",
    "title": "Min Platforms Railway",
    "dayLabel": "Day 08 • Greedy",
    "difficulty": "Medium",
    "acceptance": 54.5,
    "tags": [
      "Striver SDE",
      "Greedy"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 10395,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/minimum-platforms-1587115620/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/minimum-platforms-1587115620/1#\n*/\n\n//Function to find the minimum number of platforms required at the\n//railway station such that no train waits.\nint findPlatform(int arr[], int dep[], int n) {\n    // Your code here\n    // sort both the arrival and departure times in ascending order\n    sort(arr, arr + n);\n    sort(dep, dep + n);\n    \n    int count = 1; // platform needed for the arrival of the first train \n    int max_count = 1;\n    // use Two pointer approach\n    int i = 1, j = 0;\n    \n    while(i < n && j < n) {\n        // current train arrives before prev train's departure\n        if(arr[i] <= dep[j]) {\n            count++;\n            i++;\n        }\n        // one platform gets free as current train arrives after the departure of prev train\n        else {\n            count--;\n            j++;\n        }\n        // update max platforms needed at a particular moment of time\n        if(count > max_count)\n            max_count = count;\n    }\n    return max_count;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1051,
    "slug": "day-09-recursion-combination-sum-cpp",
    "title": "Combination Sum",
    "dayLabel": "Day 09 • Recursion",
    "difficulty": "Medium",
    "acceptance": 53.8,
    "tags": [
      "Striver SDE",
      "Recursion"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 17228,
    "sourceUrl": "https://leetcode.com/problems/combination-sum/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/combination-sum/\n*/\n\nclass Solution {\npublic:\n    // helper function to find valid combinations\n    void find_combinations(vector<int> &candidates, int target, int idx, vector<int> &path, vector<vector<int>> &results) {\n        // base case\n        if(idx == candidates.size()) {\n            // the current path is a valid subset\n            if(target == 0)\n                results.push_back(path);\n            return;\n        }\n        // we have 2 options:-\n        // option-1: pick element with repetition\n        if(candidates[idx] <= target) {\n            // add the element in the path\n            path.push_back(candidates[idx]);\n            // recursive call with the same index: allows repetition of the current element\n            find_combinations(candidates, target - candidates[idx], idx, path, results);\n            // unpick the element for the next iteration: backtracking\n            path.pop_back();\n        }\n        // option-2: dont pick the current element\n        find_combinations(candidates, target, idx + 1, path, results);\n    }\n    \n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        vector<vector<int>> results;\n        vector<int> path;\n        \n        find_combinations(candidates, target, 0, path, results);\n        return results;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1052,
    "slug": "day-09-recursion-combination-sum-without-rep-cpp",
    "title": "Combination Sum without Rep",
    "dayLabel": "Day 09 • Recursion",
    "difficulty": "Medium",
    "acceptance": 38.9,
    "tags": [
      "Striver SDE",
      "Recursion"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 8439,
    "sourceUrl": "https://leetcode.com/problems/combination-sum-ii/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/combination-sum-ii/\n*/\n\nclass Solution {\n    int prev_candidate;\npublic:\n    Solution() {\n        // to avoid duplicates\n        prev_candidate = 60;\n    }\n    // helper function to find valid combinations\n    void find_combinations(vector<int> &candidates, int target, int idx, vector<int> &path, vector<vector<int>> &results) {\n        // base case\n        if(idx == candidates.size()) {\n            // the current path is a valid subset\n            if(target == 0)\n                results.push_back(path);\n            return;\n        }    \n        // we have 2 options:-\n        // option-1: pick element without repetition\n        if(candidates[idx] <= target && prev_candidate != candidates[idx]) {\n            // add the element in the path\n            path.push_back(candidates[idx]);\n            // recursive call with the next index: doesn't allow repetition of the current element\n            find_combinations(candidates, target - candidates[idx], idx + 1, path, results);\n            // update prev candidate\n            prev_candidate = candidates[idx];\n            // unpick the element for the next iteration: backtracking\n            path.pop_back();\n        }\n        // option-2: dont pick the current element\n        find_combinations(candidates, target, idx + 1, path, results);\n    }\n    \n    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {\n        vector<vector<int>> results;\n        vector<int> path;\n        \n        sort(candidates.begin(), candidates.end());\n        \n        find_combinations(candidates, target, 0, path, results);\n        return results;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1053,
    "slug": "day-09-recursion-generate-subsequences-bitmasking-cpp",
    "title": "Generate Subsequences BitMasking",
    "dayLabel": "Day 09 • Recursion",
    "difficulty": "Medium",
    "acceptance": 67.7,
    "tags": [
      "Striver SDE",
      "Recursion"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 18087,
    "sourceUrl": "https://github.com/vineethm1627/SDE_Sheet_Striver/blob/main/Day-09_Recursion/generate_Subsequences_bitMasking.cpp",
    "cppSolution": "/*\n    for an array of size = n\n    Total number of subarrays/substrings = n(n+1)/2\n    Total number of subsequences = 2^n - 1 \n    Note: \n        Every subarray is a subsequence.\n        Subsequences is a generalization of subarrays.\n*/\n// given an array generate all the subsequences.\n\n#include <iostream>\n#include <cmath>\nusing namespace std;\n\nvoid allSubseq(int *arr, int n) {\n    int size = pow(2, n);\n    for(int i = 1; i < size; i++) {\n        int temp = i;\n        int j = 0;\n\n        while(temp) {\n            if(temp & 1)\n                cout << arr[j] << \" \";\n            j++;\n            temp >>= 1;\n        }\n        cout << endl;\n    }\n}\n\nint main() {\n    int arr[] = {1, 2, 3, 4};\n    int n = sizeof(arr) / sizeof(arr[0]);\n\n    cout << \"All non-empty subsequences: \" << endl;\n    allSubseq(arr, n);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1054,
    "slug": "day-09-recursion-kth-permutation-cpp",
    "title": "Kth Permutation",
    "dayLabel": "Day 09 • Recursion",
    "difficulty": "Hard",
    "acceptance": 39.7,
    "tags": [
      "Striver SDE",
      "Recursion"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 13127,
    "sourceUrl": "https://leetcode.com/problems/permutation-sequence/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/permutation-sequence/\n*/\n\nclass Solution {\npublic:\n    string getPermutation(int n, int k) {\n        vector<int> numbers;\n        int fact = 1;\n        // compute (n-1)! --> permutations when the first number is fixed\n        for(int i = 1; i < n; i++) {\n            fact *= i;\n            numbers.push_back(i);\n        }\n        numbers.push_back(n);\n        string result = \"\";\n        k--; // to convert into 0 based indexing\n        while(true) {\n            result = result + to_string(numbers[k/ fact]);\n            // remove this number\n            numbers.erase(numbers.begin() + k / fact);\n            // if all the numbers are used\n            if(numbers.empty())\n                break;\n            \n            // update k and fact\n            k = k % fact;\n            fact = fact / numbers.size();\n        }\n        return result;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1055,
    "slug": "day-09-recursion-palindrome-partitioning-cpp",
    "title": "Palindrome Partitioning",
    "dayLabel": "Day 09 • Recursion",
    "difficulty": "Medium",
    "acceptance": 56.9,
    "tags": [
      "Striver SDE",
      "Recursion"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 5739,
    "sourceUrl": "https://leetcode.com/problems/palindrome-partitioning/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/palindrome-partitioning/\n*/\n\nclass Solution {\npublic:\n    // helper function to check for palindrome\n    bool isPalindrome(string &s, int start, int end) {\n        while(start <= end) {\n            if(s[start++] != s[end--])\n                return false;\n        }\n        return true;\n    }\n    \n    // helper function to find palindromic partitions\n    void partition_helper(string &s, int idx, vector<string> &path, vector<vector<string>> &results) {\n        // base case: all the partitions are done, last '|' after the last char of string\n        if(idx == s.size()) {\n            results.push_back(path);\n            return;\n        }\n        // recursive calls\n        for(int i = idx; s[i]; i++) {\n            // make partitions if possible and make recursive call on the rem string\n            if(isPalindrome(s, idx, i)) {\n                // add left palindromic part of the partition\n                path.push_back(s.substr(idx, i - idx + 1));\n                // recursive call: on the right part of the partition made right now\n                partition_helper(s, i + 1, path, results);\n                // remove the added substr for next iteration: backtracking\n                path.pop_back();   \n            }\n        }\n    }\n    \n    vector<vector<string>> partition(string s) {\n        vector<vector<string>> results;\n        vector<string> path;\n        \n        partition_helper(s, 0, path, results);\n        return results;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1056,
    "slug": "day-09-recursion-subset-sum-duplicates-cpp",
    "title": "Subset Sum Duplicates",
    "dayLabel": "Day 09 • Recursion",
    "difficulty": "Medium",
    "acceptance": 47.4,
    "tags": [
      "Striver SDE",
      "Recursion"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 18964,
    "sourceUrl": "https://leetcode.com/problems/subsets-ii/",
    "cppSolution": "/*\n    Problem Solving: https://leetcode.com/problems/subsets-ii/\n*/\n\n// find subsets with ds size = 1 then 2 .... n\nvoid find_subsets(vector<int> &nums, int idx, int n, vector<int> &ds, vector<vector<int>> &results) {\n    results.push_back(ds);\n    for(int i = idx; i < n; i++) {\n        // avoid duplicates\n        if(i > idx && nums[i] == nums[i - 1])\n            continue;\n        ds.push_back(nums[i]);\n        // recursive call\n        find_subsets(nums, i + 1, n, ds, results);\n        // backtracking: remove the added element\n        ds.pop_back();\n    }\n}\n\nvector<vector<int>> subsetsWithDup(vector<int>& nums) {\n    vector<vector<int>> results;\n    vector<int> ds;\n    int n = nums.size();\n    sort(nums.begin(), nums.end());\n    find_subsets(nums, 0, n, ds, results);\n    \n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1057,
    "slug": "day-09-recursion-subset-sums-cpp",
    "title": "Subset Sums",
    "dayLabel": "Day 09 • Recursion",
    "difficulty": "Medium",
    "acceptance": 42.8,
    "tags": [
      "Striver SDE",
      "Recursion"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 12798,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/subset-sums2234/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/subset-sums2234/1\n*/\n\nvoid subsets_helper(vector<int> &arr, int idx, int sum, int n, vector<int> &results) {\n    // base case\n    if(idx == n) {\n        results.push_back(sum);\n        return;\n    }\n    // recursive calls: there are 2 options\n    // pick the current element\n    subsets_helper(arr, idx + 1, sum + arr[idx], n, results);\n    // do-not pick the current element\n    subsets_helper(arr, idx + 1, sum, n, results);\n    \n}\n\nvector<int> subsetSums(vector<int> arr, int n) {\n    // Write Your Code here\n    vector<int> results;\n    subsets_helper(arr, 0, 0, n, results);\n    // sort the vector \n    sort(results.begin(), results.end());\n    \n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1058,
    "slug": "day-10-backtracking-m-coloring-cpp",
    "title": "M Coloring",
    "dayLabel": "Day 10 • Backtracking",
    "difficulty": "Hard",
    "acceptance": 70,
    "tags": [
      "Striver SDE",
      "Backtracking"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 7310,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1#\n*/\n\n#include <bits/stdc++.h>\nusing namespace std;\n\nbool isPossible(int node, int color[], bool graph[101][101], int V, int col) {\n    // check the colors of the adjacent node\n    for(int k = 0; k < V; k++) {\n        // k should not be the node itself\n        // there should exist an edg betweent the node and its adjacent node\n        // the adjacent node is marked with the same color: condition violated\n        if(k != node && graph[k][node] == 1 && color[k] == col)\n            return false;\n    }\n    return true;\n}\n\nbool solve(int node, int color[], int m, int V, bool graph[101][101]) {\n    // base case\n    if(node == V)\n        return true;\n    \n    // try every color from 1 to m\n    for(int i = 1; i <= m; i++) {\n        // check if it is possible to color \"node\" with color \"i\"\n        if(isPossible(node, color, graph, V, i)) {\n            // mark the color of the node\n            color[node] = i;\n            // recursive call: if it is possible no need to unmark the color\n            if(solve(node + 1, color, m, V, graph))\n                return true;\n            else\n                // unmark the node for further iterations: backtracking\n                color[node] = 0;\n        }\n    }\n    return false;\n}\n\n//Function to determine if graph can be coloured with at most M colours such\n//that no two adjacent vertices of graph are coloured with same colour.\nbool graphColoring(bool graph[101][101], int m, int V) {\n    // your code here\n    int color[V] = {0};\n    \n    if(solve(0, color, m, V, graph))\n        return true;\n    return false;\n}\n\nint main() {\n    int t;\n    cin >> t;\n    while (t--) {\n        int n, m, e;\n        cin >> n >> m >> e;\n        int i;\n        bool graph[101][101];\n        for (i = 0; i < n; i++) {\n            memset(graph[i], 0, sizeof(graph[i]));\n        }\n        for (i = 0; i < e; i++) {\n            int a, b;\n            cin >> a >> b;\n            graph[a - 1][b - 1] = 1;\n            graph[b - 1][a - 1] = 1;\n        }\n        cout << graphColoring(graph, m, n) << endl;\n    }\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1059,
    "slug": "day-10-backtracking-n-queens-cpp",
    "title": "N Queens",
    "dayLabel": "Day 10 • Backtracking",
    "difficulty": "Hard",
    "acceptance": 37.3,
    "tags": [
      "Striver SDE",
      "Backtracking"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 1943,
    "sourceUrl": "https://leetcode.com/problems/n-queens/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/n-queens/\n*/\n\n// helper function to check if the queen is safe to be placed\nbool isQueenSafe(vector<string> &chess, int row, int col) {\n    // check vertically upwards\n    for(int i = row - 1, j = col; i >= 0; i--) {\n        // a queen is already there to attack\n        if(chess[i][j] == 'Q')\n            return false;\n    }\n    // check left upward diagonal\n    for(int i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {\n        // a queen is already there to attack\n        if(chess[i][j] == 'Q')\n            return false;\n    }\n    // check right upward diagonal\n    for(int i = row - 1, j = col + 1; i >= 0 && j < chess[0].size(); i--, j++) {\n        // a queen is already there to attack\n        if(chess[i][j] == 'Q')\n            return false;\n    }\n    // it is safe to place the queen at chess[row][col]\n    return true;\n}\n\n// helper function to place 1 Queen in one row\nvoid printNQueens(vector<string> &chess, vector<vector<string>> &results, int row, int n) {\n    // base case: all rows are processed ie. all the queens are placed\n    if(row == n) {\n        results.push_back(chess);\n        return;\n    }\n\n    // go through all the options of placing queen in a column of a row\n    for(int col = 0; col < n; col++) {\n        // place the queen if it is a safe position\n        if(isQueenSafe(chess, row, col)) {\n            // place the queen\n            chess[row][col] = 'Q';\n            // recursive call: place queen in the next row\n            printNQueens(chess, results, row + 1, n);\n            // restore original config: remove the Queen for further iterations: backtracking\n            chess[row][col] = '.';\n        }\n    }\n}\n\nvector<vector<string>> solveNQueens(int n) {\n    vector<vector<string>> results;\n    // chess board of nxn with all values: '.'\n    vector<string> chess(n, string(n, '.'));\n    // start placing queen in 0th ie. first row\n    printNQueens(chess, results, 0, n);\n\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1060,
    "slug": "day-10-backtracking-print-permutations-cpp",
    "title": "Print Permutations",
    "dayLabel": "Day 10 • Backtracking",
    "difficulty": "Medium",
    "acceptance": 45.8,
    "tags": [
      "Striver SDE",
      "Backtracking"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 12468,
    "sourceUrl": "https://leetcode.com/problems/permutations/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/permutations/\n*/\n\n// backtracking helper function\nvoid permute_helper(vector<vector<int>> &results, vector<int> &nums, int idx) {\n    // base case\n    if(idx == (int)nums.size() - 1) {\n        results.push_back(nums);\n        return;\n    }\n    // recursive calls: fix the first position by all swaps\n    for(int i = idx; i < (int)nums.size(); i++) {\n        // fix the ith element at the start and permute over the remaining part\n        swap(nums[i], nums[idx]);\n        permute_helper(results, nums, idx + 1);\n        // unswap for the next iteration: backtracking\n        swap(nums[i], nums[idx]);\n    }\n}\n\nvector<vector<int>> permute(vector<int> &nums) {\n    vector<vector<int>> results;\n    permute_helper(results, nums, 0);\n\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1061,
    "slug": "day-10-backtracking-rat-maze-cpp",
    "title": "Rat Maze",
    "dayLabel": "Day 10 • Backtracking",
    "difficulty": "Medium",
    "acceptance": 66,
    "tags": [
      "Striver SDE",
      "Backtracking"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 15190,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/rat-in-a-maze-problem/1\n*/  \n\nclass Solution{\n    // lexographical order: DLRU\n    int row_dirs[4] = {1, 0, 0, -1};\n    int col_dirs[4] = {0, -1, 1, 0};\n    string dir = \"DLRU\";\n    \n    public:\n    \n    void dfs_helper(int sr, int sc, vector<vector<int>> &matrix, int n, string moves,\n    vector<string> &results) {\n        // base case: destination is reached\n        if(sr == n - 1 && sc == n - 1) {\n            results.push_back(moves);\n            return;\n        }\n        // base case: boundary conditions + cell not reachable + cell already visited\n        if(sr < 0 || sc < 0 || sr >= n || sc >= n || matrix[sr][sc] == 0)\n            return;\n        \n        // mark cur cell to be visited\n        matrix[sr][sc] = 0;\n        \n        for(int idx = 0; idx < 4; idx++) {\n            // recursive call: 4 directions\n            dfs_helper(sr + row_dirs[idx], sc + col_dirs[idx], matrix, n, moves + dir[idx], results);\n        }\n        // unmark cell for further iterations: backtracking\n        matrix[sr][sc] = 1;\n    }\n    \n    vector<string> findPath(vector<vector<int>> &matrix, int n) {\n        // Your code goes here\n        vector<string> results;\n        \n        if(matrix[0][0] == 1 && matrix[n - 1][n - 1] == 1)\n            dfs_helper(0, 0, matrix, n, \"\", results);\n        \n        return results;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1062,
    "slug": "day-10-backtracking-sudoku-solver-cpp",
    "title": "Sudoku Solver",
    "dayLabel": "Day 10 • Backtracking",
    "difficulty": "Hard",
    "acceptance": 65.6,
    "tags": [
      "Striver SDE",
      "Backtracking"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 16266,
    "sourceUrl": "https://leetcode.com/problems/sudoku-solver/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/sudoku-solver/\n*/\n\nclass Solution {\npublic:\n    void solveSudoku(vector<vector<char>>& board) {\n        solve(board);\n    }\n    \n    // helper function to check is char ch can be placed at (r, c)\n    bool isValid(vector<vector<char>> &board, int r, int c, char ch) {\n        for(int i = 0; i < 9; i++) {\n            // check-1: already present in column c\n            if(board[i][c] == ch)\n                return false;\n            // check-2: already present in row r\n            if(board[r][i] == ch)\n                return false;\n            // check-3: 3x3 submatrix\n            if(board[3 * (r / 3) + i / 3][3 * (c / 3) + i % 3] == ch)\n                return false;\n        }\n        return true;\n    }\n    \n    bool solve(vector<vector<char>> &board) {\n        for(int i = 0; i < 9; i++) {\n            for(int j = 0; j < 9; j++) {\n                // find the empty position\n                if(board[i][j] == '.') {\n                    // try putting in the correct value at this position\n                    for(char c = '1'; c <= '9'; c++) {\n                        if(isValid(board, i, j, c)) {\n                            // place the value \n                            board[i][j] = c;\n                            // recursive call\n                            // if valid number is placed no need to backtrack: fix the value at that position and move ahead\n                            if(solve(board) == true)\n                                return true;\n                            else\n                            // unplace the value for further iterations: backtracking\n                                board[i][j] = '.';\n                        }\n                    }\n                    return false;\n                }\n            }\n        }\n        // everything is filled up: sudoku completed\n        return true; // false was never returned\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1063,
    "slug": "day-10-backtracking-word-break-cpp",
    "title": "Word Break",
    "dayLabel": "Day 10 • Backtracking",
    "difficulty": "Hard",
    "acceptance": 53.9,
    "tags": [
      "Striver SDE",
      "Backtracking"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 3909,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/word-break1352/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/word-break1352/1#\n*/\n\n#include <bits/stdc++.h>\nusing namespace std;\n\nint wordBreak(string A, vector<string> &B);\n\nint main(){\n    int t;\n    cin>>t;\n    while(t--){\n        int n;\n        cin>>n;\n        vector<string> dict;\n        for(int i=0;i<n;i++){\n            string S;\n            cin>>S;\n            dict.push_back(S);\n        }\n        string line;\n        cin>>line;\n        cout<<wordBreak(line, dict)<<\"\\n\";\n    }\n}\n// s : given string to search\n// dict : vector of available strings\n\nint solve(string s, vector<string> &dict, unordered_map<string, int> &dp) {\n    // base case\n    if(s.empty())\n        return 1;\n    // value is pre-computed: memoization\n    if(dp[s] != 0)\n        return dp[s];\n    int size = s.size();\n    // recursive calls on all possible substrings of s\n    for(int i = 1; i <= size; i++) {\n        bool found = false;\n        string ss = s.substr(0, i); // substring of size i\n        // now search this substring in the dictionary\n        for(string &d : dict) {\n            if(ss.compare(d) == 0) {\n                found = true;\n                break;\n            }\n        } \n        // recursive call on the remaining substring\n        if(found == 1 && solve(s.substr(i, size - i), dict, dp) == 1)\n            return dp[s] = 1;\n    }\n    return dp[s] = 0;\n}\n\nint wordBreak(string s, vector<string> &dict) {\n    //code here\n    unordered_map<string, int> dp;\n    // dp[string] = 1; if string is present in the dictionary\n    // by default dp[string] = 0;\n    return solve(s, dict, dp) == 1 ? 1 : 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1064,
    "slug": "day-11-binary-search-aggressive-cows-cpp",
    "title": "Aggressive Cows",
    "dayLabel": "Day 11 • Binary Search",
    "difficulty": "Hard",
    "acceptance": 43.1,
    "tags": [
      "Striver SDE",
      "Binary Search"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 13161,
    "sourceUrl": "https://www.spoj.com/problems/AGGRCOW/",
    "cppSolution": "/*\n    Problem Link: https://www.spoj.com/problems/AGGRCOW/\n*/\n#include <iostream>\n#include <algorithm>\nusing namespace std;\n\n// greedy helper function to place cows with min separation = mid\nbool isPossible(int *arr, int n, int c, int min_sep) {\n    // place the cow at the first position\n    int prev_cow = arr[0], count = 1;\n    for(int i = 1; i < n; i++) {\n        if(arr[i] - prev_cow >= min_sep) {\n            count++;\n            prev_cow = arr[i];\n            // all the cows are placed\n            if(count == c)\n                return true;\n        }\n    }\n    return false;\n}\n\n// find the largest min. distance between 2 cows\nint find(int *arr, int n, int c) {\n    int start = 0, end = arr[n - 1] - arr[0];\n    int max_sep = 0;\n\n    while(start <= end) {\n        int mid = start + (end - start) / 2;\n        if(isPossible(arr, n, c, mid)) {\n            max_sep = mid;\n            start = mid + 1;\n        }\n        else    \n            end = mid - 1;\n    }\n    return max_sep;\n}\n\nint main() {\n\n    int T, n, c;\n    cin >> T;\n\n    while(T--) {\n        cin >> n >> c;\n        int arr[n];\n        for(int i = 0; i < n; i++)\n            cin >> arr[i];\n        \n        sort(arr, arr + n);\n        cout << find(arr, n, c) << endl;\n    }\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1065,
    "slug": "day-11-binary-search-allocate-min-pages-cpp",
    "title": "Allocate Min Pages",
    "dayLabel": "Day 11 • Binary Search",
    "difficulty": "Hard",
    "acceptance": 45.7,
    "tags": [
      "Striver SDE",
      "Binary Search"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 16067,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1#\n*/\n#include<bits/stdc++.h>\nusing namespace std;\n\nclass Solution \n{\n    public:\n    // helper function: greedy approach: give max possible load to each student\n    bool isPossible(int *arr, int n, int m, int cur_min) {\n        int students = 1;\n        int pages_read = 0;\n        \n        for(int i = 0; i < n; ) {\n            // assign pages to the current student\n            if(pages_read + arr[i] <= cur_min) {\n                pages_read += arr[i];\n                i++;\n            }\n            else {\n                // assign pages to the new student;\n                students++;\n                pages_read = 0;\n                // condition check\n                if(students > m)\n                    return false;\n            }\n        }\n        return true;\n    }\n\n    int findPages(int arr[], int n, int m) {\n        //code here\n        // edge case: students are more than the number of books\n        if(m > n)\n            return -1;\n        \n        int result = INT_MAX;\n        // count the total number of pages\n        int sum = 0;\n        for(int i = 0; i < n; i++) \n            sum += arr[i];\n        \n        // apply binary search\n        int start = *max_element(arr, arr + n);\n        int end = sum;\n        \n        while(start <= end) {\n            int mid = start + (end - start) / 2;\n            // each student reads atmost mid number of pages [max upper_bound]\n            if(isPossible(arr, n, m, mid)) {\n                result = min(result, mid);\n                end = mid - 1;\n            }\n            else\n                start = mid + 1;\n        }\n        return result;\n    }\n};\n\nint main() {\n    int t;\n    cin>>t;\n    while(t--){\n        int n;\n        cin>>n;\n        int A[n];\n        for(int i=0;i<n;i++){\n            cin>>A[i];\n        }\n        int m;\n        cin>>m;\n        Solution ob;\n        cout << ob.findPages(A, n, m) << endl;\n    }\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1066,
    "slug": "day-11-binary-search-kth-2-sortedarrays-cpp",
    "title": "Kth 2 SortedArrays",
    "dayLabel": "Day 11 • Binary Search",
    "difficulty": "Medium",
    "acceptance": 37,
    "tags": [
      "Striver SDE",
      "Binary Search"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 3740,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/k-th-element-of-two-sorted-array1317/1",
    "cppSolution": "/*\n  Problem Link: https://practice.geeksforgeeks.org/problems/k-th-element-of-two-sorted-array1317/1\n*/\n\n#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution{\n    public:\n    int kthElement(int arr1[], int arr2[], int n1, int n2, int k) {\n        // we will calculate the contribution size of the smaller array\n        if(n1 > n2)\n            return kthElement(arr2, arr1, n2, n1, k);\n        \n        // monotonic search space for binary search\n        /*\n            edge case: you can't always pick 0 elements from arr1 and n2 elements from arr2\n            if k > n2 then u need to pick atleast k - n2 from arr1 since we need to pick k elements overall\n        */\n        int start = max(0, k - n2), end = min(k, n1);\n        \n        while(start <= end) {\n            // contribution size in each array\n            // to compute left half of the final merged array, we need k elements\n            int mid1 = start + (end - start) / 2;\n            int mid2 = k - mid1;\n            \n            // 4 variables to check the validity of partition\n            // max values in the left part of array\n            int max1 = mid1 == 0 ? INT_MIN : arr1[mid1 - 1];\n            int max2 = mid2 == 0 ? INT_MIN : arr2[mid2 - 1];\n            \n            // min values in the right part of array\n            int min1 = mid1 == n1 ? INT_MAX : arr1[mid1];\n            int min2 = mid2 == n2 ? INT_MAX : arr2[mid2];\n            \n            // elements on the left part <= elements on the right part for the partition to be valid\n            // max1 <= min1 is implied as the array is sorted\n            if(max1 <= min2 && max2 <= min1) {\n                return max(max1, max2);\n            }\n            // consider min2 before max1, dont consider max1 for now\n            // decrease the contribution size of smaller array\n            else if(max1 > min2)\n                end = mid1 - 1;\n            else\n                start = mid1 + 1;\n        }\n        return -1;\n    }\n};\n\nint main()\n{\n\tint t;\n\tcin>>t;\n\twhile(t--){\n\t\tint n,m,k;\n\t\tcin>>n>>m>>k;\n\t\tint arr1[n],arr2[m];\n\t\tfor(int i=0;i<n;i++)\n\t\t\tcin>>arr1[i];\n\t\tfor(int i=0;i<m;i++)\n\t\t\tcin>>arr2[i];\n\t\t\n\t\tSolution ob;\n        cout << ob.kthElement(arr1, arr2, n, m, k)<<endl;\n\t}\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1067,
    "slug": "day-11-binary-search-median-2-sortedarrays-cpp",
    "title": "Median 2 SortedArrays",
    "dayLabel": "Day 11 • Binary Search",
    "difficulty": "Hard",
    "acceptance": 53.1,
    "tags": [
      "Striver SDE",
      "Binary Search"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 5341,
    "sourceUrl": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/median-of-two-sorted-arrays/\n*/\n\nclass Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        int n1 = nums1.size();\n        int n2 = nums2.size();\n        // we will calculate the contribution size of the smaller vector\n        if(n1 > n2)\n            return findMedianSortedArrays(nums2, nums1);\n        \n        // monotonic search space for binary search\n        int start = 0, end = n1;\n        \n        while(start <= end) {\n            // contribution size in each array\n            // to compute left half of the final merged array, we need (n1 + n2 + 1) / 2 elements.\n            int mid1 = start + (end - start) / 2; // contrib size of nums1 = mid elements towards the final merged left half\n            int mid2 = (n1 + n2 + 1) / 2 - mid1;\n            \n            // 4 variables to check the validity of the partition\n            // max values in the left part of each vector, handle corner cases            \n            int max1 = (mid1 == 0) ? INT_MIN : nums1[mid1 - 1];\n            int max2 = (mid2 == 0) ? INT_MIN : nums2[mid2 - 1];\n            \n            // min values in the right part of each vector, handle corner cases\n            int min1 = (mid1 == n1) ? INT_MAX : nums1[mid1];\n            int min2 = (mid2 == n2) ? INT_MAX : nums2[mid2];\n            \n            // elements on left part should be <= elements on the right part, for the partition to be valid\n            // max1 <= min1 is impied as the vector is sorted\n            if(max1 <= min2 and max2 <= min1) {\n                // odd number of elements\n                if((n1 + n2) % 2 == 1)\n                    return (double)max(max1, max2);\n                else \n                    return (double)(min(min1, min2) + max(max1, max2)) / 2;\n            }\n            // consider min2 first before max1, dont consider max1 for now\n            // decrease the contribution size of smaller vector\n            else if(max1 > min2)\n                end = mid1 - 1;\n            else\n                start = mid1 + 1;\n        }\n        return -1;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1068,
    "slug": "day-11-binary-search-median-row-sorted-cpp",
    "title": "Median Row Sorted",
    "dayLabel": "Day 11 • Binary Search",
    "difficulty": "Medium",
    "acceptance": 50.5,
    "tags": [
      "Striver SDE",
      "Binary Search"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 16475,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1\n*/\n\nclass Solution{   \npublic:\n    // helper function to find count of elements <= mid in a row\n    int countSmallerThanEqualToMid(vector<int> &row, int n, int key) {\n        int start = 0, end = n - 1;\n        while(start <= end) {\n            int mid = start + (end - start) / 2;\n            if(row[mid] <= key)\n                start = mid + 1;\n            else\n                end = mid - 1;\n        }\n        return start;\n    }\n\n    int median(vector<vector<int>> &matrix, int r, int c){\n        // code here \n        // monotonic search space over possible matrix median value\n        int start = 0, end = 2000;\n        // apply binary search\n        while(start <= end) {\n            int mid = start + (end - start) / 2;\n            int count = 0; // <= mid (left part of final sorted merged array)\n            // go through each row\n            for(int i = 0; i < r; i++) {\n                //count += countSmallerThanEqualToMid(matrix[i], r, mid);\n                count += (upper_bound(matrix[i].begin(), matrix[i].end(), mid) - matrix[i].begin());\n            }\n            // expand the left portion\n            if(count <= (r * c) / 2)\n                start = mid + 1;\n            else \n                end = mid - 1;\n        }\n        return start;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1069,
    "slug": "day-11-binary-search-nth-root-cpp",
    "title": "Nth Root",
    "dayLabel": "Day 11 • Binary Search",
    "difficulty": "Medium",
    "acceptance": 62.9,
    "tags": [
      "Striver SDE",
      "Binary Search"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 15519,
    "sourceUrl": "https://github.com/vineethm1627/SDE_Sheet_Striver/blob/main/Day-11_Binary_Search/nth_root.cpp",
    "cppSolution": "/*\n    Find nth root of a number m upto p decimal places.\n*/\n\n#include <iostream>\n#include <cmath>\nusing namespace std;\n\n// multiply num n times\ndouble multiply(double num, int n) {\n    double ans = 1.0;\n    while(n--) \n        ans *= num;\n    \n    return ans;\n}\n\nvoid getNthRoot(int n, int m, int p) {\n    double start = 1, end = m;\n    double eps = pow(10, -p);\n\n    while((end - start) > eps) {\n        double mid = start + (end - start) / 2;\n        if(multiply(mid, n) < m)\n            start = mid;\n        else\n            end = mid;\n    }\n\n    cout << \"estimated ans:\";\n    cout << start << \" \" << end << endl;\n    cout << \"actual ans:\";\n    cout << pow(m, (double)(1.0 / (double)n));\n}\n\nint main() {\n\n    int n, m, p;\n    cin >> n >> m >> p;\n\n    getNthRoot(n, m, p);\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1070,
    "slug": "day-11-binary-search-search-rotated-cpp",
    "title": "Search Rotated",
    "dayLabel": "Day 11 • Binary Search",
    "difficulty": "Medium",
    "acceptance": 68.6,
    "tags": [
      "Striver SDE",
      "Binary Search"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 3336,
    "sourceUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/search-in-rotated-sorted-array/\n*/\n\nclass Solution {\npublic:\nclass Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        int start = 0, end = nums.size() - 1;\n        \n        while(start <= end) {\n            int mid = start + (end - start) / 2;\n            \n            if(target == nums[mid])\n                return mid;\n            \n            if(nums[mid] >= nums[start]) {\n                // part 1 of the array\n                // check if target lies in the first part\n                if(target >= nums[start] and target < nums[mid])\n                    end = mid - 1;\n                else\n                    start = mid + 1;\n            }\n            else {\n                // part 2 of the array\n                if(target > nums[mid] and target <= nums[end])\n                    start = mid + 1;\n                else\n                    end = mid - 1;\n            }\n        }\n        return -1;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1071,
    "slug": "day-11-binary-search-single-element-cpp",
    "title": "Single Element",
    "dayLabel": "Day 11 • Binary Search",
    "difficulty": "Medium",
    "acceptance": 57.9,
    "tags": [
      "Striver SDE",
      "Binary Search"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 14389,
    "sourceUrl": "https://leetcode.com/problems/single-element-in-a-sorted-array/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/single-element-in-a-sorted-array/\n*/\n\n// Time complexity of xor approach: O(n)\n\nclass Solution {\npublic:\n    /*\n        check condition for the left part:\n        1st instance --> even index then check at next index that number is there or not\n        2nd instance --> odd index then check at prev index that number is there or not\n        \n        use ^\n        mid = 4 is even so we need the next index ie. 5 which is 4 ^ 1 ==> 100 ^ 1 = 101 ==> 5\n        mid = 5 is odd so we need the prev index ie. 4 which is 5 ^ 1 ==> 101 ^ 1 = 100 ==> 4\n    */\n    int singleNonDuplicate(vector<int>& nums) {\n        // if the single element is at the last position\n        int start = 0, end = nums.size() - 2;\n        while(start <= end) {\n            int mid = start + (end - start) / 2;\n            // left part so move to the right\n            if(nums[mid] == nums[mid ^ 1])\n                start = mid + 1;\n            else\n                end = mid - 1;\n        }\n        return nums[start];\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1072,
    "slug": "day-12-bit-manipulation-count-total-set-bits-cpp",
    "title": "Count Total Set Bits",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Medium",
    "acceptance": 62.8,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 15878,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/count-total-set-bits-1587115620/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/count-total-set-bits-1587115620/1\n*/\n\nclass Solution{\n    public:\n    // n: input to count the number of set bits\n    //Function to return sum of count of set bits in the integers from 1 to n.\n    \n    /*\n        recursive solution\n        x*2^(x-1) --> total set bits in group (nearest power of 2)\n        for the above group MSB will be 0\n        for the remaining numbers not part of the group: MSB will be 1\n        count of those MSB bits = n - 2^x + 1\n        now we need to count set bits in the remaining numbers after removing their MSB\n        \n        // recursive function: f(n) = x*2^(x-1) + (n - 2^x + 1) + f(n - 2^x)\n        \n        Note:\n            2^x = (1 << x)\n    */\n    \n    // helper function to find the greatest power of 2 <= n\n    int largestPowerOf2(int n) {\n        int x = 0;\n        while((1 << x) <= n) \n            x++;\n        \n        return x - 1;\n    }\n\n    int countSetBits(int n) {\n        // edge case\n        if(n == 0)\n            return 0;\n\n        int x = largestPowerOf2(n);\n        int bitsInGroup = x * (1 << (x - 1));\n        int msb_rem = n - (1 << x) + 1;\n        int smaller_prob = n - (1 << x);\n\n        return bitsInGroup + msb_rem + countSetBits(smaller_prob);\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1073,
    "slug": "day-12-bit-manipulation-countingbits-cpp",
    "title": "CountingBits",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Easy",
    "acceptance": 65.9,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 10869,
    "sourceUrl": "https://leetcode.com/problems/counting-bits/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/counting-bits/\n*/\n\nclass Solution {\npublic:\n    // DP Solution\n    vector<int> countBits(int n) {\n        // edge case\n        if(n == 0)\n            return {0};\n\n        vector<int> dp(n + 1);\n        // base cases\n        dp[0] = 0; // number of set bits in 0\n        dp[1] = 1; // number of set bits in 1\n\n        for(int i = 2; i <= n; i++) {\n            // odd number\n            if(i & 1)\n                dp[i] = dp[i / 2] + 1;\n            // even number\n                dp[i] = dp[i / 2];\n        }\n        return dp;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1074,
    "slug": "day-12-bit-manipulation-divide-numbers-cpp",
    "title": "Divide Numbers",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Medium",
    "acceptance": 44.6,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 15336,
    "sourceUrl": "https://leetcode.com/problems/divide-two-integers/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/divide-two-integers/\n*/\n\nclass Solution {\npublic:\n    int divide(int dividend, int divisor) {\n        // edge case\n        if(dividend == INT_MIN && divisor == -1)\n            return INT_MAX;\n        \n        long dvd = labs(dividend), dvs = labs(divisor), result = 0;\n        int sign = dividend > 0 ^ divisor > 0 ? -1 : 1;\n        // while dividend is >= divisor, we can keep subtracting it\n        while(dvd >= dvs) {\n            long temp = dvs, m = 1;\n            // finding the greatest value of divisor to be subtracted\n            while((temp << 1) <= dvd) {\n                temp <<= 1;\n                m <<= 1;\n            }\n            // subtract the max multiple of divisor\n            dvd -= temp;\n            result += m;\n        }\n        return sign * result;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1075,
    "slug": "day-12-bit-manipulation-find-msb-cpp",
    "title": "Find MSB",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Medium",
    "acceptance": 36,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 3370,
    "sourceUrl": "https://www.codingninjas.com/codestudio/problems/find-msb-in-o-1_1112570?leftPanelTab=2",
    "cppSolution": "/*\n    Problem Link: https://www.codingninjas.com/codestudio/problems/find-msb-in-o-1_1112570?leftPanelTab=2\n*/\n\n/*\n    Time Complexity: O(1) solution to find the nearest power of 2 <= n\n    Space complexity: O(1)\n*/\n\n#include <iostream>\nusing namespace std;\n\nint findMSB(int n) {\n    \n    n = n | n >> 1;\n    n = n | n >> 2;\n    n = n | n >> 4;\n    n = n | n >> 8;\n    n = n | n >> 16;\n\n    n = n + 1;\n\n    return (n >> 1);\n}\n\nint main() {\n\n    int n;\n    cin >> n;\n\n    cout << findMSB(n) << endl;\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1076,
    "slug": "day-12-bit-manipulation-powerof2-cpp",
    "title": "PowerOf2",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Easy",
    "acceptance": 53.4,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 16504,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/power-of-2-1587115620/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/power-of-2-1587115620/1\n*/\n\nbool isPowerOfTwo(long long n) {\n    if(n == 0)\n        return false;\n\n    return (n & (n - 1)) == 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1077,
    "slug": "day-12-bit-manipulation-power-set-bit-cpp",
    "title": "Power Set Bit",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Medium",
    "acceptance": 53,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 11460,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/power-set4302/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/power-set4302/1#\n*/\n\nvector<string> AllPossibleStrings(string s){\n    // Code here\n    vector<string> results;\n    int n = (int)s.size();\n    // go through binary representation from 1 to 2^n\n    for(int i = 1; i < (1 << n); i++) {\n        string res = \"\";\n        int temp = i, j = 0;\n        while(temp) {\n            if(temp & 1) \n                res += s[j];\n            j++;\n            temp >>= 1;\n        }\n        // don't include the empty substring\n        if(!res.empty())\n            results.push_back(res);\n    }\n    // lexographic order of results\n    sort(results.begin(), results.end());\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1078,
    "slug": "day-12-bit-manipulation-power-set-recursion-cpp",
    "title": "Power Set Recursion",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Medium",
    "acceptance": 62.1,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 1831,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/power-set4302/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/power-set4302/1#\n*/\n\nvoid generateSubstrings(string s, vector<string> &results, int idx = 0, string ans = \"\") {\n    // base case\n    if(idx == s.size()) {\n        // don't include empty substring\n        if(ans != \"\")\n            results.push_back(ans);\n        return;\n    }\n    // recursive calls:\n    // exclude the current element\n    generateSubstrings(s, results, idx + 1, ans);\n    // include the current element\n    generateSubstrings(s, results, idx + 1, ans + s[idx]);\n}\n\n\nvector<string> AllPossibleStrings(string s){\n    // Code here\n    vector<string> results;\n    generateSubstrings(s, results);\n    sort(results.begin(), results.end());\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1079,
    "slug": "day-12-bit-manipulation-power-set-vector-cpp",
    "title": "Power Set Vector",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Medium",
    "acceptance": 46.2,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 2392,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/power-set4302/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/power-set4302/1#\n*/\n\nvector<string> generateSubstrings(string s) {\n    // base case: empty substring when no char is selected\n    if(s.empty())\n        return {\"\"}; // vector of size 1 having empty string\n    \n    // extract the first char\n    char ch = s[0];\n    // get the remaining string\n    string rem_s = s.substr(1);\n    // recursive calls\n    vector<string> results = generateSubstrings(rem_s);\n    vector<string> my_results;\n    // first char is not included\n    for(string &str : results)\n        my_results.push_back(\"\" + str);\n    // first char is included\n    for(string &str : results)\n        my_results.push_back(ch + str);\n    \n    return my_results;\n}\n\nvector<string> AllPossibleStrings(string s) {\n    // Code here\n    vector<string> results = generateSubstrings(s);\n    results.erase(results.begin()); // remove the empty substring from power set\n    sort(results.begin(), results.end());\n    \n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1080,
    "slug": "day-12-bit-manipulation-square-bit-cpp",
    "title": "Square Bit",
    "dayLabel": "Day 12 • Bit Manipulation",
    "difficulty": "Medium",
    "acceptance": 57.5,
    "tags": [
      "Striver SDE",
      "Bit Manipulation"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 4305,
    "sourceUrl": "https://www.geeksforgeeks.org/calculate-square-of-a-number-without-using-and-pow/",
    "cppSolution": "/*\n    Problem Link: https://www.geeksforgeeks.org/calculate-square-of-a-number-without-using-and-pow/\n    Calculate square of a number without using *, / and pow()\n*/\n\n#include <iostream>\nusing namespace std;\n/*\n    If n is even, it can be written as\n    n = 2*x \n    n2 = (2*x)^2 = 4*x^2\n    If n is odd, it can be written as \n    n = 2*x + 1\n    n2 = (2*x + 1)^2 = 4*x^2 + 4*x + 1\n*/\nint square(int n) {\n    // base case\n    if(n == 0)\n        return 0;\n    \n    // negative numbers\n    if(n < 0)\n        n = -n;\n    \n    // get floor(n / 2) using right shift operator\n    int x = n >> 1;\n\n    // recursive calls:\n    // case-1: n is odd\n    if(n & 1)\n        return ((square(x) << 2) + (x << 2) + 1);\n    // case-2: n is even\n    else\n        return (square(x) << 2);\n\n    /*\n        x << 2 is same as x * 4\n    */\n}\n\nint main() {\n\n    int n;\n    cin >> n;\n\n    cout << square(n);\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1081,
    "slug": "day-13-stacks-queues-balanced-parenthesis-cpp",
    "title": "Balanced Parenthesis",
    "dayLabel": "Day 13 • Stacks Queues",
    "difficulty": "Easy",
    "acceptance": 39.3,
    "tags": [
      "Striver SDE",
      "Stack",
      "Queue"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 5203,
    "sourceUrl": "https://leetcode.com/problems/valid-parentheses/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/valid-parentheses/\n*/\n\nclass Solution {\npublic:\n    bool isValid(string str) {\n        stack<char> s;\n        // for every opening bracket push the corresponding closing bracket\n        for(const char &ch : str) {\n            switch(ch) {\n                case '(':\n                    s.push(')');\n                    break;\n                case '{':\n                    s.push('}');\n                    break;\n                case '[':\n                    s.push(']');\n                    break;\n                default:\n                    // closing bracket is encountered\n                    // no opening bracket exists\n                    if(s.empty())\n                        return false;\n                    // matching bracket is found: pop it and continue\n                    else if(ch == s.top()) \n                        s.pop();\n                    else\n                        return false;\n                    break;       \n            }\n        }\n        // some extra brackets could have been left out\n        // for valid parenthesis, stack must be empty\n        return s.empty();\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1082,
    "slug": "day-13-stacks-queues-next-greater-element-1-cpp",
    "title": "Next Greater Element 1",
    "dayLabel": "Day 13 • Stacks Queues",
    "difficulty": "Medium",
    "acceptance": 68.3,
    "tags": [
      "Striver SDE",
      "Stack",
      "Queue"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 1893,
    "sourceUrl": "https://leetcode.com/problems/next-greater-element-i/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/next-greater-element-i/\n*/\n\nclass Solution {\npublic:\n    vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {\n        unordered_map<int, int> m; // {element : next greater element}\n        stack<int> s; // store indices\n        int n = (int)nums2.size();\n        // traverse from right to left\n        for(int i = n - 1; i >= 0; i--) {\n            // pop stack elements if current element is greater than top of stack\n            while(!s.empty() && nums2[i] >= nums2[s.top()])\n                s.pop();\n            \n            m[nums2[i]] = s.empty() ? -1 : nums2[s.top()];\n            // push the current element on the stack\n            s.push(i);\n        }\n        vector<int> results;\n        for(int &x : nums1)\n            results.push_back(m[x]);\n        return results;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1083,
    "slug": "day-13-stacks-queues-next-greater-element-2-cpp",
    "title": "Next Greater Element 2",
    "dayLabel": "Day 13 • Stacks Queues",
    "difficulty": "Medium",
    "acceptance": 44.4,
    "tags": [
      "Striver SDE",
      "Stack",
      "Queue"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 7414,
    "sourceUrl": "https://leetcode.com/problems/next-greater-element-ii/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/next-greater-element-ii/\n*/\n\nclass Solution {\npublic:\n    vector<int> nextGreaterElements(vector<int>& arr) {\n        int n = arr.size();\n        vector<int> result(n); // to store the result\n        stack<int> s; // to store the indices of the next greater number.\n        // we are not storing numbers because of duplicates\n        \n        for(int i = 2 * n - 1; i >= 0; i--) {\n            while(!s.empty() and arr[s.top()] <= arr[i % n]) {\n                s.pop();\n            }\n            result[i % n] = (s.empty() ? -1 : arr[s.top()]);\n            // push the current index on the stack\n            s.push(i % n);\n        }\n        return result;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1084,
    "slug": "day-13-stacks-queues-queue-array-cpp",
    "title": "Queue Array",
    "dayLabel": "Day 13 • Stacks Queues",
    "difficulty": "Medium",
    "acceptance": 61.5,
    "tags": [
      "Striver SDE",
      "Stack",
      "Queue"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 8665,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/implement-queue-using-array/1/",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/implement-queue-using-array/1/\n*/\n\n#include<bits/stdc++.h>\nusing namespace std;\n\nstruct QueueNode\n{\n    int data;\n    QueueNode *next;\n};\n\nclass MyQueue {\nprivate:\n    int arr[100005];\n    int front;\n    int rear;\n\npublic :\n    MyQueue(){front=0;rear=0;}\n    void push(int);\n    int pop();\n};\n\nint main()\n{\n    int T;\n    cin>>T;\n    while(T--)\n    {\n        MyQueue *sq = new MyQueue();\n\n        int Q;\n        cin>>Q;\n        while(Q--){\n        int QueryType=0;\n        cin>>QueryType;\n        if(QueryType==1)\n        {\n            int a;\n            cin>>a;\n            sq->push(a);\n        }else if(QueryType==2){\n            cout<<sq->pop()<<\" \";\n\n        }\n        }\n        cout<<endl;\n    }\n}\n\n//Function to push an element x in a queue.\nvoid MyQueue :: push(int x) {\n    // Your Code\n    // avoid overflow\n    if(rear >= 100005)\n        return;\n    arr[rear++] = x;    \n}\n\n//Function to pop an element from queue and return that element.\nint MyQueue :: pop() {\n    // Your Code \n    return front == rear ? -1 : arr[front++];\n}",
    "isSheetProblem": true
  },
  {
    "id": 1085,
    "slug": "day-13-stacks-queues-queue-using-stack-cpp",
    "title": "Queue using Stack",
    "dayLabel": "Day 13 • Stacks Queues",
    "difficulty": "Medium",
    "acceptance": 49.9,
    "tags": [
      "Striver SDE",
      "Stack",
      "Queue"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 1709,
    "sourceUrl": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/implement-queue-using-stacks/\n*/\n\nclass MyQueue {\npublic:\n    // IMPLEMENTATION USING TWO STACKS: all operations would be performed on the output stack\n    /*\n        Amortized O(1) push and pop operations\n    */\n    /** Initialize your data structure here. */\n    stack<int> input, output;\n    MyQueue() {\n            \n    }\n    \n    /** Push element x to the back of queue. */\n    void push(int x) {\n        input.push(x);\n    }\n    \n    /** Removes the element from in front of queue and returns that element. */\n    int pop() {\n        int e; // top element that needs to be returned\n        // move elements from input to output\n        if(output.empty()) {\n            while(!input.empty()) {\n                output.push(input.top());\n                input.pop();\n            }\n        }\n        e = output.top();\n        output.pop();\n        return e;\n    }\n    \n    /** Get the front element. */\n    int peek() {\n        // move elements from input to output\n        if(output.empty()) {\n            while(!input.empty()) {\n                output.push(input.top());\n                input.pop();\n            }\n        }\n        return output.top();\n    }\n    \n    /** Returns whether the queue is empty. */\n    bool empty() {\n        return input.empty() && output.empty();\n    }\n};\n\n/**\n * Your MyQueue object will be instantiated and called as such:\n * MyQueue* obj = new MyQueue();\n * obj->push(x);\n * int param_2 = obj->pop();\n * int param_3 = obj->peek();\n * bool param_4 = obj->empty();\n */",
    "isSheetProblem": true
  },
  {
    "id": 1086,
    "slug": "day-13-stacks-queues-stack-array-cpp",
    "title": "Stack Array",
    "dayLabel": "Day 13 • Stacks Queues",
    "difficulty": "Medium",
    "acceptance": 64.8,
    "tags": [
      "Striver SDE",
      "Stack",
      "Queue"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 6898,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/implement-stack-using-array/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/implement-stack-using-array/1\n*/\n\n#include<bits/stdc++.h>\nusing namespace std;\n\nclass MyStack\n{\nprivate:\n    int arr[1000];\n    int top;\npublic:\n    MyStack(){top=-1;}\n    int pop();\n    void push(int);\n};\n\n\nint main()\n{\n\n    int T;\n    cin>>T;\n    while(T--)\n    {\n        MyStack *sq = new MyStack();\n\n        int Q;\n        cin>>Q;\n        while(Q--){\n        int QueryType=0;\n        cin>>QueryType;\n        if(QueryType==1)\n        {\n            int a;\n            cin>>a;\n            sq->push(a);\n        }else if(QueryType==2){\n            cout<<sq->pop()<<\" \";\n\n        }\n        }\n        cout<<endl;\n    }\n}\n\n//Function to push an integer into the stack.\nvoid MyStack :: push(int x) {\n    // Your Code\n    // avoid overflow\n    if(top >= 1000)\n        return;\n    arr[++top] = x;\n}\n\n//Function to remove an item from top of the stack.\nint MyStack :: pop() {\n    // Your Code  \n    return top == -1 ? -1 : arr[top--];\n}",
    "isSheetProblem": true
  },
  {
    "id": 1087,
    "slug": "day-13-stacks-queues-stack-using-queue-cpp",
    "title": "Stack using Queue",
    "dayLabel": "Day 13 • Stacks Queues",
    "difficulty": "Medium",
    "acceptance": 35.3,
    "tags": [
      "Striver SDE",
      "Stack",
      "Queue"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 12003,
    "sourceUrl": "https://leetcode.com/problems/implement-stack-using-queues/solution/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/implement-stack-using-queues/solution/\n*/\n\nclass MyStack {\npublic:\n    // IMPLEMENTATION USINIG A SINGLE QUEUE\n    /** Initialize your data structure here. */\n    queue<int> q;\n    MyStack() {\n    }\n    \n    /** Push element x onto stack. */\n    void push(int x) {\n        q.push(x);\n        // pop size - 1 elements and push them at the back\n        // this ensures the current element added t the end of the queue comes to the front\n        int size = q.size();\n        for(int i = 0; i < size - 1; i++) {\n            q.push(q.front());\n            q.pop();\n        }\n    }\n    \n    /** Removes the element on top of the stack and returns that element. */\n    int pop() {\n        int front = q.front();\n        q.pop();\n        return front;\n    }\n    \n    /** Get the top element. */\n    int top() {\n        return q.front();\n    }\n    \n    /** Returns whether the stack is empty. */\n    bool empty() {\n        return q.empty();\n    }\n};\n\n/**\n * Your MyStack object will be instantiated and called as such:\n * MyStack* obj = new MyStack();\n * obj->push(x);\n * int param_2 = obj->pop();\n * int param_3 = obj->top();\n * bool param_4 = obj->empty();\n */",
    "isSheetProblem": true
  },
  {
    "id": 1088,
    "slug": "day-14-stacks-lru-cache-cpp",
    "title": "LRU Cache",
    "dayLabel": "Day 14 • Stacks",
    "difficulty": "Hard",
    "acceptance": 52,
    "tags": [
      "Striver SDE",
      "Stack"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 16490,
    "sourceUrl": "https://leetcode.com/problems/lru-cache/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/lru-cache/\n*/\n\n// Doubly linked list node\nclass Node {\npublic:\n    int key;\n    int value;\n    Node *next;\n    Node *prev;\n    \n    // param ctor\n    Node(int key, int value) {\n        this->key = key;\n        this->value = value;\n    }\n};\n\nclass LRUCache {\n    /*\n        NOTATION: The nodes from left to right are the latest used ones\n        The nearest node to the tail ie. the right-most node is the least recently used one\n    */\n    Node *head = new Node(-1, -1); // dummy head node\n    Node *tail = new Node(-1, -1); // dummy tail node\n    \n    int capacity; // total size of the cache allowed\n    // indicates the location address of the nodes present in the cache\n    unordered_map<int, Node*> m; // {key -> node pointer}\npublic:\n    \n    LRUCache(int capacity) {\n        this->capacity = capacity;\n        // connect head with tail and vice-versa\n        head->next = tail;\n        tail->prev = head;\n    }\n    \n    // helper function to add a node just after the head node\n    void addNode(Node *node) {\n        node->next = head->next;\n        node->prev = head;\n        head->next = node;\n        node->next->prev = node;\n    }\n    \n    // helper function to delete node from the tail node\n    void deleteNode(Node *node) {\n        Node *prev_node = node->prev;\n        prev_node->next = node->next;\n        node->next->prev = prev_node;\n    }\n    \n    int get(int key) {\n        // check if the node exists in the cache\n        if(m.find(key) != m.end()) {\n            Node *result_node = m[key];\n            int result_val = result_node->value;\n            // now this node becomes the latest used node\n            // delete the entry from cache ie. unordered_map\n            m.erase(key);\n            // delete the node from DLL\n            deleteNode(result_node);\n            // add the node after the head\n            addNode(result_node);\n            // add the entry {with new node address} in the cache ie. unordered_map\n            m[key] = head->next;\n            return result_val;\n        }\n        // the key doesn't exist in the cache\n        return -1; \n    }\n    \n    void put(int key, int value) {\n        // check if node exists in the cache: delete it since we have to insert it again\n        if(m.find(key) != m.end()) {\n            Node *result_node = m[key];\n            // delete the entry from cache\n            m.erase(key);\n            // delete the node from DLL\n            deleteNode(result_node);\n        }\n        // remove the last frequently used node if capacity is at max\n        if(m.size() == capacity) {\n            // remove the least recently used node \n            // ie. the node closest to the tail (right-most node)\n            // delete the entry from cache\n            m.erase(tail->prev->key);\n            // delete the node from DLL\n            deleteNode(tail->prev);\n        }\n        // add the node in DLL\n        addNode(new Node(key, value));\n        // add the entry in cache\n        m[key] = head->next;\n    }\n};\n\n/**\n * Your LRUCache object will be instantiated and called as such:\n * LRUCache* obj = new LRUCache(capacity);\n * int param_1 = obj->get(key);\n * obj->put(key,value);\n */",
    "isSheetProblem": true
  },
  {
    "id": 1089,
    "slug": "day-14-stacks-get-min-pop-cpp",
    "title": "Get Min Pop",
    "dayLabel": "Day 14 • Stacks",
    "difficulty": "Medium",
    "acceptance": 70.5,
    "tags": [
      "Striver SDE",
      "Stack"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 7675,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/get-min-at-pop/1/",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/get-min-at-pop/1/\n*/\n#include <bits/stdc++.h>\nusing namespace std;\n\n// function declarations\nstack<int> _push(int arr[],int n);\nvoid _getMinAtPop(stack<int>s);\n\n//Function to push all the elements into the stack.\nstack<int> _push(int arr[],int n) {\n    // your code here\n    stack<int> s;\n    for(int i = 0; i < n; i++)\n        s.push(arr[i]);\n    \n    return s;\n}\n\n//Function to print minimum value in stack each time while popping.\nvoid _getMinAtPop(stack<int> s) {\n    // your code here\n    vector<int> arr;\n    // add elements in the vector\n    while(!s.empty()) {\n        arr.push_back(s.top());\n        s.pop();\n    }\n    stack<int> minStack;\n    // we just store the min values in the minStack and all the values in the actual stac\n    \n    int n = arr.size();\n    for(int i = n - 1; i >= 0; i--) {\n        s.push(arr[i]);\n        // add the last element in both the stacks\n        // if value is lesser than minStack top, add in minStack\n        if(minStack.empty() || arr[i] < minStack.top())\n            minStack.push(arr[i]);\n        else\n            minStack.push(minStack.top());\n    }\n    // printing the elements of minStack\n    while(!minStack.empty()) {\n        cout << minStack.top() << \" \";\n        minStack.pop();\n    }\n    cout << endl;\n}\n\nint main() {\n\tint t;\n\tcin>>t;\n\twhile(t--)\n\t{\n\t    int n;\n\t    cin>>n;\n\t    int arr[n];\n\t    for(int i=0;i<n;i++)\n\t    cin>>arr[i];\n\t    stack<int>mys=_push(arr,n);\n\t    _getMinAtPop(mys);\n\t    \n\t    \n\t    \n\t}\n\treturn 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1090,
    "slug": "day-14-stacks-largest-rectangle-histogram-1-cpp",
    "title": "Largest Rectangle Histogram 1",
    "dayLabel": "Day 14 • Stacks",
    "difficulty": "Hard",
    "acceptance": 68.7,
    "tags": [
      "Striver SDE",
      "Stack"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 5857,
    "sourceUrl": "https://www.interviewbit.com/old/problems/largest-rectangle-in-histogram/",
    "cppSolution": "/*\n    Problem Link: https://www.interviewbit.com/old/problems/largest-rectangle-in-histogram/\n*/\n\nint Solution::largestRectangleArea(vector<int> &arr) {\n    int max_area = 0;\n    int n = (int)arr.size();\n    \n    int pse[n]; // previous smaller element on the left\n    int nse[n]; // next smaller element on the right\n    \n    stack<int> s; // store the indices of the elements: to calculate width later\n    // compute previous smaller element\n    for(int i = 0; i < n; i++) {\n        while(!s.empty() && arr[s.top()] >= arr[i])\n            s.pop();\n        // store the index\n        pse[i] = s.empty() ? -1 : s.top();\n        // push the current index in the stack\n        s.push(i);\n    }\n    // empty the stack\n    while(!s.empty())\n        s.pop();\n    \n    // compute the next smaller element\n    for(int i = n - 1; i >= 0; i--) {\n        while(!s.empty() && arr[s.top()] >= arr[i])\n            s.pop();\n        \n        // store the index\n        nse[i] = s.empty() ? n : s.top();\n        // push the current index in the stack\n        s.push(i);\n    }\n    \n    // compute the max area of each block: by expanding it both sides\n    // until strictly smaller height block is found\n    int cur_area;\n    for(int i = 0; i < n; i++) {\n        cur_area = arr[i] * (nse[i] - pse[i] - 1);\n        if(cur_area > max_area)\n            max_area = cur_area;\n    }\n    return max_area;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1091,
    "slug": "day-14-stacks-largest-rectangle-histogram-2-cpp",
    "title": "Largest Rectangle Histogram 2",
    "dayLabel": "Day 14 • Stacks",
    "difficulty": "Hard",
    "acceptance": 56.6,
    "tags": [
      "Striver SDE",
      "Stack"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 18336,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/maximum-rectangular-area-in-a-histogram-1587115620/1/",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/maximum-rectangular-area-in-a-histogram-1587115620/1/\n*/\n\nclass Solution {\n    public:\n    //Function to find largest rectangular area possible in a given histogram.\n    long long getMaxArea(long long arr[], int n) {\n        // Your code here\n        stack<long long> s;\n        long long max_area = 0, cur_area = 0;\n        \n        // i would be the index of nse for top of stack\n        // the element below top of stack would be the pse\n        // pse and nse are used to provide the width of the rectangle\n        // edge cases: when s is empty ie pse doesn't exist we take pse to be 0\n        // when nse doesn't exist we take nse to be n\n        \n        for(int i = 0; i <= n; i++) {\n            // i == n will count for elements with no nse: so take nse = n\n            while(!s.empty() && (i == n || arr[i] <= arr[s.top()])) {\n                // i is the nse\n                // pse is the element below top of stack\n                // arr[tp] is the height\n                // width = nse - pse - 1\n                long long tp = s.top();\n                s.pop();\n                cur_area = arr[tp] * (s.empty() ? i : i - s.top() - 1);\n                if(cur_area > max_area)\n                    max_area = cur_area;\n            }\n            // insert current index in the stack\n            s.push(i);\n        }\n        return max_area;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1092,
    "slug": "day-14-stacks-min-stack-cpp",
    "title": "Min Stack",
    "dayLabel": "Day 14 • Stacks",
    "difficulty": "Easy",
    "acceptance": 67.3,
    "tags": [
      "Striver SDE",
      "Stack"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 11603,
    "sourceUrl": "https://leetcode.com/problems/min-stack/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/min-stack/\n*/\n\nclass MinStack {\n    stack<pair<int, int>> s; // {value, min_value}\npublic:\n    /** initialize your data structure here. */\n    MinStack() {\n        \n    }\n    \n    void push(int x) {\n        if(s.empty())\n            s.push({x, x});\n        else\n            s.push({x, min(x, s.top().second)});\n    }\n    \n    void pop() {\n        if(!s.empty())\n            s.pop();\n    }\n    \n    int top() {\n        return s.top().first;\n    }\n    \n    int getMin() {\n        return s.top().second;\n    }\n};\n\n/**\n * Your MinStack object will be instantiated and called as such:\n * MinStack* obj = new MinStack();\n * obj->push(x);\n * obj->pop();\n * int param_3 = obj->top();\n * int param_4 = obj->getMin();\n */",
    "isSheetProblem": true
  },
  {
    "id": 1093,
    "slug": "day-14-stacks-nearest-smaller-element-cpp",
    "title": "Nearest Smaller Element",
    "dayLabel": "Day 14 • Stacks",
    "difficulty": "Medium",
    "acceptance": 39.2,
    "tags": [
      "Striver SDE",
      "Stack"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 14922,
    "sourceUrl": "https://www.interviewbit.com/problems/nearest-smaller-element/",
    "cppSolution": "/*\n    Problem Link: https://www.interviewbit.com/problems/nearest-smaller-element/\n*/\n\nvector<int> Solution::prevSmaller(vector<int> &arr) {\n    stack<int> s;\n    int n = (int)arr.size();\n    vector<int> results(n);\n    \n    for(int i = 0; i < n; i++) {\n        // pop elements from stack if arr[i] <= top of stack elements\n        while(!s.empty() && arr[i] <= arr[s.top()])\n            s.pop();\n        results[i] = s.empty() ? -1 : arr[s.top()];\n        // insert the current element's index in the stack\n        s.push(i);\n    }\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1094,
    "slug": "day-14-stacks-rotten-oranges-cpp",
    "title": "Rotten Oranges",
    "dayLabel": "Day 14 • Stacks",
    "difficulty": "Medium",
    "acceptance": 70.6,
    "tags": [
      "Striver SDE",
      "Stack"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 17756,
    "sourceUrl": "https://leetcode.com/problems/rotting-oranges/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/rotting-oranges/\n*/\n\nclass Solution {\n    // denotes the four neighbours of a grid cell\n    int row_dirs[4] = {0, 0, -1, 1};\n    int col_dirs[4] = {-1, 1, 0, 0};\npublic:\n    // BFS solution\n    int orangesRotting(vector<vector<int>>& grid) {\n        int rows = grid.size(), cols = grid[0].size();\n        queue<pair<int, int>> q; // to store the indices of the rotten oranges\n        int fresh_oranges = 0, timer_count = 0;\n        // initially insert all the indices with rotten oranges into the queue\n        for(int i = 0; i < rows; i++) {\n            for(int j = 0; j < cols; j++) {\n                if(grid[i][j] == 2)\n                    q.push({i, j});\n                else if(grid[i][j])\n                    fresh_oranges++;\n            }\n        }\n        // if there are no fresh oranges, it will take 0 time.\n        if(fresh_oranges == 0)\n            return 0;\n        // apply BFS\n        while(!q.empty()) {\n            int n = q.size();\n            while(n--) {\n                auto [r, c] = q.front();\n                q.pop();\n                // impact oranges in 4 directions\n                for(int itr = 0; itr < 4; itr++) {\n                    int new_r = r + row_dirs[itr];\n                    int new_c = c + col_dirs[itr];\n                    \n                    // we only make a call if the neighbour exist and is a fresh orange\n                    if(new_r < 0 || new_c < 0 || new_r >= rows || new_c >= cols || grid[new_r][new_c] != 1) \n                        continue;\n                    // mark the fresh orange as rotten\n                    grid[new_r][new_c] = 2;\n                    // reduce fresh oranges count by 1\n                    fresh_oranges--;\n                    // add the neighbor in the queue\n                    q.push({new_r, new_c});\n                }\n            }\n            timer_count++;\n        }\n        return fresh_oranges > 0 ? -1 : timer_count - 1;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1095,
    "slug": "day-14-stacks-sliding-window-max-cpp",
    "title": "Sliding Window Max",
    "dayLabel": "Day 14 • Stacks",
    "difficulty": "Hard",
    "acceptance": 35.4,
    "tags": [
      "Striver SDE",
      "Stack"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 3004,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/maximum-of-all-subarrays-of-size-k3101/1/",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/maximum-of-all-subarrays-of-size-k3101/1/\n*/\n\n#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n  public:\n    //Function to find maximum of each subarray of size k.\n    vector <int> max_of_subarrays(int *arr, int n, int k) {\n        // your code here\n        vector<int> results;\n        deque<int> dq(k); // to store the indices of useful elements\n        // front of the dq stores the index of the max window element\n        \n        // process the first window\n        for(int i = 0; i < k; i++) {\n            // remove element from back of dq if current element is greater than back element\n            while(!dq.empty() && arr[i] >= arr[dq.back()])\n                dq.pop_back();\n            // push the current index at the end of deque\n            dq.push_back(i);\n        }\n        // process the remaining elements\n        for(int i = k; i < n; i++) {\n            // add max of the prev window in results\n            results.push_back(arr[dq.front()]);\n            \n            // remove the elements going out of window\n            while(!dq.empty() && dq.front() <= i - k)\n                dq.pop_front();\n            \n            // remove the useless elements\n            while(!dq.empty() && arr[i] >= arr[dq.back()])\n                dq.pop_back();\n            \n            // add the current index at the end of deque\n            dq.push_back(i);\n        }\n        // add max of last window\n        results.push_back(arr[dq.front()]);\n        return results;\n    }\n};\n\nint main() {\n\t\n\tint t;\n\tcin >> t;\n\t\n\twhile(t--){\n\t    \n\t    int n, k;\n\t    cin >> n >> k;\n\t    \n\t    int arr[n];\n\t    for(int i = 0;i<n;i++) \n\t        cin >> arr[i];\n\t    Solution ob;\n\t    vector <int> res = ob.max_of_subarrays(arr, n, k);\n\t    for (int i = 0; i < res.size (); i++) \n\t        cout << res[i] << \" \";\n\t    cout << endl;   \n\t}\n\treturn 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1096,
    "slug": "day-15-strings-integer-to-roman-cpp",
    "title": "Integer to Roman",
    "dayLabel": "Day 15 • Strings",
    "difficulty": "Medium",
    "acceptance": 67.4,
    "tags": [
      "Striver SDE",
      "String"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 1524,
    "sourceUrl": "https://leetcode.com/problems/integer-to-roman/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/integer-to-roman/\n*/\n\nclass Solution {\npublic:\n    string intToRoman(int num) {\n        string result;\n        string symbols[13] = {\"M\", \"CM\", \"D\", \"CD\", \"C\", \"XC\", \"L\", \"XL\", \"X\", \"IX\", \"V\", \"IV\", \"I\"};\n        int val[] = {1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1};\n        \n        for(int i = 0; num != 0; i++) {\n            while(num >= val[i]) {\n                num -= val[i];\n                result += symbols[i];\n            }\n        }\n        return result;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1097,
    "slug": "day-15-strings-longest-palindromic-substring-cpp",
    "title": "Longest Palindromic Substring",
    "dayLabel": "Day 15 • Strings",
    "difficulty": "Medium",
    "acceptance": 41.3,
    "tags": [
      "Striver SDE",
      "String"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 16383,
    "sourceUrl": "https://leetcode.com/problems/longest-palindromic-substring/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/longest-palindromic-substring/\n*/\n\nclass Solution {\npublic:\n    void expandBothSides(string &s, int left, int right, int &start_idx, int &max_len, const int n) {\n        // expand the palindrome on both sides if there is a match\n        while(left >= 0 && right < n && s[left] == s[right]) {\n            // keep the max len palindromic substring\n            if(right - left + 1 > max_len) {\n                start_idx = left;\n                max_len = right - left + 1;\n            }\n            // expand the window\n            left--;\n            right++;\n        }\n    }\n    \n    string longestPalindrome(string &s) {\n        const int n = (int)s.size();\n        int start_idx = 0; // starting index where the substring starts\n        int max_len = 1; // single char is considered to be a substring\n        int left, right; // 2 pointers\n        \n        for(int i = 1; i < n; i++) {\n            // consecutive pointers _ _\n            left = i - 1;\n            right = i;\n            expandBothSides(s, left, right, start_idx, max_len, n);\n            \n            // pointers with 1 gap in between _x_\n            left = i - 1;\n            right = i + 1;\n            expandBothSides(s, left, right, start_idx, max_len, n);\n        }\n        return s.substr(start_idx, max_len);\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1098,
    "slug": "day-15-strings-reverse-words-cpp",
    "title": "Reverse Words",
    "dayLabel": "Day 15 • Strings",
    "difficulty": "Medium",
    "acceptance": 70.2,
    "tags": [
      "Striver SDE",
      "String"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 13432,
    "sourceUrl": "https://leetcode.com/problems/reverse-words-in-a-string/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/reverse-words-in-a-string/\n*/\n\nclass Solution {\npublic:\n    string reverseWords(string s) {\n        stack<string> st;\n        string word;\n        int n = s.size();\n        for(int i = 0; i < n; i++) {\n            // leading spaces at the start\n            if(word.empty()) {\n                while(s[i] == ' ')\n                    i++;\n            }\n            // add the characters to the string word\n            if(s[i] != ' ')\n                word += s[i];\n            // push the words when space is encountered or i == (n - 1), for the last word\n            if(s[i] == ' ' || i == n - 1) {\n                if(!word.empty())\n                    st.push(word);\n                // reset string to store the next word\n                word.clear();\n            }\n        }\n        word.clear();\n        while(!st.empty()) {\n            word += st.top();\n            st.pop();\n            word += \" \";\n        }\n        // remove the last added space \n        word.pop_back();\n        return word;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1099,
    "slug": "day-15-strings-roman-to-integer-cpp",
    "title": "Roman to Integer",
    "dayLabel": "Day 15 • Strings",
    "difficulty": "Easy",
    "acceptance": 53.6,
    "tags": [
      "Striver SDE",
      "String"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 19026,
    "sourceUrl": "https://leetcode.com/problems/roman-to-integer/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/roman-to-integer/\n*/\n\nclass Solution {\n    unordered_map<char, int> m = {\n        {'I', 1}, {'V', 5}, {'X', 10}, {'L', 50}, \n        {'C', 100}, {'D', 500}, {'M', 1000}\n    };\n    \npublic:\n    int romanToInt(string &s) {\n        int result = 0, n = s.size();\n        int curr = m[s[0]];\n        for(int i = 0; i < n; i++) {\n            // next will be 0 if we reach the end of the string\n            int next = m[s[i + 1]];\n            if(curr < next)\n                result -= curr;\n            else\n                result += curr;\n            curr = next;\n        }\n        return result;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1100,
    "slug": "day-17-binary-tree-bottom-view-cpp",
    "title": "Bottom View",
    "dayLabel": "Day 17 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 40.3,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 10613,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1\n*/\n\nvector<int> bottomView(Node *root) {\n    // base case\n    if(!root)\n        return {};\n    \n    queue<pair<Node*, int>> q; {node, horizontal distance from the root node}\n    q.push({root, 0});\n    map<int, int> m; // {horizontal distance from the root node}\n    // perform BFS: level order traversal\n    while(!q.empty()) {\n        Node *front = q.front().first;\n        int distance = q.front().second;\n        q.pop();\n\n        // overwrite the map\n        m[distance] = front->data;\n        // insert the children in the queue if they exist\n        if(front->left)\n            q.push({front->left, distance - 1});\n        if(front->right)\n            q.push({front->right, distance + 1});\n    }\n    // store node data values in the vector\n    vector<int> results;\n    for(auto &p : m)\n        results.push_back(p.second);\n    \n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1101,
    "slug": "day-17-binary-tree-inorder-traversal-cpp",
    "title": "Inorder Traversal",
    "dayLabel": "Day 17 • Binary Tree",
    "difficulty": "Easy",
    "acceptance": 35.2,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 17762,
    "sourceUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/binary-tree-inorder-traversal/\n*/\n\nvector<int> inorderTraversal(TreeNode *root) {\n    vector<int> results;\n    stack<TreeNode*> s;\n\n    // LNR\n    while(!s.empty() || root) {\n        // push all the left nodes\n        while(root) {\n            s.push(root);\n            root = root->left;\n        }\n        // the last leftmost node is taken into account\n        root = s.top();\n        s.pop();\n        results.push_back(root->val);\n        // move to the right subtree of the current root node\n        root = root->right;\n    }\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1102,
    "slug": "day-17-binary-tree-left-view-cpp",
    "title": "Left View",
    "dayLabel": "Day 17 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 46.9,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 16079,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/left-view-of-binary-tree/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/left-view-of-binary-tree/1\n*/\n\n// helper function to find the nodes visible from the left view\nvoid left_helper(Node *root, int level, int &max_level, vector<int> &results) {\n    // base case\n    if(!root)\n        return;\n    \n    // store the first encountered node (leftmost) at each new level\n    if(level > max_level) {\n        max_level = level;\n        results.push_back(root->data);\n    }\n    // recursive calls: left subtree first\n    left_helper(root->left, level + 1, max_level, results);\n    left_helper(root->right, level + 1, max_level, results);\n}\n\nvector<int> leftView(Node *root) {\n    vector<int> results;\n    int max_level = -1;\n    // call to the helper function\n    left_helper(root, 0, max_level, results);\n\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1103,
    "slug": "day-17-binary-tree-postorder-traversal-cpp",
    "title": "Postorder Traversal",
    "dayLabel": "Day 17 • Binary Tree",
    "difficulty": "Easy",
    "acceptance": 39.3,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 18883,
    "sourceUrl": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/binary-tree-postorder-traversal/\n*/\n\nvector<int> postorderTraversal(TreeNode *root) {\n    // base case\n    if(!root)\n        return {};\n    \n    vector<int> results;\n    stack<TreeNode*> s;\n    s.push(root);\n    // LRN: perform level order traversal\n    while(!s.empty()) {\n        TreeNode *front = s.top();\n        // add the data in the results\n        results.push_back(front->val);\n        // NRL (reverse of LRN) is performed\n        // owing to LIFO rule, we push the left child first\n        if(front->left)\n            s.push(front->left);\n        if(front->right)\n            s.push(front->right);\n    }\n    reverse(results.begin(), results.end());\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1104,
    "slug": "day-17-binary-tree-preorder-traversal-cpp",
    "title": "Preorder Traversal",
    "dayLabel": "Day 17 • Binary Tree",
    "difficulty": "Easy",
    "acceptance": 44.2,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 18572,
    "sourceUrl": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/binary-tree-preorder-traversal/\n*/\n\nvector<int> preorderTraversal(TreeNode *root) {\n    // base case\n    if(!root)\n        return {};\n    \n    vector<int> results;\n    stack<TreeNode*> s;\n    // NLR: so the root node is printed first\n    s.push(root);\n\n    // we follow level order traversal\n    while(!s.empty()) {\n        TreeNode *front = s.top();\n        s.pop();\n        // add the data in the results\n        results.push_back(front->val);\n        // add the right child first before the left one\n        // owing to LIFO rule, the left child will be popped first\n        if(front->right)\n            s.push(front->right);\n        if(front->left)\n            s.push(front->left);\n    }\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1105,
    "slug": "day-17-binary-tree-right-view-cpp",
    "title": "Right View",
    "dayLabel": "Day 17 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 45.2,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 14622,
    "sourceUrl": "https://leetcode.com/problems/binary-tree-right-side-view/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/binary-tree-right-side-view/\n*/\n\nvoid findRightView(TreeNode* root, int level, int &max_level, vector<int> &results) {\n    // base case\n    if(!root) \n        return;\n    // new node (rightmost) of each new level\n    if(level > max_level) {\n        results.push_back(root->val);\n        max_level = level;\n    }\n    \n    // recursive calls: right subtree first\n    findRightView(root->right, level + 1, max_level, results);\n    findRightView(root->left, level + 1, max_level, results);\n}\n\nvector<int> rightSideView(TreeNode* root) {\n    int max_level = -1;\n    vector<int> results;\n    findRightView(root, 0, max_level, results);\n    \n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1106,
    "slug": "day-17-binary-tree-top-view-cpp",
    "title": "Top View",
    "dayLabel": "Day 17 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 44.1,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 2731,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/top-view-of-binary-tree/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/top-view-of-binary-tree/1\n*/\n\n// function to return list of nodes from left to right in Binary tree\nvector<int> topView(Node *root) {\n    // BFS level order traversal\n    queue<pair<Node*, int>> q; // {node, horizontal distance from the root node}\n    q.push({root, 0});\n    map<int, int> m; // {horizontal distance from the root node, node value}\n    // find the first encountered node at each vertical strips ie. horizontal distances from the root node\n    while(!q.empty()) {\n        Node *front = q.front().first;\n        int distance = q.front().second;\n        q.pop();\n\n        // we dont have any node at this horizontal distance\n        if(m.find(distance) == m.end())\n            m[distance] = front->data;\n        // add the children in the queue if they exist\n        if(front->left)\n            q.push({front->left, distance - 1});\n        if(front->right)\n            q.push({front->right, distance + 1});\n    }\n    // store the node data values\n    vector<int> results;\n    for(auto &p : m)\n        results.push_back(p.second);\n    \n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1107,
    "slug": "day-18-binary-tree-lca-cpp",
    "title": "LCA",
    "dayLabel": "Day 18 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 35.1,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 8401,
    "sourceUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/\n*/\n\nTreeNode* LCA(TreeNode *root, TreeNode *p, TreeNode *q) {\n    // base case\n    if(!root)\n        return NULL;\n    \n    // a node is its own ancestor\n    if(root == p || root == q)\n        return root;\n    // recursive calls: postorder traversal\n    TreeNode *left = LCA(root->left, p, q);\n    TreeNode *right = LCA(root->right, p, q);\n    // root is the LCA if both the children nodes are found\n    if(left && right)\n        return root;\n    else if(left)\n        return left;\n    else    \n        return right;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1108,
    "slug": "day-18-binary-tree-diameter-cpp",
    "title": "Diameter",
    "dayLabel": "Day 18 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 58.6,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 16556,
    "sourceUrl": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/diameter-of-binary-tree/\n*/\n\n/*\n        diameter of tree = longest distance between any 2 nodes of the tree\n        diameter could be the number of nodes between node of left subtree and node of right subtree.\n        (inverted V shaped).\n        We basically count the edges for the calculation of diameter.\n        there are 3 cases:\n            diameter passes through the root ==> height(left) + height(right)\n            diameter lies in the left subtree ==> recursive function call\n            diameter lies in the right subtree ==> recursive function call\n*/\n#define pii pair<int, int> // {height, diameter}\n\npii dia_helper(TreeNode *root) {\n    // base case\n    if(!root)\n        return {0, 0};\n    \n    // recursive calls: postorder traversal\n    pii left = dia_helper(root->left);\n    pii right = dia_helper(root->right);\n    // calculate the height of the current node\n    int height = max(left.first, right.first) + 1;\n    // case-1: dia passes through the root\n    int option1 = left.first + right.first;\n    // case-2: dia lies in the left subtree\n    int option2 = left.second;\n    // case-3: dia lies in the right subtree\n    int option3 = right.second;\n    // we choose the max of these 3 options\n    int diameter = max({option1, option2, option3});\n    \n    return {height, diameter};\n}\n\nint diameterOfBinaryTree(TreeNode *root) {\n    return dia_helper(root).second;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1109,
    "slug": "day-18-binary-tree-height-balanced-cpp",
    "title": "Height Balanced",
    "dayLabel": "Day 18 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 51.3,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 2083,
    "sourceUrl": "https://leetcode.com/problems/balanced-binary-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/balanced-binary-tree/\n*/\n\n/*\n    For a tree to be height balanced, at every node:\n        absolute difference between height of left and right subtrees should be <= 1\n        abs(height(left) - height(right)) <= 1 \n*/\n\n#define pii pair<int, int> // {height, isBalanced = bool}\n\npii balanced(TreeNode *root) {\n    // base case\n    if(!root)\n        return {0, 1};\n    // recursive calls: postorder traversal\n    pii left = balanced(root->left);\n    pii right = balanced(root->right);\n    // height of the current node\n    int height = max(left.first, right.first) + 1;\n    // is the current node balanced, same for left and right subtrees\n    if(left.second && right.second && abs(left.first - right.first) <= 1)\n        return {height, 1};\n    else    \n        return {height, 0};\n}\n\nbool isBalanced(TreeNode *root) {\n    return balanced(root).second;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1110,
    "slug": "day-18-binary-tree-height-tree-cpp",
    "title": "Height Tree",
    "dayLabel": "Day 18 • Binary Tree",
    "difficulty": "Easy",
    "acceptance": 61.5,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 17305,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/height-of-binary-tree/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/height-of-binary-tree/1\n*/\n\nint height(Node *root) {\n    // base case\n    if(!root)\n        return 0;\n    // recursive calls\n    int left_h = height(root->left);\n    int right_h = height(root->right);\n\n    return max(left_h, right_h) + 1;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1111,
    "slug": "day-18-binary-tree-identical-trees-cpp",
    "title": "Identical Trees",
    "dayLabel": "Day 18 • Binary Tree",
    "difficulty": "Easy",
    "acceptance": 56.8,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 8978,
    "sourceUrl": "https://leetcode.com/problems/same-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/same-tree/\n*/\n\nbool isSame(TreeNode *p, TreeNode *q) {\n    // base case\n    if(!p && !q)\n        return true;\n    if(!p || !q)\n        return false;\n    if(p->val != q->val)\n        return false;\n    // recursive calls\n    return isSame(p->left, q->left) && isSame(p->right, q->right);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1112,
    "slug": "day-18-binary-tree-levelorder-cpp",
    "title": "Levelorder",
    "dayLabel": "Day 18 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 70.9,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 10559,
    "sourceUrl": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/binary-tree-level-order-traversal/\n*/\n\nvector<vector<int>> levelOrder(TreeNode *root) {\n    // edge case\n    if(!root)\n        return {};\n    \n    vector<vector<int>> results;\n    queue<TreeNode*> q;\n    q.push(root); // push the root node\n    // perform the level order traversal\n    while(!q.empty()) {\n       int n = q.size();\n       vector<int> inter;\n       while(n--) {\n            TreeNode *front = q.front();\n            q.pop();\n            // push the data value in the vector\n            inter.push_back(front->data);\n            // add the children in the queue if they exist\n            if(front->left)\n                q.push(front->left);\n            if(front->right)\n                q.push(front->right);\n       }\n       results.push_back(inter);\n    }\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1113,
    "slug": "day-18-binary-tree-levelorder-spiral-cpp",
    "title": "Levelorder Spiral",
    "dayLabel": "Day 18 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 38.1,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 10231,
    "sourceUrl": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/\n*/\n\nvector<vector<int>> zigzagLevelOrder(TreeNode *root) {\n    // edge case\n    if(!root)\n        return {};\n    \n    vector<vector<int>> results;\n    queue<TreeNode*> q;\n    q.push(root); // push the root node\n    bool left_to_right = true;\n    // perform BFS: level order traversal\n    while(!q.empty()) {\n        int n = q.size();\n        vector<int> inter(n);\n\n        for(int i = 0; i < n; i++) {\n            TreeNode *front = q.front();\n            q.pop();\n            // find the position to fill the node's value\n            int idx = left_to_right ? i : n - 1 - i;\n            // insert the node data value\n            inter[idx] = front->val;\n            // add the children in the queue if they exist\n            if(front->left)\n                q.push(front->left);\n            if(front->right)\n                q.push(front->right);\n        }\n        // reverse the order for the next level\n        left_to_right = !left_to_right;\n        results.push_back(inter);\n    }\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1114,
    "slug": "day-19-binary-tree-check-mirror-cpp",
    "title": "Check Mirror",
    "dayLabel": "Day 19 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 46.4,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 4554,
    "sourceUrl": "https://leetcode.com/problems/symmetric-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/symmetric-tree/\n*/\n\n// helper function for sequential comparison\nbool isMirror(TreeNode *ls, TreeNode *rs) {\n    // base cases\n    if(!ls && !rs)\n        return true;\n    if(!ls || !rs)\n        return false;\n    if(ls->val != rs->val)\n        return false;\n    // recursive calls\n    return isMirror(ls->left, rs->right) && isMirror(ls->right, rs->left);\n}\n\nbool isSymmetric(TreeNode *root) {\n    return isMirror(root, root);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1115,
    "slug": "day-19-binary-tree-flatten-tree-list-cpp",
    "title": "Flatten Tree List",
    "dayLabel": "Day 19 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 42,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 17110,
    "sourceUrl": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/flatten-binary-tree-to-linked-list/\n*/\n\n// Morris like traversal\nvoid flatten(TreeNode *root) {\n    // edge case\n    if(!root)\n        return;\n    \n    while(root) {\n        // connect left subtree to the right\n        if(root->left) {\n            TreeNode *leftRightMost = root->left;\n            while(leftRightMost->right)\n                leftRightMost = leftRightMost->right;\n            // rewire the connections\n            leftRightMost->right = root->right;\n            root->right = root->left;\n            root->left = NULL;\n        }\n        // move to the next node\n        root = root->right;\n    }\n}",
    "isSheetProblem": true
  },
  {
    "id": 1116,
    "slug": "day-19-binary-tree-max-path-sum-cpp",
    "title": "Max Path Sum",
    "dayLabel": "Day 19 • Binary Tree",
    "difficulty": "Hard",
    "acceptance": 55.2,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 15442,
    "sourceUrl": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/binary-tree-maximum-path-sum/\n*/\n\nclass Solution {\npublic:\n    // we will propagate the max sum from bottom to top\n    // in case of negative sum, we will propagate 0 (similar to kadane's algo)\n    int path_helper(TreeNode *root, int &max_sum) {\n        // base case\n        if(!root)\n            return 0;\n        // recursive calls: postorder traversal\n        int left_sum = path_helper(root->left, max_sum);\n        int right_sum = path_helper(root->right, max_sum);\n        \n        // there could be 4 cases:\n        // case-1: root node only\n        int opt1 = root->val;\n        // case-2: left subtree + root node\n        int opt2 = left_sum + root->val;\n        // case-3: right subtree + root node\n        int opt3 = right_sum + root->val;\n        // case-4: left subtree + right subtree + root node\n        int opt4 = left_sum + right_sum + root->val;\n        \n        // update the max sum to be the max of these 4 options\n        max_sum = max({max_sum, opt1, opt2, opt3, opt4});\n        // if we encounter negative sum it's better to not consider the node further\n        // root should return max sum with atmost one child only (else would violate the condition of path)\n        return max({0, opt1, opt2, opt3});\n    }\n    \n    \n    int maxPathSum(TreeNode* root) {\n        // edge case\n        if(!root)\n            return 0;\n        \n        int max_sum = INT_MIN;\n        // call to the helper function\n        path_helper(root, max_sum);\n        \n        return max_sum;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1117,
    "slug": "day-19-binary-tree-mirror-n-ary-cpp",
    "title": "Mirror N Ary",
    "dayLabel": "Day 19 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 43.7,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 13167,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/check-mirror-in-n-ary-tree1528/1#",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/check-mirror-in-n-ary-tree1528/1#\n*/\n\nint checkMirrorTree(int n, int e, int A[], int B[]) {\n    vector<stack<int>> s(n + 1);\n    vector<queue<int>> q(n + 1);\n    // connect the edges: create an adjacency list\n    for(int i = 0; i < 2 * e; i += 2) {\n        s[A[i]].push(A[i + 1]);\n        q[B[i]].push(B[i + 1]);\n    }\n    // go through each vertices (nodes) of the tree\n    for(int i = 1; i <= n; i++) {\n        // compare the nodes one by one\n        while(!s[i].empty() && !q[i].empty()) {\n            if(s[i].top() != q[i].front())\n                return false;\n            // pop the elements\n            s[i].pop();\n            q[i].pop();\n        }\n    }\n    return true;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1118,
    "slug": "day-19-binary-tree-tree-in-postorder-cpp",
    "title": "Tree in Postorder",
    "dayLabel": "Day 19 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 40.3,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 14213,
    "sourceUrl": "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/\n*/\n\n/*\nSteps:\n    1) iteratively pick one element from postorder array and create a node\n    2) search for the index of this element in inorder array\n    3) make recursive call on left and right subtree\n*/\n\n// helper function to create the binary tree\nTreeNode *build_helper(vector<int> &postorder, vector<int> &inorder, int start, int end, int &post_index) {\n    // base case\n    if(start > end)\n        return NULL;\n    // create node from postorder value\n    TreeNode *root = new TreeNode(postorder[post_index]);\n    // search for the index in the inorder vector\n    int idx = -1;\n    for(int i = start; i <= end; i++) {\n        if(inorder[i] == postorder[post_index]) {\n            idx = i;\n            break;\n        }\n    }\n    // decrease the index of the postorder vector\n    post_index--;\n    // recursive calls: right first (LRN) from right to left it is N->R->L\n    root->right = build_helper(postorder, inorder, idx + 1, end, post_index);\n    root->left = build_helper(postorder, inorder, start, idx - 1, post_index);\n\n    return root;\n}\n\nTreeNode *buildTree(vector<int> &inorder, vector<int> &postorder) {\n    int n = postorder.size(), post_index = n - 1;\n    // call to the helper function\n    return build_helper(postorder, inorder, 0, n - 1, post_index);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1119,
    "slug": "day-19-binary-tree-tree-in-preorder-cpp",
    "title": "Tree in Preorder",
    "dayLabel": "Day 19 • Binary Tree",
    "difficulty": "Medium",
    "acceptance": 36,
    "tags": [
      "Striver SDE",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 14170,
    "sourceUrl": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/\n*/\n\n/*\nSteps:\n    1) iteratively pick one element from preorder array and create a new node\n    2) search for the index of this element in inorder array\n    3) make recursive call on left and right subtree\n*/\n\nTreeNode *build_helper(vector<int> &preorder, vector<int> &inorder, int start, int end, int &pre_index) {\n    // base case\n    if(start > end)\n        return NULL;\n    \n    // create new node from preorder value\n    TreeNode *root = new TreeNode(preorder[pre_index]);\n    // search for index in order vector\n    int idx = -1;\n    for(int i = start; i <= end; i++) {\n        if(inorder[i] == preorder[pre_index]) {\n            idx = i;\n            break;\n        }\n    }\n    pre_index++; // increment the pointer in the preorder vector\n    // recursive calls\n    root->left = build_helper(preorder, inorder, start, idx - 1, pre_index);\n    root->right = build_helper(preorder, inorder, idx + 1, end, pre_index);\n\n    return root;\n}\n\n// static variable will traverse the pre-order array\nTreeNode *buildTree(vector<int> &preorder, vector<int> &inorder) {\n    int n = preorder.size(), pre_index = 0;\n    return build_helper(preorder, inorder, 0, n - 1, pre_index);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1120,
    "slug": "day-20-binary-search-tree-lca-bst-cpp",
    "title": "LCA BST",
    "dayLabel": "Day 20 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 56.7,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 10057,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/lowest-common-ancestor-in-a-bst/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/lowest-common-ancestor-in-a-bst/1\n*/\n\nNode *LCA(node *root, int n1, int n2) {\n    // case-1: both lie in the right subtree\n    if(min(n1, n2) > root->data)\n        return LCA(root->right, n1, n2);\n    // case-2: both lie in the left subtree\n    if(max(n1, n2) < root->data)\n        return LCA(root->left, n1, n2);\n    // one lies on the left and another on right\n    return root;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1121,
    "slug": "day-20-binary-search-tree-bst-array-cpp",
    "title": "BST Array",
    "dayLabel": "Day 20 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 61.2,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 11542,
    "sourceUrl": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/\n*/\n\n// helper function to construct the BST\nTreeNode *buildBST(vector<int> &nums, int start, int end) {\n    // base case\n    if(start > end)\n        return NULL;\n\n    int mid = start + (end - start) / 2;\n    // create a new node\n    TreeNode *root = new TreeNode(nums[mid]);\n    // recursive calls\n    root->left = buildBST(nums, start, mid - 1);\n    root->right = buildBST(nums, mid + 1, end);\n\n    return root;\n}\n\nTreeNode *sortedArrayToBST(vector<int> &nums) {\n    return buildBST(nums, 0, nums.size() - 1);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1122,
    "slug": "day-20-binary-search-tree-check-bst-iterative-cpp",
    "title": "Check BST Iterative",
    "dayLabel": "Day 20 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 48.3,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 4933,
    "sourceUrl": "https://leetcode.com/problems/validate-binary-search-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/validate-binary-search-tree/\n*/\n\n// iterative inorder traversal\nbool isValidBST(TreeNode *root) {\n    // edge case\n    if(!root)\n        return true;\n    stack<TreeNode*> s;\n    TreeNode *prev = NULL;\n\n    while(!s.empty() || root) {\n        // push the nodes on the left\n        while(root) {\n            s.push(root);\n            root = root->left;\n        }\n        // leftmost node is taken into consideration\n        root = s.top();\n        s.pop();\n        // violation of increasing order condition\n        if(prev && root->val <= prev->val)\n            return false;\n        // update prev to be the current node under consideration\n        prev = root;\n        // move to the right child\n        root = root->right;\n    }\n    return true;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1123,
    "slug": "day-20-binary-search-tree-check-bst-range-cpp",
    "title": "Check BST Range",
    "dayLabel": "Day 20 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 35.5,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 3365,
    "sourceUrl": "https://leetcode.com/problems/validate-binary-search-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/validate-binary-search-tree/\n*/\n\n// helper function to validate BST using range validation\nbool isBST(TreeNode *root, long long min_val = -1e10, long long max_val = 1e10) {\n    // base case\n    if(!root)\n        return true;\n    // check if the node data lies in the range\n    if(root->val > min_val && root->val < max_val) {\n        // recursive calls\n        if(isBST(root->left, min_val, root->val) && isBST(root->right, root->val, max_val) \n            return true;\n    }\n    return false;\n}\n\nbool isValidBST(TreeNode *root) {\n    return isBST(root);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1124,
    "slug": "day-20-binary-search-tree-inorder-pre-suc-cpp",
    "title": "Inorder Pre Suc",
    "dayLabel": "Day 20 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 54.8,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 12918,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/predecessor-and-successor/1#",
    "cppSolution": "/*\n   Problem Link: https://practice.geeksforgeeks.org/problems/predecessor-and-successor/1# \n*/\n\nvoid findPreSuc(Node *root, Node *&pre, Node *&succ, int key) {\n    // base case\n    if(!root)\n        return;\n    // successor candidate\n    if(root->key > key) {\n        succ = root;\n        // key lies in the left subtree\n        return findPreSuc(root->left, pre, succ, key);\n    }\n    // predecessor candidate\n    else if(root->key < key) {\n        pre = root;\n        // key lies in the right subtree\n        return findPreSuc(root->right, pre, suc, key);\n    }\n    // both successor and predecessor candidates\n    else {\n        // recursive calls on both sides\n        if(root->left)\n            findPreSuc(root->left, pre, suc, key);\n        if(root->right)\n            findPreSuc(root->right, pre, suc, key);\n    }\n}",
    "isSheetProblem": true
  },
  {
    "id": 1125,
    "slug": "day-20-binary-search-tree-inorder-successor-cpp",
    "title": "Inorder Successor",
    "dayLabel": "Day 20 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 61.3,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 12263,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/inorder-successor-in-bst/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/inorder-successor-in-bst/1\n*/\n\n// successor has a value just greater than the node x\nNode *inOrderSuccessor(Node *root, int x) {\n    Node *succ = NULL;\n    while(root) {\n        if(root->data > x->data) {\n            succ = root;\n            // x will lie in the left subtree\n            root = root->left;\n        }\n        else    \n            root = root->right;\n    }\n    return succ;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1126,
    "slug": "day-20-binary-search-tree-populate-next-pointers-cpp",
    "title": "Populate Next Pointers",
    "dayLabel": "Day 20 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 65.6,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 13026,
    "sourceUrl": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/populating-next-right-pointers-in-each-node/\n*/\n\nNode *connect(Node *root) {\n    // edge case\n    if(!root)\n        return NULL;\n\n    queue<Node*> q;\n    q.push(root);\n    Node *curr;\n    // perform BFS: level order traversal\n    while(!q.empty()) {\n        int n = q.size(); // denotes the number of nodes in the current level\n        for(int i = 0; i < n; i++) {\n            curr = q.front();\n            q.pop();\n            // make the last node point to NULL: no node on its right\n            if(i == n - 1)\n                curr->next = NULL;\n            // make the current node point to the next node in the queue\n            else    \n                curr->next = q.front();\n            // add the children in the queue if they exist\n            if(curr->left)\n                q.push(curr->left);\n            if(curr->right)\n                q.push(curr->right);\n        }\n    }\n    return root;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1127,
    "slug": "day-20-binary-search-tree-search-bst-cpp",
    "title": "Search BST",
    "dayLabel": "Day 20 • Binary Search Tree",
    "difficulty": "Easy",
    "acceptance": 68.1,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 18451,
    "sourceUrl": "https://leetcode.com/problems/search-in-a-binary-search-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/search-in-a-binary-search-tree/\n*/\n\n\nTreeNode *searchBST(TreeNode *root, int val) {\n    // base case\n    if(!root)\n        return NULL;\n    // condition check\n    if(root->val == val)\n        return root;\n    // recursive calls: narrow down the search space\n    if(val < root->val)\n        return searchBST(root->left, val);\n    else    \n        return searchBST(root->right, val);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1128,
    "slug": "day-21-binary-search-tree-bst-iterator-cpp",
    "title": "BST Iterator",
    "dayLabel": "Day 21 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 58.4,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 11154,
    "sourceUrl": "https://leetcode.com/problems/binary-search-tree-iterator/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/binary-search-tree-iterator/\n*/\n\n/**\n * Definition for a binary tree node.\n * struct TreeNode {\n *     int val;\n *     TreeNode *left;\n *     TreeNode *right;\n *     TreeNode() : val(0), left(nullptr), right(nullptr) {}\n *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}\n * };\n */\nclass BSTIterator {\npublic:\n    stack<TreeNode*> s;\n    BSTIterator(TreeNode* root) {\n        inorder(root);\n    }\n    \n    // helper function\n    void inorder(TreeNode *root) {\n        // push all the left most nodes\n        while(root) {\n            s.push(root);\n            root = root->left;\n        }\n    }\n    \n    int next() {\n        // pop the top node\n        TreeNode *top = s.top();\n        s.pop();\n        // make a call to the right node\n        inorder(top->right);\n        return top->val;\n    }\n    \n    bool hasNext() {\n        return !s.empty();\n    }\n};\n\n/**\n * Your BSTIterator object will be instantiated and called as such:\n * BSTIterator* obj = new BSTIterator(root);\n * int param_1 = obj->next();\n * bool param_2 = obj->hasNext();\n */",
    "isSheetProblem": true
  },
  {
    "id": 1129,
    "slug": "day-21-binary-search-tree-ceil-bst-cpp",
    "title": "Ceil BST",
    "dayLabel": "Day 21 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 52.5,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 5695,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/implementing-ceil-in-bst/1/?track=DSASP-BST&batchId=393",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/implementing-ceil-in-bst/1/?track=DSASP-BST&batchId=393\n*/\n\nint findCeil(Node *root, int key) {\n    int ceil_val = -1;\n    while(root) {\n        if(root->data == key)\n            return key;\n        else if(root->data > key) {\n            ceil_val = root->data;\n            root = root->left;\n        }\n        else\n            root = root->right;\n    }\n    return ceil_val;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1130,
    "slug": "day-21-binary-search-tree-floor-bst-cpp",
    "title": "Floor BST",
    "dayLabel": "Day 21 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 35,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 16680,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/implementing-floor-in-bst/1/?track=DSASP-BST&batchId=393",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/implementing-floor-in-bst/1/?track=DSASP-BST&batchId=393\n*/\n\nint floor(Node *root, int key) {\n    int floor_val = -1;\n    while(root) {\n        if(root->data == key)\n            return key;\n        else if(root->data > key) \n            root = root->left;\n        else {\n            floor_val = root->data;\n            root = root->right;\n        }\n    }\n    return floor_val;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1131,
    "slug": "day-21-binary-search-tree-kth-largest-cpp",
    "title": "Kth Largest",
    "dayLabel": "Day 21 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 48.2,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 18252,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/kth-largest-element-in-bst/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/kth-largest-element-in-bst/1\n*/\n\n// reverse iterative inorder traversal using stack\nint kthLargest(Node *root, int k) {\n    stack<Node*> s;\n    while(!s.empty() || root) {\n        // reach the rightmost node\n        while(root) {\n            s.push(root);\n            root = root->right;\n        }\n        // pop the rightmost node\n        root = s.top();\n        s.pop();\n        // condition check\n        if(--k == 0)\n            return root->data;\n        // move to the left subtree\n        else    \n            root = root->left;\n    }\n    return -1;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1132,
    "slug": "day-21-binary-search-tree-kth-smallest-cpp",
    "title": "Kth Smallest",
    "dayLabel": "Day 21 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 69.9,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 10189,
    "sourceUrl": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/kth-smallest-element-in-a-bst/\n*/\n\n// iterative inorder traversal using stack\nint kthSmallest(TreeNode *root, int k) {\n   stack<TreeNode*> s;\n   while(!s.empty() || root) {\n        // reach the left most node\n        while(root) {\n           s.push(root);\n           root = root->left;\n        }\n        // pop the left most node\n        root = s.top();\n        s.pop();\n        i(--k == 0)\n            return root->val;\n        // move to the right subtree\n        root = root->right;\n   }\n   return -1;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1133,
    "slug": "day-21-binary-search-tree-largest-bst-cpp",
    "title": "Largest BST",
    "dayLabel": "Day 21 • Binary Search Tree",
    "difficulty": "Hard",
    "acceptance": 35.8,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 11288,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/largest-bst/1",
    "cppSolution": "/*\n    Largest BST: https://practice.geeksforgeeks.org/problems/largest-bst/1\n*/\n\nstruct bst {\n    bool isBST;\n    int size;\n    int min, max;\n};\n\nclass Solution{\n    public:\n        int size;\n    // helper function\n    bst find(Node *root) {\n        // base case: null node\n        if(!root) \n            return {true, 0, INT_MAX, INT_MIN};\n\n        // leaf node\n        if(!root->left && !root->right) \n            return {true, 1, root->data, root->data};\n           \n        // recursive calls: postorder traversal: LRN\n        bst left = find(root->left);\n        bst right = find(root->right);\n        \n        // condition check\n        if(left.isBST && right.isBST) {\n            if(root->data > left.max && root->data < right.min) {\n                int min_val = left.min;\n                int max_val = right.max;\n                // condition check\n                if(min_val == INT_MAX)\n                    min_val = root->data;\n                if(max_val == INT_MIN)\n                    max_val = root->data;\n                \n                return {1, left.size + right.size + 1, min_val, max_val};\n            }\n        }\n        return {0, max(left.size, right.size), 0, 0};\n    }\n    \n    /*You are required to complete this method */\n    // Return the size of the largest sub-tree which is also a BST\n    int largestBst(Node *root)\n    {\n    \t//Your code here\n        bst b = find(root);\n        return b.size;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1134,
    "slug": "day-21-binary-search-tree-pair-sum-cpp",
    "title": "Pair Sum",
    "dayLabel": "Day 21 • Binary Search Tree",
    "difficulty": "Medium",
    "acceptance": 53.6,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 5346,
    "sourceUrl": "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/two-sum-iv-input-is-a-bst/\n*/\n\n// iterative traversal using 2 stacks\n// similar to 2 pointer approach\n\nbool findTarget(TreeNode *root, int target) {\n    stack<TreeNode*> leftStack, rightStack;\n    TreeNode *ptr = root; // maintain a copy of the root node\n    // fill the leftStack\n    while(ptr) {\n        leftStack.push(ptr);\n        ptr = ptr->left;\n    }\n    // fill the rightStack\n    ptr = root;\n    while(ptr) {\n        rightStack.push(ptr);\n        ptr = ptr->right;\n    }\n    // apply 2 pointer approach\n    // edge case: root node is a part of \n    while(!leftStack.empty() && !rightStack.empty() && leftStack.top() != rightStack.top()) {\n        // fetch the values from stack {cur_min, cur_max}\n        TreeNode *left_node = leftStack.top();\n        TreeNode *right_node = rightStack.top();\n\n        // if the required pair is found\n        if(left_node->val + right_node->val == k)\n            return true;\n        else if(left_node->val + right_node->val < k) {\n            // increase the left pointer\n            TreeNode *temp = leftStack.top();\n            leftStack.pop();\n            // move to the right and add the leftmost nodes in the stack\n            temp = temp->right;\n            while(temp) {\n                leftStack.push(temp);\n                temp = temp->left;\n            }\n        }\n        else {\n            // decrease the right pointer\n            TreeNode *temp = rightStack.top();\n            rightStack.pop();\n            // move to the left and add the rightmost nodes in the stack\n            temp = temp->left;\n            while(temp) {\n                rightStack.push(temp);\n                temp = temp->right;\n            }\n        }\n    }\n    return false; // the pair is not found\n}",
    "isSheetProblem": true
  },
  {
    "id": 1135,
    "slug": "day-21-binary-search-tree-serial-deserial-cpp",
    "title": "Serial Deserial",
    "dayLabel": "Day 21 • Binary Search Tree",
    "difficulty": "Hard",
    "acceptance": 35.4,
    "tags": [
      "Striver SDE",
      "BST",
      "Binary Tree"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 16324,
    "sourceUrl": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/serialize-and-deserialize-binary-tree/\n*/\n\n// encode a tree into a single string\n// preorder tree traversal\nstring serialize(TreeNode *root) {\n    // base case\n    if(!root)\n        return \"NULL,\";\n    // recursive calls\n    return to_string(root->val) + \",\" + serialize(root->left) + serialize(root->right);\n}\n\n// helper function to create a queue (level order traversal)\nTreeNode *deserialize_helper(queue<string> &q) {\n    string front = q.front();\n    q.pop();\n    // base case\n    if(front == \"NULL\")\n        return NULL;\n    // create the current new node\n    TreeNode *root = new TreeNode(stoi(front));\n    // recursive calls\n    root->left = deserialize_helper(q);\n    root->right = deserialize_helper(q);\n\n    return root;\n}\n\n// decodes encoded data to tree\nTreeNode *deserialize(string data) {\n    queue<string> q;\n    string s;\n    for(char &c : data) {\n        if(c == ',') {\n            q.push(s);\n            // reset the string\n            s = \"\";\n        }\n        else    \n            s += c;\n    }\n    if(!s.empty())\n        q.push(s);\n    // call to the helper function to deserialize\n    return deserialize_helper(q);\n}",
    "isSheetProblem": true
  },
  {
    "id": 1136,
    "slug": "day-22-mixed-questions-count-distinct-window-cpp",
    "title": "Count Distinct Window",
    "dayLabel": "Day 22 • Mixed Questions",
    "difficulty": "Medium",
    "acceptance": 54,
    "tags": [
      "Striver SDE",
      "Mixed"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 11470,
    "sourceUrl": "https://www.interviewbit.com/problems/distinct-numbers-in-window/#",
    "cppSolution": "/*\n    Problem Link: https://www.interviewbit.com/problems/distinct-numbers-in-window/#\n*/\n\nvector<int> Solution::dNums(vector<int> &A, int k) {\n    vector<int> results;\n    const int n = A.size();\n    unordered_map<int, int> m;\n    int count = 0;\n\n    // insert the elements of the first window\n    for(int i = 0; i < k; i++) {\n        // count of unique elements\n        if(m[A[i]] == 0)\n            count++;\n        m[A[i]]++;\n    }\n    results.push_back(count);\n    // process the remaining elements\n    for(int i = k; i < n; i++) {\n        // remove the element going out of the current window\n        if(m[A[i - k]] == 1)\n            count--;\n        m[A[i - k]]--;\n        // add the current element in the window\n        if(m[A[i]] == 0)\n            count++;\n        m[A[i]]++;\n        // update the count in the vector\n        results.push_back(count);\n    }\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1137,
    "slug": "day-22-mixed-questions-flood-fill-cpp",
    "title": "Flood Fill",
    "dayLabel": "Day 22 • Mixed Questions",
    "difficulty": "Easy",
    "acceptance": 35.7,
    "tags": [
      "Striver SDE",
      "Mixed"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 1567,
    "sourceUrl": "https://leetcode.com/problems/flood-fill/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/flood-fill/\n*/\n\nclass Solution {\n    int rows, cols;\n    int row_dirs[4] = {0, 0, -1, 1};\n    int col_dirs[4] = {-1, 1, 0, 0};\npublic:\n    \n    // helper function\n    void dfs_helper(vector<vector<int>> &image, int r, int c, int oldColor, int newColor) {\n        // base cases\n        if(r < 0 || c < 0 || r >= rows || c >= cols || image[r][c] != oldColor)\n            return;\n        // transform the color\n        image[r][c] = newColor;\n        // make recursive dfs calls on the neighbors\n        for(int itr = 0; itr < 4; itr++) \n            dfs_helper(image, r + row_dirs[itr], c + col_dirs[itr], oldColor, newColor);\n    }\n    \n    vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int newColor) {\n        this->rows = image.size();\n        this->cols = image[0].size();\n        \n        int oldColor = image[sr][sc];\n        // initiate a dfs call with the source pixel\n        if(oldColor != newColor)\n            dfs_helper(image, sr, sc, oldColor, newColor);\n        return image;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1138,
    "slug": "day-22-mixed-questions-kth-largest-cpp",
    "title": "Kth Largest",
    "dayLabel": "Day 22 • Mixed Questions",
    "difficulty": "Medium",
    "acceptance": 61.9,
    "tags": [
      "Striver SDE",
      "Mixed"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 7229,
    "sourceUrl": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/kth-largest-element-in-an-array/\n*/\n\nint findKthLargest(vector<int> &nums, int k) {\n    priority_queue<int, vector<int>, greater<int>> pq;\n    for(int i = 0; i < nums.size(); i++) {\n        if(pq.size() < k) \n            pq.push(nums[i]);\n        else if(nums[i] > pq.top()) {\n            pq.pop();\n            pq.push(nums[i]);\n        }\n    }\n    return pq.top();\n}",
    "isSheetProblem": true
  },
  {
    "id": 1139,
    "slug": "day-22-mixed-questions-kth-largest-stream-cpp",
    "title": "Kth Largest Stream",
    "dayLabel": "Day 22 • Mixed Questions",
    "difficulty": "Medium",
    "acceptance": 61,
    "tags": [
      "Striver SDE",
      "Mixed"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 16940,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/kth-largest-element-in-a-stream2220/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/kth-largest-element-in-a-stream2220/1\n*/\n\nvector<int> kthLargest(int k, int arr[], int n) {\n    vector<int> results(k - 1, -1); // no window of size k found\n    priority_queue<int, vector<int>, greater<int>> pq; // min heap\n    // iterate the stream of numbers \n    for(int i = 0; i < k; i++)\n        pq.push(arr[i]);\n\n    results.push_back(pq.top());\n    for(int i = k; i < n; i++) {\n        if(arr[i] > pq.top()) {\n            pq.pop();\n            pq.push(arr[i]);\n        }\n        results.push_back(pq.top());\n    }    \n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1140,
    "slug": "day-22-mixed-questions-median-stream-cpp",
    "title": "Median Stream",
    "dayLabel": "Day 22 • Mixed Questions",
    "difficulty": "Hard",
    "acceptance": 41.2,
    "tags": [
      "Striver SDE",
      "Mixed"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 8462,
    "sourceUrl": "https://leetcode.com/problems/find-median-from-data-stream/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/find-median-from-data-stream/\n*/\n\nclass MedianFinder {\npublic:\n    priority_queue<int> maxHeap; // max of the left part\n    priority_queue<int, vector<int>, greater<int>> minHeap; // min of right part\n\n    void addNum(int num) {\n        // left side of the array\n        if(maxHeap.empty() || num <= maxHeap.top())\n            maxHeap.push(num);\n        else\n            minHeap.push(num);\n        \n        // balance the 2 heaps\n        if(maxHeap.size() < minHeap.size()) {\n            maxHeap.push(minHeap.top());\n            minHeap.pop();\n        }\n        else if(maxHeap.size() - minHeap.size() >= 2) {\n            minHeap.push(maxHeap.top());\n            maxHeap.pop();\n        }\n    }\n\n    double findMedian() {\n        if(maxHeap.size() == minHeap.size())\n            return (maxHeap.top() + minHeap.top()) / 2.0;\n        else    \n            return maxHeap.top();\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1141,
    "slug": "day-22-mixed-questions-tree-to-dll-cpp",
    "title": "Tree to DLL",
    "dayLabel": "Day 22 • Mixed Questions",
    "difficulty": "Medium",
    "acceptance": 54.2,
    "tags": [
      "Striver SDE",
      "Mixed"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 10752,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/binary-tree-to-dll/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/binary-tree-to-dll/1\n*/\n\nstruct Node {\n    int data;\n    Node *left, *right;\n\n    Node(int data) {\n        this->data = data;\n        left = right = NULL;\n    }\n};\n\nstruct LinkedList {\n    Node *head;\n    Node *tail;\n};\n\nLinkedList flatten(Node *root) {\n    // base case\n    LinkedList dll;\n    if(!root) {\n        // init an empty list\n        dll.head = dll.tail = NULL;\n        return dll;\n    }\n    // case-1: left node\n    if(!root->left && !root->right) {\n        dll.head = dll.tail = root;\n        return dll;\n    }\n    // case-2: only left subtree exists\n    else if(root->left && !root->right) {\n        // convert left subtree into DLL\n        LinkedList left = flatten(root->left);\n        // connect the tail of the left subtree with the root node\n        left.tail->right = root;\n        root->left = left.tail;\n        // update the tail to be the root node\n        dll.tail = root;\n        // update the head to be the head of the left subtree\n        dll.head = left.head;\n\n        return dll;\n    }\n    // case-3: only right subtree exists\n    else if(!root->left && root->right) {\n        // convert right subtree into DLL\n        LinkedList right = flatten(root->right);\n        // connect the head of the right subtree with the root node\n        right.head->left = root;\n        root->right = right.head;\n        // update the head to be the root node\n        dll.head = root;\n        // update the tail to be the tail of the right subtree\n        dll.tail = right.tail;\n\n        return dll;\n    }\n    // case-4: both subtrees exist\n    else {\n        // convert left subtree into DLL\n        LinkedList left = flatten(root->left);\n        // convert right subtree into DLL\n        LinkedList right = flatten(root->right);\n        // connect tail of left subtree with root node\n        left.tail->right = root;\n        root->left = left.tail;\n        // connect head of the right subtree with root node\n        right.head->left = root;\n        root->right = right.head;\n        // update head to be the head of the left subtree\n        dll.head = left.head;\n        // update tail to be the tail of the right subtree\n        dll.tail = right.tail;\n        \n        return dll;\n    }\n}\n\nNode *bToDLL(Node *root) {\n    return flatten(root).head;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1142,
    "slug": "day-23-graph-bfs-graph-cpp",
    "title": "Bfs Graph",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Easy",
    "acceptance": 39.5,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 14925,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/bfs-traversal-of-graph/1\n*/\n\nvector<int> bfsOfGraph(int V, vector<int> adj[]) {\n    // all nodes are initially not visited\n    vector<bool> visited(V, false);\n    vector<int> results;\n    queue<int> q;\n    // push the source node in the queue\n    q.push(0);\n    // mark the source node as visited\n    visited[0] = true;\n\n    while(!q.empty()) {\n        int front = q.front();\n        q.pop();\n        results.push_back(front);\n        // find the unvisited neighbours and add them in the queue\n        for(int &nbr : adj[front]) {\n            if(!visited[nbr]) {\n                q.push(nbr);\n                // mark the nbr as visited \n                visited[nbr] = true;\n            }\n        }\n    }\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1143,
    "slug": "day-23-graph-bipartite-bfs-cpp",
    "title": "Bipartite Bfs",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 56.9,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 16539,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/bipartite-graph/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/bipartite-graph/1\n*/\n\nclass Solution {\npublic:\n    /*\n        bipartite graph is a graph that can be colored with exactly 2 colors\n        such that no 2 adjacent nodes have the same color.\n    */\n    // helper function using bfs\n    bool check_bipartite(int source, vector<int> adj[], vector<int> &color) {\n        queue<int> q;\n        q.push(source);\n        color[source] = 1;\n        // visit the adjacent nodes and mark them with opposite color\n        while(!q.empty()) {\n            int front = q.front();\n            q.pop();\n            \n            for(int &nbr : adj[front]) {\n                // check if not colored/ visited previously\n                if(color[nbr] == -1) {\n                    color[nbr] = 1 - color[front];\n                    // push the neighbor in the queue\n                    q.push(nbr);\n                }\n                // 2 adjacent nodes having the same color: not a bipartite\n                else if(color[nbr] == color[front])\n                    return false;\n            }\n        }\n        return true;\n    }\n    \n\tbool isBipartite(int V, vector<int>adj[]){\n\t    // Code here\n\t    vector<int> color(V, -1);\n\t    // init bfs call for each disconnected component\n\t    for(int i = 0; i < V; i++) {\n\t        if(color[i] == -1) {\n\t            if(!check_bipartite(i, adj, color))\n\t                return false;\n\t        }\n\t    }\n\t    return true;\n\t}\n\n};",
    "isSheetProblem": true
  },
  {
    "id": 1144,
    "slug": "day-23-graph-bipartite-dfs-cpp",
    "title": "Bipartite Dfs",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 49.3,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 13223,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/bipartite-graph/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/bipartite-graph/1\n*/\n\nclass Solution {\npublic:\n    /*\n        bipartite graph is a graph that can be colored with exactly 2 colors\n        such that no 2 adjacent nodes have the same color.\n    */\n    // helper function using dfs\n    bool check_bipartite(int node, vector<int> adj[], vector<int> &color) {\n        // for the source node, we start with color 1\n        if(color[node] == -1)\n            color[node] = 1;\n        \n        // make dfs calls on the adjacent nodes\n        for(int &nbr : adj[node]) {\n            // if the node is prev. unvisited, color it with opposite color\n            if(color[nbr] == -1) {\n                // first color and then make the recursive call\n                color[nbr] = 1 - color[node];\n                if(!check_bipartite(nbr, adj, color)) \n                    return false;\n            }\n            // same color for 2 adjacent nodes: not bipartite \n            else if(color[nbr] == color[node])\n                return false;\n        }\n        return true;\n    }\n    \n\tbool isBipartite(int V, vector<int>adj[]){\n\t    // Code here\n\t    vector<int> color(V, -1);\n\t    // init dfs call for each disconnected component\n\t    for(int i = 0; i < V; i++) {\n\t        if(color[i] == -1) {\n\t            if(!check_bipartite(i, adj, color))\n\t                return false;\n\t        }\n\t    }\n\t    return true;\n\t}\n\n};",
    "isSheetProblem": true
  },
  {
    "id": 1145,
    "slug": "day-23-graph-clone-undirected-cpp",
    "title": "Clone Undirected",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 55.6,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 11126,
    "sourceUrl": "https://leetcode.com/problems/clone-graph/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/clone-graph/\n*/\n\n/*\n// Definition for a Node.\nclass Node {\npublic:\n    int val;\n    vector<Node*> neighbors;\n    Node() {\n        val = 0;\n        neighbors = vector<Node*>();\n    }\n    Node(int _val) {\n        val = _val;\n        neighbors = vector<Node*>();\n    }\n    Node(int _val, vector<Node*> _neighbors) {\n        val = _val;\n        neighbors = _neighbors;\n    }\n};\n*/\n\nclass Solution {\npublic:\n    // helper function\n    void dfs_helper(Node *node, Node *copy, vector<Node*> &created) {\n        // store the pointer to the current copy node\n        created[copy->val] = copy;\n        // iterate through the adjacent nodes\n        for(auto nbr : node->neighbors) {\n            // if the neighbor node is not previously visited, create a new node\n            if(!created[nbr->val]) {\n                Node *new_node = new Node(nbr->val);\n                // push this neighbor node in the neighbors vector of copy node\n                (copy->neighbors).push_back(new_node);\n                // init a recursive dfs call\n                dfs_helper(nbr, new_node, created);\n            }\n            else \n                (copy->neighbors).push_back(created[nbr->val]);\n        }\n    }\n    \n    Node* cloneGraph(Node* node) {\n        // edge case\n        if(!node) \n            return NULL;\n        \n        vector<Node*> created(101, NULL);\n        Node *copy = new Node(node->val);\n        dfs_helper(node, copy, created);\n        \n        return copy;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1146,
    "slug": "day-23-graph-cycle-directed-cpp",
    "title": "Cycle Directed",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 57.4,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 8264,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1\n*/\n#include<bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    // helper function to detect cycle using dfs\n    bool checkForCycle(int node, vector<bool> &visited, vector<bool> &stack_path, vector<int> adj[]) {\n        // mark the current node as visited\n        visited[node] = true;\n        // add the node in the stack path, indicates it is a part of the current path\n        stack_path[node] = true;\n\n        for(int &nbr : adj[node]) {\n            // check for back-edge\n            if(stack_path[nbr])\n                return true;\n            // init dfs call for unvisited nodes\n            else if(!visited[nbr]) {\n                if(checkForCycle(nbr, visited, stack_path, adj))\n                    return true;\n            }\n        }\n        // when we leave the node, it is no longer a part of the current path\n        stack_path[node] = false;\n        return false;\n    }\n\n    bool isCyclic(int V, vector<int> adj[]) {\n        vector<bool> visited(V, false);\n        vector<bool> stack_path(V, false);\n\n        // init a dfs call on each unvisited node (disconnected component)\n        for(int i = 0; i < V; i++) {\n            if(checkForCycle(i, visited, stack_path, adj))\n                return true;\n        }\n        return false;\n    }\n};\n\nint main()\n{\n    \n    int t;\n    cin >> t;\n    while(t--)\n    {\n    \tint V, E;\n    \tcin >> V >> E;\n\n    \tvector<int> adj[V];\n\n    \tfor(int i = 0; i < E; i++)\n    \t{\n    \t\tint u, v;\n    \t\tcin >> u >> v;\n    \t\tadj[u].push_back(v);\n    \t}\n\n    \tSolution obj;\n    \tcout << obj.isCyclic(V, adj) << \"\\n\";\n    }\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1147,
    "slug": "day-23-graph-cycle-directed-bfs-cpp",
    "title": "Cycle Directed Bfs",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 68.8,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 6938,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1\n*/\n\n// topological sort is applicable for DAG only. So if topo sort is not possible then we can be sure there is a cycle.\n\nclass Solution {\npublic:\n    bool isCyclic(int N, vector<int> adj[]) {\n        queue<int> q;\n        vector<int> indegree(N, 0);\n        for(int u = 0; u < N; u++) {\n            for(int &v : adj[u])\n                indegree[v]++;\n        }\n        // push the nodes in the queue having an indegree of 0\n        for(int i = 0; i < N; i++) {\n            if(indegree[i] == 0)\n                q.push(i);\n        }\n        int count = 0;\n        while(!q.empty()) {\n            int node = q.front();\n            q.pop();\n            count++;\n\n            // reduce the indegree of the neighbors by 1\n            for(int &nbr : adj[node]) {\n                if(--indegree[nbr] == 0)\n                    q.push(nbr);\n            }\n        }\n        // topological sort is complete, graph is acyclic\n        if(count == N)\n            return false;\n        return true;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1148,
    "slug": "day-23-graph-cycle-undirected-cpp",
    "title": "Cycle Undirected",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 51.9,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 11089,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1\n*/\n\nbool bfs(vector<int> adj[], int source, int V, vector<bool> &visited) {\n    queue<int> q;\n    q.push(source);\n    // mark the source node as visited\n    visited[source] = true;\n    vector<int> parent(V, -1);\n\n    // apply BFS\n    while(!q.empty()) {\n        int front = q.front();\n        q.pop();\n\n        // visit the neighbours of this node\n        for(int &nbr : adj[front]) {\n            if(!visited[nbr]) {\n                visited[nbr] = true;\n                parent[nbr] = front;\n                q.push(nbr);\n            }\n            else if(parent[front] != nbr)\n                return true;\n        }\n    }\n    return false;\n}\n\n// the graph could contain disconnected components as well\nbool isCycle(int V, vector<int> adj[]) {\n    // initially mark all the nodes as unvisited\n    vector<bool> visited(V, false);\n    // go through each node and call BFS on each unvisited node\n    for(int i = 0; i < V; i++) {\n        // cycle is detected\n        if(!visited[i] && bfs(adj, i, V, visited))\n            return true;\n    }\n    return false;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1149,
    "slug": "day-23-graph-cycle-undirected-dfs-cpp",
    "title": "Cycle Undirected Dfs",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 60.3,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 12613,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1\n*/\n\nclass Solution {\n  public:\n    // dfs helper function to find cycle\n    bool checkForCycle(int node, int parent, vector<bool> &visited, vector<int> adj[]) {\n        // mark the current node as visited\n        visited[node] = true;\n        for(int &nbr : adj[node]) {\n            // if nbr is unvisited, init a dfs call\n            if(!visited[nbr]) {\n                if(checkForCycle(nbr, node, visited, adj))\n                    return true;\n            }\n            // nbr = parent means it is the adjacent node (no cycle as such)\n            else if(nbr != parent)\n                return true;\n        }\n        return false;\n    }\n  \n    // Function to detect cycle in an undirected graph.\n    bool isCycle(int V, vector<int> adj[]) {\n        // Code here\n        vector<bool> visited(V, false);\n        for(int i = 0; i < V; i++) {\n            if(!visited[i]) {\n                if(checkForCycle(i, -1, visited, adj))\n                    return true;\n            }\n        }\n        return false;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1150,
    "slug": "day-23-graph-dfs-graph-cpp",
    "title": "Dfs Graph",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Easy",
    "acceptance": 64.9,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 2939,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
    "cppSolution": "/*\n    Problem Link: https://practice.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1\n*/\n\nvoid dfs_helper(int node, vector<int> adj[], int V, vector<bool> &visited, vector<int> &results) {\n    // base case\n    if(visited[node])\n        return;\n    // mark the node as visited\n    visited[node] = true;\n    results.push_back(node);\n\n    // recursive dfs calls over the nodes in the connected component\n    for(int &nbr : adj[node]) {\n        if(!visited[nbr])\n            dfs_helper(nbr, adj, V, visited, results);\n    }\n}\n\n//Function to return a list containing the DFS traversal of the graph.\nvector<int> dfsOfGraph(int V, vector<int> adj[]) {\n    vector<bool> visited(V, false);\n    vector<int> results;\n    // init dfs calls on each disconnected component\n    for(int i = 0; i < V; i++) {\n        if(!visited[i])\n            dfs_helper(i, adj, V, visited, results);\n    }\n    return results;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1151,
    "slug": "day-23-graph-number-islands-cpp",
    "title": "Number Islands",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 37.9,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 14909,
    "sourceUrl": "https://leetcode.com/problems/number-of-islands/",
    "cppSolution": "/*\n    Problem Link: https://leetcode.com/problems/number-of-islands/\n*/\n\nclass Solution {\npublic:\n    // DFS Solution\n    // denotes the 4 neighbors of a grid cell\n    int row_dirs[4] = {0, 0, -1, 1};\n    int col_dirs[4] = {-1, 1, 0, 0};\n    int rows, cols;\n\n    void dfs_helper(int r, int c, vector<vector<char>> &grid) {\n        // base conditions: corner cases of the grid\n        // when we encounter water, there won't be adjacent neighbor calls\n        if(r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] == '0')\n            return;\n        // the current land block is visited\n        grid[r][c] = '0';\n        // recursive dfs calls for the neighbors\n        for(int itr = 0; itr < 4; itr++)\n            dfs_helper(r + row_dirs[itr], c + col_dirs[itr], grid);\n    }\n\n    \n    int numIslands(vector<vector<char>> &grid) {\n        int count = 0;\n        this->rows = grid.size();\n        this->cols = grid[0].size();\n\n        // init dfs call on each disconnected component\n        for(int i = 0; i < rows; i++) {\n            for(int j = 0; j < cols; j++) {\n                if(grid[i][j] == '1') {\n                    count++;\n                    dfs_helper(i, j, grid);\n                }\n            }\n        }\n        return count;\n    }\n    \n};",
    "isSheetProblem": true
  },
  {
    "id": 1152,
    "slug": "day-23-graph-topo-sort-cpp",
    "title": "Topo Sort",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 70.6,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 6956,
    "sourceUrl": "https://github.com/vineethm1627/SDE_Sheet_Striver/blob/main/Day-23_Graph/topo_sort.cpp",
    "cppSolution": "/*\n    Topological Sorting using BFS.\n    Task dependencies.\n    Topological sorting for a graph is not possible if the graph is not a DAG.\n    It is a linear ordering of the vertices such that for every directed edge u, v,\n    vertix u comes before v in the ordering.\n    A DAG is a directed graph without any cycle.\n*/\n#include <iostream>\n#include <map>\n#include <queue>\n#include <cstring>\n#include <list>\nusing namespace std;\n\ntemplate <class T>\nclass Graph {\n        list<T> *l; // array of lists\n        int V;\n    public:\n        Graph(int V) {\n            this->V = V;\n            // we have V number of linked lists\n            l = new list<T>[V];\n        }\n\n        void addEdge(T x, T y) {\n            l[x].push_back(y);\n        }\n\n        void topoSort() {\n            // array of indegree\n            int *indegree = new int[V];\n            memset(indegree, 0, V * sizeof(int));\n            // update the indegree by traversing edges\n            for(int i = 0; i < V; i++) {\n                for(auto const y : l[i]) {\n                    indegree[y]++;\n                }\n            }\n            // find nodes with 0 indegree\n            queue<T> q;\n            for(int i = 0; i < V; i++) {\n                if(indegree[i] == 0)\n                    q.push(i);\n            }\n            // apply BFS\n            while(!q.empty()) {\n                T front = q.front();\n                cout << front << \" \";\n                q.pop();\n\n                // iterate over the neighbours and reduce their indegree by 1\n                for(auto const nbr : l[front]) {\n                    indegree[nbr]--;\n                    if(indegree[nbr] == 0)\n                        q.push(nbr);\n                }\n            }\n            \n        }\n};\n\nint main() {\n\n    Graph<int> g(6);\n    g.addEdge(0, 2);\n    g.addEdge(1, 2);\n    g.addEdge(2, 3);\n    g.addEdge(1, 4);\n    g.addEdge(2, 5);\n    g.addEdge(4, 5);\n    g.addEdge(3, 5);\n\n    g.topoSort();\n\n    return 0;\n}",
    "isSheetProblem": true
  },
  {
    "id": 1153,
    "slug": "day-23-graph-topo-sort-dfs-cpp",
    "title": "Topo Sort Dfs",
    "dayLabel": "Day 23 • Graph",
    "difficulty": "Medium",
    "acceptance": 63.8,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon"
    ],
    "likes": 11928,
    "sourceUrl": "https://github.com/vineethm1627/SDE_Sheet_Striver/blob/main/Day-23_Graph/topo_sort_dfs.cpp",
    "cppSolution": "/*\n    Topological Sorting using BFS.\n    Task dependencies.\n    Topological sorting for a graph is not possible if the graph is not a DAG.\n    It is a linear ordering of the vertices such that for every directed edge u, v,\n    vertix u comes before v in the ordering.\n    A DAG is a directed graph without any cycle.\n*/\n\nclass Solution\n{\n\tpublic:\n\t// helper function to perform dfs\n\tvoid dfs_helper(int node, vector<bool> &visited, stack<int> &st, vector<int> adj[]) {\n\t    // mark the current node as visited\n\t    visited[node] = true;\n\t    // init dfs calls over the unvisited adjacent nodes\n\t    for(int &nbr : adj[node]) {\n\t        if(!visited[nbr])\n\t            dfs_helper(nbr, visited, st, adj);\n\t    }\n\t    // push the current node after all its adjacent neighbor nodes are pushed\n\t    st.push(node);\n\t}\n\t\n\t// Function to return list containing vertices in Topological order.\n\t// topological sort using DFS, u -> v (we will push v in the stack before u) for all edges\n\tvector<int> topoSort(int V, vector<int> adj[]) \n\t{\n\t    // code here\n\t    stack<int> st;\n\t    vector<bool> visited(V, false);\n\t    // init dfs call over each disconnected component\n\t    for(int i = 0; i < V; i++) {\n\t        if(!visited[i])\n\t            dfs_helper(i, visited, st, adj);\n\t    }\n\t    vector<int> results;\n\t    while(!st.empty()) {\n\t        results.push_back(st.top());\n\t        st.pop();\n\t    }\n\t    return results;\n\t}\n};",
    "isSheetProblem": true
  },
  {
    "id": 1154,
    "slug": "day-24-graph-scc-kosaraju-cpp",
    "title": "SCC Kosaraju",
    "dayLabel": "Day 24 • Graph",
    "difficulty": "Hard",
    "acceptance": 58.8,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "likes": 3598,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1#",
    "cppSolution": "/*  \n    Problem Link: https://practice.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1#\n*/\n\nclass Solution\n{\n\tpublic:\n\t// Function to find number of strongly connected components in the graph.\n\t// from each node we can reach every other node in the SCC\n\t// dfs from the last node\n\t\n\t/*\n\t    Algorithm:\n\t        1. Sort all nodes in the order of finishing time ie. time of reach, when dfs call returns back\n\t        2. Transpose the graph ie. all the edges will get reversed.\n\t        3. Do the DFS according to the finishing time.\n\t*/\n\t// helper function to sort all the nodes in the order of finishing time.\n\tvoid dfs_helper(int node, stack<int> &st, vector<bool> &visited, vector<int> adj[]) {\n\t    // mark the current node as visited\n\t    visited[node] = true;\n\t    for(int &nbr : adj[node]) {\n\t        // make a dfs call for the unvisited neighbor\n\t        if(!visited[nbr])\n\t            dfs_helper(nbr, st, visited, adj);\n\t    }\n\t    // push the node once all the adjacent nodes are pushed first\n\t    st.push(node);\n\t}\n\t\n\t// helper function to do dfs\n\tvoid dfs(int node, vector<bool> &visited, vector<int> transpose[]) {\n\t    // mark the current node as visited\n\t    visited[node] = true;\n\t    for(int &nbr : transpose[node]) {\n\t        // make a dfs call for the unvisited neighbor\n\t        if(!visited[nbr])\n\t            dfs(nbr, visited, transpose);\n\t    }\n\t}\n\t\n    int kosaraju(int V, vector<int> adj[])\n    {\n        //code here\n        stack<int> st;\n        vector<bool> visited(V, false);\n        // step-1: sort all nodes in the order of the finishing time\n        // init dfs call for each disconnected component\n        for(int i = 0; i < V; i++) {\n            if(!visited[i])\n                dfs_helper(i, st, visited, adj);\n        }\n        // step-2: take tranpose of the graph\n        vector<int> transpose[V];\n        for(int u = 0; u < V; u++) {\n            visited[u] = false; // making it ready for the next step\n            // edge from u to v\n            for(int &v : adj[u]) {\n                // edge from v to u\n                transpose[v].push_back(u);\n            }\n        } \n        int count = 0;\n        // step-3: do the dfs according to the finishing time.\n        while(!st.empty()) {\n            int node = st.top();\n            st.pop();\n            \n            if(!visited[node]) {\n                dfs(node, visited, transpose);\n                count++;\n            }\n        }\n        return count;\n    }\n};",
    "isSheetProblem": true
  },
  {
    "id": 1155,
    "slug": "day-24-graph-dijkstra-all-shortest-path-cpp",
    "title": "Dijkstra All Shortest Path",
    "dayLabel": "Day 24 • Graph",
    "difficulty": "Hard",
    "acceptance": 36.1,
    "tags": [
      "Striver SDE",
      "Graph"
    ],
    "plans": [
      "striver"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta"
    ],
    "likes": 2291,
    "sourceUrl": "https://practice.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1/",
    "cppSolution": "/*\nProblem Link: https://practice.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1/\n*/\n\n#define pii pair<int, int>\nclass Solution\n{\n\tpublic:\n\t//Function to find the shortest distance of all the vertices\n    //from the source vertex S.\n    vector <int> dijkstra(int V, vector<vector<int>> adj[], int S)\n    {\n        // Code here\n        vector<bool> visited(V, false);\n        vector<int> distance(V, INT_MAX); // initially mark all the distance to be infinity\n        distance[S] = 0; // distance of source node from itself = 0\n        priority_queue<pii, vector<pii>, greater<pii>> pq; // minHeap to get the node with least distance\n        // pii -> {distance, node}\n        pq.push({distance[S], S});\n        while(!pq.empty()) {\n            // get the current node with min distance\n            int u = pq.top().second;\n            pq.pop();\n            visited[u] = true;\n            // perform the relax operation by going through unvisited adjacent nodes\n            for(auto v : adj[u]) {\n                // v -> {node, weight}\n                if(!visited[v[0]] && distance[u] + v[1] < distance[v[0]]) {\n                    distance[v[0]] = distance[u] + v[1];\n                    // push this node in the pq\n                    pq.push({distance[v[0]], v[0]});\n                }\n            }\n        }\n        return distance;\n    }\n};",
    "isSheetProblem": true
  }
];
