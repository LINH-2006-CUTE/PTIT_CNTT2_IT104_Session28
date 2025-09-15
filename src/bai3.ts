type Callback = (number: number, index: number) => void;

function processArray (arr: number[], callback: Callback) : void {
    arr.forEach((number,index) => {
        setTimeout(() => {
              callback(number,index);
        }, 5000);
      
    });
}

const printArr: Callback = (number, index) => {
    console.log("Phan tu thu:", index +1);
    
}

processArray([1,2,3,4,5,6,7,8,9],printArr)