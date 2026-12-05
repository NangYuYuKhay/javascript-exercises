const convertToCelsius = function(fahrenheit) {
  let degreeInCelsius = (fahrenheit-32)*(5/9)
  return Math.round(degreeInCelsius*10)/10
};

const convertToFahrenheit = function(celsius) {
  let degreeInFahrenheit = celsius * (9/5) +32
  return Math.round(degreeInFahrenheit*10)/10
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
