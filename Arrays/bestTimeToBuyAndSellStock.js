// Leetcode url = https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/

// Brute Force Approach -> Check all combination and find max profit
/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let maxProfit = 0;
  for (let i = 0; i < prices.length - 1; i += 1) {
    for (let j = i + 1; j < prices.length; j += 1) {
      if (prices[j] - prices[i] > maxProfit) {
        maxProfit = prices[j] - prices[i];
      }
    }
  }
  return maxProfit;
};

// Optimised Approach
/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let min = prices[0];
  let maxProfit = 0;

  for (let i = 0; i < prices.length; i += 1) {
    if (prices[i] - min > maxProfit) {
      maxProfit = prices[i] - min;
    }
    if (prices[i] < min) {
      min = prices[i];
    }
  }

  return maxProfit;
};
