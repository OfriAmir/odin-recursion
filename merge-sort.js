function mergeSort(arr) {
    if (!Array.isArray(arr)) return
    if (arr.some(elem => typeof elem !== "number")) return
    if (arr.length < 2) {
        return arr
    }

    const middleIndex = Math.floor(arr.length / 2)
    const leftHalf = arr.slice(0, middleIndex)
    const rightHalf = arr.slice(middleIndex)
    const mergedLeftHalf = mergeSort(leftHalf)
    const mergedRightHalf = mergeSort(rightHalf)
    let returnArr = []
    const loopsNum = mergedLeftHalf.length // since mergedLeftHalf.length changes throughout the loops (elements are deleted) and cuts the amount of loops ran... So I assigned the value to a variable.
    for (let i = 0; i < loopsNum; i++){
        const lNum = mergedLeftHalf[0] //Since I delete (splice) a number from the array in every loop, index 0 is always populated.
        let rightHalfSmallerNumber = true
        while (rightHalfSmallerNumber !== undefined) { //you can't use rightHalfSmallerNumber because when the number is 0 it returns false.
            rightHalfSmallerNumber = mergedRightHalf.find(rNum => rNum < lNum)
            if (rightHalfSmallerNumber !== undefined){
                returnArr.push(rightHalfSmallerNumber)
                mergedRightHalf.splice(mergedRightHalf.indexOf(rightHalfSmallerNumber), 1)
            } else {
                returnArr.push(lNum)
                mergedLeftHalf.splice(mergedLeftHalf.indexOf(lNum), 1)
            }
        }        
    }
    if (mergedRightHalf.length > 0){
        returnArr = [...returnArr, ...mergedRightHalf]
    }

    return returnArr
}

module.exports = mergeSort