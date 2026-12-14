const mergeSort = require('./merge-sort.js')

test("import works?", () => {
    expect(mergeSort).toBeDefined()
})

test("works with an empty arr", () => {
    expect(mergeSort([])).toEqual([])
})

test("works with a single element array", () => {
    expect(mergeSort([1])).toEqual([1])
})

test("works with a two element array", () => {
    expect(mergeSort([1,2])).toEqual([1,2])
})

test("works with 10 elements array", () => {
    expect(mergeSort([7,3,2,9,4,8,5,1,6])).toEqual([1,2,3,4,5,6,7,8,9])
})

test ("works with bigger, farther from each other numbers", () => {
    expect(mergeSort([1141, 2134, 1, 98742346, 235333, 72, 5000000000000])).toEqual([1,72,1141,2134,235333,98742346,5000000000000])
})

test ("works with same numbers", () => {
    expect(mergeSort([5,1,6,5,1,6,3,9])).toEqual([1,1,3,5,5,6,6,9])
})

test ("works with 0 and negative numbers", () => {
    expect(mergeSort([5,0,-9,8,-12,-1])).toEqual([-12,-9,-1,0,5,8])
})