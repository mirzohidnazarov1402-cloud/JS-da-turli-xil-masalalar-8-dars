// 1-masala
// ?

// function strCompare(arr) {

//   for (let i = 0; i < arr.length; i++) {
    
//   }
// }

// console.log(strCompare(["32javaScript11"]));
// console.log(strCompare(["17javaScript28"]));



// 2-masala 

// function lets(arr) {
// let count = []
//     for (let i = 0; i < arr.length; i++) {
//       if(arr[i][0] === "b")  {
//         count.push(arr[i])
//       }
//     }
//     return count
// }

// console.log(lets(["exam", "board", "right", "black"]));



// 3-masala   
// ?

// function doubleChar(arr) {
//   let result = []

//   for (let i = 0; i < arr.length; i++) {
//     if(arr[i] === arr[i])  {
//       result.push(arr[i])
//     }
//   }
//    return result
// }

// console.log(doubleChar(["String"]));
// console.log(doubleChar(["Hello World!"]));



// 4-masala

// function stringToArray(str, num) {
//   let result = []

//   for (let i = 0; i < num; i++) {
//     result.push(str[i])
//   }
//   return result
// }

// console.log(stringToArray('Hello', 3));
// console.log(stringToArray('Hello', 2));



// 5-masala

function testJackbot(arr) {
  let result = arr[0]

  for (let i = 0; i < arr.length - 1; i++) {
    if(result === arr[i + 1]) {
      result = true
    } else {
      result = false
    }
  }
  return result
}

console.log(testJackbot(["@", "@", "@", "@"]));
console.log(testJackbot(["abc", "abc", "abs", "abc"]));
console.log(testJackbot("FF", "FF", "FF", "TT"));


