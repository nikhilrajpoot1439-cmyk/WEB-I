// // let a = 1;
// // do{
// //     document.write('Nikhil');
// //     document.write("<br>");
// //     a++ ;
// // } while(a <= 10)

    









// // For Each Loop

// let a = ['ram' , 'sajil ', 'shayam'] ;
// a.forEach(function(name){

// document.write(name +"<br>")
// });


// 

const word = ['apple' , 'orange', 'bananan' , 'mango', 'litchi']
word.forEach(function (word, index, array)
{
    array[index] = word.toUpperCase();
}) ;
document.write(word);