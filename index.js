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

// function testJackbot(arr) {
//   let result = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if(result !== arr[i]) {
//       return false;
//     } 
//   }
//   return true;
// }

// console.log(testJackbot(["@", "@", "@", "@"]));
// console.log(testJackbot(["abc", "abc", "abs", "abc"]));
// console.log(testJackbot(["FF", "FF", "FF", "TT"]));




// 6-masala 

// function getStringLength(arr) {
// let boshi = 0
// let markazi = 0
// let oxiri = 0

// for (let i = 0; i < 1; i++) {
//   boshi += arr[i].length
// }
// for (let i = 1; i < 2; i++) {
//   markazi += arr[i].length
// }
// for (let i = 2; i < 3; i++) {
//   oxiri += arr[i].length
// }
// return [boshi, markazi, oxiri] 
// }

// console.log(getStringLength(["cat", "dog", "duck"]));



// 7-masala

// function getString(arr) {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     let word = arr[i];
//     let hasNumber = false;

//     for (let j = 0; j < word.length; j++) {
//       if (word[j] >= "0" && word[j] <= "9") {
//         hasNumber = true;
//         break; 
//       }
//     }

//     if (!hasNumber) {
//       result.push(word);
//     }
//   }

//   return result;
// }

// console.log(getString(["salom", "a12", "b", "3d3"])); 



// 8-masala

// let arr = [12, 33, 25, 7, 97, 4]

// for (let i = 0; i < arr.length - 1; i++) {
//   for (let j = 0; j < arr.length - 1; j++) {
//     if(arr[j] > arr[j + 1]) {
//       let result = arr[j]
//       arr[j] = arr[j + 1] 
//       arr[j + 1] = result
//     }
//   }
// }

// console.log(arr);
