// Practice Binary Search Algorithm

class Solution {
  /**
   * @param {number[]} piles
   * @param {number} h
   * @return {number}
   */

  // naive approach
  minEatingSpeed(piles, h) {
    let rate = 1;
    while (true) {
      let timeTaken = 0;

      for (let pile of piles) {
        timeTaken += Math.ceil(pile / rate);
      }

      if (timeTaken <= h) {
        break;
      }

      rate += 1;
    }

    return rate;
  }

  // apply binary search and make it optimised
  minEatingSpeedOptimised(piles, h) {
    let left = 1,
      right = 1,
      speed = undefined,
      totalSpeed = undefined,
      result = undefined;

    piles.forEach((pile) => {
      if (pile > right) {
        right = pile;
      }
    });

    result = right;

    while (left <= right) {
      speed = left + Math.floor((right - left) / 2);
      totalSpeed = 0;

      for (let pile of piles) {
        totalSpeed += Math.ceil(pile / speed);
      }

      if (totalSpeed <= h) {
        result = speed;
        right = speed - 1;
      } else {
        left = speed + 1;
      }
    }

    return result;
  }

  findMin(nums) {
    let left = 0;
    let right = nums.length - 1,
      mid = undefined;

    while (left < right) {
      mid = left + Math.floor((right - left) / 2);
      if (nums[mid] > nums[right]) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    return nums[left];
  }

  search(nums, target) {
    let left = 0,
      right = nums.length - 1;

    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);

      if (nums[mid] > nums[right]) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    const pivot = left;

    //  do bs in left section
    left = 0;
    right = pivot - 1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (nums[mid] === target) {
        return mid;
      }

      if (target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }

    // do bs in right section
    left = pivot;
    right = nums.length - 1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (nums[mid] === target) {
        return mid;
      }

      if (target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }

    return -1;
  }

  searchMatrix(matrix, target) {
    let top = 0;
    let bottom = matrix.length - 1;

    while (top < bottom) {
      const middleRow = top + Math.floor((bottom - top) / 2);

      const middleRowLeftMost = matrix[middleRow][0];
      const middleRowRightMost =
        matrix[middleRow][matrix[middleRow].length - 1];

      if (target < middleRowLeftMost) {
        bottom = middleRow - 1;
      } else if (target > middleRowRightMost) {
        top = middleRow + 1;
      } else {
        break;
      }
    }

    const targetRowIndex = top + Math.floor((bottom - top) / 2);
    if (targetRowIndex === -1) {
      return false;
    }
    const targetRow = matrix[targetRowIndex];

    let left = 0,
      right = targetRow.length - 1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);

      if (targetRow[mid] === target) {
        return true;
      }

      if (target < targetRow[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }

    return false;
  }
}

const s = new Solution();

// console.log(s.minEatingSpeedOptimised([1, 4, 3, 2], 9));
// console.log(s.minEatingSpeedOptimised([25, 10, 23, 4], 4));
// console.log(s.minEatingSpeedOptimised([1000000000, 1, 1], 5)); // importasnt example

// console.log(s.findMin([3, 4, 5, 6, 1, 2]));

// console.log(s.search([3, 4, 5, 6, 1, 2], 1));
// console.log(s.search([3, 5, 6, 0, 1, 2], 4));
// console.log(s.search([1], 1));

const matrix = [
    [1, 2, 4, 8],
    [10, 11, 12, 13],
    [14, 20, 30, 40],
  ],
  target1 = 10,
  target2 = 15;

const matrix2 = [[1], [3]];
const target3 = 0;

// console.log(s.searchMatrix(matrix, target2));
console.log(s.searchMatrix(matrix2, target3));
