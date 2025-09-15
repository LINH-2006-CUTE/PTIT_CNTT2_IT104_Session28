type Callback = () => void;

function delayCallback (delay: number, callback: Callback): void {
    setTimeout(() => {
        
    }, delay);

    
}
const fnc : Callback = () => {
        console.log("Hàm delay sẽ chạy sau vài giây");
        
    }

delayCallback (2000, fnc);

