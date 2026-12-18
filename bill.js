// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text into a number
const bill = Number(billText);

// Find the leftover amount
const leftover = bill % friends;

// Calculate each friend's share
const share = (bill - leftover) / friends;

// Check if the number of friends is even
const isEven = friends % 2 === 0;

// Check if the wallet has enough money
const canPay = wallet >= share && bill > 0;

// Check if the bill is exactly 87
const isBillCorrect = bill === 87;

// Convert invalid text into a number
const invalidNumber = Number("ten");

// Print results
console.log("Total bill:", bill);
console.log("Number of friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Is friends count even?", isEven);
console.log("Can wallet pay the share?", canPay);
console.log("Is bill exactly 87?", isBillCorrect);
console.log('Number("ten"):', invalidNumber);

// Number("ten") returns NaN because "ten" is not a valid numeric string.