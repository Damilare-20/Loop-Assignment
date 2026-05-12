const myArr = [10, 40, "Apple", 21, 42, 11, 56, 40, "Banana"];

let oddSum = 0;
let oddNumbers = "";

for (let i = 0; i < myArr.length; i++) {
  if (isNaN(myArr[i])) {
    console.log(`Non-Numbers: ${myArr[i]}`);
  } else {
    if (myArr[i] % 2 === 1) {
      oddSum += myArr[i];
      oddNumbers += myArr[i] + " ";
    }
  }
}

console.log(`Odd Numbers in the array are: ${oddNumbers}`);
console.log(`The sum of Odd Numbers in the array is: ${oddSum}`);
