//problem //

let intervalsA = [[9, 11], [13, 15], [18, 20]];
let intervalsB = [[10, 12], [14, 16], [17, 18]];

let allIntervals = [...intervalsA, ...intervalsB];

let sortedIntervals = allIntervals.sort((a, b) => a[0] - b[0]);
let result = [sortedIntervals[0]];

for (let i = 1; i < sortedIntervals.length; i++) {
    let current = sortedIntervals[i];
    let previous = result[result.length - 1];

    if (current[0] <= previous[1]) {
        previous[1] = Math.max(previous[1], current[1]);
    } else {
        result.push(current);
    }
}

console.log(result);