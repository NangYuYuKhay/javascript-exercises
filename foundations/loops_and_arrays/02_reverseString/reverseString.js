const reverseString = function(string) {
    let newString =""
    let arr = string.split('')
    for( i = arr.length-1 ; i >= 0 ; i--){
        newString += arr[i]
    }
    return newString
};

// Do not edit below this line
module.exports = reverseString;
