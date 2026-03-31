class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        const record = [];

        operations.forEach((operation) => {

            if(Number(operation)){
                record.push(Number(operation))
            }else{
                const currentLength = record.length;
                switch(operation){
                    case '+': {
                        if(currentLength < 2){record.push(record[0])}
                        else{
                            record.push(record[currentLength - 1] + record[currentLength -2])
                        }
                    };
                    break;
                    case 'D':{
                        if(currentLength === 0){
                            record.push(0)
                        }else{
                            record.push(record[currentLength - 1] * 2)
                        }
                    }break;
                    case "C" : {
                        record.pop()
                    }
                }
            }
        });
        return record.reduce((acc, current) => { return acc + current}, 0)
    }
}
