const FindFirstAndLastPositionOfElementInASortedArray = (arr, target) => {

    // We need to find the First and last postiion of a targeted element in a sorted non-decreasin(could contain duplicates) array.
    let left = 0;
    let right = arr.length - 1;

    let ans = [-1, -1]; // Array to store result(position of element.)
    while (left <= right) {

        let middle = left + Math.floor((right - left) / 2)
        // CASE WHEN ALL THE TARGETED ELEMENTS ARE ON LEFT SIDE.

        //If middle is equals to the target
        if (arr[middle] == target) {

            //Push inside ans[0] the middle element and then just go towards left.
            ans[0] = middle;
            right = middle - 1
        }

        //If middle element is less then the target so target will be on right side.
        else if (arr[middle] < target) {
            left = middle + 1
        }
        else {
            right = middle - 1
        }
    }

    left = 0;
    right = arr.length - 1

    while (left <= right) {

        let middle = left + Math.floor((right - left) / 2)
        // CASE WHEN ALL THE TARGETED ELEMENTS ARE ON LEFT SIDE.

        //If middle is equals to the target
        if (arr[middle] == target) {

            //Push inside ans[1] the middle element and then just go towards right.
            ans[1] = middle;
            left = middle + 1
        }

        //If middle element is less then the target so target will be on right side.
        else if (arr[middle] < target) {
            left = middle + 1
        }
        else {
            right = middle - 1
        }
    }
    return ans;
}
console.log("First and Last Position:", FindFirstAndLastPositionOfElementInASortedArray([5, 7, 7, 8, 8, 10], 8))