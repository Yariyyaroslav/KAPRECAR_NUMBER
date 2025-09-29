let arr = [];

function capricar() {
    for (let count = 10; count <= 9999; count++) {
        let num = Math.pow(count, 2);
        let str = num.toString();

        let mid = Math.floor(str.length / 2);

        let left = str.slice(0, mid);
        let right = str.slice(mid);

        left = parseInt(left || "0", 10);
        right = parseInt(right || "0", 10);
        let sum = left + right;

        if (sum === count) {
            arr.push(count);
        }
    }
}
function Kaprecar() {
    let arr = [];
    for (let count = 10; count <= 9999; count++) {
        let number = count;
        let square = number * number;

        let temp = number;
        let k = 0;
        while (temp > 0) {
            temp = Math.floor(temp / 10);
            k++;
        }
        let divider = Math.pow(10, k);

        let right = square % divider;
        let left = Math.floor(square / divider);

        let sum = left + right;

        if (sum === number) {
            arr.push(number);
        }
    }
    console.log(arr);
}

Kaprecar();
capricar();
console.log(arr);