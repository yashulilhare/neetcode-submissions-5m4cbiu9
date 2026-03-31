class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let currentStreak = 0;
        let max = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 1) {
                currentStreak = currentStreak + 1;
                if (max < currentStreak) max = currentStreak
            } else {
                currentStreak = 0;
                if ((nums.length - i) + 1 < max) return max
            }
        }
        return max
    }
}
