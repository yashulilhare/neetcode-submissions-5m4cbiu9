class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let currentStreak = 0,
            max = 0;
        nums.forEach((num) => {
            if (num === 1) {
                currentStreak = currentStreak + 1;
                if (max < currentStreak) max = currentStreak
            } else {
                currentStreak = 0;
            }
        })
        return max
    }
}
