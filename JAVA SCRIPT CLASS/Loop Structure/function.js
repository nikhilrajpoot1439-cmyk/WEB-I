// function hello(){
//     document.write("Good Morning")
// }
// fUNCTION cALL
// hello(); 

// function add ( a, b){
//  c = a+b ;
// //  document.write(c) ;
// return c ;
// }
// let result = add(5 ,6 ) ;
// document.write(result) ;

//NORMAL FUNCTION 

// function checkTemprature (temprature) {
//     if (temprature > 30)
//     {
//         console.log("Hot ! Its Too hot") ;
//     }
//     else if (temprature >= 20 && temprature <=30)
//     {
//         console.log("Warm : The Temprature is Comfortable") ;
//     }
//     else 
//     {
//         console.log("Cold : Its Chilly");
//     }
// }

//  checkTemprature(40);

// //  Expression Function

//  let x = function(){
//     document.write ("Sajil is very sexy guy in the class") ;
//     document.write("<br>") ;
//  } ;
//  x();

// //  Arrow Function

// let a = () => {
//     document.write("Hello I am arrow function")
// }
// a ();

/*
1. WAP to add two number using function taken input from user
2. WAP to check is the number is even or odd using functin
2. 


*/


function sum (){

    let x = parseInt (prompt("Enter First Number "));
    let y = parseInt (prompt("Enter Second Number")) ;
    z = x+y ;
    return z ;

}
 b = sum();
 document.write(b);
 document.write("<br>")

 function oddEven (){
    let a = parseInt (prompt("Enter Number for chech even odd "));
    if(a%2 == 0){
        document.write ("Even Number")
    }
    else{
        document.write("Odd Number")
    }
    
 }
 oddEven() ;