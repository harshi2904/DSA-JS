function removeduplicates(arr) {
    return [...new Set(arr)];
}
console.log(removeduplicates([1, 3, 3, 4, 5, 5, 5, 6]))