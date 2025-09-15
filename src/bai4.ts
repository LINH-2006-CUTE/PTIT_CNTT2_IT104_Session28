type Callback = (num: number) => void;

function displayNumbers (delay: number, callback: Callback) : void {
        let count = 1;
    setInterval(() => {
         callback (count);
         count++;
    }, delay);
   
}

const printNumber: Callback = (num) => {
    console.log("So thu tu:", num);
    
}

displayNumbers(1000, printNumber);