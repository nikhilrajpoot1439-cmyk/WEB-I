const cars = ["BMW", "Volvo", "Saab", "Dodge"];

let i = 3;
let len = cars.length;
let text = "";
for (; i < len; i++) {
    text += cars[i] + "<br>";
}
document.write(text);