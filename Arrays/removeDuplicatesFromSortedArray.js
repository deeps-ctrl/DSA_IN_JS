// Leetcode question url - https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/

function removeDuplicates(nums) {
  let unique = 0;
  for (let i = 0; i < nums.length; i += 1) {
    if (nums[i] > nums[unique]) {
      unique += 1;
      nums[unique] = nums[i];
    }
  }
  return unique + 1;
}
