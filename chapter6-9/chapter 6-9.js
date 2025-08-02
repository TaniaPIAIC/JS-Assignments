// Chapter no 6-9

// Question no 1

var a =10

document.write("Result: <br>");
document.write("The value of a is :" + a );

document.write("The value of ++a is :" + ++a  + "<br>");
document.write("Now the value of a is:" + ++a + "<br>");

document.write("the value of a++  is: " + a++ + "<br>" )
document.write("Now the value of a is" + a++ + "<br>")

document.write("The value of --a is:" + --a + "<br>")
document.write("Now the value of a is:" + --a + "<br>")

document.write("The value of a-- is:" + a-- + "<br>")
document.write("Now the value of a is:" + --a + "<br>")


// Question no 2

var a = 2;
var b = 1;
var result = --a ;
document.write("a is " + result)

var a = 2;
var b = 1;
var result = --a - --b;
document.write("b is " + result)

var a = 2;
var b =1;
var result = --a - --b + ++b;
document.write("result is " + result)

var a =2;
var b = 1;
var result = --a - --b + ++b + b--;
document.write("result is" + result)


// Question no 3

var name = prompt("What is your Name?");
alert("Hi! " + name)

// Question no 4