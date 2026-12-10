// [4,5,6,7,0,1,2], target = 0

const SearchInRotatedSortedArray = (arr, target) => {

    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {

        let middle = Math.floor((left + right) / 2);

        if (arr[middle] == target) return middle;

        // Left Part is Sorted , We use quals to here so that when the element will be single it will be pass as sorted
        if (arr[middle] >= arr[left]) {

            //If target is equals or greater then left and less then middle so its on left side.
            if (target >= arr[left] && target < arr[middle]) {

                right = middle - 1
            }
            else {
                left = middle + 1;
            }

        }

        // Right is Sorted
        else {
            if (target >= arr[middle] && target < arr[right]) {
                left = middle + 1
            }
            else {
                right = middle - 1
            }
        }
    }
    return -1;
}

console.log(SearchInRotatedSortedArray([4, 5, 6, 7, 0, 1, 2], 0))