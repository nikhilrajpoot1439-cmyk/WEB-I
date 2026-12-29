// Reverse String using  for loop
const input = prompt("ENter a String :");
let reverse = "";
for (let i = input.length-1; i >= 0; i--)
{
    reverse += input[i] ;
}

document.write("Reversed String :" +reverse);