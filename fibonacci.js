function fibonacci (n) {
    if (n == 1){
        return [0] 
    } else if (n == 2){
        return [0,1]
    } else if (n > 2){
        const lowerFibonacci = fibonacci(n-1)
        lowerFibonacci.push(lowerFibonacci.at(-1) + lowerFibonacci.at(-2))
        return lowerFibonacci
    }
}

function fibonacciIterative (n){
    let returnArr = [0,1]
    for (let i = 2; i < n; i++){
        returnArr.push(returnArr[i-1] + returnArr[i-2])
    }
    return returnArr
}

module.exports = fibonacci