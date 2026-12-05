const sumAll = function (num1, num2) {
    if (!Number.isInteger(num1) || !Number.isInteger(num2)) {
        return "ERROR";
    }
    if (num1 < 0 || num2 < 0) {
        return "ERROR";
    }
    if (num1>num2) {
        [num1, num2] = [num2, num1] //array destruction=> swap the values withing needing temp array
    }
    let range=[];
    for( i =num1 ; i<= num2; i++){
        range.push(i)
    }
    return range.reduce((sum,item)=> sum+ item,0);
};

// Do not edit below this line
module.exports = sumAll;
