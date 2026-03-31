class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        for(let i = 0; i<arr.length;i++){
            if(i===arr.length - 1){
                arr[i]= -1
            }
            else{
            const max = Math.max(...arr.slice(i + 1));
            arr[i] = max
            }
        }
        return arr;
    }
}
