//Peak Element = Element that is higher then its neighbours.

const FindPeakElement = (arr) => {

    let left = 0;
    let right = arr.length - 1;


    while (left < right) {

        let middle = left + ((right - left) / 2);

        //If middle + 1 is Greater so peak is  on right side.
        if (arr[middle + 1] > arr[middle]) {
            left = middle + 1;
        }

        //Peak is either on left or middle.
        else {
            right = middle
        }
    }
    return left;
}

console.log("Peak Element :", FindPeakElement([1, 2, 1, 3, 5, 6, 4]))