// <!------chapter 10 11 ----->
 
//  i)
// const city = prompt("enter your city name;").trim().toLowerCase();
// if (city ==="karachi"){
//     alert ("welcome to city of ligts")
// } else{ 
//     alert("welcome")
// }


// 2)

// const gender = prompt("enter your gender male/female")
// if( gender === "male"|| gender === "m"){
//     alert("good morning sir")}
//     else if( gender === "female" || gender === "f")
// alert("good morning ma'am." )
// else { 
//     alert("good morning")}

// 3)

// const color = prompt("signal color?(red / yellow / green)")
//     switch (color) {
//         case "red" :
//         alert("must stop")
//         break;
//         case "yellow":
//         alert ("ready to move");
//         break;
//         case "green":
//         alert("move now");
//         break;
//         default:
//         alert("invalid color")
//     }


// 4)

// const fuel = parseFloat(prompt("enter remaining fuel in litters:"));
// if (fuel < 0.25) {
//     alert("please refill the fuel in your care")
// }
// else{
//     alert("you have enough fuel");
// }


// 6)

// var a = 4
// if( ++a === 5){
//     alert("given condition for variable a is true")
// }

// b)

// var b = 82;
// if(b++ === 83){
//     alert("given condition for variable b is true")
// }

//  c)
// var c = 12 ;
// if( c++ === 13){
// alert("condition 1 is true")}

// // Ab c = 13
// if(c === 13){
//     alert("condition 2 is true")}

//     if( ++c < 14){
//         alert("condition 3 is true")
//     }

//     if (c === 14){
//         alert("condition 4 is true")
//     }

// d)
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }


// e)
// if (true){
//     alert("true")
// }

// if (false){
//     alert("false")
// }


// f)
// if ("car" < "cat"){
//     alert("car is smaller than cat")
// }

// 7)

//      String grade, remarks;

            // if (percentage >= 80) {
            //     grade = "A-one";
            //     remarks = "Excellent";
            // } else if (percentage >= 70) {
            //     grade = "A";
            //     remarks = "Good";
            // } else if (percentage >= 60) {
            //     grade = "B";
            //     remarks = "You need to improve";
            // } else {
            //     grade = "Fail";
            //     remarks = "Sorry";
            // }

            // // Display result
            // resultArea.setText(
            //     "===== MARKS SHEET =====\n" +
            //     "Total Marks: " + totalMarks + "\n" +
            //     "Marks Obtained: " + marksObtained + "\n" +
            //     "Percentage: " + String.format("%.2f", percentage) + "%\n" +
            //     "Grade: " + grade + "\n" +
            //     "Remarks: " + remarks
            // );



    //   8)      

// const secret = Math.floor(Math.random() * 10) + 1;
// const guess = parseInt(prompt("Guess number (1-10):"));

// if (guess === secret) {
//     alert("Bingo! Correct answer");
// } else if (guess === secret - 1 || guess === secret + 1) {
//     alert("Close enough to the correct answer");
// } else {
//     alert("Try again!");

// }

// 9)

// const num = parseInt(prompt("Enter a number:"));

// if (num % 2 === 0) {
//     alert(num + " is even.");
// } else {
//     alert(num + " is odd.");
// }


// // 10)
// const temp = parseFloat(prompt("Enter the temperature:"));

// if (temp > 40) {
//     alert("It is too hot outside.");
// } else if (temp >= 30) {
//     alert("The Weather today is Normal.");
// } else if (temp >= 20) {
//     alert("Today’s Weather is cool.");
// } else {
//     alert("OMG! Today’s weather is so Cool.");
// }


// // 11)
// const num1 = parseFloat(prompt("Enter first number:"));
// const operator = prompt("Enter operator (+, -, *, /, %):");
// const num2 = parseFloat(prompt("Enter second number:"));

// let result;

// switch (operator) {
//     case '+':
//         result = num1 + num2;
//         break;
//     case '-':
//         result = num1 - num2;
//         break;
//     case '*':
//         result = num1 * num2;
//         break;
//     case '/':
//         result = num1 / num2;
//         break;
//     case '%':
//         result = num1 % num2;
//         break;
//     default:
//         alert("Invalid operator!");
// }

// if (result !== undefined) {
//     alert(Result  $ {num1} $ {operator} $ {num2} = $ {result});
// }



// <!------chapter 12 13---->


function checkCharacter(char) {
    const code = char.charCodeAt(0);

    if (code >= 48 && code <= 57) {
        return "Number";
    } else if (code >= 65 && code <= 90) {
        return "Uppercase Letter";
    } else if (code >= 97 && code <= 122) {
        return "Lowercase Letter";
    } else {
        return "Other character";
    }
}

