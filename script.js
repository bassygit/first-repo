// // assignment no 1
// let number = 0
// for (let i = 1; i <= 30; i++) {
//             if (i % 2 == 0) {
//                         console.log(i)
//             }
//             else if (i % 3 == 0) {
//                         console.log(i)
//             }
//             else {
//                         console.log(i)
//             }

// }

// // // assignment no 2
// let num = [3, -2, 7, -5, 0, 4]
// let positiveCount = 0
// let negativeCount = 0
// for (let i = 0; i < num.length; i++) {
//             if (num[i] > 0) {
//                         positiveCount++;
//             }
//             else if (num[i] < 0) {
//                         negativeCount++;
//             }
// }
// console.log("positive is" + " " + positiveCount + " " + "negative is" + " " + negativeCount)



// // // assignment no 3
// let arrr = [4, 8, 6, 10, 2]
// let average = arrr[2]
// for (let i = 0; i < arrr.length; i++) {
//             if (arrr[i] > average) {
//                         console.log(arrr[i])
//             }
// }


// // // assignment no 4
// let numbers = 1
// for (let i = 1; i <= 15; i++) {
//             if (i % 2 == 0) {
//                         console.log("even")
//             }
//             else {
//                         console.log("odd")
//             }
// }

// // // assignment no 5
// array = [1, 3, 5, 3, 7]
// let duplicate = []
// for (i = 0; i < array.length; i++) {
//             if (duplicate.includes(array[i])) {
//                         console.log(array[i])
//             } else {
//                         duplicate.push(array[i])
//             }
// }

// // // assignment no 6
// let arrays = [12, 5, 8, 130, 44]
// let largestCount = 0
// for (let i = 0; i < arrays.length; i++) {
//             if (arrays[i] > 10) {
//                         console.log(arrays[i])
//             }
// }

// // assignment no 7
// let word = "education"
// let vowels = "aeiou"
// let counter = 0
// function countVowels(word) {
//             for (let i = 0; i < word.length; i++) {
//                         if (vowels.includes(word[i])) {
//                                     counter++
//                         }
//             }
//             return counter;
// }
// console.log(countVowels("education") + " " + "vowels")


// // assignment no 8
// let arr = [15, 3, 22, 1, 9]
// let smallestNumber = arr[0]
// for (let i = 0; i < arr.length; i++) {
//             if (arr[i] < smallestNumber) {
//                         smallestNumber = arr[i]
//             }
// }
// console.log(smallestNumber)

// // assignment no 9
// for (let i = 0; i <= 100; i++) {
//             if (i % 5 === 0 && i % 10 !== 0) {
//                         console.log(i)
//             }
// }

// // assignment no 10
// array = [2, 4, 2, 6, 2, 8]
// let countN = 0
// let targetNo = 2
// for (i = 0; i < array.length; i++) {
//             if (array[i] === targetNo) {
//                         countN++;
//             }
// }
// console.log(countN + " " + "times")

// // assignment no 11
// let totalsum = 0
// for (let i = 1; i <= 20; i++) {
//             totalsum += i
// }
// console.log(totalsum)



// // assignment no 12
// let multiply = 1
// for (let i = 1; i <= 5; i++) {
//             multiply *= i
// }
// console.log(multiply)

// // assignment no 13
// for (let i = 1; i <= 10; i++) {
//             if (i % 2 === 0) {
//                         console.log(i + "^" + (i * i))
//             } else {
//                         console.log(i)
//             }
// }


// // assignment no 14
// let summ = 0
// for (let i = 1; i <= 30; i++) {
//             if (i % 3 === 0) {
//                         console.log(i)
//                         summ += i
//             }
// }
// console.log(summ)


// //assignment no 15
// let numbersN = [200, 150, 300, 100]
// let sum = 0
// for (let i = 0; i < numbersN.length; i++) {
//             sum += numbersN[i]
// }
// console.log(sum)


// just a change 
let sum = 1
for (let i = 1; i <= 5; i++) {
            sum *= i
}
console.log(sum)
