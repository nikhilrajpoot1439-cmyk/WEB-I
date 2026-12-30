const numbers = [1,2,3,4,2,5,6,1,7,8,9,5,];
const uniqueNumbers =  [];
numbers.forEach(function(number)
 {
if(!uniqueNumbers.includes(number))
     {
    uniqueNumbers.push(number);
}

})  ;

document.write("Array after removing duplicates : " , uniqueNumbers);