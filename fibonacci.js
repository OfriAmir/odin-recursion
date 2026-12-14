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

module.exports = fibonacci