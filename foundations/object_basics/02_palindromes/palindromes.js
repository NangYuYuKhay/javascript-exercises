const palindromes = function (str) {
    let re = /[\W_]/g
    const cleaned = str.toLowerCase().replace(re , '')
    const reversed = cleaned.split("").reverse().join('')
    return cleaned === reversed
};

// Do not edit below this line
module.exports = palindromes;
