/**
 * Finds the length of the longest subsequence where the absolute difference
 * between consecutive elements is at most k.
 * @param {number[]} arr - The input array of integers.
 * @param {number} k - The maximum allowed absolute difference between consecutive elements.
 * @returns {number} - The length of the longest valid subsequence.
 */
const longestKDifferenceSubsequence = (arr, k) => {
    if (arr.length === 0) return 0;

    // Sort the array to facilitate dynamic programming
    const sortedArr = [...arr].sort((a, b) => a - b);
    const n = sortedArr.length;
    const dp = new Array(n).fill(1); // Each element is a subsequence of length 1

    for (let i = 1; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (Math.abs(sortedArr[i] - sortedArr[j]) <= k) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
    }

    return Math.max(...dp); // The length of the longest subsequence
};

// Test Cases
const testCases = [
    { input: { arr: [1, 5, 3, 4, 2], k: 2 }, expected: 4 },
    { input: { arr: [1, 2, 3, 4, 5], k: 1 }, expected: 5 },
    { input: { arr: [10, 8, 4, 2, 1], k: 2 }, expected: 3 },
    { input: { arr: [1, 1, 1, 1], k: 0 }, expected: 4 },
    { input: { arr: [10, 20, 30, 40], k: 5 }, expected: 1 },
    { input: { arr: [], k: 2 }, expected: 0 },
];

// Run test cases
testCases.forEach((testCase, index) => {
    const result = longestKDifferenceSubsequence(testCase.input.arr, testCase.input.k);
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: arr = [${testCase.input.arr}], k = ${testCase.input.k}`);
    console.log(`Expected Output: ${testCase.expected}`);
    console.log(`Actual Output: ${result}`);
    console.log(result === testCase.expected ? "Passed" : "Failed");
    console.log("---");
});
