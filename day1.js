const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin });

const numbersCount = new Map();
rl.on('line', line => {
  const number = parseInt(line);
  let count = numbersCount.get(number) ?? 0;
  count += 1;
  numbersCount.set(number, count);
}).on('close', () => {
  //console.log(numbersCount);
  let orderedList = [];
  numbersCount.forEach((value, key) => {
    let insertIndex = 0;
    for (const entry of orderedList) {
      if (value >= entry[1]) {
        break;
      }
      insertIndex += 1;
    }
    orderedList.splice(insertIndex, 0, [key, value]);
  });
  console.log("Part 1:", orderedList.slice(0, 3).reduce((a, c) => a * c[0], 1));
  console.log("Part 2:", orderedList.slice(-3).reduce((a, c) => a * c[0], 1));
});
