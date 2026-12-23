var peakIndexInMountainArray = function (a) {
    let l = 0;
    let r = a.length - 1;

    while (l < r) {
        let m = Math.floor(l + (r - l) / 2);

        if (a[m] < a[m + 1]) {
            console.log("Increasing slope → Moving LEFT pointer");
            l = m + 1;
        } else {
            console.log("Decreasing slope → Moving RIGHT pointer");
            r = m;
        }
    }

    return l;
};

console.log(
    "Final Answer:",
    peakIndexInMountainArray([18, 29, 38, 59, 98, 100, 99, 98, 90])
);