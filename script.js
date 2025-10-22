function findMaxValue(arrey) {
    if (arrey.lengh === 0) {
        return null;
    }
    let max = arrey[0];
    for (let i = 1; i < arrey.length; i++)
{
        if (arrey[i] > max) {
            max=arrey[i];
        }
    }  
    return max;  
}

let numbers1 = [3,4,-2,100,];
let numbers2 = [3,4,-2,100,-6,44];
let numbers3 = [3,4,-2,100,88,2];

console.log("Максимум", findMaxValue(numbers1));
console.log("Максимум", findMaxValue(numbers2));
console.log("Максимум", findMaxValue(numbers3));