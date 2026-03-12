

const arr = [23,45,12,2,55,2];


function bubbleSorting(arr:number[]){
    for (let i = 0; i<arr.length - 1; i++){
        for (let j =0; j<arr.length-i-1;j++){
            if(arr[j] > arr[j+1]){
                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
    return arr;
}

console.log('hello world');
console.log(bubbleSorting(arr));