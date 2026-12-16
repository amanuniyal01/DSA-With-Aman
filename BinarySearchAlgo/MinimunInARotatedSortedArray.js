// Input: nums = [3,4,5,1,2]
// Output: 1

const FindMinimumInARotatedSortedArray = (arr) => {

    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {

        //If the array is sorted just return the left i.e 1st value.
        if (arr[left] <= arr[right]) {
            return arr[left];
        }
        let middle = left + Math.floor((right - left) / 2);

        //Got my inflamation point bcz here the value is decreasing.
        if (arr[middle - 1] > arr[middle]) {
            return arr[middle]
        }

        //If left half is sorted so i m sure the min will be on right side.
        if (arr[left] <= arr[middle]) {
            left = middle + 1
        }

        //Else min is on left side.
        else {
            right = middle - 1
        }

    }
}

console.log("Min value :", FindMinimumInARotatedSortedArray([3, 4, 5, 1, 2]));