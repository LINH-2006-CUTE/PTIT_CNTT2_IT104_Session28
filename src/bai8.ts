type Callback = (num: number, index: number) => boolean;

function myFilter (arr: number[], callback: Callback): number[] {
    const myArr: number[] =[];//mảng chứa kết quả
    for (let i = 0 ; i < arr.length; i++) {
        if (callback(arr[i]!,i)) {// callback trả đúng thì thêm phẩn tử mới vào mảng
            myArr.push(arr[i]!);
        }
    }
        return myArr;
}

const newArr: number[] = [1,2,3,4,5,6,7,8,9];
const check = (num: number, index:number):boolean => {

    return num ===2 ;
}

const result= myFilter(newArr, check);
console.log(result);
