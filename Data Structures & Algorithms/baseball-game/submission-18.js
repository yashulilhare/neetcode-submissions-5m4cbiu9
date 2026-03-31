class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        const record = [];

        for (let i = 0; i < operations.length; i++) {
            switch (operations[i]) {
                case '+': {
                    record.length < 2 ? record.push(record[record.length - 1]) : record.push(record[record.length - 1] + record[record.length - 2]);
                }
                    break;
                case 'D': {
                    record.length < 1 ? record.push(0) : record.push(record[record.length - 1] * 2)
                }
                    break;
                case 'C': {
                    record.pop()
                };
                    break;
                default: {
                    record.push(Number(operations[i]))
                }
            }
        }

        return record.reduce((acc, cur) => { return acc + cur }, 0)
    }
}
