
let letterSearch = ['non', 'asal', 'banan', 'olma', 'aziza', 'Gul', 'mashina'];

let nBor = [];
let nYoq = [];

for (let soz of letterSearch) {
  if (soz.includes('n')) {
    nBor.push(soz);
  } else {
    nYoq.push(soz);
  }
}

console.log(nBor, "'n' harfi ishtirok etgan so‘zlar");
console.log(nYoq, "'n' harfi ishtirok etmagan so‘zlar");

