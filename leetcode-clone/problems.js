window.LEETCODE_PROBLEMS = [
  {
    id: 1,
    slug: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    acceptance: 54.8,
    tags: ['Array', 'Hash Table'],
    plans: ['top150', 'lc75'],
    companies: ['Google', 'Amazon', 'Meta', 'Apple', 'Microsoft'],
    likes: 59420,
    fnName: 'twoSum',
    paramNames: ['nums', 'target'],
    description: `
      <p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to <code>target</code></em>.</p>
      <p>You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the <em>same</em> element twice.</p>
      <p>You can return the answer in any order.</p>
    `,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: '' },
      { input: 'nums = [3,3], target = 6', output: '[0,1]', explanation: '' }
    ],
    constraints: [
      '2 <= nums.length <= 10⁴',
      '-10⁹ <= nums[i] <= 10⁹',
      '-10⁹ <= target <= 10⁹',
      'Only one valid answer exists.'
    ],
    hints: [
      'A brute force approach checks every pair (i, j) in O(n²). Can you do better by trading space for time?',
      'Use a Hash Map to store each seen number and its index. For each number x, check if (target - x) already exists in the map.'
    ],
    similar: [15],
    editorial: {
      summary: 'Iterate through the array once while maintaining a Map from value to index. For each element `num`, compute `complement = target - num`. If the map already contains `complement`, return `[map.get(complement), i]`.',
      time: 'O(n)',
      space: 'O(n)',
      solution: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (map.has(comp)) {
      return [map.get(comp), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
      python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            need = target - num
            if need in seen:
                return [seen[need], i]
            seen[num] = i
        return []`,
      java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (map.containsKey(need)) {
                return new int[] { map.get(need), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> mp;
        for (int i = 0; i < nums.size(); ++i) {
            int need = target - nums[i];
            if (mp.count(need)) return {mp[need], i};
            mp[nums[i]] = i;
        }
        return {};
    }
};`
    },
    unorderedArray: true,
    testCases: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] }
    ],
    hiddenCases: [
      { args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4] },
      { args: [[0, 4, 3, 0], 0], expected: [0, 3] },
      { args: [[1, 5, 8, 12, 19], 20], expected: [2, 3] }
    ]
  },
  {
    id: 9,
    slug: 'palindrome-number',
    title: 'Palindrome Number',
    difficulty: 'Easy',
    acceptance: 58.2,
    tags: ['Math'],
    plans: ['top150'],
    companies: ['Amazon', 'Apple', 'Bloomberg'],
    likes: 13410,
    fnName: 'isPalindrome',
    paramNames: ['x'],
    description: `
      <p>Given an integer <code>x</code>, return <code>true</code> <em>if <code>x</code> is a palindrome, and <code>false</code> otherwise</em>.</p>
    `,
    examples: [
      { input: 'x = 121', output: 'true', explanation: '121 reads as 121 from left to right and from right to left.' },
      { input: 'x = -121', output: 'false', explanation: 'From left to right, it reads -121. From right to left, it becomes 121-.' },
      { input: 'x = 10', output: 'false', explanation: 'Reads 01 from right to left.' }
    ],
    constraints: ['-2³¹ <= x <= 2³¹ - 1'],
    hints: [
      'Negative numbers are never palindromes.',
      'Reverse only half of the number to avoid overflow and extra string space.'
    ],
    similar: [125],
    editorial: {
      summary: 'Reject negative numbers and non-zero numbers ending in 0. Reverse the second half of digits until `reverted >= x`, then compare `x === reverted || x === Math.floor(reverted / 10)`.',
      time: 'O(log₁₀ n)',
      space: 'O(1)',
      solution: `function isPalindrome(x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let reverted = 0;
  while (x > reverted) {
    reverted = reverted * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  return x === reverted || x === Math.floor(reverted / 10);
}`
    },
    starter: {
      javascript: `/**
 * @param {number} x
 * @return {boolean}
 */
function isPalindrome(x) {
  // Write your solution here
  
}`,
      python: `class Solution:
    def isPalindrome(self, x: int) -> bool:
        pass`,
      java: `class Solution {
    public boolean isPalindrome(int x) {
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isPalindrome(int x) {
        return false;
    }
};`
    },
    testCases: [
      { args: [121], expected: true },
      { args: [-121], expected: false },
      { args: [10], expected: false }
    ],
    hiddenCases: [
      { args: [0], expected: true },
      { args: [12321], expected: true },
      { args: [123456], expected: false }
    ]
  },
  {
    id: 13,
    slug: 'roman-to-integer',
    title: 'Roman to Integer',
    difficulty: 'Easy',
    acceptance: 63.7,
    tags: ['Hash Table', 'Math', 'String'],
    plans: ['top150'],
    companies: ['Google', 'Amazon', 'Meta', 'Microsoft'],
    likes: 15120,
    fnName: 'romanToInt',
    paramNames: ['s'],
    description: `
      <p>Roman numerals are represented by seven different symbols: <code>I</code> (1), <code>V</code> (5), <code>X</code> (10), <code>L</code> (50), <code>C</code> (100), <code>D</code> (500), and <code>M</code> (1000).</p>
      <p>Given a roman numeral <code>s</code>, convert it to an integer.</p>
    `,
    examples: [
      { input: 's = "III"', output: '3', explanation: 'III = 3.' },
      { input: 's = "LVIII"', output: '58', explanation: 'L = 50, V = 5, III = 3.' },
      { input: 's = "MCMXCIV"', output: '1994', explanation: 'M = 1000, CM = 900, XC = 90, IV = 4.' }
    ],
    constraints: ['1 <= s.length <= 15', 's contains only valid Roman numeral characters.'],
    hints: ['If the current symbol is smaller than the next symbol, subtract it instead of adding it.'],
    similar: [12],
    editorial: {
      summary: 'Scan left to right using a symbol-to-value lookup map. Whenever `val[s[i]] < val[s[i + 1]]`, subtract `val[s[i]]`, otherwise add it.',
      time: 'O(n)',
      space: 'O(1)',
      solution: `function romanToInt(s) {
  const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const curr = val[s[i]];
    const next = val[s[i + 1]] || 0;
    total += curr < next ? -curr : curr;
  }
  return total;
}`
    },
    starter: {
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
function romanToInt(s) {
  const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  
}`,
      python: `class Solution:
    def romanToInt(self, s: str) -> int:
        pass`,
      java: `class Solution {
    public int romanToInt(String s) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int romanToInt(string s) {
        return 0;
    }
};`
    },
    testCases: [
      { args: ['III'], expected: 3 },
      { args: ['LVIII'], expected: 58 },
      { args: ['MCMXCIV'], expected: 1994 }
    ],
    hiddenCases: [
      { args: ['IV'], expected: 4 },
      { args: ['IX'], expected: 9 },
      { args: ['XLII'], expected: 42 }
    ]
  },
  {
    id: 20,
    slug: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    acceptance: 41.6,
    tags: ['String', 'Stack'],
    plans: ['top150', 'lc75'],
    companies: ['Amazon', 'Meta', 'Google', 'Apple'],
    likes: 24910,
    fnName: 'isValid',
    paramNames: ['s'],
    description: `
      <p>Given a string <code>s</code> containing just the characters <code>'('</code>, <code>')'</code>, <code>'{'</code>, <code>'}'</code>, <code>'['</code> and <code>']'</code>, determine if the input string is valid.</p>
      <p>An input string is valid if open brackets are closed by the same type of brackets, closed in the correct order, and every close bracket has a corresponding open bracket.</p>
    `,
    examples: [
      { input: 's = "()"', output: 'true', explanation: '' },
      { input: 's = "()[]{}"', output: 'true', explanation: '' },
      { input: 's = "(]"', output: 'false', explanation: '' }
    ],
    constraints: ['1 <= s.length <= 10⁴', 's consists of parentheses only.'],
    hints: ['Use a stack. Push opening brackets and match them when you encounter closing brackets.'],
    similar: [125],
    editorial: {
      summary: 'Push opening brackets onto a stack. On a closing bracket, check if the top of the stack is the matching opener. At the end, the stack must be empty.',
      time: 'O(n)',
      space: 'O(n)',
      solution: `function isValid(s) {
  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}`
    },
    starter: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };
  
}`,
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        pass`,
      java: `class Solution {
    public boolean isValid(String s) {
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isValid(string s) {
        return false;
    }
};`
    },
    testCases: [
      { args: ['()'], expected: true },
      { args: ['()[]{}'], expected: true },
      { args: ['(]'], expected: false }
    ],
    hiddenCases: [
      { args: ['([])'], expected: true },
      { args: ['([)]'], expected: false },
      { args: ['{[]}'], expected: true }
    ]
  },
  {
    id: 70,
    slug: 'climbing-stairs',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    acceptance: 53.3,
    tags: ['Math', 'Dynamic Programming'],
    plans: ['top150', 'lc75', 'dp'],
    companies: ['Amazon', 'Google', 'Adobe', 'Apple'],
    likes: 22580,
    fnName: 'climbStairs',
    paramNames: ['n'],
    description: `
      <p>You are climbing a staircase. It takes <code>n</code> steps to reach the top.</p>
      <p>Each time you can either climb <code>1</code> or <code>2</code> steps. In how many distinct ways can you climb to the top?</p>
    `,
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1 or 2.' },
      { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, or 2+1.' }
    ],
    constraints: ['1 <= n <= 45'],
    hints: ['To reach step n, you must come from step n-1 or step n-2. That forms the Fibonacci recurrence!'],
    similar: [53],
    editorial: {
      summary: 'Notice that `ways(n) = ways(n - 1) + ways(n - 2)`. Keep only the last two values for O(1) space.',
      time: 'O(n)',
      space: 'O(1)',
      solution: `function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}`
    },
    starter: {
      javascript: `/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
  
}`,
      python: `class Solution:
    def climbStairs(self, n: int) -> int:
        pass`,
      java: `class Solution {
    public int climbStairs(int n) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int climbStairs(int n) {
        return 0;
    }
};`
    },
    testCases: [
      { args: [2], expected: 2 },
      { args: [3], expected: 3 },
      { args: [5], expected: 8 }
    ],
    hiddenCases: [
      { args: [1], expected: 1 },
      { args: [10], expected: 89 },
      { args: [20], expected: 10946 }
    ]
  },
  {
    id: 121,
    slug: 'best-time-to-buy-and-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    acceptance: 54.5,
    tags: ['Array', 'Dynamic Programming'],
    plans: ['top150', 'lc75', 'dp'],
    companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'Bloomberg'],
    likes: 32040,
    fnName: 'maxProfit',
    paramNames: ['prices'],
    description: `
      <p>You are given an array <code>prices</code> where <code>prices[i]</code> is the price of a given stock on the <code>i<sup>th</sup></code> day.</p>
      <p>You want to maximize your profit by choosing a <strong>single day</strong> to buy one stock and choosing a <strong>different day in the future</strong> to sell that stock. Return the maximum profit you can achieve (or <code>0</code> if none).</p>
    `,
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 5.' },
      { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'No profitable transaction is possible.' }
    ],
    constraints: ['1 <= prices.length <= 10⁵', '0 <= prices[i] <= 10⁴'],
    hints: ['Track the minimum price seen so far and update the maximum profit at each step.'],
    similar: [53],
    editorial: {
      summary: 'Single pass keeping `minPrice` seen so far and updating `maxProfit = Math.max(maxProfit, price - minPrice)`.',
      time: 'O(n)',
      space: 'O(1)',
      solution: `function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (const p of prices) {
    if (p < minPrice) minPrice = p;
    else best = Math.max(best, p - minPrice);
  }
  return best;
}`
    },
    starter: {
      javascript: `/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
  
}`,
      python: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        pass`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        return 0;
    }
};`
    },
    testCases: [
      { args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { args: [[7, 6, 4, 3, 1]], expected: 0 }
    ],
    hiddenCases: [
      { args: [[1, 2]], expected: 1 },
      { args: [[2, 4, 1]], expected: 2 },
      { args: [[3, 3, 5, 0, 0, 3, 1, 4]], expected: 4 }
    ]
  },
  {
    id: 125,
    slug: 'valid-palindrome',
    title: 'Valid Palindrome',
    difficulty: 'Easy',
    acceptance: 49.5,
    tags: ['Two Pointers', 'String'],
    plans: ['top150'],
    companies: ['Meta', 'Microsoft', 'Amazon'],
    likes: 9840,
    fnName: 'isPalindromeStr',
    paramNames: ['s'],
    description: `
      <p>Given a string <code>s</code>, return <code>true</code> if it is a <strong>palindrome</strong> after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters.</p>
    `,
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
      { input: 's = "race a car"', output: 'false', explanation: '"raceacar" is not a palindrome.' }
    ],
    constraints: ['1 <= s.length <= 2 * 10⁵'],
    hints: ['Clean the string with a regex or use two pointers skipping non-alphanumeric chars.'],
    similar: [9],
    editorial: {
      summary: 'Filter to lowercase alphanumeric characters, then compare from both ends using two pointers.',
      time: 'O(n)',
      space: 'O(1) extra with pointer skipping',
      solution: `function isPalindromeStr(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let l = 0, r = clean.length - 1;
  while (l < r) {
    if (clean[l++] !== clean[r--]) return false;
  }
  return true;
}`
    },
    starter: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindromeStr(s) {
  
}`,
      python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        pass`,
      java: `class Solution {
    public boolean isPalindrome(String s) {
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        return false;
    }
};`
    },
    testCases: [
      { args: ['A man, a plan, a canal: Panama'], expected: true },
      { args: ['race a car'], expected: false },
      { args: [' '], expected: true }
    ],
    hiddenCases: [
      { args: ['0P'], expected: false },
      { args: ['Madam, in Eden, I’m Adam'], expected: true }
    ]
  },
  {
    id: 3,
    slug: 'longest-substring-without-repeating',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    acceptance: 35.9,
    tags: ['Hash Table', 'String', 'Two Pointers'],
    plans: ['top150', 'lc75'],
    companies: ['Google', 'Amazon', 'Meta', 'Microsoft'],
    likes: 40750,
    fnName: 'lengthOfLongestSubstring',
    paramNames: ['s'],
    description: `
      <p>Given a string <code>s</code>, find the length of the <strong>longest substring</strong> without repeating characters.</p>
    `,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with length 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with length 1.' },
      { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with length 3.' }
    ],
    constraints: ['0 <= s.length <= 5 * 10⁴'],
    hints: ['Use a sliding window `[left, right]` with a Map storing each character’s latest index.'],
    similar: [15],
    editorial: {
      summary: 'Expand `right` across the string. If `s[right]` was seen inside the current window, advance `left` to `lastIndex + 1`. Update `maxLen`.',
      time: 'O(n)',
      space: 'O(min(n, alphabet))',
      solution: `function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (last.has(ch) && last.get(ch) >= left) {
      left = last.get(ch) + 1;
    }
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`
    },
    starter: {
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
  
}`,
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        pass`,
      java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        return 0;
    }
};`
    },
    testCases: [
      { args: ['abcabcbb'], expected: 3 },
      { args: ['bbbbb'], expected: 1 },
      { args: ['pwwkew'], expected: 3 }
    ],
    hiddenCases: [
      { args: [''], expected: 0 },
      { args: ['dvdf'], expected: 3 },
      { args: ['anviaj'], expected: 5 }
    ]
  },
  {
    id: 15,
    slug: 'three-sum',
    title: '3Sum',
    difficulty: 'Medium',
    acceptance: 35.8,
    tags: ['Array', 'Two Pointers'],
    plans: ['top150', 'lc75'],
    companies: ['Meta', 'Amazon', 'Google', 'Apple'],
    likes: 31820,
    fnName: 'threeSum',
    paramNames: ['nums'],
    description: `
      <p>Given an integer array <code>nums</code>, return all the triplets <code>[nums[i], nums[j], nums[k]]</code> such that <code>i != j</code>, <code>i != k</code>, <code>j != k</code>, and <code>nums[i] + nums[j] + nums[k] == 0</code>.</p>
      <p>Notice that the solution set must not contain duplicate triplets.</p>
    `,
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', explanation: '' },
      { input: 'nums = [0,1,1]', output: '[]', explanation: '' }
    ],
    constraints: ['3 <= nums.length <= 3000', '-10⁵ <= nums[i] <= 10⁵'],
    hints: ['Sort the array first, fix one index `i`, then use two pointers `l` and `r` to find pairs summing to `-nums[i]`. Skip duplicates!'],
    similar: [1],
    editorial: {
      summary: 'Sort `nums`. For each unique `i`, sweep `l = i + 1` and `r = n - 1` inward. When sum equals 0, push the triplet and skip duplicate values.',
      time: 'O(n²)',
      space: 'O(1) auxiliary',
      solution: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        res.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l + 1]) l++;
        while (l < r && nums[r] === nums[r - 1]) r--;
        l++; r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}`
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function threeSum(nums) {
  
}`,
      python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        pass`,
      java: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        return new ArrayList<>();
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        return {};
    }
};`
    },
    testCases: [
      { args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]] },
      { args: [[0, 1, 1]], expected: [] },
      { args: [[0, 0, 0]], expected: [[0, 0, 0]] }
    ],
    hiddenCases: [
      { args: [[-2, 0, 1, 1, 2]], expected: [[-2, 0, 2], [-2, 1, 1]] }
    ]
  },
  {
    id: 53,
    slug: 'maximum-subarray',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    acceptance: 51.4,
    tags: ['Array', 'Dynamic Programming'],
    plans: ['top150', 'dp'],
    companies: ['Amazon', 'Microsoft', 'Google', 'Apple'],
    likes: 34890,
    fnName: 'maxSubArray',
    paramNames: ['nums'],
    description: `
      <p>Given an integer array <code>nums</code>, find the contiguous subarray with the largest sum, and return <em>its sum</em>.</p>
    `,
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum 6.' },
      { input: 'nums = [1]', output: '1', explanation: '' }
    ],
    constraints: ['1 <= nums.length <= 10⁵', '-10⁴ <= nums[i] <= 10⁴'],
    hints: ['Use Kadane’s Algorithm: at each index, decide whether to start a new subarray or extend the current one.'],
    similar: [121],
    editorial: {
      summary: 'Kadane’s algorithm maintains `curr = Math.max(num, curr + num)` and tracks the global maximum `best`.',
      time: 'O(n)',
      space: 'O(1)',
      solution: `function maxSubArray(nums) {
  let curr = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}`
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubArray(nums) {
  
}`,
      python: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        pass`,
      java: `class Solution {
    public int maxSubArray(int[] nums) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        return 0;
    }
};`
    },
    testCases: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[5, 4, -1, 7, 8]], expected: 23 }
    ],
    hiddenCases: [
      { args: [[-1]], expected: -1 },
      { args: [[-2, -1]], expected: -1 }
    ]
  },
  {
    id: 200,
    slug: 'number-of-islands',
    title: 'Number of Islands',
    difficulty: 'Medium',
    acceptance: 60.9,
    tags: ['Array', 'Matrix'],
    plans: ['top150', 'lc75'],
    companies: ['Amazon', 'Google', 'Meta', 'Microsoft'],
    likes: 23210,
    fnName: 'numIslands',
    paramNames: ['grid'],
    description: `
      <p>Given an <code>m x n</code> 2D binary grid representing a map of <code>'1'</code>s (land) and <code>'0'</code>s (water), return <em>the number of islands</em>.</p>
      <p>An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.</p>
    `,
    examples: [
      { input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: '2', explanation: '' }
    ],
    constraints: ['1 <= m, n <= 300'],
    hints: ['Traverse the grid. Whenever you see a "1", increment count and sink the entire island using DFS or BFS.'],
    similar: [42],
    editorial: {
      summary: 'Run DFS from every unvisited land cell `"1"`, marking visited cells as `"0"`, and count how many DFS launches happen.',
      time: 'O(m * n)',
      space: 'O(m * n) worst-case recursion stack',
      solution: `function numIslands(grid) {
  const rows = grid.length, cols = grid[0].length;
  let count = 0;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c);
      }
    }
  }
  return count;
}`
    },
    starter: {
      javascript: `/**
 * @param {character[][]} grid
 * @return {number}
 */
function numIslands(grid) {
  
}`,
      python: `class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        pass`,
      java: `class Solution {
    public int numIslands(char[][] grid) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        return 0;
    }
};`
    },
    testCases: [
      { args: [[['1','1','1','1','0'],['1','1','0','1','0'],['1','1','0','0','0'],['0','0','0','0','0']]], expected: 1 },
      { args: [[['1','1','0','0','0'],['1','1','0','0','0'],['0','0','1','0','0'],['0','0','0','1','1']]], expected: 3 }
    ],
    hiddenCases: [
      { args: [[['0','0'],['0','0']]], expected: 0 },
      { args: [[['1']]], expected: 1 }
    ]
  },
  {
    id: 42,
    slug: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    acceptance: 63.6,
    tags: ['Array', 'Two Pointers', 'Stack', 'Dynamic Programming'],
    plans: ['top150', 'dp'],
    companies: ['Amazon', 'Google', 'Meta', 'Goldman Sachs'],
    likes: 33150,
    fnName: 'trap',
    paramNames: ['height'],
    description: `
      <p>Given <code>n</code> non-negative integers representing an elevation map where the width of each bar is <code>1</code>, compute how much water it can trap after raining.</p>
    `,
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explanation: '6 units of rain water are trapped.' },
      { input: 'height = [4,2,0,3,2,5]', output: '9', explanation: '' }
    ],
    constraints: ['n == height.length', '1 <= n <= 2 * 10⁴', '0 <= height[i] <= 10⁵'],
    hints: ['Water trapped at index i is min(maxLeft, maxRight) - height[i]. Use two pointers for O(1) extra space!'],
    similar: [53],
    editorial: {
      summary: 'Move the pointer with the smaller boundary inward, tracking `leftMax` and `rightMax`, and accumulate trapped water in a single pass.',
      time: 'O(n)',
      space: 'O(1)',
      solution: `function trap(height) {
  let l = 0, r = height.length - 1;
  let leftMax = 0, rightMax = 0, water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      leftMax = Math.max(leftMax, height[l]);
      water += leftMax - height[l++];
    } else {
      rightMax = Math.max(rightMax, height[r]);
      water += rightMax - height[r--];
    }
  }
  return water;
}`
    },
    starter: {
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
function trap(height) {
  
}`,
      python: `class Solution:
    def trap(self, height: list[int]) -> int:
        pass`,
      java: `class Solution {
    public int trap(int[] height) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        return 0;
    }
};`
    },
    testCases: [
      { args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6 },
      { args: [[4, 2, 0, 3, 2, 5]], expected: 9 }
    ],
    hiddenCases: [
      { args: [[1, 0, 1]], expected: 1 },
      { args: [[3, 0, 2, 0, 4]], expected: 7 }
    ]
  },
  {
    id: 4,
    slug: 'median-of-two-sorted-arrays',
    title: 'Median of Two Sorted Arrays',
    difficulty: 'Hard',
    acceptance: 42.1,
    tags: ['Array', 'Binary Search'],
    plans: ['top150'],
    companies: ['Google', 'Amazon', 'Meta', 'Apple', 'Microsoft'],
    likes: 29250,
    fnName: 'findMedianSortedArrays',
    paramNames: ['nums1', 'nums2'],
    description: `
      <p>Given two sorted arrays <code>nums1</code> and <code>nums2</code> of size <code>m</code> and <code>n</code> respectively, return <strong>the median</strong> of the two sorted arrays.</p>
      <p>The overall run time complexity should be <code>O(log(m + n))</code>.</p>
    `,
    examples: [
      { input: 'nums1 = [1,3], nums2 = [2]', output: '2', explanation: 'Merged array = [1,2,3], median is 2.' },
      { input: 'nums1 = [1,2], nums2 = [3,4]', output: '2.5', explanation: 'Merged array = [1,2,3,4], median is (2 + 3) / 2 = 2.5.' }
    ],
    constraints: ['0 <= m, n <= 1000', '1 <= m + n <= 2000'],
    hints: ['Binary search the partition index on the smaller array so that all elements on the left <= all elements on the right.'],
    similar: [42],
    editorial: {
      summary: 'Binary search partition `i` on the smaller array `A` and derive `j = Math.floor((m + n + 1) / 2) - i` on `B` until `maxLeftA <= minRightB && maxLeftB <= minRightA`.',
      time: 'O(log(min(m, n)))',
      space: 'O(1)',
      solution: `function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) [nums1, nums2] = [nums2, nums1];
  const m = nums1.length, n = nums2.length;
  let lo = 0, hi = m;
  while (lo <= hi) {
    const i = Math.floor((lo + hi) / 2);
    const j = Math.floor((m + n + 1) / 2) - i;
    const maxL1 = i === 0 ? -Infinity : nums1[i - 1];
    const minR1 = i === m ? Infinity : nums1[i];
    const maxL2 = j === 0 ? -Infinity : nums2[j - 1];
    const minR2 = j === n ? Infinity : nums2[j];
    if (maxL1 <= minR2 && maxL2 <= minR1) {
      if ((m + n) % 2 === 0) {
        return (Math.max(maxL1, maxL2) + Math.min(minR1, minR2)) / 2;
      }
      return Math.max(maxL1, maxL2);
    } else if (maxL1 > minR2) {
      hi = i - 1;
    } else {
      lo = i + 1;
    }
  }
  return 0;
}`
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function findMedianSortedArrays(nums1, nums2) {
  
}`,
      python: `class Solution:
    def findMedianSortedArrays(self, nums1: list[int], nums2: list[int]) -> float:
        pass`,
      java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        return 0.0;
    }
}`,
      cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        return 0.0;
    }
};`
    },
    testCases: [
      { args: [[1, 3], [2]], expected: 2 },
      { args: [[1, 2], [3, 4]], expected: 2.5 }
    ],
    hiddenCases: [
      { args: [[], [1]], expected: 1 },
      { args: [[0, 0], [0, 0]], expected: 0 },
      { args: [[1, 2, 5], [3, 4, 6]], expected: 3.5 }
    ]
  },
  {
    id: 198,
    slug: 'house-robber',
    title: 'House Robber',
    difficulty: 'Medium',
    acceptance: 51.8,
    tags: ['Array', 'Dynamic Programming'],
    plans: ['top150', 'lc75', 'dp'],
    companies: ['Google', 'Amazon', 'Apple'],
    likes: 21700,
    fnName: 'rob',
    paramNames: ['nums'],
    description: `
      <p>Given an integer array <code>nums</code> representing the amount of money of each house, return <em>the maximum amount of money you can rob tonight without alerting the police</em> (you cannot rob two adjacent houses).</p>
    `,
    examples: [
      { input: 'nums = [1,2,3,1]', output: '4', explanation: 'Rob house 1 (1) and house 3 (3) = 4.' },
      { input: 'nums = [2,7,9,3,1]', output: '12', explanation: 'Rob house 1 (2), house 3 (9), house 5 (1) = 12.' }
    ],
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 400'],
    hints: ['At each house i, choose max(skip = prev1, take = prev2 + nums[i]).'],
    similar: [70, 53],
    editorial: {
      summary: 'Dynamic programming with two rolling variables `prev2` and `prev1`.',
      time: 'O(n)',
      space: 'O(1)',
      solution: `function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const n of nums) {
    [prev2, prev1] = [prev1, Math.max(prev1, prev2 + n)];
  }
  return prev1;
}`
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function rob(nums) {
  
}`,
      python: `class Solution:
    def rob(self, nums: list[int]) -> int:
        pass`,
      java: `class Solution {
    public int rob(int[] nums) {
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int rob(vector<int>& nums) {
        return 0;
    }
};`
    },
    testCases: [
      { args: [[1, 2, 3, 1]], expected: 4 },
      { args: [[2, 7, 9, 3, 1]], expected: 12 }
    ],
    hiddenCases: [
      { args: [[2, 1, 1, 2]], expected: 4 },
      { args: [[5]], expected: 5 }
    ]
  },
  {
    id: 704,
    slug: 'binary-search',
    title: 'Binary Search',
    difficulty: 'Easy',
    acceptance: 58.6,
    tags: ['Array', 'Binary Search'],
    plans: ['lc75'],
    companies: ['Google', 'Amazon', 'Apple'],
    likes: 12210,
    fnName: 'search',
    paramNames: ['nums', 'target'],
    description: `
      <p>Given an array of integers <code>nums</code> which is sorted in ascending order, and an integer <code>target</code>, write a function to search <code>target</code> in <code>nums</code>. If <code>target</code> exists, return its index; otherwise return <code>-1</code>.</p>
      <p>You must write an algorithm with <code>O(log n)</code> runtime complexity.</p>
    `,
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 exists in nums and its index is 4.' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1', explanation: '2 does not exist in nums.' }
    ],
    constraints: ['1 <= nums.length <= 10⁴', 'All integers in nums are unique and sorted.'],
    hints: ['Maintain `lo` and `hi` pointers and halve the search interval on each iteration.'],
    similar: [4],
    editorial: {
      summary: 'Classic iterative binary search comparing `nums[mid]` with `target`.',
      time: 'O(log n)',
      space: 'O(1)',
      solution: `function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`
    },
    starter: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
  
}`,
      python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        pass`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        return -1;
    }
}`,
      cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        return -1;
    }
};`
    },
    testCases: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 }
    ],
    hiddenCases: [
      { args: [[5], 5], expected: 0 },
      { args: [[5], -5], expected: -1 }
    ]
  }
];

window.EXPLORE_CARDS = [
  { kicker: 'Featured', title: 'Top Interview 150', desc: 'Must-do classic problems curated for FAANG-style interviews.', chapters: 15, items: 150, grad: 'linear-gradient(135deg, #2563eb, #1e3a8a)', plan: 'top150' },
  { kicker: 'Study Plan', title: 'LeetCode 75', desc: 'High-signal coding interview essentials in 75 questions.', chapters: 22, items: 75, grad: 'linear-gradient(135deg, #0d9488, #115e59)', plan: 'lc75' },
  { kicker: 'Deep Dive', title: 'Dynamic Programming', desc: 'Build intuition for states, transitions, and memoization.', chapters: 12, items: 50, grad: 'linear-gradient(135deg, #d97706, #92400e)', plan: 'dp' },
  { kicker: 'Core CS', title: 'Binary Search Mastery', desc: 'From basic lookups to answer-space search patterns.', chapters: 6, items: 32, grad: 'linear-gradient(135deg, #7c3aed, #4c1d95)', plan: 'all' }
];

window.PAST_CONTESTS = [
  { name: 'Weekly Contest 479', date: 'Dec 14, 2026', participants: '34,820' },
  { name: 'Biweekly Contest 171', date: 'Dec 07, 2026', participants: '28,110' },
  { name: 'Weekly Contest 478', date: 'Nov 30, 2026', participants: '36,405' },
  { name: 'Weekly Contest 477', date: 'Nov 23, 2026', participants: '35,290' }
];

window.GLOBAL_RANKING = [
  { rank: 1, handle: 'tourist_lc', rating: 3682 },
  { rank: 2, handle: 'newharbor', rating: 3610 },
  { rank: 3, handle: 'dp_wizard', rating: 3544 },
  { rank: 4, handle: 'binary_ninja', rating: 3498 },
  { rank: 5, handle: 'algo_ankit', rating: 3422 },
  { rank: 6, handle: 'k_graph', rating: 3389 },
  { rank: 7, handle: 'prefix_god', rating: 3350 },
  { rank: 8, handle: 'heapify_me', rating: 3312 }
];

window.SEED_DISCUSSIONS = [
  { id: 101, title: 'Google L4 Interview Experience — Dec 2026 (Offer)', category: 'Interview', author: 'rohit_codes', time: '2h ago', votes: 184, comments: 42, body: 'Shared my complete breakdown of 4 rounds: 2 Graph/DP coding rounds, 1 System Design, and 1 Googleyness interview.' },
  { id: 102, title: 'How I mastered Sliding Window in 7 days (Patterns + Template)', category: 'Study Guide', author: 'priya_algo', time: '5h ago', votes: 312, comments: 58, body: 'A single reusable template solves Longest Substring, Minimum Window Substring, and Subarray Product Less Than K.' },
  { id: 103, title: 'Two Sum O(n) Hash Map vs Sorting Two Pointers', category: 'Solution', author: 'dev_arjun', time: '1d ago', votes: 95, comments: 19, body: 'When indices must be preserved, Hash Map gives O(n) time. If the array is already sorted, two pointers gives O(1) space.' },
  { id: 104, title: 'Struggling with Hard DP problems — any advice?', category: 'Career', author: 'meera_dev', time: '2d ago', votes: 67, comments: 31, body: 'Always start with plain recursion, identify overlapping subproblems, memoize it, then translate bottom-up.' }
];
