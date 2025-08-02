// chapter 5

var a = 3;
var b= 5;
var c= a + b;
console.log("sum of" + a + "and" + b + "is" + c )

// subtraction
var a = 5;
var b= 3;
var c= a - b;
console.log("subtraction of" + a + "and" + b + "is" + c )


// / multiplication
var a = 5;
var b= 3;
var c= a * b;
console.log("multiplication of" + a + "and" + b + "is" + c )

// Division
var a = 3;
var b= 5;
var c= a / b;
console.log("Division of" + a + "and" + b + "is" + c )

// Question no 3

var num;
console.log("Value after variable declaration is:" + num)

var num = 5;
console.log("Initial Value:" + num);

var i =5;
var num = ++i;
console.log(num);

var i =5;
var num = ++i ;
console.log("Value after increment is:" + num);

var i = 5;
var num = i + 7;
console.log("Value after addition is:" + num);


var i = 5;
var num = --i;
console.log(num);

var i = 5;
var num = --i;
console.log("Value after decrement is:" + num);

var i = 9;
var num = i % 3;
console.log(num);


var i = 9;
var num = i % 3;
console.log("The remainder is:" + num);

// Question no 4

var movieTicket = 5;
var ticketPrice = 600 * movieTicket;
console.log("Total cost to buy " + movieTicket + " tickets to a movie is " + ticketPrice + " PKR")

// Question no 5
var n =4;
for (var i = 1; i <= 10; i++){
    console.log(n + " x " + i + " = "+ (n * i))
}

// Question no 6

var celsius = 22;
var farnheit = (celsius * 9/5) +32;
console.log (celsius + "°C  is " + farnheit + " °F")

var farenheit = 33;
var celsius2 = (farenheit2 - 32) * 5/9;
console.log(farenheit2 + " °F is " + celsius2 + " °C ")
