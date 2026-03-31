class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        // we have nums of 0 an 1s
        // 0 = 0 and 1 = 1
        let count  = 0;
        let streak  = 0;
        for(let i = 0; i < nums.length ; i++){
            if(nums[i] === 1){
                count = count + 1;
            }else{
                if(count > streak){
                    streak = count;
                }
                count = 0
            }
        }
        return Math.max(streak, count);
    }
}
