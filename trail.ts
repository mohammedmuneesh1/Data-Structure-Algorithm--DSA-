


const arr1= [23,1,45,67,29];



//MY CODE ---
const insertionSortFn=(arr:number[]) =>{
    let tempVal;
    for(let i=1;i<=arr.length-1;i++){
        for (let j=i-1;j>=0;j--){
         tempVal=arr[i];
            if(tempVal<arr[j]){
                arr[j+1]=arr[j];
                arr[j]=tempVal;
            }
        }
    }
    return arr;
}
console.log('this is the value');
console.log('whats happening')
console.log("this is the resul though",insertionSortFn(arr1));



const arr1 = [23,1,45,67,29];

const insertionSortFn2 = (arr:number[]) => {

    for (let i = 1; i < arr.length; i++) {

        let current = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = current;
    }

    return arr;
}

console.log(insertionSortFn(arr1));