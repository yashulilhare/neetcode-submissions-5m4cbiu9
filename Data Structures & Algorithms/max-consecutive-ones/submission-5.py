class Solution:
    def findMaxConsecutiveOnes(self, nums: List[int]) -> int:
        streak , max = 0,0;
        for i in range(len(nums)):
            if nums[i] == 1:
                streak = streak+1;
                if max < streak:
                    max = streak
            else:
                streak = 0 ;
                if (len(nums) - i) + 1 < max:
                    return max;
        return max
        