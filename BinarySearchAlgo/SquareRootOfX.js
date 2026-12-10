const squareRootOfX = (x) => {

    //For 0,1 return x i.e. 0,1.
    if (x < 2) return x;

    let left = 2;
    let right = Math.floor(x / 2);

    while (left <= right) {

        let middle = left + Math.floor((right - left) / 2); // Best way to Find Middle element It'll avoid overflow.

        //If the square of middle is equals to x.
        if (middle * middle === x) {
            return middle;
        }

        else if (middle * middle > x) {
            right = middle - 1
        }

        else {
            left = middle + 1
        }
    }
    return right;
}

console.log(squareRootOfX(5))
console.log(squareRootOfX(15))
console.log(squareRootOfX(25))