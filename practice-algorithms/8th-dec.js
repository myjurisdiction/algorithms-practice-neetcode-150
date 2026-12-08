// sliding window pattern practice

class Solution {
  /**
   * @param {string} s
   * @param {number} k
   * @return {number}
   */
  characterReplacement(s, k) {
    const window = new Map();
    let left = 0,
      right = 0;
    let maxLength = 0;
    const n = s.length;
    let maxCharCount = 0;

    for (; right < n; right++) {
      const currChar = s[right];
      const count = (window.get(currChar) ?? 0) + 1;
      window.set(currChar, count);

      maxCharCount = Math.max(maxCharCount, count);

      // current window length -> right - left + 1
      // current window -> 5, maxCharCount -> 2, k = 2 -> 5 - 2 = 3 and 3 > 2, meaning longest substring which contains only one distinct character does not hold true
      while (right - left + 1 - maxCharCount > k) {
        const currLeftChar = s[left];
        const leftCharCount = window.get(currLeftChar) ?? 0;

        if (leftCharCount > 0) {
          window.set(currLeftChar, leftCharCount - 1);
        } else {
          window.delete(currLeftChar);
        }

        left++;
      }

      if (right - left + 1 - maxCharCount <= k) {
        maxLength = Math.max(maxLength, right - left + 1);
      }
    }

    return maxLength;
  }

  minWindow(s, t) {
    if (s.length < t.length) {
      return "";
    }

    const window = new Map();
    let left = 0,
      right = 0;
    const res = [-1, -1];
    let maxLength = Infinity;
    let haveCount = 0;

    const needMap = new Map();

    for (let item of t) {
      needMap.set(item, (needMap.get(item) ?? 0) + 1);
    }

    const needCount = needMap.size;

    for (; right < s.length; right++) {
      const currChar = s[right];
      window.set(currChar, (window.get(currChar) ?? 0) + 1);

      if (
        needMap.has(currChar) &&
        window.get(currChar) === needMap.get(currChar)
      ) {
        haveCount++;
      }

      while (needCount === haveCount) {
        if (right - left + 1 < maxLength) {
          // meaning, if current window length > max length and which also satisfies the have === need conditionm
          res[0] = left;
          res[1] = right;
          maxLength = right - left + 1;
        }

        const leftChar = s[left];
        window.set(leftChar, (window.get(leftChar) ?? 0) - 1);

        if (
          needMap.has(leftChar) &&
          window.get(leftChar) < needMap.get(leftChar)
        ) {
          haveCount--;
        }

        left++;
      }
    }

    return maxLength === Infinity ? "" : s.slice(res[0], res[1] + 1);
  }

  lengthOfLongestSubstringKDistinct(s, k) {
    const window = new Map();
    let left = 0,
      right = 0;
    let result = 0;

    for (; right < s.length; right++) {
      const currChar = s[right];
      window.set(currChar, (window.get(currChar) ?? 0) + 1);

      while (window.size > k) {
        const leftChar = s[left];
        const leftCharCount = window.get(leftChar) ?? 0;

        if (leftCharCount === 1) {
          window.delete(leftChar);
        } else {
          window.set(leftChar, leftCharCount - 1);
        }

        left++;
      }

      result = Math.max(result, right - left + 1);
    }

    return result;
  }
}

const sol = new Solution();

// console.log(sol.characterReplacement("AAABABB", 1));
// console.log(sol.minWindow("OUZODYXAZV", "XYZ"));

const s = "eceba";
const k = 2;

console.log(sol.lengthOfLongestSubstringKDistinct(s, k));
console.log(sol.lengthOfLongestSubstringKDistinct("aa", 1));
console.log(sol.lengthOfLongestSubstringKDistinct("a", 0));
console.log(sol.lengthOfLongestSubstringKDistinct("abee", 1));

/**
 *
 */
