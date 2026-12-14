const fibonacci = require('./fibonacci.js')

test("loaded?", () => {
    expect(fibonacci).toBeDefined()
})

test("first number in the sequence is 0", () => {
    expect(fibonacci(1)).toEqual([0])
})

test("first two numbers in the sequence are 0,1", () => {
    expect(fibonacci(2)).toEqual([0,1])
})

test("first three numbers in the sequence are 0,1,1", () => {
    expect(fibonacci(3)).toEqual([0,1,1])
})

test("first four numbers in the sequence are 0,1,1,2", () => {
    expect(fibonacci(4)).toEqual([0,1,1,2])
})

test("first nine numbers in the sequence are 0,1,1,2,3,5,8,13,21", () => {
    expect(fibonacci(9)).toEqual([0,1,1,2,3,5,8,13,21])
})