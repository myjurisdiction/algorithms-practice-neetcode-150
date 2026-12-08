// very interesting problem

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequency = function (nums, k) {
  nums.sort((a, b) => a - b);

  let left = 0;
  let right = 0;
  let maxFreq = 0;
  let sum = 0;
  let target = -1;

  while (right < nums.length) {
    target = nums[right];
    sum += nums[right];

    while ((right - left + 1) * target - sum > k) {
      sum -= nums[left];
      left++;
    }

    maxFreq = Math.max(maxFreq, right - left + 1);
    right++;
  }

  return maxFreq;
};

{
  const nums = [1, 2, 4];
  const k = 5;
  console.log(maxFrequency(nums, k));
}

{
  const nums = [1, 4, 8, 13];
  const k = 5;
  console.log(maxFrequency(nums, k));
}

{
  const nums = [3, 9, 6];
  const k = 2;
  console.log(maxFrequency(nums, k));
}
