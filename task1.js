function getaverage(numbers) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    let average = sum / numbers.length;
    return average.toFixed(2);
}
let nums = [7, 9, 11];
let result = getaverage(nums);
console.log("average: " + result);