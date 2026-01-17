//Leetcode url - https://leetcode.com/problems/remove-element/description/

function removeElement(nums, val) {
  let x = 0;
  for (let i = 0; i < nums.length; i += 1) {
    if (nums[i] != val) {
      nums[x] = nums[i];
      x += 1;
    }
  }
  return x;
}
