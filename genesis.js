// //for variable decleration and result
// let name1 = "bassy"
// name2 = "zion"
// name3 = "wizzy"
// console.log(name2)
//example 2 for variable decleration using numbers
// let price = 500
//console.log(price)
//to write conditional statement if-else statment and also using camel case
// let currentprice = true
// if (currentprice) { console.log("this is the current price") }
// else { console.log("this is the old price") }
//to declare an array
// let names = ["dan", "ben", "joey"]
// let foods = ["beans", "okpa", "fufu"]
// let cars = ["benz", "lambo", "lexus"]
// console.log(names[0])
//to declare objects and to check key properties of the values of objects
// let student1 = { name: "dan", foods: "okpa", car: "lambo" }
// let student2 = { name: "joey", foods: "beans", car: "benz" }
// let student3 = { name: "ben", foods: "fufu", car: "lexus" }
// console.log(student1.name = ("jane"))
// console.log(student1.name, student2.name, student3.name)

// let agei = 20
// if (agei >= 20) { console.log("you are an adult") }
// else if (agei >= 18) {
//     console.log("you are a teenager")
// }
// else console.log("you are a minor")


// let city = "anambra"
// console.log(city)

// let isOnline = true
// if (isOnline) { console.log("access granted") }
// else { console.log("access denied") }
// this for concatination
// let firstName = "odinaka"
// let lastName = "daniel"
// let surname = "okoli"
// let fullName = firstName + " " + lastName + " " + surname
// console.log(firstName, lastName, surname)
// we can add a string to a concatinated value
// let firstname = "daniel"
// console.log("hello" + " " + firstname)

// let age = 22
// console.log("i am" + " " + age + " " + "years old")
// refernces of assigning one object to anoda object
// let obj1 = { name: "dan", }
// let obj2 = obj1
// console.log(obj2)
// obj1.name = "mike"
// console.log(obj1.name)
// console.log(obj2.name)
//using arithemetic operators
// let result = 7 % 3
// console.log(result)
// double equal sign dosent care about the type of data compared it with eg is as we use string for the second number
// console.log(5 == "5")
// // triple equal sign cares about the type of data compared it to with
// console.log(5 === 5)
// // // not equal to sign !
// console.log(5 != 3)
// // greater than equals to
// console
// //addition in assignment operators
// let score = 50
// score += 10
// score += 20
// score += 30
// score += 15
// score -= 20
// score *= 10
// score /= 2
// console.log(score)
// //to multiply two items using a declared variable
// let price = 5000
// let quantity = 10
// let product = "the product is" + " " + price * quantity
// console.log(product)
// //to didvide product to get price
// let division = product / price
// console.log(division)
// //logical opertors for (and operators)
// let aged = 18
// let hasId = true
// if (aged >= 18 && hasId) { console.log("access granted") }
// else console.log("access denied")
//nested if statement example
// let spend = 100

// if (spend >= 20) {
//     if (spend >= 50) {
//         if (spend >= 100) {
//             console.log("shipping is free")
//         }
//         else console.log("shipping is 1")
//     }
//     else console.log("shipping is 2")

// }
// else console.log("shipping is 10")


// //logical operrators for (or operators)
// let day = "sunday"
// if (day === "saturday" || day === "sunday") { console.log("it is the weekend") }
// else console.log("omo na midweek we de oh")
//NOT LOGICAL OPERATOR
// let isLoggedIn = false
// if (!isLoggedIn) { console.log("not logged in") }
// else console.log("logged in")
// //multiple logical operator
// let ageNo = 16;
// let hasTicket = false;
// let isVip = true
// let isBanned = false
// if ((ageNo >= 18 && hasTicket) || isVip) {
//     if (!isBanned) { console.log("access granted") }
//     else { console.log("access denied : banned user") }
// }
// else { console.log("access denied") }

// if (ageNo >= 18 && !hasTicket) { console.log("entry denied") }
// else (console.log("entry granted"))
// //example 2 multiple logical operator

// let isLoggedin = false
// let ispreniumUser = false
// let hasDownloadCode = false
// let IsSuspended = false
// if ((isLoggedin && ispreniumUser || hasDownloadCode)) {
//     if (IsSuspended) { console.log("download not granted: suspended ") }
//     else { console.log(" download granted") }
// }
// else console.log("access denied")

// // assignment
// let name1 = "jordan"
// let Age1 = 18
// let isMember1 = true
// let hasCoupon1 = true
// let isbanned1 = false
// let ticketPrice1 = 60

// //checking if the account is banned
// if (isbanned1) {
//     console.log(name1 + " is not allowed cause u are banned")
// } else {
//     if (Age1 >= 18) {
//         console.log(name1 + "is allowed to enter the movie"); {
//             if (isMember1 && ticketPrice1 > 50 || hasCoupon1) {
//                 ticketPrice1 = ticketPrice1 - 15
//                 console.log("discount applied")
//             } else {
//                 console.log("no discount applied")
//             }
//             console.log("final ticketprice is" + " " + ticketPrice1)
//         }
//     } else console.log(name1 + " cannot enter because he  is not up to 18")
// }











// let name = "Jordan";
// let Age = 18;
// let isMember = false;
// let hasCoupon = false;
// let isbanned = false;
// let ticketPrice = 60;

// // First layer: banned check
// if (isbanned) {

//     console.log(name + " cannot enter the movie");

// } else {

//     // Second layer: age check
//     if (Age >= 18) {

//         console.log(name + " is allowed to enter the movie");

//         // Third layer: discount check
//         if ((isMember && ticketPrice > 50) || hasCoupon) {

//             ticketPrice = ticketPrice - 15;
//             console.log("Discount applied");

//         } else {

//             console.log("No discount applied");

//         }

//         console.log("Final ticket price is " + ticketPrice);

//     } else {

//         console.log(name + " cannot enter because age is below 18");

//     }
// }
// if, else, elseif statement in result grading
// let scoreNo = 59
// if (scoreNo >= 70) { console.log("score grade A") }
// else if (scoreNo >= 60) { console.log("score grade b") }
// else if (scoreNo >= 50) { console.log("score grade c") }
// else { console.log("you failed") }
// //example 2
// let age = 18
// if (age >= 18) { console.log("you are an adult") }
// else if (age >= 13) { console.log("you are a teenager") }
// else { console.log("you are a kid") }
// loop
// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
//example for loop
// for (let i = 1; i <= 5; i++);
// {
//     console.log(i)
// }
//assignment no 1
// let sum = 0;
// for (let i = 3; i <= 30; i++) {
//             if (i % 3 === 0) {
//                         sum += i;
//             }
// }
// console.log(sum)

// assignment no 2
// let score = 0
// for (let i = 1; i <= 50; i++) {
//             if (i % 2 == 0) {
//                         score++
//             }
// }
// console.log(score)

//&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&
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
// let sum = 1
// for (let i = 1; i <= 5; i++) {
//             sum *= i
// }
// console.log(sum)

// let largestNo = 0
// for (let i = 1; i < 30; i++) {
//     if (i % 4 == 0) {
//         if (largestNo > i) {
//             largestNo = i
//         }

//     }
// }
// console.log(i)
//$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
//assignment no 1
// FOR FUNCTION DECLERATION
// function student(name, score) {
//             message = name + " scored " + score + "/100"
//             return message;
// }
// console.log(student("Ada", 87))



//FOR FUNCTION EXPRESSION
// let student = function (name, score) {
//             message = name + " scored " + score + "/100"
//             return message;
// }
// console.log(student("Ada", 87))



//assignment no 2
// let calculategrade = (score, maxScore) => {
//             maxScore = (score / maxScore) * 100

//             if (maxScore >= 70)
//                         grade = "you scored" + " A ";

//             else if (maxScore >= 60)
//                         grade = "you scored" + " B";

//             else if (maxScore >= 50)
//                         grade = "you scored" + " C";

//             else {
//                         grade = "OMO YOU DON FAIL OH";
//             }
//             return grade;
// }
// console.log(calculategrade(70, 100))
// console.log(calculategrade(60, 100))
// console.log(calculategrade(50, 100))
// console.log(calculategrade(49, 100))

// console.log(a)
// let a = 100
// console.log(a)



// function meanStudents(a, b, c, d, e,) {
//             average = (a + b + c + d + e) / 5
//             return average;
// }
// console.log(meanStudents(10, 20, 30, 20, 20,))

// let Highestno = (arr) => {

//             let Highestno = arr[0]

//             for (let i = 0; i < arr.length; i++) {
//                         if (arr[i] > Highestno) {


//                                     Highestno = arr[i]

//                         }

//             }
//             return Highestno

// }
// console.log(Highestno([80, 20, 30, 40, 50]))

// function highestno(array) {
//             let max = array[0]
//             for (let i = 0; i < array.length; i++) {
//                         if (array[i] < max)
//                                     max = array[i]
//             }
//             return max
// }
// console.log(highestno([200, 50, 100, 30]))

// // my own example
// function factorialvalue(n) {
//             n = i * (i - 1)
//             for (let i = 1; i >= 1; i--) {
//                         product *= i
//             }
//             return n
// }
// console.log(factorialvalue(5))


// for (let i = 5; i >= 1; i--) {
//             console.log(i)
// }

//write a function that takes a non-negative integer n and returns its factorial. the factorial of n (written as n!) is the product of all
// positive integers from 1 to n. bh convention , 0! = 1. if n is negative, throw an error
//exaples: factorial (5) n 120


// function factorialvalue(n) {
//             if (n < 0) {
//                         throw new Error("this is not a positive factorial")
//             }
//             if (n === 0) {
//                         return 1;
//             }
//             let product = 1;
//             for (let i = 1; i <= n; i++) {
//                         product *= i
//             }
//             return product
// }
// console.log(factorialvalue(1));
// console.log(factorialvalue(3));
// console.log(factorialvalue(5));

// let array = [2, 3, 5, 4, 9, 7]
// console.log(array[0])
// console.log(array)
// console.log(array.push(10))
// console.log(array)
// console.log(array[0])
// console.log(array[array.length - 1])


// let array = [2, 3, 5, 4]
// for (let i = 0; i < array.length; i++) {
//             (array[i] = array[i] * array[i])
//             console.log(array[i])

// }


// function findsquareroot(arr) {
//             let arra = [];
//             for (let i = 0; i < arr.length; i++) {
//                         arra[i] = arr[i] * arr[i]
//             }
//             return arra
// }
// console.log(findsquareroot([2, 7, 9, 5]))

//MAPPING
// let numbers = [{ val: 50 }, { val: 30 }, { val: 100 }]
// let highestno = Math.max(...numbers.map(numbers => numbers.val))
// console.log(highestno)

// numbers.map(i => console.log(i * i))

// let array = [10, 20, 40]
// let highestno = array[0]
// for (let i = 0; i < array.length; i++) {
//             if (array[i] > highestno) {
//                         highestno = array[i]
//             }
// }
// console.log(highestno)

