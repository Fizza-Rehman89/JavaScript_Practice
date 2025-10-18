// console.log("This is my first javascript code ")
// const profile = {
//     name : 'Fizza',
//     posts : 125,
//     followers : 195,
//     following : 12,
//     description : 'This is linkdln post section of useer'
// }

// console.log(profile);
// console.log(typeof["profile"]);
// console.log(typeof profile["posts"]);

// // check whether the number is even or not 
// let a =1;
// if(a%2 == 0){
//     console.log("Number is even");
// }
// else{
//     console.log("Number is odd");
// }

// // Get user to input a number using prompt ("Enter a number ").
// //  Check if the number is a multiple of 5 or not?

// let number = prompt("Enter a number ");
// if(number%5 == 0){
//     console.log(number,"is the multiple of 5");
// }
// else{
//     console.log(number,"is not the number that is multiple of 5");
// }

// // write a code which can give grades to students according to their scores
// // 80 - 100 --> A , 70 - 89 --> B , 60 - 69 --> C, 50 - 59 --> D, 0 - 49 --> E


// let marks = prompt("Enter the marks of the student to check their grades");
// if(marks >= 80 && marks <= 100){
//     console.log("Your grade is A");
// }
// else if(marks >= 70 && marks <= 89){
//     console.log("Your grade is B");
// }
// else if(marks >= 60 && marks <= 69){
//     console.log("Your grade is C");
// }
// else if(marks >= 50 && marks <= 59){
//     console.log("Your grade is D");
// }
// else if(marks >= 0 && marks <= 49){
//     console.log("Your grade is E");
// }
// else{
//     console.log("Your grade is F")
// }

// // Loops exercise

// // Print all the even number from 0 to 100 

// for(let i=0; i <= 100 ; i++){
//     if(i%2 === 0){
//         console.log("number",i,"is an even number");
//     }
    
// }

// // create a game where you start with any random game number. Ask the user to keep guessing the game number until the user enters the correct value.
// let actNumber = 30;
// let game = Number(prompt("Enter a number : "));
// while(game !== actNumber){
//     game= Number(prompt("You entered wrong number. Please enter correct number: "));
// }
// console.log("Congratulations!! You enter the correct number");


// Strings example
// Prompt the user to enter their full name. Generate a user name for them based on the input. 
// Start username with , followed by their fullname and ending with the fullname length.

let fullname = prompt("Please enter your full name : ");
let username = "@"+fullname+fullname.length;
console.log(username);

// Arrays Example
// For a given array wit marks of students -> [85,97,44,37,76,60].
// Find the average marks of the entire students

let arr = [85,97,44,37,76,60];
let sum = 0;
let avg;
for(let marks of arr){
    sum += marks;  
}
    avg = sum/arr.length;
    console.log(`Avg marks of the entire class are ${avg} `);


    // For a given array with prices of 5 items -> [250,645,300,900,50]
    // All items have an offer of 10% OFF on them. Change the array to store final price after applying offer.

   
      

    // Arrays practice questions
    // Create an array to store companies ->  "Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"
    // Remove the first company from the array 

    let companyArray = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
    console.log("Deleted element is : ",companyArray.shift());
    console.log("New Array Will Be : ",companyArray);

    // Remove uber and add OLA in its place
    let replaceword = companyArray.splice(1,1,"OLA")
    console.log("Replace Uper with OLA : ", replaceword)

    // Add Amazon at the end
    let addnewword = companyArray.push("Amazon");
    console.log("After adding Amazon at the end : ", companyArray)


    // Functions Practice Questions
    // Create a function using "function" keyword That takes a string as an argument and returns the number of vowels in the string.

    function findVowels(a) {
        let count = 0;
        for(let str of a){
            if(str== 'a' || str=='e' || str=='i' || str=='o' || str=='o'){
                console.log(str , "is a vowel");
               count++;
            }
             
        }
        console.log("Count of vowel words are : ",count)
        return count;
    }
findVowels("I am Fizza Rehman");

// using arrow function
const findAndCountVowels = (v) => {
        let count = 0;
        for(let str of v){
            if(str== 'a' || str=='e' || str=='i' || str=='o' || str=='o'){
                console.log(str , "is a vowel");
               count++;
            }
             
        }
        console.log("Count of vowel words are : ",count)
        return count;
    }
findAndCountVowels("I am Fizza Rehman");
