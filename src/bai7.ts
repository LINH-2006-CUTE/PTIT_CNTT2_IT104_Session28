type Callback = (num: number, index: number, arr:number[]) => void;

function myForEach ( arr:number[], callback:Callback): void {
    for (let i =0; i< arr.length; i++) {
        callback(arr[i]!,i, arr);//để khẳng định arr[i] là number
    }
}
 const myArr: number[] = [1,2,3,4,5,6,7,8,9];
function printElement(num: number, index: number, arr: number[]): void {
  console.log(`Vị trí: ${index} | Phần tử: ${num} | Mảng:`, arr);
}

myForEach(myArr, printElement);
