class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        const record = [];
        let res  = 0;

        for (const op of operations){
            if(op === '+'){
                const topValue = record.pop()
                const sum = record[record.length -  1] + topValue;
                record.push(topValue);
                record.push(sum);
                res += sum;
            }else if(op === 'D'){
                const topValue = record[record.length-1]
                record.push(topValue * 2);
                res += topValue * 2;
            }else if(op === 'C'){
                const topValue = record.pop();
                res -= topValue;
            }else{
                record.push(parseInt(op));
                res += parseInt(op)
            }
        };
        return res;
    }
}
