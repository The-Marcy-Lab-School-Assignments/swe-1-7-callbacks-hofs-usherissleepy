// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((value, index) => {
    console.log(`Value: ${value}, index: ${index}.`)
  })
};

const makePeopleHappy = (people) => {
  people.forEach((person) => {
    person.isHappy = true
  })
};

const getEvenNumbers = (numbers) => {
  const evenNumbers = numbers.filter((num) => {
  return num % 2 === 0
  })
  return evenNumbers
};

const doubleEveryNumber = (numbers) => {
  const doubled = numbers.map((num) => {
    return num * 2
  })

  return doubled
};

const convertToBooleans = (arr) => arr.map(Boolean);

// Create your own Higher Order Functions:
const myForEach = (arr, callback) => {
  for(let i = 0; i < arr.length; i++) {
    callback(arr[i])
  }
 };

const myMap = (arr, transform) => {
  const result = [];

  for (let i = 0; i < arr.length; i++){
    result.push(transform(arr[i]))
  }
  return result;
 };

const myFilter = (arr, test) => {
  const result = []
  for (let i = 0; i < arr.length; i++){
    if(test (arr[i])) {
      result.push(arr[i])
    }
  }
  return result
 };

const myFind = (arr, test) => {
  for(let i = 0; i < arr.length; i++) {
    if (test(arr[i])){
      return arr[i]
    }
  }
  return undefined
 };

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
