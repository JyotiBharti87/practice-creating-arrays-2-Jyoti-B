
let helloArray = Array(7).fill("Hello"); // Array with size of seven , filled slots with string "Hello"
console.log(helloArray);

let helloArray2 = Array(7).fill(2); // Array with size of seven , filled slots with string 2
console.log(helloArray2);


let calculation = Array(5); //Array with the size of 5

for (let i = 0; i < 5; i++) {  // for loop checking i value ,if it's less than 5 , increasing value by multiplying by 10
  calculation[i] = i * 10;
}

console.log(calculation);