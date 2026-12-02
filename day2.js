const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin });

const pattern = "roygbv";

function measureDistance(pattern, startPoint, finishPoint) {
  const startIndex = pattern.indexOf(startPoint);
  const finishIndex = pattern.indexOf(finishPoint);

  const distance = finishIndex - startIndex;
  if (distance <= 0) {
    return distance + 6;
  }
  else {
    return distance;
  }
}

function calculateDistanceForProgram(program) {
  let totalDistance = 0;
  let startPoint = pattern[0];
  for (const step of program) {
    totalDistance += measureDistance(pattern, startPoint, step);
    startPoint = step;
  }
  return totalDistance;
}

function rearrangeProgram(program) {
  const rotatedPattern = pattern.slice(1) + pattern[0];
  let newProgram = Array.from(program).toSorted((a,b) => rotatedPattern.indexOf(b) - rotatedPattern.indexOf(a)).join("");
  return newProgram;
}

rl.on('line', line => {
  const program = line.trim();
  let totalDistancePart1 = calculateDistanceForProgram(program);

  console.log("Total distance - part 1:", totalDistancePart1);

  const rearrangedProgram = rearrangeProgram(program);
  let totalDistancePart2 = calculateDistanceForProgram(rearrangedProgram);

  console.log("Total distance - part 2:", totalDistancePart2);
});

